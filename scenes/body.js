/* Scene: body — real human anatomy (BodyParts3D meshes, CC BY-SA 2.1 JP) inside a translucent body.
   Meshes live in assets/anatomy/*.glb in one shared body frame (y-up, 1.8 units tall, feet at y=-0.9).
   If loading fails, a simple procedural figure is shown instead so the scene never breaks. */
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
  // Fresnel rim (x-ray edge glow) for the translucent skin.
  function rimMaterial(THREE, color, power, strength) {
    return new THREE.ShaderMaterial({
      uniforms: { c: { value: new THREE.Color(color) }, p: { value: power }, o: { value: strength } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vObjP; void main(){ vObjP = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform vec3 c; uniform float p; uniform float o; varying vec3 vN; varying vec3 vV; varying vec3 vObjP; ' + FADE_GLSL + ' void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), p) * pelvisFade(vObjP); gl_FragColor = vec4(c * f * o, 1.0); }',
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
  }

  // Soft cut-away of the external genital region of the (male) source skin, so the figure reads as neutral.
  var FADE_GLSL = 'float pelvisFade(vec3 p){ vec3 d = (p - vec3(0.0, -0.125, 0.03)) / vec3(0.055, 0.125, 0.12); return smoothstep(0.62, 1.0, length(d)); }';
  function addPelvisFade(mat) {
    mat.onBeforeCompile = function (sh) {
      sh.vertexShader = 'varying vec3 vObjP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vObjP = position;');
      sh.fragmentShader = 'varying vec3 vObjP;\n' + FADE_GLSL + '\n' + sh.fragmentShader.replace('#include <output_fragment>', '#include <output_fragment>\n gl_FragColor.a *= pelvisFade(vObjP);');
    };
    // Own program key: the stage's edge-light wrapper would otherwise share one shader program with every
    // other rimmed material and drop this fade.
    mat.customProgramCacheKey = function () { return 'body-pelvis-fade'; };
    return mat;
  }

  FM_SCENES.body = {
    title: "İnsan vücudu ve organ sistemleri",
    states: [
      { id: "all", label: "Tüm vücut", info: "Organlar birbirinden bağımsız çalışmaz; hepsi aynı kan, sinir ve hormon ağıyla bağlıdır. Fonksiyonel tıp bu yüzden tek bir organa değil, bütün sisteme bakar. Bu model gerçek insan anatomisi verilerinden (BodyParts3D) oluşturulmuştur." },
      { id: "brain", label: "Beyin", info: "Beyin hormonları, iştahı, uykuyu ve stres yanıtını yönetir. Ortada, beynin tabanında hipotalamus ve ona sapla bağlı hipofiz bezi bulunur: hormon sisteminin komuta merkezi. Beyin, bağırsaktan ve bağışıklık sisteminden gelen sinyallerden de sürekli etkilenir." },
      { id: "thyroid", label: "Tiroid", info: "Boynun önünde, gırtlağın (tiroid kıkırdağı, “Adem elması”) hemen altında soluk borusunu saran kelebek biçimli tiroid bezi, vücudun metabolizma hızını belirleyen hormonları üretir. Az çalıştığında yorgunluk, üşüme ve kilo artışı görülebilir." },
      { id: "heart", label: "Kalp", info: "Kalp, oksijen ve besinleri her hücreye taşıyan pompadır. Yüzeyindeki kırmızı koroner arterler kalp kasının kendisini besler. Kan basıncı, kolesterol, kan şekeri ve iltihap (inflamasyon) kalp sağlığını birlikte belirler." },
      { id: "liver", label: "Karaciğer", info: "Karaciğer, ilaçları, hormonları ve çevresel maddeleri dönüştürüp atılabilir hale getiren ana biyotransformasyon organıdır. İçinden geçen kapı (portal) toplardamarı bağırsaktan gelen kanı getirir; yeşil safra kesesi safrayı depolar. Karaciğer aynı zamanda kan şekerini ve yağ metabolizmasını düzenler." },
      { id: "gut", label: "Sindirim sistemi", info: "Yemek borusu, mide, ince bağırsak ve kalın bağırsak besinleri sindirip emer; bağışıklık hücrelerinin büyük kısmı bağırsak duvarındadır. Bu yüzden sindirim sorunları tüm vücudu etkileyebilir." },
      { id: "adrenal", label: "Böbreküstü bezleri", info: "Böbreklerin üstünde şapka gibi duran küçük bezler kortizol ve adrenalin gibi stres hormonlarını üretir. Uzun süreli stres bu bezlerin ritmini ve beyinle iletişimini (HPA ekseni) bozabilir. Görünüm arkadandır, çünkü böbrekler karın boşluğunun arka duvarındadır." },
      { id: "reproductive", label: "Üreme organları", info: "Yumurtalıklar östrojen ve progesteron üretir; bu hormonlar kemik, beyin, kalp ve ruh hali üzerinde de etkilidir. Rahim, idrar kesesinin hemen arkasında ve üstündedir. Menopoz geçişi bu yüzden bütün vücudu ilgilendirir." }
    ],
    camera: { pos: [0, 0.3, 10.3], target: [0, 0.05, 0] },
    bloom: { strength: 0.3, radius: 0.5, threshold: 0.92 },
    bg: ['#1b4f5c', '#061b24'],

    build: function (api) {
      var T = api.THREE, root = api.root;
      var K = 4.5;                       // asset frame (1.8 tall) -> scene units (~8.1 tall)
      var world = new T.Group(); world.scale.setScalar(K); root.add(world);
      var organs = {};                   // id -> {meshes, mats:[{m, base}], box}
      var focus = "all", ready = false;
      var tex = glowTex(T);

      function reg(id, mesh, base) {
        var o = organs[id] || (organs[id] = { meshes: [], mats: [] });
        o.meshes.push(mesh);
        var m = mesh.material;
        m.transparent = true; m.opacity = base;
        o.mats.push({ m: m, base: base, em: m.emissive ? m.emissive.clone() : null });
      }
      function tissue(color, o) {
        var sc = new T.Color(color).lerp(new T.Color(0xffffff), 0.35);
        // moderate clearcoat/sheen/env: with the stage's bright environment more than this washes every organ
        // out to the same pale pink and neighbours stop being distinguishable
        return api.tissue(color, Object.assign({ transparent: true, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3, sheen: 0.1, sheenRoughness: 0.6, sheenColor: sc, envMapIntensity: 0.4 }, o || {}));
      }

      /* ---------- floor: soft contact shadow ---------- */
      var floor = new T.Mesh(new T.CircleGeometry(3.2, 48), new T.ShadowMaterial({ opacity: 0.28 }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -0.905 * K; floor.receiveShadow = true; root.add(floor);
      var spot = new T.Mesh(new T.CircleGeometry(2.2, 48), new T.MeshBasicMaterial({ map: tex, color: 0x7fe0e6, transparent: true, opacity: 0.18, depthWrite: false }));
      spot.rotation.x = -Math.PI / 2; spot.position.y = -0.9 * K + 0.01; root.add(spot);

      /* ---------- halo for the focused organ ---------- */
      var halo = new T.Sprite(new T.SpriteMaterial({ map: tex, color: 0x7ff0ff, transparent: true, opacity: 0, depthWrite: false, depthTest: false }));
      halo.renderOrder = -1; root.add(halo);
      var haloS = { s: 1 };

      /* ---------- labels ---------- */
      var NAMES = { brain: "Beyin", thyroid: "Tiroid bezi", heart: "Kalp", liver: "Karaciğer", gut: "Mide ve bağırsaklar", adrenal: "Böbreküstü bezleri", reproductive: "Rahim ve yumurtalıklar" };
      var L = {};
      // Label parts are registered by name in finish() (the meshes arrive with the GLBs or the fallback).
      Object.keys(NAMES).forEach(function (k) { L[k] = api.label(NAMES[k], new T.Vector3(), { part: NAMES[k] }); L[k].show(false); });
      var SUBN = { hypo: "Hipotalamus · hipofiz", lar: "Gırtlak (tiroid kıkırdağı)", cor: "Koroner arterler", gb: "Safra kesesi", kid: "Böbrekler", lung: "Akciğerler" };
      var sub = {};
      Object.keys(SUBN).forEach(function (k) { sub[k] = api.label(SUBN[k], new T.Vector3(), { part: SUBN[k] }); });
      Object.keys(sub).forEach(function (k) { sub[k].show(false); });
      var SUBFOR = { brain: ["hypo"], thyroid: ["lar"], heart: ["cor"], liver: ["gb"], adrenal: ["kid"], all: [] };
      var loading = api.label("3B anatomi yükleniyor…", [0, 0, 0]);

      /* ---------- real anatomy (GLB) ---------- */
      var C = {
        skin: 0xe9b49a, brain: 0xd98c92, brainDeep: 0xb3606e, hypo: 0xf08a10, pit: 0xf5b030, vent: 0x1a58cc,
        myo: 0x6a1418, art: 0xff1e1e, vein: 0x1a36a8, aorta: 0xa01828, lung: 0xe0857e,
        liver: 0x6e1c1a, gall: 0x1f7a1c, bile: 0x6aae3c, portal: 0x7a28a0, hepv: 0x1838b0,
        stom: 0x9a1838, si: 0xb04428, colon: 0x7a5a10, panc: 0xd09a20, eso: 0xc46e62,
        kid: 0x7a2222, adr: 0xe09a1e, uret: 0xd8b080, blad: 0xd8a870,
        cart: 0xdccbb4, trach: 0xa87868, thy: 0x9a1828, ut: 0xb8405a, ov: 0xd88090
      };

      function nodeMesh(scene, name) {
        var o = scene.getObjectByName(name), found = null;
        if (!o) return null;
        if (o.isMesh) return o;
        o.traverse(function (c) { if (!found && c.isMesh) found = c; });
        return found;
      }
      function use(scene, name, id, mat, base) {
        var m = nodeMesh(scene, name); if (!m) return null;
        m.material = mat; m.castShadow = true; m.receiveShadow = false;
        world.add(m); // re-parent (GLB node transforms are identity)
        reg(id, m, base == null ? 1 : base);
        return m;
      }

      function buildThyroid() {
        var g = new T.Group(), mat = tissue(C.thy, { roughness: 0.4, sheen: 0 });
        [-1, 1].forEach(function (s) {
          var geo = api.wobble(new T.SphereGeometry(1, 32, 24), 0.05, 3, s + 2);
          var lobe = new T.Mesh(geo, mat);
          lobe.scale.set(0.0105, 0.025, 0.0095); lobe.position.set(0.0175 * s, 0.618, 0.003); lobe.rotation.z = -0.18 * s; lobe.rotation.y = 0.35 * s;
          g.add(lobe);
        });
        var isth = new T.Mesh(new T.CapsuleGeometry(0.0055, 0.024, 6, 16), mat);
        isth.rotation.z = Math.PI / 2; isth.position.set(0, 0.602, 0.0135); isth.scale.set(1, 1, 0.7); g.add(isth);
        world.add(g);
        g.children.forEach(function (c) { c.castShadow = true; });
        reg("thyroid", g.children[0], 1); organs.thyroid.mats.length = 0; organs.thyroid.mats.push({ m: mat, base: 1, em: mat.emissive.clone() });
        g.children.slice(1).forEach(function (c) { organs.thyroid.meshes.push(c); });
      }
      function buildReproductive() {
        var g = new T.Group(); g.position.set(0, 0.062, -0.022); g.rotation.x = 0.55;
        var mU = tissue(C.ut, { roughness: 0.42 }), mO = tissue(C.ov, { roughness: 0.5 });
        var prof = [[0.0, -0.045], [0.008, -0.044], [0.009, -0.03], [0.012, -0.018], [0.02, -0.004], [0.025, 0.012], [0.024, 0.024], [0.016, 0.031], [0.0, 0.033]]
          .map(function (p) { return new T.Vector2(p[0], p[1]); });
        var ut = new T.Mesh(new T.LatheGeometry(prof, 40), mU); ut.scale.set(1, 1, 0.62); g.add(ut);
        var meshes = [ut];
        [-1, 1].forEach(function (s) {
          var cv = new T.CatmullRomCurve3([new T.Vector3(0.02 * s, 0.024, 0), new T.Vector3(0.04 * s, 0.034, 0.002), new T.Vector3(0.062 * s, 0.026, -0.006), new T.Vector3(0.068 * s, 0.008, -0.01), new T.Vector3(0.058 * s, -0.002, -0.004)]);
          var tb = new T.Mesh(new T.TubeGeometry(cv, 40, 0.0028, 10, false), mU); g.add(tb); meshes.push(tb);
          var fim = new T.Mesh(new T.ConeGeometry(0.0065, 0.012, 12, 1, true), mU); fim.position.copy(cv.getPoint(1)); fim.rotation.z = 2.2 * s; g.add(fim); meshes.push(fim);
          var ov = new T.Mesh(api.wobble(new T.SphereGeometry(1, 24, 18), 0.06, 4, s), mO); ov.scale.set(0.0145, 0.0095, 0.0085); ov.position.set(0.05 * s, 0.006, -0.012); g.add(ov); meshes.push(ov);
        });
        world.add(g);
        organs.reproductive = { meshes: meshes, mats: [{ m: mU, base: 1, em: mU.emissive.clone() }, { m: mO, base: 1, em: mO.emissive.clone() }] };
        meshes.forEach(function (m) { m.castShadow = true; });
      }

      var base = assetBase();
      var files = ['skin', 'brain', 'neck', 'heart', 'lungs', 'liver', 'gut', 'kidneys'];
      Promise.all(files.map(function (f) { return api.loadGLB(base + f + '.glb'); })).then(function (sc) {
        var S = {}; files.forEach(function (f, i) { S[f] = sc[i]; });
        // skin: translucent physical shell + fresnel rim
        var skinMesh = nodeMesh(S.skin, 'skin');
        if (!skinMesh) throw new Error('skin missing');
        skinMesh.material = addPelvisFade(api.phys(C.skin, { transparent: true, opacity: 0.085, depthWrite: false, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.5, side: T.FrontSide }));
        skinMesh.renderOrder = 10; skinMesh.castShadow = true; world.add(skinMesh);
        var rim = new T.Mesh(skinMesh.geometry, rimMaterial(T, 0x8fe6ff, 2.4, 0.65)); rim.renderOrder = 11; world.add(rim);
        skinMat = skinMesh.material; rimMat = rim.material; skinObjs = [skinMesh, rim];

        // brain
        var bMat = tissue(C.brain, { roughness: 0.5, sheen: 0.8 });
        use(S.brain, 'cerebrum_L', 'brain', bMat); use(S.brain, 'cerebrum_R', 'brain', bMat.clone());
        use(S.brain, 'cerebellum', 'brain', tissue(C.brainDeep));
        use(S.brain, 'brainstem', 'brain', tissue(0xd99a8f));
        use(S.brain, 'hypothalamus', 'brain', tissue(C.hypo, { emissive: 0x8a4200, emissiveIntensity: 0.55, sheen: 0 }));
        use(S.brain, 'pituitary', 'brain', tissue(C.pit, { emissive: 0x8a4a00, emissiveIntensity: 0.55, sheen: 0 }));
        use(S.brain, 'ventricles', 'brainIn', tissue(C.vent, { roughness: 0.3, sheen: 0, clearcoat: 0.3, envMapIntensity: 0.35 }), 0);
        organs.brainHypo = { meshes: organs.brain.meshes.filter(function (m) { return m.name === 'hypothalamus' || m.name === 'pituitary'; }), mats: [] };
        // neck
        use(S.neck, 'thyroid_cartilage', 'thyroidCtx', api.phys(C.cart, { roughness: 0.5, transparent: true }), 0.9);
        use(S.neck, 'hyoid', 'thyroidCtx', api.phys(0xf1e6d2, { roughness: 0.5, transparent: true }), 0.9);
        use(S.neck, 'trachea', 'thyroidCtx', tissue(C.trach), 0.9);
        use(S.gut, 'esophagus', 'gutCtx', tissue(C.eso));
        buildThyroid();
        // heart + great vessels
        // dark muscle + bright, slightly glowing coronary arteries so the vessels read on the surface
        use(S.heart, 'myocardium', 'heart', tissue(C.myo, { roughness: 0.45, clearcoat: 0.45, sheen: 0 }));
        use(S.heart, 'coronary_art', 'heart', tissue(C.art, { emissive: 0x700000, emissiveIntensity: 0.6, sheen: 0, clearcoat: 0.3 }));
        use(S.heart, 'coronary_vein', 'heart', tissue(C.vein, { sheen: 0 }));
        use(S.heart, 'aorta', 'heart', tissue(C.aorta, { sheen: 0 }));
        use(S.heart, 'pulmonary_trunk', 'heart', tissue(0x2e4ec0, { sheen: 0 }));
        use(S.heart, 'vena_cava', 'heart', tissue(C.vein));
        // lungs (context)
        var lm = tissue(C.lung, { roughness: 0.6, depthWrite: false });
        use(S.lungs, 'lung_R', 'lungs', lm, 0.3); use(S.lungs, 'lung_L', 'lungs', lm.clone(), 0.3);
        // liver
        use(S.liver, 'liver', 'liver', tissue(C.liver, { roughness: 0.32, clearcoat: 0.9 }));
        use(S.liver, 'gallbladder', 'liver', tissue(C.gall, { roughness: 0.3, sheen: 0, clearcoat: 0.3 }));
        // inner vessels: saturated, little sheen/clearcoat so portal (violet), hepatic veins (blue),
        // artery (red) and bile ducts (green) stay distinct through the see-through liver
        var VES = { sheen: 0, clearcoat: 0.2, envMapIntensity: 0.3 };
        use(S.liver, 'portal_vein', 'liverIn', tissue(C.portal, VES), 0);
        use(S.liver, 'hepatic_veins', 'liverIn', tissue(C.hepv, VES), 0);
        use(S.liver, 'hepatic_artery', 'liverIn', tissue(C.art, VES), 0);
        use(S.liver, 'bile_ducts', 'liverIn', tissue(C.bile, VES), 0);
        use(S.liver, 'ivc', 'vessels', tissue(C.vein), 0.85);
        // gut
        // distinct hue + value per segment (stomach rose, small intestine salmon, colon ochre, pancreas yellow),
        // less sheen so the coils keep their colour instead of washing out to one pale pink
        var GUT = { sheen: 0.05, envMapIntensity: 0.35, clearcoat: 0.3 };
        use(S.gut, 'stomach', 'gut', tissue(C.stom, GUT));
        use(S.gut, 'duodenum', 'gut', tissue(C.si, GUT));
        use(S.gut, 'small_intestine', 'gut', tissue(C.si, Object.assign({ roughness: 0.4 }, GUT)));
        use(S.gut, 'colon', 'gut', tissue(C.colon, Object.assign({ roughness: 0.5 }, GUT)));
        use(S.gut, 'pancreas', 'gut', tissue(C.panc, GUT));
        // kidneys + adrenals
        use(S.kidneys, 'adrenal_R', 'adrenal', tissue(C.adr, { emissive: 0x5a3a00, emissiveIntensity: 0.3 }));
        use(S.kidneys, 'adrenal_L', 'adrenal', tissue(C.adr, { emissive: 0x5a3a00, emissiveIntensity: 0.3 }));
        use(S.kidneys, 'kidney_R', 'kidney', tissue(C.kid));
        use(S.kidneys, 'kidney_L', 'kidney', tissue(C.kid));
        use(S.kidneys, 'ureters', 'kidney', tissue(C.uret), 0.9);
        use(S.kidneys, 'renal_art', 'vessels', tissue(C.art), 0.85);
        use(S.kidneys, 'abd_aorta', 'vessels', tissue(C.aorta), 0.85);
        use(S.kidneys, 'bladder', 'pelvis', tissue(C.blad), 0.9);
        buildReproductive();
        finish();
      }).catch(function (err) {
        console.warn('body: anatomy GLB failed, using procedural fallback', err);
        buildFallback();
        finish();
      });

      var skinMat = null, rimMat = null, skinObjs = [];

      /* which registry groups belong to each state */
      var GROUPS = {
        brain: ["brain", "brainIn"], thyroid: ["thyroid", "thyroidCtx"], heart: ["heart"], liver: ["liver", "liverIn"],
        gut: ["gut", "gutCtx"], adrenal: ["adrenal", "kidney"], reproductive: ["reproductive", "pelvis"]
      };
      // opacity of each group in the overview, and when focused (when different from overview)
      var FOCUS_OP = { brainIn: 0.95, liverIn: 1, lungs: 0.3 };
      var SEMI = { brain: { cerebrum: 0.32 }, liver: { liver: 0.34 } }; // see-through hero to show inner parts
      var VIEWDIR = {
        all: null, brain: [0.55, 0.25, 1], thyroid: [0.35, 0.1, 1], heart: [-0.35, 0.15, 1], liver: [-0.6, 0.2, 1],
        gut: [0.25, 0.1, 1], adrenal: [0.35, 0.25, -1], reproductive: [0.3, 0.15, 1]
      };
      var VIEWDIST = { brain: 1.9, thyroid: 1.05, heart: 1.75, liver: 2.0, gut: 3.5, adrenal: 2.4, reproductive: 1.0 };
      var views = {}, centers = {};

      function boxOf(ids) {
        var b = new T.Box3(), any = false;
        ids.forEach(function (id) { (organs[id] ? organs[id].meshes : []).forEach(function (m) { b.expandByObject(m); any = true; }); });
        return any ? b : null;
      }
      function meshesOf(id, names) {
        var o = organs[id]; if (!o) return [];
        return names ? o.meshes.filter(function (m) { return names.indexOf(m.name) >= 0; }) : o.meshes.slice();
      }
      function registerParts() {
        // toggles: only layers that hide what is behind them
        api.part("Deri", skinObjs);
        api.part("Akciğerler", meshesOf('lungs'));
        api.part(NAMES.gut, meshesOf('gut'));
        // label targets (not toggles)
        Object.keys(NAMES).forEach(function (k) { if (k !== 'gut') api.part(NAMES[k], meshesOf(k), { toggle: false }); });
        var fb = ready === 'fallback';
        api.part(SUBN.hypo, fb ? meshesOf('brain') : meshesOf('brainHypo'), { toggle: false });
        api.part(SUBN.lar, fb ? meshesOf('thyroid') : meshesOf('thyroidCtx', ['thyroid_cartilage', 'hyoid']), { toggle: false });
        api.part(SUBN.cor, fb ? meshesOf('heart') : meshesOf('heart', ['coronary_art']), { toggle: false });
        api.part(SUBN.gb, fb ? meshesOf('liver') : meshesOf('liver', ['gallbladder']), { toggle: false });
        api.part(SUBN.kid, meshesOf('kidney', fb ? null : ['kidney_R', 'kidney_L']), { toggle: false });
      }
      function finish() {
        root.updateMatrixWorld(true);
        loading.show(false);
        registerParts();
        Object.keys(GROUPS).forEach(function (id) {
          var b = boxOf([GROUPS[id][0]]); if (!b) return;
          var c = b.getCenter(new T.Vector3()), sz = b.getSize(new T.Vector3());
          centers[id] = { c: c, r: Math.max(sz.x, sz.y, sz.z) * 0.5 };
          var d = new T.Vector3().fromArray(VIEWDIR[id]).normalize();
          views[id] = { pos: c.clone().addScaledVector(d, VIEWDIST[id] * (ready === 'fallback' ? 1.6 : 1)), target: c.clone() };
          var side = { brain: 1, thyroid: -1, heart: 1, liver: -1, gut: 1, adrenal: 1, reproductive: -1 }[id];
          var dy = { gut: -0.25, adrenal: 0.05 }[id]; dy = dy == null ? sz.y * 0.25 : dy;
          L[id].target.set(c.x + side * (sz.x * 0.5 + 0.3), c.y + dy, c.z);
        });
        function anchor(h, ids, dx, dy) {
          var b = boxOf(ids); if (!b) return;
          var c = b.getCenter(new T.Vector3()), sz = b.getSize(new T.Vector3());
          h.target.set(c.x + dx * (sz.x * 0.5) + dx * 0.12, c.y + dy, c.z);
        }
        anchor(sub.hypo, ['brainHypo'], -1, -0.08);
        anchor(sub.lar, ['thyroidCtx'], 1, 0.1);
        anchor(sub.cor, ['heart'], -1, -0.12);
        // anchored on the gallbladder itself (was the far edge of the liver): a click frames part + label together
        organs.gbOnly = { meshes: ready === 'fallback' ? meshesOf('liver') : meshesOf('liver', ['gallbladder']), mats: [] };
        anchor(sub.gb, ['gbOnly'], -1, -0.12);
        anchor(sub.kid, ['kidney'], -1, -0.3);
        anchor(sub.lung, ['lungs'], 1, 0.35);
        if (!ready) ready = true;
        setState(focus, true);
        if (focus !== 'all' && views[focus]) api.moveCamera(views[focus].pos, views[focus].target, 1.4);
      }

      /* ---------- procedural fallback (simple figure) ---------- */
      function buildFallback() {
        ready = 'fallback';
        var skin = api.phys(C.skin, { transparent: true, opacity: 0.16, depthWrite: false, roughness: 0.35 });
        skinMat = skin;
        var UP = new T.Vector3(0, 1, 0), fb = new T.Group(); root.add(fb);
        function sk(geo, x, y, z) { var m = new T.Mesh(geo, skin); m.position.set(x, y, z); m.renderOrder = 5; fb.add(m); skinObjs.push(m); return m; }
        function limb(a, b, r) {
          a = new T.Vector3().fromArray(a); b = new T.Vector3().fromArray(b);
          var d = new T.Vector3().subVectors(b, a), len = d.length();
          var m = new T.Mesh(new T.CapsuleGeometry(r, len, 6, 16), skin);
          m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.renderOrder = 5; fb.add(m); skinObjs.push(m);
        }
        var head = sk(new T.SphereGeometry(0.62, 32, 24), 0, 3.48, 0); head.scale.set(0.9, 1.08, 0.95);
        var prof = new T.SplineCurve([new T.Vector2(0.02, -1.02), new T.Vector2(0.72, -0.95), new T.Vector2(0.98, -0.6), new T.Vector2(0.9, -0.05),
          new T.Vector2(0.8, 0.5), new T.Vector2(0.92, 1.1), new T.Vector2(1.06, 1.78), new T.Vector2(0.98, 2.28), new T.Vector2(0.62, 2.52),
          new T.Vector2(0.26, 2.62), new T.Vector2(0.02, 2.64)]).getPoints(40);
        sk(new T.LatheGeometry(prof, 36), 0, 0, 0).scale.z = 0.62;
        sk(new T.CylinderGeometry(0.22, 0.27, 0.55, 18, 1, true), 0, 2.78, 0);
        [1, -1].forEach(function (s) {
          limb([1.08 * s, 2.12, 0], [1.4 * s, 0.85, 0], 0.2); limb([1.4 * s, 0.85, 0], [1.55 * s, -0.38, 0.12], 0.17);
          limb([0.45 * s, -0.8, 0], [0.52 * s, -2.45, 0.05], 0.3); limb([0.52 * s, -2.45, 0.05], [0.55 * s, -3.95, 0], 0.22);
        });
        function org(id, geo, color, x, y, z, sx, sy, sz) {
          var m = new T.Mesh(geo, tissue(color)); m.position.set(x, y, z); m.scale.set(sx || 1, sy || 1, sz || 1); fb.add(m);
          reg(id, m, 1); return m;
        }
        org("brain", api.wobble(new T.SphereGeometry(0.45, 40, 28), 0.03, 14, 1), C.brain, 0, 3.56, 0, 0.9, 0.78, 1.1);
        org("thyroid", new T.SphereGeometry(0.16, 20, 14), C.thy, 0, 2.6, 0.2, 1.3, 0.8, 0.6);
        org("heart", new T.SphereGeometry(0.3, 24, 18), C.myo, 0.12, 1.38, 0.2, 1, 1.1, 0.85);
        org("lungs", new T.SphereGeometry(0.5, 24, 18), C.lung, -0.5, 1.55, -0.03, 0.72, 1.22, 0.6);
        org("lungs", new T.SphereGeometry(0.5, 24, 18), C.lung, 0.5, 1.55, -0.03, 0.72, 1.22, 0.6);
        organs.lungs.mats.forEach(function (e) { e.base = 0.3; });
        org("liver", new T.SphereGeometry(0.55, 26, 18), C.liver, -0.38, 0.74, 0.1, 1.1, 0.48, 0.62);
        org("gut", new T.TorusKnotGeometry(0.35, 0.09, 120, 12, 2, 5), C.si, 0, -0.05, 0.15, 1.1, 0.9, 0.5);
        org("adrenal", new T.ConeGeometry(0.11, 0.17, 14), C.adr, 0.42, 0.6, -0.25); org("adrenal", new T.ConeGeometry(0.11, 0.17, 14), C.adr, -0.42, 0.6, -0.25);
        org("kidney", new T.SphereGeometry(0.15, 18, 12), C.kid, 0.42, 0.3, -0.25, 0.85, 1.6, 0.8); org("kidney", new T.SphereGeometry(0.15, 18, 12), C.kid, -0.42, 0.3, -0.25, 0.85, 1.6, 0.8);
        org("reproductive", new T.SphereGeometry(0.19, 20, 16), C.ut, 0, -0.55, 0.06, 1.1, 1.15, 0.7);
      }

      /* ---------- state ---------- */
      function groupOf(id) {
        for (var k in GROUPS) if (GROUPS[k].indexOf(id) >= 0) return k;
        return null;
      }
      function setState(id, instant) {
        if (!VIEWDIR.hasOwnProperty(id)) id = "all";
        focus = id;
        if (!ready) return;
        var all = id === "all", sec = instant ? 0.01 : 0.9;
        Object.keys(organs).forEach(function (k) {
          var o = organs[k], g = groupOf(k), on = all || g === id;
          o.mats.forEach(function (e, i) {
            var op;
            if (all) op = e.base;
            else if (on) {
              op = FOCUS_OP[k] != null ? FOCUS_OP[k] : 1;
              var semi = SEMI[id];
              if (semi) { var nm = o.meshes[i] && o.meshes[i].name || ''; for (var key in semi) if (nm.indexOf(key) === 0) op = semi[key]; }
            } else op = k === 'lungs' ? 0.05 : 0.08;
            api.tween(e.m, "opacity", op, sec);
            e.m.depthWrite = op > 0.6;
          });
        });
        if (skinMat) api.tween(skinMat, "opacity", all ? 0.085 : 0.045, sec);
        if (rimMat) api.tween(rimMat.uniforms.o, "value", all ? 0.55 : 0.35, sec);
        Object.keys(L).forEach(function (k) { L[k].show(all || k === id); L[k].el.classList.toggle("big", !all && k === id); });
        Object.keys(sub).forEach(function (k) { sub[k].show((SUBFOR[id] || []).indexOf(k) >= 0); });
        if (!all && centers[id]) {
          halo.position.copy(centers[id].c);
          haloS.s = centers[id].r * 3.2 + 0.4;
          api.tween(halo.material, "opacity", 0.22, sec);
        } else api.tween(halo.material, "opacity", 0, 0.5);
        if (!instant) {
          var v = all ? { pos: FM_SCENES.body.camera.pos, target: FM_SCENES.body.camera.target } : views[id];
          if (v) api.moveCamera(v.pos, v.target, 1.4);
        }
      }

      /* ---------- motion ---------- */
      var PULSE = new T.Color(0x3a1810);
      api.onFrame(function (t) {
        if (!ready) return;
        var beat = Math.pow(Math.max(0, Math.sin(t * 6.3)), 8);
        if (organs.heart) organs.heart.mats.forEach(function (e, i) { if (i === 0 && e.m.emissive) { e.m.emissive.setHex(0x8a0010); e.m.emissiveIntensity = 0.05 + beat * (focus === 'heart' ? 0.5 : 0.25); } });
        var breathe = 1 + Math.sin(t * 1.3) * 0.012;
        if (organs.lungs) organs.lungs.meshes.forEach(function (m) { m.scale.set(breathe, 1 + (breathe - 1) * 1.5, breathe); });
        halo.scale.setScalar(haloS.s * (1 + Math.sin(t * 2.2) * 0.05));
        // focused organ: soft breathing glow so it reads as "selected"
        if (focus !== 'all' && GROUPS[focus]) {
          var pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
          var o = organs[GROUPS[focus][0]];
          if (o) o.mats.forEach(function (e) { if (e.em && e.m.emissive && !(focus === 'heart')) { e.m.emissive.copy(e.em).lerp(PULSE, pulse * 0.6); } });
        }
      });

      return { setState: function (id) { setState(id, false); }, root: root };
    }
  };
})();
