/* Stage: shared Three.js runtime for every 3D scene in the course.
   A scene file registers itself like this:

   window.FM_SCENES = window.FM_SCENES || {};
   FM_SCENES.gut = {
     title: "Bağırsak duvarı",
     states: [ {id:"healthy", label:"Sağlıklı", info:"..."}, ... ],
     camera: { pos:[0,3,9], target:[0,0,0] },     // optional
     build(api) { ...; return { setState(id){...} }; }
   };

   api = {
     THREE, root (THREE.Group; add everything here), camera, renderer,
     mat(color, opts) -> MeshStandardMaterial (cached-free helper),
     glow(color, opacity) -> MeshBasicMaterial transparent,
     label(text, target, opts) -> label handle {el, setText(t), show(bool)}
        target: THREE.Object3D or THREE.Vector3 or [x,y,z]; opts.cls: "big"|"warn"|"good"
     onFrame(fn)   fn(t, dt) every frame (t seconds since start)
     tween(obj, prop, to, seconds)  simple numeric easing on obj[prop]
     lerpColor(material, hex, seconds)
     moveCamera(pos, target, seconds)
     rand(a,b), reduced (bool: prefers-reduced-motion), low (bool: phone/weak device: no bloom, no shadows)
     phys(color, opts)    MeshPhysicalMaterial (clearcoat; pass transmission/thickness/ior for glassy cells)
     tissue(color, opts)  MeshPhysicalMaterial tuned for wet organic tissue (sheen + clearcoat)
     shadow(obj, cast, receive)  enable shadows on a subtree (key light casts soft shadows on desktop)
     loadGLB(url) -> Promise<THREE.Group>   load a .glb from the artifact's files (meshopt supported)
     wobble(geometry, amp, freq, seed)      organic noise displacement along normals
   }
   Rendering: ACES tone mapping, image-based lighting (RoomEnvironment), soft shadows and bloom.
   Anything brighter than ~0.9 after tone mapping glows (use emissive for deliberate glow). Tune per scene with
   def.bloom = {strength, radius, threshold} and the backdrop with def.bg = ['#inner', '#outer'].
*/
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function Stage(host, sceneId, opts) {
    opts = opts || {};
    var def = FM_SCENES[sceneId];
    var THREE = window.THREE;
    this.ok = false;
    if (!def || !THREE) { host.innerHTML = '<div class="s-fail">3B görsel yüklenemedi.</div>'; return; }
    try {
      var c = document.createElement('canvas');
      if (!(c.getContext('webgl2') || c.getContext('webgl'))) throw 0;
    } catch (e) { host.innerHTML = '<div class="s-fail">Bu cihaz 3B görselleri desteklemiyor.</div>'; return; }

    var self = this;
    this.host = host; this.def = def;
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var wrap = document.createElement('div'); wrap.className = 'stage';
    var labels = document.createElement('div'); labels.className = 'labels';
    host.innerHTML = ''; host.appendChild(wrap);

    // Quality tier: phones and weak devices skip bloom and shadows and render at a lower pixel ratio.
    var low = opts.low != null ? opts.low : ((navigator.hardwareConcurrency || 4) <= 4 || matchMedia('(max-width: 600px)').matches);
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, low ? 1.5 : 2));
    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !low; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    wrap.appendChild(renderer.domElement); wrap.appendChild(labels);

    var scene = new THREE.Scene();
    // Soft studio backdrop: radial gradient matching the panel colour.
    (function () {
      var c = document.createElement('canvas'); c.width = c.height = 256;
      var g = c.getContext('2d'), gr = g.createRadialGradient(128, 110, 10, 128, 128, 190);
      gr.addColorStop(0, def.bg && def.bg[0] || '#174a55'); gr.addColorStop(1, def.bg && def.bg[1] || '#06202a');
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      var tx = new THREE.CanvasTexture(c); if (THREE.sRGBEncoding) tx.encoding = THREE.sRGBEncoding;
      scene.background = tx;
    })();
    // Image-based lighting: gives every Standard/Physical material soft reflections.
    var pmrem = null;
    if (THREE.RoomEnvironment) {
      pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
    }
    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
    var cp = (def.camera && def.camera.pos) || [0, 2, 10];
    var ct = (def.camera && def.camera.target) || [0, 0, 0];
    camera.position.set(cp[0], cp[1], cp[2]);

    var controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true; controls.dampingFactor = 0.08;
      controls.target.set(ct[0], ct[1], ct[2]);
      controls.minDistance = 2; controls.maxDistance = 40;
      // Pan: right-drag with a mouse, two-finger drag on touch (OrbitControls defaults), in screen space.
      controls.enablePan = true; controls.screenSpacePanning = true; controls.panSpeed = 0.8;
      controls.autoRotate = !reduced && def.autoRotate !== false;
      controls.autoRotateSpeed = 0.6;
      renderer.domElement.addEventListener('pointerdown', function () { controls.autoRotate = false; });
    } else camera.lookAt(ct[0], ct[1], ct[2]);

    var hemi = new THREE.HemisphereLight(0xffffff, 0x445566, pmrem ? 0.35 : 0.85); scene.add(hemi);
    var key = new THREE.DirectionalLight(0xfff4e8, pmrem ? 1.6 : 0.9); key.position.set(5, 8, 6); scene.add(key);
    key.castShadow = !low; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
    var sc = key.shadow.camera; sc.left = sc.bottom = -8; sc.right = sc.top = 8; sc.near = 1; sc.far = 40;
    var rim = new THREE.DirectionalLight(0x9fd8ff, pmrem ? 0.8 : 0.35); rim.position.set(-6, 3, -5); scene.add(rim);

    var root = new THREE.Group(); scene.add(root);
    var frameFns = [], tweens = [], labelList = [];
    var tmp = new THREE.Vector3();
    var camMove = null, parts = [], focused = null, focusFx = null, HIDDEN = 30; // HIDDEN: layer the camera never renders

    function toVec(t) {
      if (!t) return new THREE.Vector3();
      if (Array.isArray(t)) return new THREE.Vector3(t[0], t[1], t[2]);
      return t;
    }
    var api = {
      THREE: THREE, root: root, scene: scene, camera: camera, renderer: renderer, reduced: reduced,
      mat: function (color, o) {
        o = o || {};
        return new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.55, metalness: 0.05 }, o));
      },
      glow: function (color, opacity) {
        return new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: opacity == null ? 0.5 : opacity, depthWrite: false });
      },
      // o.part: Object3D | [Object3D] | part name (api.part) that the label names; clicking the label
      // zooms to it, outlines it and fades everything else. Without part, a click zooms to the label point.
      label: function (text, target, o) {
        o = o || {};
        var el = document.createElement('button');
        el.type = 'button';
        el.className = 'lbl' + (o.cls ? ' ' + o.cls : '');
        el.textContent = text;
        labels.appendChild(el);
        var h = { el: el, target: toVec(target), visible: true, part: o.part || null, text: text,
          setText: function (t) { el.textContent = t; h.text = t; },
          show: function (v) { h.visible = !!v; } };
        el.title = 'Yakınlaştır ve vurgula';
        el.addEventListener('click', function (ev) { ev.stopPropagation(); focusOn(focused === h ? null : h); });
        el.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); });
        labelList.push(h);
        return h;
      },
      // Register a named part for the show/hide toggles (o.toggle !== false) and for labels' part:"name".
      part: function (name, objs, o) {
        o = o || {};
        var p = parts.find(function (x) { return x.name === name; });
        if (!p) { p = { name: name, objs: [], toggle: o.toggle !== false, on: true }; parts.push(p); }
        p.objs = p.objs.concat([].concat(objs).filter(Boolean));
        if (o.toggle === false) p.toggle = false;
        if (!p.on) setPart(p, false);
        partsChanged();
        return p;
      },
      onFrame: function (fn) { frameFns.push(fn); },
      tween: function (obj, prop, to, sec) {
        tweens = tweens.filter(function (w) { return !(w.o === obj && w.p === prop); });
        if (reduced || !sec) { obj[prop] = to; return; }
        tweens.push({ o: obj, p: prop, from: obj[prop], to: to, t: 0, d: sec });
      },
      lerpColor: function (m, hex, sec) {
        var from = m.color.clone(), to = new THREE.Color(hex), st = { k: 0 };
        api.tween(st, 'k', 1, sec || 0.8);
        var fn = function () { m.color.copy(from).lerp(to, st.k); if (st.k >= 1) frameFns.splice(frameFns.indexOf(fn), 1); };
        if (reduced || !sec) { m.color.copy(to); return; }
        frameFns.push(fn);
      },
      moveCamera: function (pos, target, sec) {
        var s = { k: 0 }, p0 = camera.position.clone(), t0 = controls ? controls.target.clone() : toVec(ct).clone();
        var p1 = toVec(pos).clone(), t1 = toVec(target || ct).clone();
        if (controls) controls.autoRotate = false;
        api.tween(s, 'k', 1, sec == null ? 1.2 : sec);
        var fn = function () {
          camera.position.copy(p0).lerp(p1, s.k);
          if (controls) controls.target.copy(t0).lerp(t1, s.k); else camera.lookAt(t1);
          if (s.k >= 1) frameFns.splice(frameFns.indexOf(fn), 1);
        };
        // A newer camera move (e.g. a label click during the opening move) replaces the running one.
        if (camMove) { var ci = frameFns.indexOf(camMove); if (ci >= 0) frameFns.splice(ci, 1); }
        camMove = fn;
        frameFns.push(fn); if (reduced) fn();
      },
      rand: function (a, b) { return a + Math.random() * (b - a); },
      low: low,
      // Rich materials: clearcoat (wet tissue), sheen (velvety membranes), transmission (glassy cells).
      phys: function (color, o) {
        return new THREE.MeshPhysicalMaterial(Object.assign({ color: color, roughness: 0.45, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.35 }, o || {}));
      },
      // Organic tissue: Physical with sheen; set emissive for a glow that the bloom pass picks up.
      tissue: function (color, o) {
        return new THREE.MeshPhysicalMaterial(Object.assign({ color: color, roughness: 0.55, clearcoat: 0.5, clearcoatRoughness: 0.4, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xffe0d6) }, o || {}));
      },
      shadow: function (obj, cast, receive) {
        obj.traverse(function (m) { if (m.isMesh) { m.castShadow = cast !== false; m.receiveShadow = !!receive; } });
        return obj;
      },
      // Loads a .glb from the artifact's own files. Resolves with gltf.scene (or rejects; keep a procedural fallback).
      loadGLB: function (url) {
        return new Promise(function (res, rej) {
          if (!THREE.GLTFLoader) return rej(new Error('GLTFLoader missing'));
          var ld = new THREE.GLTFLoader();
          if (window.MeshoptDecoder && ld.setMeshoptDecoder) ld.setMeshoptDecoder(window.MeshoptDecoder);
          // On the hosted artifact .glb files are stored as assets; js/asset-urls.js maps file name -> asset url.
          // Claude's artifact host serves .glb as uploaded assets (js/asset-urls.js); any other host (GitHub
          // Pages, local preview) serves assets/anatomy/*.glb directly, so fall back to the file itself.
          var name = String(url).split('/').pop(), map = window.FM_ASSET_URLS || {};
          var local = function () { ld.load(url, function (g) { res(g.scene); }, undefined, rej); };
          if (map[name]) ld.load(map[name], function (g) { res(g.scene); }, undefined, local); else local();
        });
      },
      // Displace a geometry's vertices along normals with smooth pseudo-noise (organic lumpiness).
      wobble: function (geo, amp, freq, seed) {
        var p = geo.attributes.position, n = geo.attributes.normal, s = seed || 1;
        if (!n) { geo.computeVertexNormals(); n = geo.attributes.normal; }
        for (var i = 0; i < p.count; i++) {
          var x = p.getX(i) * freq, y = p.getY(i) * freq, z = p.getZ(i) * freq;
          var d = Math.sin(x * 1.7 + s) * Math.cos(y * 1.3 + s * 2) * Math.sin(z * 1.9 + s * 3) + 0.5 * Math.sin(x * 3.1 + y * 2.3 + z * 1.7 + s);
          p.setXYZ(i, p.getX(i) + n.getX(i) * d * amp, p.getY(i) + n.getY(i) * d * amp, p.getZ(i) + n.getZ(i) * d * amp);
        }
        p.needsUpdate = true; geo.computeVertexNormals(); return geo;
      }
    };

    /* ---- Parts: show/hide toggles. Hidden objects move to a layer the camera never renders, so the
       scene's own visible flags and animations stay untouched. ---- */
    var partsTimer = 0;
    function partsChanged() {
      if (partsTimer) return;
      partsTimer = setTimeout(function () { partsTimer = 0; if (self.onParts) self.onParts(self.parts()); }, 0);
    }
    function resolve(p) {
      if (!p) return [];
      var out = [];
      [].concat(p).forEach(function (x) {
        if (typeof x === 'string') { var q = parts.find(function (y) { return y.name === x; }); if (q) out = out.concat(q.objs); }
        else if (x && x.isObject3D) out.push(x);
      });
      return out;
    }
    function setPart(p, on) {
      p.on = on;
      p.objs.forEach(function (o) {
        o.traverse(function (m) {
          if (!on) { if (m.userData._lm == null) m.userData._lm = m.layers.mask; m.layers.set(HIDDEN); }
          else if (m.userData._lm != null) { m.layers.mask = m.userData._lm; delete m.userData._lm; }
        });
      });
      if (!on && focused && resolve(focused.part).some(function (o) { return p.objs.indexOf(o) >= 0; })) focusOn(null);
    }
    function hiddenObj(o) { return !o.layers.test(camera.layers); }
    function labelHidden(L) {
      var objs = resolve(L.part);
      return objs.length > 0 && objs.every(hiddenObj);
    }

    /* ---- Focus: zoom to a labelled part, outline it with a pulsing glow shell and fade the rest. ---- */
    /* ---- Labels on/off: a visible button so hidden labels can always be brought back. ---- */
    var LKEY = 'fma.labels', lblOn = true;
    try { lblOn = localStorage.getItem(LKEY) !== '0'; } catch (e) {}
    var lblBtn = document.createElement('button');
    lblBtn.type = 'button'; lblBtn.className = 'lblbtn';
    function lblApply() {
      labels.style.visibility = lblOn ? '' : 'hidden';
      lblBtn.textContent = lblOn ? 'Etiketleri gizle' : 'Etiketleri göster';
      lblBtn.setAttribute('aria-pressed', String(!lblOn));
    }
    lblBtn.addEventListener('click', function () {
      lblOn = !lblOn; lblApply();
      try { localStorage.setItem(LKEY, lblOn ? '1' : '0'); } catch (e) {}
    });
    lblApply(); wrap.appendChild(lblBtn);

    var focusChip = document.createElement('button');
    focusChip.type = 'button'; focusChip.className = 'fchip'; focusChip.hidden = true;
    focusChip.textContent = '✕ Vurguyu kaldır';
    focusChip.addEventListener('click', function () { focusOn(null); });
    wrap.appendChild(focusChip);

    var bx = new THREE.Box3(), m4 = new THREE.Matrix4();
    function partBox(objs) {
      var box = new THREE.Box3();
      objs.forEach(function (o) {
        o.updateWorldMatrix(true, true);
        o.traverse(function (n) {
          if (!n.geometry || !n.visible || n.userData._shell) return;
          if (!n.geometry.boundingBox) n.geometry.computeBoundingBox();
          if (n.isInstancedMesh) {
            var step = Math.max(1, Math.floor(n.count / 400));
            for (var i = 0; i < n.count; i += step) {
              n.getMatrixAt(i, m4);
              if (Math.abs(m4.determinant()) < 1e-9) continue;
              m4.premultiply(n.matrixWorld);
              box.union(bx.copy(n.geometry.boundingBox).applyMatrix4(m4));
            }
          } else box.union(bx.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld));
        });
      });
      return box;
    }
    function shellMaterial() {
      return new THREE.ShaderMaterial({
        uniforms: { uC: { value: new THREE.Color(0xffc98a) }, uK: { value: 1 } }, // a thin warm edge, not a glow: the part keeps its own look
        vertexShader: 'varying vec3 vN; varying vec3 vV;\nvoid main(){ vec4 p = vec4(position, 1.0); vec3 nn = normal;\n' +
          '#ifdef USE_INSTANCING\n p = instanceMatrix * p; nn = mat3(instanceMatrix) * nn;\n#endif\n' +
          ' vec4 mv = modelViewMatrix * p; vV = -mv.xyz; vN = normalize(normalMatrix * nn); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'uniform vec3 uC; uniform float uK; varying vec3 vN; varying vec3 vV;\n' +
          'void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = 0.45 * pow(f, 2.5) * uK;\n gl_FragColor = vec4(uC * a, 1.0); }',
        blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthFunc: THREE.LessEqualDepth,
        polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, toneMapped: false
      });
    }
    function clearFx() {
      if (!focusFx) return;
      focusFx.swaps.forEach(function (s) {
        if (s.mat) { [].concat(s.n.material).forEach(function (m) { if (m && m._ghost) m.dispose(); }); s.n.material = s.mat; }
        else s.n.visible = s.vis;
      });
      focusFx.shells.forEach(function (s) { if (s.parent) s.parent.remove(s); });
      focusFx.mat.dispose();
      var i = frameFns.indexOf(focusFx.fn); if (i >= 0) frameFns.splice(i, 1);
      focusFx = null;
    }
    function applyFx(objs) {
      var keep = new Set();
      objs.forEach(function (o) { o.traverse(function (n) { keep.add(n); }); });
      var fx = { swaps: [], shells: [], ghosts: [], mat: shellMaterial() };
      root.traverse(function (n) {
        if (keep.has(n) || !n.material || !(n.isMesh || n.isPoints || n.isLine || n.isSprite)) return;
        var mats = [].concat(n.material);
        if (mats.some(function (m) { return m.isShaderMaterial; })) {
          if (mats.some(function (m) { return m.side === THREE.BackSide; })) return; // sky domes / backdrops stay
          fx.swaps.push({ n: n, vis: n.visible }); n.visible = false; return;
        }
        var gk = n.isSprite ? 0.02 : n.isInstancedMesh || n.isPoints ? 0.05 : 0.13; // glow halos and stacked instances fade further
        var g = mats.map(function (m) {
          var c = m.clone(); c._ghost = 1; c._rim = 1; c._gk = gk;
          c.transparent = true; c.depthWrite = false;
          if (c.transmission) c.transmission = 0;
          if (c.emissiveIntensity != null) c.emissiveIntensity *= 0.25;
          c.opacity = c._go = (m.opacity == null ? 1 : m.opacity) * gk;
          fx.ghosts.push(c);
          return c;
        });
        fx.swaps.push({ n: n, mat: n.material });
        n.material = Array.isArray(n.material) ? g : g[0];
      });
      objs.forEach(function (o) {
        o.traverse(function (n) {
          if (!n.isMesh || n.userData._shell || !n.geometry || !n.geometry.attributes.normal) return;
          var s = n.isInstancedMesh ? new THREE.InstancedMesh(n.geometry, fx.mat, n.count) : new THREE.Mesh(n.geometry, fx.mat);
          if (n.isInstancedMesh) { s.instanceMatrix = n.instanceMatrix; s.userData._src = n; }
          s.userData._shell = 1; s.frustumCulled = false; s.renderOrder = 999; s.raycast = function () {};
          s.layers.mask = n.layers.mask;
          n.add(s); fx.shells.push(s);
        });
      });
      fx.fn = function (t) {
        fx.mat.uniforms.uK.value = reduced ? 1 : 0.9 + 0.1 * Math.sin(t * 2);
        // Scenes animate opacity every frame; keep their ghosted copies faint.
        for (var i = 0; i < fx.ghosts.length; i++) { var c = fx.ghosts[i]; if (c.opacity !== c._go) { c._go = c.opacity * c._gk; c.opacity = c._go; } }
        for (var j = 0; j < fx.shells.length; j++) { var s = fx.shells[j]; if (s.userData._src) s.count = s.userData._src.count; }
      };
      frameFns.push(fx.fn);
      focusFx = fx;
    }
    function focusOn(h) {
      clearFx();
      focused = h;
      labelList.forEach(function (L) { L.el.classList.toggle('dim', !!h && L !== h); L.el.classList.toggle('on', L === h); });
      focusChip.hidden = !h;
      if (self.onFocus) self.onFocus(h ? h.text : null);
      if (!h) return;
      if (controls) controls.autoRotate = false;
      var objs = resolve(h.part);
      parts.forEach(function (p) {
        if (!p.on && objs.some(function (o) { return p.objs.indexOf(o) >= 0; })) { setPart(p, true); partsChanged(); }
      });
      var tgt = controls ? controls.target : toVec(ct), center = null, dist;
      var fov = camera.fov * Math.PI / 180, fit = Math.sin(fov / 2) * Math.min(1, camera.aspect);
      if (objs.length) {
        var box = partBox(objs);
        if (!box.isEmpty()) {
          // keep the label itself in frame too (small parts on a portrait phone otherwise push it off-screen)
          box.expandByPoint(h.target.isObject3D ? h.target.getWorldPosition(new THREE.Vector3()) : h.target);
          var sph = box.getBoundingSphere(new THREE.Sphere());
          center = sph.center; dist = Math.max(sph.radius / fit * 0.9, sph.radius * 1.6, 0.6);
        }
      }
      if (!center) {
        center = (h.target.isObject3D ? h.target.getWorldPosition(new THREE.Vector3()) : h.target.clone());
        dist = Math.max(1.2, camera.position.distanceTo(tgt) * 0.5);
      }
      if (controls) {
        dist = Math.min(dist, controls.maxDistance);
        controls.minDistance = Math.min(controls.minDistance, dist * 0.6);
      }
      var dir = camera.position.clone().sub(tgt).normalize();
      if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);
      api.moveCamera(center.clone().addScaledVector(dir, dist), center, reduced ? 0 : 0.9);
      if (objs.length) applyFx(objs);
    }
    // Tap on empty space (no drag) clears the focus.
    var downAt = null;
    renderer.domElement.addEventListener('pointerdown', function (e) { downAt = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener('pointerup', function (e) {
      if (focused && downAt && Math.abs(e.clientX - downAt[0]) + Math.abs(e.clientY - downAt[1]) < 6) focusOn(null);
      downAt = null;
    });

    /* ---- Edge light: a soft fresnel rim on every lit surface, so overlapping parts keep a visible
       outline against each other. def.rim = false turns it off; def.rim = {color, strength} tunes it. ---- */
    var rimDef = def.rim === false ? null : Object.assign({ color: 0xbfe4ff, strength: 0.24 }, def.rim || {});
    var RIMC = { value: new THREE.Color(rimDef ? rimDef.color : 0) }, RIMK = { value: rimDef ? rimDef.strength : 0 };
    function addRim(m) {
      if (!rimDef || m._rim || !m.isMeshStandardMaterial) return;
      m._rim = 1;
      var prev = m.onBeforeCompile, pk = m.customProgramCacheKey;
      // Keep scenes' own shader patches apart: the default key is onBeforeCompile's source, which the wrapper would hide.
      var own = pk !== THREE.Material.prototype.customProgramCacheKey, base = own ? null : prev.toString();
      m.onBeforeCompile = function (sh, r) {
        prev.call(this, sh, r);
        sh.uniforms.uRimC = RIMC; sh.uniforms.uRimK = RIMK;
        sh.fragmentShader = 'uniform vec3 uRimC;\nuniform float uRimK;\n' + sh.fragmentShader.replace('#include <output_fragment>',
          'outgoingLight += uRimC * uRimK * pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0);\n#include <output_fragment>');
      };
      m.customProgramCacheKey = function () { return (own ? pk.call(this) : base) + '|rim'; };
      m.needsUpdate = true;
    }
    function rimAll() { if (rimDef) root.traverse(function (o) { if (o.material && !o.userData._shell) [].concat(o.material).forEach(addRim); }); }

    var ctl = {};
    try { ctl = def.build(api) || {}; }
    catch (err) { console.error('scene ' + sceneId, err); host.innerHTML = '<div class="s-fail">3B görselde bir hata oluştu.</div>'; return; }
    this.ctl = ctl;
    rimAll();
    var rimTick = setInterval(rimAll, 1000); // catches models that finish loading later

    // Glow: bloom on bright/emissive parts (default strength 0.35, threshold 0.9).
    var composer = null, bloom = null;
    if (!low && THREE.EffectComposer && THREE.UnrealBloomPass && THREE.RenderPass && THREE.ShaderPass) {
      try {
        composer = new THREE.EffectComposer(renderer);
        composer.addPass(new THREE.RenderPass(scene, camera));
        var b = def.bloom || {};
        // Kept deliberately subtle (scenes' values are scaled down): strong bloom washed parts together.
        bloom = new THREE.UnrealBloomPass(new THREE.Vector2(256, 256),
          (b.strength != null ? b.strength : 0.35) * 0.45,
          Math.min(b.radius != null ? b.radius : 0.4, 0.35),
          Math.max(b.threshold != null ? b.threshold : 0.9, 0.94));
        composer.addPass(bloom);
        // r147 tone-maps into the composer's targets but leaves them linear; this last pass converts to the
        // screen's sRGB encoding (encodings_fragment) without tone-mapping again.
        var outPass = new THREE.ShaderPass({
          uniforms: { tDiffuse: { value: null } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv);\n#include <encodings_fragment>\n}'
        });
        outPass.material.toneMapped = false;
        composer.addPass(outPass);
      } catch (er) { console.error('bloom off', er); composer = null; }
    }
    function size() {
      var w = wrap.clientWidth || 300, h = wrap.clientHeight || 260;
      renderer.setSize(w, h, false);
      if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    var ro = new ResizeObserver(size); ro.observe(wrap); size();

    var visible = true;
    var io = new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }); io.observe(wrap);

    var start = performance.now(), last = start, raf = 0;
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) { last = now; return; }
      var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
      var t = Math.max(0, (now - start) / 1000);
      for (var i = tweens.length - 1; i >= 0; i--) {
        var w = tweens[i]; w.t += dt; var k = Math.min(1, w.t / w.d);
        var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        w.o[w.p] = w.from + (w.to - w.from) * e;
        if (k >= 1) tweens.splice(i, 1);
      }
      var fns = frameFns.slice();
      for (var j = 0; j < fns.length; j++) { try { fns[j](reduced ? 0 : t, reduced ? 0 : dt); } catch (er) { console.error(er); frameFns.splice(frameFns.indexOf(fns[j]), 1); } }
      if (controls) {
        controls.update();
        // Keep panning near the model so it can't be lost off-screen.
        var lim = def.panLimit || 8, tg = controls.target, c0 = toVec(ct);
        if (tg.distanceTo(c0) > lim) {
          var back = tg.clone().sub(c0).setLength(tg.distanceTo(c0) - lim);
          tg.sub(back); camera.position.sub(back);
        }
      }
      if (composer) composer.render(); else renderer.render(scene, camera);
      var W = wrap.clientWidth, H = wrap.clientHeight;
      for (var l = 0; l < labelList.length; l++) {
        var L = labelList[l];
        if (L.target.isObject3D) L.target.getWorldPosition(tmp); else tmp.copy(L.target);
        tmp.project(camera);
        var show = L.visible && tmp.z < 1 && !labelHidden(L) && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1;
        L.el.style.display = show ? '' : 'none';
        if (show) L.el.style.transform = 'translate(-50%,-50%) translate(' + ((tmp.x + 1) / 2 * W).toFixed(1) + 'px,' + ((1 - tmp.y) / 2 * H).toFixed(1) + 'px)';
      }
    }
    raf = requestAnimationFrame(loop);

    this.setState = function (id) {
      if (focused) focusOn(null); // the scene recolours its own materials; give them back first
      if (ctl.setState) try { ctl.setState(id); } catch (e) { console.error(e); }
    };
    this.resetView = function () { focusOn(null); if (ctl.home) return ctl.home(); api.moveCamera(cp, ct, 0.9); };
    // Toggle list for the panel: [{name, on}] of parts registered with api.part (toggle !== false).
    this.parts = function () { return parts.filter(function (p) { return p.toggle && p.objs.length; }).map(function (p) { return { name: p.name, on: p.on }; }); };
    this.setPart = function (name, on) { var p = parts.find(function (x) { return x.name === name; }); if (p) setPart(p, on); };
    this.dispose = function () {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); clearInterval(rimTick); clearTimeout(partsTimer);
      clearFx();
      if (controls) controls.dispose();
      scene.traverse(function (o) {
        if (o.geometry) o.geometry.dispose();
        if (o.material) [].concat(o.material).forEach(function (m) { for (var k in m) if (m[k] && m[k].isTexture) m[k].dispose(); m.dispose(); });
      });
      if (scene.background && scene.background.dispose) scene.background.dispose();
      if (scene.environment) scene.environment.dispose();
      if (pmrem) pmrem.dispose();
      if (composer) { composer.renderTarget1.dispose(); composer.renderTarget2.dispose(); if (bloom) bloom.dispose(); }
      renderer.dispose();
      if (renderer.forceContextLoss) renderer.forceContextLoss();
      host.innerHTML = '';
    };
    this.ok = true;
    (window.FM_STAGES = window.FM_STAGES || []).push({ camera: camera, controls: controls, root: root, id: sceneId }); // debugging aid
  }
  window.FM_Stage = Stage;
})();
