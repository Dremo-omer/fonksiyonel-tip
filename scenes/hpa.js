/* HPA ekseni: hipotalamus -> hipofiz -> böbreküstü bezleri, negatif geri bildirim.
   Gerçek anatomi: BodyParts3D beyin (kesitli), hipotalamus, hipofiz, böbrekler ve böbreküstü bezleri (CC BY-SA 2.1 JP).
   GLB yüklenemezse basit prosedürel organlar gösterilir. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function assetBase() { return (location.pathname.indexOf('/scenes/') >= 0 ? '../' : '') + 'assets/anatomy/'; }
  function glowTex(THREE) {
    if (window.FM_GLOWTEX) return window.FM_GLOWTEX;
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    window.FM_GLOWTEX = new THREE.CanvasTexture(c);
    return window.FM_GLOWTEX;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function nodeMesh(scene, name) {
    var o = scene.getObjectByName(name), f = null;
    if (!o) return null; if (o.isMesh) return o;
    o.traverse(function (c) { if (!f && c.isMesh) f = c; }); return f;
  }
  function beanGeo(THREE) {
    var g = new THREE.SphereGeometry(1, 40, 28), p = g.attributes.position, v = new THREE.Vector3();
    for (var i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      if (v.x < 0) v.x *= 1 - 0.45 * Math.exp(-v.y * v.y * 4) * (-v.x);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals(); return g;
  }

  FM_SCENES.hpa = {
    title: 'HPA ekseni: stres yanıtının komuta zinciri',
    states: [
      { id: 'normal', label: 'Dengeli yanıt',
        info: 'Beynin tabanındaki hipotalamus CRH gönderir; hemen altındaki hipofiz bezi buna ACTH salgılayarak yanıt verir. ACTH kanla böbreklerin üstündeki böbreküstü bezlerine ulaşır ve kortizol üretilir. Kortizol yükselince beyne “yeterli” mesajı döner (negatif geri bildirim) ve sistem kendini kapatır.' },
      { id: 'chronic', label: 'Kronik stres',
        info: 'Sinyaller daha sık ve daha güçlü; böbreküstü bezleri sürekli uyarılıyor ve geri bildirim halkası zayıfladı, yani sistem kendini kapatmakta zorlanıyor. Bu durum “adrenal yorgunluk” değil, HPA ekseni düzensizliği olarak adlandırılır.' }
    ],
    camera: { pos: [-8.2, 1.4, 15.2], target: [0, 1.0, 0] },
    bloom: { strength: 0.35, radius: 0.45, threshold: 0.9 },
    bg: ['#2a2f4f', '#0b0d1c'],
    build: function (api) {
      var THREE = api.THREE, root = api.root;
      var V = function (x, y, z) { return new THREE.Vector3(x, y, z); };
      var tex = glowTex(THREE);
      function halo(color, size, op) {
        var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: color, transparent: true, opacity: op, depthWrite: false }));
        s.scale.set(size, size, 1); return s;
      }
      var S = { k: 0 }, dm = new THREE.Object3D(), tmp = new THREE.Vector3(), i;

      /* ---- Anatomical anchors (scene units). Real meshes are placed so their parts land here. ---- */
      var KB = 28, KK = 20;                                   // brain / kidney group scales (asset frame -> scene)
      var HYPO_A = V(-0.0015, 0.796, 0.0015), PIT_A = V(-0.0005, 0.7825, 0.006);  // asset-frame centres
      var ADR_A = [V(-0.049, 0.2985, -0.0115), V(0.0535, 0.3185, -0.028)];
      var KID_A = [V(-0.062, 0.2485, -0.0125), V(0.0645, 0.2675, -0.021)];
      var ADRMID_A = V(0.002, 0.3085, -0.02);
      var HYPO = V(0, 3.95, 0.35), ADRMID = V(0, -2.55, 0);
      function brainPt(a) { return a.clone().sub(HYPO_A).multiplyScalar(KB).add(HYPO); }
      function kidPt(a) { return a.clone().sub(ADRMID_A).multiplyScalar(KK).add(ADRMID); }
      var PIT = brainPt(PIT_A), ADR = ADR_A.map(kidPt), KID = KID_A.map(kidPt);

      /* ---- Materials (shared by real and fallback meshes) ---- */
      var brainMatL = api.tissue(0xb86c72, { roughness: 0.55, sheen: 0.25, sheenColor: new THREE.Color(0xd89090), clearcoat: 0.35, transparent: true, opacity: 0.95, envMapIntensity: 0.35 });
      var brainMatR = api.tissue(0xb86c72, { roughness: 0.4, sheen: 0, clearcoat: 0.2, transparent: true, opacity: 0.07, depthWrite: false, envMapIntensity: 0.3 });
      var deepMat = api.tissue(0x5e2848, { roughness: 0.5, sheen: 0.2, envMapIntensity: 0.35 });   // cerebellum: darker plum, reads apart from the cerebrum
      var stemMat = api.tissue(0x9a7458, { roughness: 0.5, sheen: 0.2, envMapIntensity: 0.35 });   // brainstem: tan
      var ventMat = api.tissue(0x3f72c0, { roughness: 0.3, sheen: 0, transparent: true, opacity: 0.6, depthWrite: false, envMapIntensity: 0.4 });
      var hypoMat = api.tissue(0xf08a2a, { emissive: 0xc05a10, emissiveIntensity: 0.3, roughness: 0.35, sheen: 0, envMapIntensity: 0.4 });
      var pitMat = api.tissue(0xc0183c, { emissive: 0x900020, emissiveIntensity: 0.3, roughness: 0.35, sheen: 0, envMapIntensity: 0.4 });
      var kidMat = api.tissue(0x4a1014, { roughness: 0.38, clearcoat: 0.6, sheen: 0.2, envMapIntensity: 0.35 });
      var adrMat = api.tissue(0xe0a020, { roughness: 0.4, sheen: 0.2, emissive: 0xa06010, emissiveIntensity: 0.15, envMapIntensity: 0.4 });
      var uretMat = api.tissue(0xc09060, { roughness: 0.4, sheen: 0.2, envMapIntensity: 0.35 });
      var vesselMat = api.tissue(0x6a0812, { roughness: 0.35, sheen: 0.2, envMapIntensity: 0.35 });

      var brainG = new THREE.Group(); root.add(brainG);
      var kidG = new THREE.Group(); root.add(kidG);
      var adrenals = [];

      /* ---- glow halos at the glands ---- */
      var hypoGlow = halo(0xffb36b, 1.6, 0.4); hypoGlow.position.copy(HYPO); root.add(hypoGlow);
      var pitGlow = halo(0xff8c6b, 1.4, 0.35); pitGlow.position.copy(PIT); root.add(pitGlow);
      var adrGlows = ADR.map(function (p) { var g = halo(0xffb347, 2.0, 0.25); g.position.copy(p); root.add(g); return g; });

      /* ---- real anatomy ---- */
      function placeGroup(g, scale, anchorAsset, anchorScene) {
        g.scale.setScalar(scale);
        g.position.copy(anchorScene).sub(anchorAsset.clone().multiplyScalar(scale));
      }
      var base = assetBase();
      // Named parts (registered after the GLB loads, or with the procedural fallback). Labels refer to them by name.
      function regParts(brain, hypo, pit, kids, vess, adr) {
        function ok(a) { return a.filter(Boolean); }
        api.part('Beyin', ok(brain));
        api.part('Böbrekler', ok(kids).concat(ok(vess)));
        api.part('Hipotalamus', ok(hypo), { toggle: false });
        api.part('Hipofiz', ok(pit), { toggle: false });
        api.part('Böbrek', ok(kids), { toggle: false });
        api.part('Böbreküstü bezleri', ok(adr), { toggle: false });
      }
      Promise.all([api.loadGLB(base + 'brain.glb'), api.loadGLB(base + 'kidneys.glb')]).then(function (r) {
        var B = r[0], Kd = r[1];
        function put(sc, name, mat, grp, shadow) {
          var m = nodeMesh(sc, name); if (!m) return null;
          m.material = mat; m.castShadow = !!shadow; grp.add(m); return m;
        }
        placeGroup(brainG, KB, HYPO_A, HYPO);
        var hl = put(B, 'cerebrum_L', brainMatL, brainG, true);
        if (!hl) throw new Error('brain mesh missing');
        var hr = put(B, 'cerebrum_R', brainMatR, brainG); if (hr) hr.renderOrder = 5;
        var cb = put(B, 'cerebellum', deepMat, brainG, true), bs = put(B, 'brainstem', stemMat, brainG, true);
        var v = put(B, 'ventricles', ventMat, brainG); if (v) v.renderOrder = 4;
        var hy = put(B, 'hypothalamus', hypoMat, brainG), pt = put(B, 'pituitary', pitMat, brainG);
        placeGroup(kidG, KK, ADRMID_A, ADRMID);
        var kids = [put(Kd, 'kidney_R', kidMat, kidG, true), put(Kd, 'kidney_L', kidMat, kidG, true)];
        var adrM = [];
        ['adrenal_R', 'adrenal_L'].forEach(function (n, j) {
          var m = put(Kd, n, adrMat, kidG, true);
          if (m) { adrM.push(m); m.geometry.computeBoundingBox(); adrenals.push({ m: m, c: m.geometry.boundingBox.getCenter(new THREE.Vector3()) }); }
        });
        var vess = [put(Kd, 'ureters', uretMat, kidG), put(Kd, 'renal_art', vesselMat, kidG), put(Kd, 'abd_aorta', vesselMat, kidG)];
        regParts([hl, hr, cb, bs, v], [hy], [pt], kids, vess, adrM);
      }).catch(function (err) {
        console.warn('hpa: anatomy GLB failed, procedural fallback', err);
        brainG.clear(); kidG.clear(); brainG.position.set(0, 0, 0); brainG.scale.setScalar(1); kidG.position.set(0, 0, 0); kidG.scale.setScalar(1);
        var br = new THREE.Mesh(api.wobble(new THREE.SphereGeometry(1, 64, 48), 0.04, 9, 2), brainMatL);
        br.scale.set(1.7, 1.35, 2.1); br.position.set(0, 4.9, -0.2); brainG.add(br);
        var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 1.4, 16), stemMat); stem.position.set(0, 3.2, -0.6); stem.rotation.x = 0.25; brainG.add(stem);
        var h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), hypoMat); h.position.copy(HYPO); brainG.add(h);
        var p = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 18), pitMat); p.position.copy(PIT); brainG.add(p);
        var bg = beanGeo(THREE), fk = [], fa = [];
        [0, 1].forEach(function (j) {
          var s = j ? 1 : -1;
          var kd = new THREE.Mesh(bg, kidMat); kd.scale.set(0.7, 1.05, 0.55); kd.position.copy(KID[j]); kd.rotation.z = s * -0.25; if (s > 0) kd.rotation.y = Math.PI; kidG.add(kd);
          var ad = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.7, 24), adrMat); ad.scale.set(1, 1, 0.6); ad.position.copy(ADR[j]); ad.rotation.z = s * -0.3; kidG.add(ad);
          adrenals.push({ m: ad, c: null }); fk.push(kd); fa.push(ad);
        });
        regParts([br, stem], [h], [p], fk, [], fa);
      });

      /* ---- Signal pathways ---- */
      var c1 = new THREE.CatmullRomCurve3([HYPO.clone(), HYPO.clone().lerp(PIT, 0.5).add(V(0, 0, 0.12)), PIT.clone()]);
      var JUNC = V(0, -1.2, 0.9);
      var cDown = new THREE.CatmullRomCurve3([PIT.clone().add(V(0, -0.15, 0.05)), V(0.25, 2.0, 0.9), V(0.2, 0.4, 1.0), JUNC]);
      var cL = new THREE.CatmullRomCurve3([JUNC, V(-0.5, -1.6, 0.8), ADR[0].clone().add(V(0.15, 0.25, 0.35))]);
      var cR = new THREE.CatmullRomCurve3([JUNC, V(0.5, -1.4, 0.7), ADR[1].clone().add(V(-0.15, 0.25, 0.35))]);
      var cFB = new THREE.CatmullRomCurve3([ADR[0].clone().add(V(-0.3, 0.1, 0)), V(-2.6, -1.6, -0.3), V(-3.6, 0.6, -0.2), V(-3.2, 2.8, 0), V(-1.6, 3.9, 0.3), HYPO.clone().add(V(-0.3, 0.05, 0))]);
      var vesMat = new THREE.MeshPhysicalMaterial({ color: 0xc02434, transparent: true, opacity: 0.36, roughness: 0.15, transmission: 0, clearcoat: 1, depthWrite: false });
      var vesTubes = [cDown, cL, cR].map(function (c) { var m = new THREE.Mesh(new THREE.TubeGeometry(c, 64, 0.14, 14, false), vesMat); root.add(m); return m; });
      var fbMat = new THREE.MeshBasicMaterial({ color: 0x4fd3df, transparent: true, opacity: 0.55, depthWrite: false });
      var fbTube = new THREE.Mesh(new THREE.TubeGeometry(cFB, 120, 0.06, 8, false), fbMat); root.add(fbTube);
      var arrow = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 16), fbMat);
      cFB.getPoint(0.965, tmp); arrow.position.copy(tmp);
      arrow.quaternion.setFromUnitVectors(V(0, 1, 0), cFB.getTangent(0.965).normalize()); root.add(arrow);
      var stopRing = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 8, 48), fbMat); stopRing.position.copy(HYPO); root.add(stopRing);
      // glucocorticoid receptors on the hypothalamus/pituitary: small docking studs that light up when cortisol arrives
      var recMat = api.mat(0x7fe7f0, { emissive: 0x2fb3c0, emissiveIntensity: 0.6, roughness: 0.3 });
      var rec = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.035, 0.12, 4, 8), recMat, 10);
      for (i = 0; i < 10; i++) {
        var a = i / 10 * Math.PI * 2, c = i < 6 ? HYPO : PIT, r = i < 6 ? 0.42 : 0.33;
        dm.position.set(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * 0.6, c.z + 0.1);
        dm.rotation.set(0, 0, a - Math.PI / 2); dm.scale.setScalar(1); dm.updateMatrix(); rec.setMatrixAt(i, dm.matrix);
      }
      root.add(rec);

      /* ---- Signal particles ---- */
      function pulseSet(n, color, r) {
        var m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(r, 2), new THREE.MeshStandardMaterial({ color: color, emissive: color, emissiveIntensity: 0.12, roughness: 0.4, transparent: true, opacity: 1 }), n);
        root.add(m); return m;
      }
      // saturated hormone colours (pastels washed out to near-white and the three hormones looked alike)
      var crh = pulseSet(5, 0xe06a10, 0.08), acth = pulseSet(14, 0xc81830, 0.12), cortL = pulseSet(16, 0xd8a000, 0.1), fb = pulseSet(10, 0x10a8c0, 0.11);
      var cortCloud = pulseSet(46, 0xd8a000, 0.08);

      var ph = 0;
      function run(mesh, curve, n, phase, scale, vis, offset) {
        for (var i = 0; i < n; i++) {
          var u = ((i / n) + phase) % 1;
          curve.getPoint(u, tmp);
          if (offset) tmp.x += offset(i);
          dm.position.copy(tmp); dm.rotation.set(0, 0, 0);
          dm.scale.setScalar((i < vis ? 1 : 0) * scale * (0.7 + 0.5 * Math.sin(u * Math.PI)));
          dm.updateMatrix(); mesh.setMatrixAt(i, dm.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      }
      var adrCol0 = new THREE.Color(0xe0a020), adrCol1 = new THREE.Color(0xff7a20), bCol0 = new THREE.Color(0xb86c72);
      api.onFrame(function (t, dt) {
        var k = S.k;
        ph += dt * lerp(0.12, 0.26, k);
        var sz = lerp(1, 1.45, k);
        run(crh, c1, 5, ph * 2, sz, 5);
        for (var i = 0; i < 14; i++) {
          var u = ((i / 14) + ph) % 1, c = u < 0.65 ? cDown : (i % 2 ? cR : cL);
          c.getPoint(u < 0.65 ? u / 0.65 : (u - 0.65) / 0.35, tmp);
          dm.position.copy(tmp); dm.rotation.set(0, 0, 0); dm.scale.setScalar(sz * (i < lerp(8, 14, k) ? 1 : 0)); dm.updateMatrix(); acth.setMatrixAt(i, dm.matrix);
        }
        acth.instanceMatrix.needsUpdate = true;
        run(cortL, cFB, 16, ph * 0.9, sz, 16);
        fbMat.opacity = lerp(0.55, 0.12, k);
        fb.material.opacity = lerp(1, 0.18, k);
        run(fb, cFB, 10, ph * 0.9 + 0.05, lerp(1.15, 0.6, k), 10, function () { return 0.16; });
        cortL.material.opacity = lerp(1, 0.45, k);
        recMat.emissiveIntensity = lerp(0.9, 0.12, k) * (0.7 + 0.3 * Math.sin(t * 3));
        for (i = 0; i < 46; i++) {
          var j = i % 2, a = i * 2.4 + t * 0.6, r = 0.6 + (i % 5) * 0.16;
          dm.position.set(ADR[j].x + Math.cos(a) * r, ADR[j].y + Math.sin(a * 0.7) * 0.55 + (i % 3) * 0.2, ADR[j].z + Math.sin(a) * r * 0.6);
          dm.scale.setScalar(k); dm.updateMatrix(); cortCloud.setMatrixAt(i, dm.matrix);
        }
        cortCloud.instanceMatrix.needsUpdate = true;
        var beat = 0.5 + 0.5 * Math.sin(ph * Math.PI * 2 * 4);
        hypoGlow.material.opacity = 0.18 + 0.15 * beat * (0.6 + k);
        pitGlow.material.opacity = 0.15 + 0.12 * beat * (0.6 + k);
        hypoMat.emissiveIntensity = 0.25 + 0.3 * beat * (0.5 + k);
        adrMat.color.copy(adrCol0).lerp(adrCol1, k);
        adrMat.emissiveIntensity = lerp(0.15, 0.6, k) * (0.85 + 0.15 * Math.sin(t * 5));
        // chronic stimulation: glands enlarge slightly (hypertrophy) around their own centre
        var gs = 1 + 0.14 * k;
        adrenals.forEach(function (e) {
          e.m.scale.setScalar(gs);
          if (e.c) e.m.position.copy(e.c).multiplyScalar(1 - gs);
        });
        for (var g = 0; g < 2; g++) { adrGlows[g].material.opacity = lerp(0.15, 0.45, k); adrGlows[g].scale.setScalar(lerp(2.0, 3.2, k)); }
        stopRing.scale.setScalar(1 + 0.15 * Math.sin(t * 2));
        stopRing.rotation.y = t * 0.8;
        brainMatL.color.copy(bCol0).lerp(adrCol1, k * 0.12);
      });

      /* ---- Labels ---- */
      var fbPart = [fbTube, arrow, stopRing, fb, cortL];
      api.label('Hipotalamus · CRH', HYPO.clone().add(V(1.3, 0.35, 0.3)), { part: 'Hipotalamus' });
      api.label('Hipofiz · ACTH', PIT.clone().add(V(1.2, -0.35, 0.3)), { part: 'Hipofiz' });
      api.label('Beyin (kesit)', V(0.4, 6.9, 0), { part: 'Beyin' });
      api.label('Kan dolaşımı', V(0.9, 0.5, 1.0), { part: vesTubes.concat([acth]) });
      api.label('Böbreküstü bezi · Kortizol', ADR[1].clone().add(V(1.5, 0.5, 0)), { cls: 'good', part: 'Böbreküstü bezleri' });
      api.label('Böbrek', KID[1].clone().add(V(1.4, -0.8, 0)), { part: 'Böbrek' });
      var lFB = api.label('Negatif geri bildirim', V(-3.8, 0.6, -0.2), { part: fbPart });
      var lWarn = api.label('Geri bildirim zayıfladı', V(-3.6, -0.6, 0), { cls: 'warn', part: fbPart });
      lWarn.show(false);

      return {
        setState: function (id) {
          var ch = id === 'chronic';
          api.tween(S, 'k', ch ? 1 : 0, 1.6);
          lWarn.show(ch);
          lFB.setText(ch ? 'Negatif geri bildirim (zayıf)' : 'Negatif geri bildirim');
          if (ch) api.moveCamera([-6.5, 0.2, 14.0], [0, 0.0, 0], 1.4);
          else api.moveCamera([-8.2, 1.4, 15.2], [0, 1.0, 0], 1.4);
        }
      };
    }
  };
})();
