/* Scene: microbiome — immersive view inside the colon lumen: haustral folds, two-layer mucus, a rich
   community of detailed bacteria, plant fibres being fermented into short-chain fatty acids (bütirat). */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function canvasTex(T, w, h, paint) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    paint(c.getContext('2d'), w, h);
    var t = new T.CanvasTexture(c); if (T.sRGBEncoding) t.encoding = T.sRGBEncoding; t.anisotropy = 4;
    t.wrapS = t.wrapT = T.RepeatWrapping; return t;
  }
  function merge(T, list) {
    var n = 0, gs = list.map(function (g) { g = g.index ? g.toNonIndexed() : g; if (!g.attributes.normal) g.computeVertexNormals(); n += g.attributes.position.count; return g; });
    var hasUv = gs.every(function (g) { return !!g.attributes.uv; });
    var pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = hasUv ? new Float32Array(n * 2) : null, o = 0;
    gs.forEach(function (g) {
      pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
      if (uv) uv.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count;
    });
    var r = new T.BufferGeometry();
    r.setAttribute('position', new T.BufferAttribute(pos, 3)); r.setAttribute('normal', new T.BufferAttribute(nor, 3));
    if (uv) r.setAttribute('uv', new T.BufferAttribute(uv, 2));
    return r;
  }

  FM_SCENES.microbiome = {
    title: "Bağırsak mikrobiyomu",
    states: [
      { id: "diverse", label: "Çeşitli ve dengeli", info: "Kalın bağırsağın içindesiniz. Duvarı iki katlı bir mukus örter: iç katman yoğundur ve bakterileri epitelden uzak tutar, dış gevşek katmanda ise bakteriler yaşar. Çubuklar, kok zincirleri, sarmallar, virgül biçimli vibriolar ve Y şeklindeki bifidobakteriler bir arada; hiçbiri baskın değil. Bakteriler bitkisel lifleri fermente ederek kısa zincirli yağ asitleri (KZYA) üretir; bunların en önemlisi bütirat (turuncu parıltılar) kolon hücrelerinin ana yakıtıdır ve duvar tarafından emilir." },
      { id: "dysbiosis", label: "Disbiyoz", info: "Antibiyotikler, lifsiz ve aşırı işlenmiş beslenme, kronik stres veya enfeksiyon sonrası çeşitlilik çöker ve tek bir grup (burada kırmızı, kamçılı çubuklar) aşırı çoğalır. Lif ve bütirat üretimi azalır, mukus incelir ve bakteriler duvara yaklaşır; duvarda iltihap kızarıklığı başlar. Disbiyoz şişkinlik, bariyer zayıflığı ve düşük dereceli iltihapla ilişkilidir; neden mi sonuç mu olduğu her hastalıkta net değildir." }
    ],
    camera: { pos: [0.7, 0.5, 5.6], target: [0, -0.15, 0] },
    autoRotate: false,
    bg: ['#3d1e28', '#12070b'],
    bloom: { strength: 0.55, radius: 0.55, threshold: 0.85 },

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D(), col = new T.Color();
      var rand = rng(11);
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      function rr(a, b) { return a + rand() * (b - a); }
      var ZMIN = -15, ZMAX = 1.6, ZL = ZMAX - ZMIN;

      /* ================= fog + endoscope light ================= */
      var fogCol = new T.Color(0x2b131b);
      api.scene.fog = new T.FogExp2(fogCol.getHex(), 0.075);
      var lamp = new T.PointLight(0xffe2d4, 0.8, 22, 1.6); lamp.position.set(0.5, 1.2, 5); root.add(lamp);
      var fill = new T.PointLight(0xff9a80, 0.6, 18, 2); fill.position.set(0, -2, -4); root.add(fill);

      /* ================= colon wall with haustral folds ================= */
      var RW = 5.2;
      function rWall(y) { var f = Math.cos(y * Math.PI * 2 / 4.6); return RW - 0.95 * Math.pow(Math.max(0, f), 6) + 0.08 * Math.sin(y * 3.1); }
      var prof = [];
      for (var i = 0; i <= (low ? 130 : 220); i++) { var y = -16 + 26 * i / (low ? 130 : 220); prof.push(new T.Vector2(rWall(y), y)); }
      var cryptTex = canvasTex(T, 512, 512, function (g, w, h) {
        g.fillStyle = '#c86a66'; g.fillRect(0, 0, w, h);
        for (var k = 0; k < 40; k++) {   // faint submucosal vessels
          g.strokeStyle = 'rgba(150,20,40,' + rr(0.15, 0.35) + ')'; g.lineWidth = rr(1, 3);
          var x = rand() * w, yy = rand() * h; g.beginPath(); g.moveTo(x, yy);
          for (var s = 0; s < 6; s++) { x += rr(-40, 40); yy += rr(-40, 40); g.lineTo(x, yy); } g.stroke();
        }
        var cs = 26;
        for (var yy2 = 0; yy2 < h + cs; yy2 += cs * 0.87) for (var xx = 0; xx < w + cs; xx += cs) {
          var ox = xx + ((Math.round(yy2 / (cs * 0.87)) % 2) * cs / 2) + rr(-2, 2), oy = yy2 + rr(-2, 2);
          var gr = g.createRadialGradient(ox, oy, 1, ox, oy, 11);
          gr.addColorStop(0, 'rgba(70,10,25,0.85)'); gr.addColorStop(0.45, 'rgba(120,30,45,0.6)'); gr.addColorStop(0.75, 'rgba(250,200,200,0.45)'); gr.addColorStop(1, 'rgba(250,200,200,0)');
          g.fillStyle = gr; g.beginPath(); g.arc(ox, oy, 11, 0, Math.PI * 2); g.fill();
        }
      });
      cryptTex.repeat.set(10, 24);
      var wallMat = api.tissue(0xffffff, { map: cryptTex, bumpMap: cryptTex, bumpScale: 1.4, roughness: 0.42, clearcoat: 0.9, clearcoatRoughness: 0.2, side: T.BackSide, emissive: 0xff1a10, emissiveIntensity: 0, sheen: 0.4 });
      var wall = new T.Mesh(new T.LatheGeometry(prof, low ? 36 : 56), wallMat);
      wall.rotation.x = Math.PI / 2; root.add(wall);

      /* two-layer mucus: dense inner (bacteria-free) and loose outer layer */
      var innerMat = new T.MeshStandardMaterial({ color: 0x9fe0d2, emissive: 0x2a8a7a, emissiveIntensity: 0.4, transparent: true, opacity: 0.26, roughness: 0.2, side: T.BackSide, depthWrite: false });
      var outerMat = new T.MeshStandardMaterial({ color: 0xb8ece2, emissive: 0x2a6a60, emissiveIntensity: 0.4, transparent: true, opacity: 0.08, roughness: 0.3, side: T.DoubleSide, depthWrite: false });
      var muIn = new T.Mesh(new T.LatheGeometry(prof.map(function (p) { return new T.Vector2(p.x - 0.32, p.y); }), low ? 30 : 40), innerMat);
      var muOut = new T.Mesh(api.wobble(new T.LatheGeometry(prof.map(function (p) { return new T.Vector2(p.x - 0.85, p.y); }), low ? 30 : 40), 0.12, 0.9, 4), outerMat);
      muIn.rotation.x = muOut.rotation.x = Math.PI / 2; root.add(muIn); root.add(muOut);
      // mucin strands drifting in the outer layer
      var strandGeos = [];
      for (i = 0; i < (low ? 10 : 24); i++) {
        var a0 = rand() * Math.PI * 2, z0 = rr(-12, 4), pts = [];
        for (var q = 0; q < 6; q++) { var a = a0 + q * 0.12, rr2 = rr(3.7, 4.3); pts.push(V(Math.cos(a) * rr2, Math.sin(a) * rr2, z0 + q * 0.5 + rr(-0.2, 0.2))); }
        strandGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 30, 0.025, 5, false));
      }
      var strands = new T.Mesh(merge(T, strandGeos), new T.MeshStandardMaterial({ color: 0xcff5ec, emissive: 0x3a8a7a, emissiveIntensity: 0.35, transparent: true, opacity: 0.45, depthWrite: false }));
      root.add(strands);

      /* ================= bacterial morphologies ================= */
      function wavy(p0, dir, len, amp, seg) {      // a flagellum: sinusoidal trailing filament
        var pts = [], side = V(0, 0, 1); if (Math.abs(dir.z) > 0.9) side.set(1, 0, 0);
        var n1 = V().crossVectors(dir, side).normalize(), n2 = V().crossVectors(dir, n1);
        for (var k = 0; k <= seg; k++) { var u = k / seg, ph = u * Math.PI * 4; pts.push(p0.clone().addScaledVector(dir, u * len).addScaledVector(n1, Math.sin(ph) * amp * Math.min(1, u * 4)).addScaledVector(n2, Math.cos(ph) * amp * 0.5 * Math.min(1, u * 4))); }
        return new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg * 2, 0.011, 3, false);
      }
      function peritrich(r, half, n, len) {        // flagella distributed around a rod
        var gs = [];
        for (var k = 0; k < n; k++) {
          var a = k / n * Math.PI * 2 + rand(), yy = rr(-half, half), p0 = V(Math.cos(a) * r * 0.95, yy, Math.sin(a) * r * 0.95);
          var dir = V(Math.cos(a) * 0.55, -0.8, Math.sin(a) * 0.55).normalize();
          gs.push(wavy(p0, dir, len, 0.05, 10));
        }
        return merge(T, gs);
      }
      function arcTube(R, ang, r, segs) {
        var pts = []; for (var k = 0; k <= 12; k++) { var a = -ang / 2 + ang * k / 12; pts.push(V(Math.sin(a) * R, Math.cos(a) * R - R, 0)); }
        var c = new T.CatmullRomCurve3(pts), g = new T.TubeGeometry(c, segs, r, 12, false);
        var e0 = new T.SphereGeometry(r, 12, 8), e1 = new T.SphereGeometry(r, 12, 8);
        e0.translate(pts[0].x, pts[0].y, 0); e1.translate(pts[12].x, pts[12].y, 0);
        return { g: merge(T, [g, e0, e1]), end: pts[12], dir: c.getTangent(1) };
      }
      function helix(turns, R, len, r) {
        var pts = []; for (var k = 0; k <= 80; k++) { var u = k / 80, a = u * turns * Math.PI * 2; pts.push(V(Math.cos(a) * R, (u - 0.5) * len, Math.sin(a) * R)); }
        var g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 120, r, 8, false);
        var e0 = new T.SphereGeometry(r, 8, 6), e1 = new T.SphereGeometry(r, 8, 6);
        e0.translate(pts[0].x, pts[0].y, pts[0].z); e1.translate(pts[80].x, pts[80].y, pts[80].z);
        return merge(T, [g, e0, e1]);
      }
      function cocciChain(n, r) {
        var gs = []; for (var k = 0; k < n; k++) { var s = new T.SphereGeometry(r, 16, 12); s.scale(1, 0.9, 1); s.translate(Math.sin(k * 1.3) * 0.03, (k - (n - 1) / 2) * r * 1.78, 0); gs.push(s); }
        return merge(T, gs);
      }
      function bifido() {
        var stem = new T.CapsuleGeometry(0.075, 0.42, 6, 12); stem.translate(0, -0.2, 0);
        var arms = [-1, 1].map(function (sd) { var c = new T.CapsuleGeometry(0.07, 0.32, 6, 12); c.translate(0, 0.16, 0); c.rotateZ(sd * 0.62); c.translate(0, 0.05, 0); return c; });
        var knobs = [V(-0.27, 0.36, 0), V(0.27, 0.36, 0), V(0, -0.5, 0)].map(function (p) { var s = new T.SphereGeometry(0.095, 12, 8); s.translate(p.x, p.y, p.z); return s; });
        return merge(T, [stem].concat(arms, knobs));
      }
      var vib = arcTube(0.38, 1.5, 0.085, 24);
      var vibFlag = wavy(vib.end.clone(), vib.dir.clone().normalize(), 0.9, 0.06, 14);
      var faecali = arcTube(1.6, 0.42, 0.085, 20);
      var seg = low ? 8 : 12;

      var TYPES = [
        { key: 'bact', name: "Bacteroides (çubuk)", color: 0x22a878, geo: new T.CapsuleGeometry(0.13, 0.36, 6, seg), div: 22, dys: 6 },
        { key: 'rose', name: "Kamçılı çubuk (Roseburia)", color: 0x2f7fe0, geo: new T.CapsuleGeometry(0.1, 0.42, 6, seg), flag: peritrich(0.1, 0.2, low ? 4 : 7, 0.75), div: 14, dys: 2 },
        { key: 'faec', name: "Faecalibacterium (bütirat üretir)", color: 0xe8960f, geo: faecali.g, div: 14, dys: 1 },
        { key: 'cocc', name: "Kok zinciri", color: 0x7a52d8, geo: cocciChain(5, 0.11), div: 12, dys: 3 },
        { key: 'spir', name: "Sarmal bakteri", color: 0xe85a3a, geo: helix(3.5, 0.13, 1.1, 0.045), div: 9, dys: 1 },
        { key: 'vib', name: "Vibrio (virgül)", color: 0xd8408a, geo: vib.g, flag: vibFlag, div: 9, dys: 2 },
        { key: 'bifi', name: "Bifidobakteri (Y şekli)", color: 0x86c21e, geo: bifido(), div: 13, dys: 1 },
        { key: 'akk', name: "Akkermansia (mukus dostu)", color: 0x2cb8d8, geo: new T.SphereGeometry(0.14, 16, 12).scale(1, 1.3, 1), div: 14, dys: 2, wall: true },
        { key: 'prot', name: "Baskın tür (aşırı çoğalma)", color: 0xd8301e, geo: new T.CapsuleGeometry(0.1, 0.3, 4, 10), flag: peritrich(0.1, 0.15, 4, 0.6), div: 3, dys: 85 }
      ];
      var flagMat = new T.MeshStandardMaterial({ color: 0xcbb8a8, roughness: 0.6, transparent: true, opacity: 0.75 });
      var shows = [];   // showcase specimens placed right in front of the camera
      var SHOW = { bact: V(-1.6, 0.9, 1.6), rose: V(1.5, 1.05, 1.2), faec: V(0.2, -1.35, 1.0), cocc: V(-2.3, -0.7, 0.6), spir: V(2.4, -0.4, 0.2), vib: V(-0.6, 0.2, 2.6), bifi: V(1.7, -0.7, 1.2), akk: V(-3.2, 1.9, -0.5), prot: V(0.3, 0.55, 2.9) };
      TYPES.forEach(function (ty, k) {
        var MAX = Math.max(ty.div, ty.dys);
        if (low) MAX = Math.ceil(MAX * 0.5);
        ty.max = MAX;
        // deeper diffuse + less env/clearcoat glare: the bacteria were reading as pastel against the pink wall
        ty.mat = api.phys(new T.Color(ty.color).multiplyScalar(0.7), { roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.1, envMapIntensity: 0.3, sheen: 0, sheenColor: new T.Color(ty.color).lerp(new T.Color(0xffffff), 0.4), sheenRoughness: 0.5, emissive: ty.color, emissiveIntensity: 0.12 });
        ty.mesh = new T.InstancedMesh(ty.geo, ty.mat, MAX); ty.mesh.frustumCulled = false; root.add(ty.mesh);
        if (ty.flag) { ty.fmesh = new T.InstancedMesh(ty.flag, flagMat, MAX); ty.fmesh.frustumCulled = false; root.add(ty.fmesh); }
        // the showcase specimen (instance 0) is drawn as its own mesh so its label can zoom to and highlight just it
        ty.smesh = new T.Mesh(ty.geo, ty.mat); root.add(ty.smesh); ty.spart = [ty.smesh];
        if (ty.flag) { ty.sflag = new T.Mesh(ty.flag, flagMat); root.add(ty.sflag); ty.spart.push(ty.sflag); }
        ty.data = [];
        for (var i = 0; i < MAX; i++) {
          var a = rand() * Math.PI * 2, rho = ty.wall ? rr(3.4, 3.9) : Math.sqrt(rand()) * 3.5;
          var d = { a: a, rho: rho, z: rr(ZMIN, ZMAX), sp: rr(0.12, 0.3), ph: rand() * 6, rot: V(rand() * 6, rand() * 6, rand() * 6), spin: rr(0.2, 0.7) * (rand() < 0.5 ? -1 : 1), s: 0, tgt: 0, sc: rr(0.85, 1.15), show: i === 0 };
          ty.data.push(d);
        }
        ty.data[0].pos = SHOW[ty.key];
        ty.anchor = V(); ty.label = api.label(ty.name, ty.anchor, { cls: ty.key === 'prot' ? 'warn' : undefined, part: ty.spart });
        shows.push(ty);
      });

      /* ================= plant fibres + SCFA (bütirat) ================= */
      var NFib = low ? 6 : 12, fibGeos = [], fibers = [];
      for (i = 0; i < NFib; i++) {
        var c0 = V(rr(-2.8, 2.8), rr(-2.4, 2.4), rr(-11, 3)), pts2 = [], dir = V(rr(-1, 1), rr(-0.5, 0.5), rr(-1, 1)).normalize(), len = rr(2.2, 4);
        for (q = 0; q <= 8; q++) pts2.push(c0.clone().addScaledVector(dir, (q / 8 - 0.5) * len).add(V(Math.sin(q * 1.3 + i) * 0.25, Math.cos(q * 0.9 + i) * 0.25, Math.sin(q * 0.7) * 0.2)));
        var curve = new T.CatmullRomCurve3(pts2);
        var tg = new T.TubeGeometry(curve, 48, rr(0.07, 0.12), 8, false);
        api.wobble(tg, 0.025, 9, i);
        fibGeos.push(tg); fibers.push(curve);
      }
      fibers[0] = new T.CatmullRomCurve3([V(-1.5, -1.9, 1.2), V(-0.5, -1.6, 1.6), V(0.6, -1.95, 1.9), V(1.6, -1.6, 1.4), V(2.4, -1.85, 0.8)]);
      fibGeos[0] = api.wobble(new T.TubeGeometry(fibers[0], 64, 0.11, 10, false), 0.025, 9, 3);
      var fibMat = api.phys(0xa9ad5c, { roughness: 0.6, clearcoat: 0.3, envMapIntensity: 0.6, transmission: low ? 0 : 0.15, thickness: 0.3 });
      var fib0 = new T.Mesh(fibGeos.shift(), fibMat); root.add(fib0);   // the fibre in front of the camera (label target)
      var fibMesh = new T.Mesh(merge(T, fibGeos), fibMat); root.add(fibMesh);

      var NS = low ? 70 : 200, scfa = new T.InstancedMesh(new T.SphereGeometry(0.05, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false }), NS);
      var sData = [], tmpV = V();
      for (i = 0; i < NS; i++) {
        var fi = i % NFib, u = rand();
        fibers[fi].getPointAt(u, tmpV);
        var ang = Math.atan2(tmpV.y, tmpV.x) + rr(-0.6, 0.6);
        sData.push({ p0: tmpV.clone(), ang: ang, off: rand(), sp: rr(0.08, 0.16), act: 1 });
        scfa.setColorAt(i, col.set(i % 5 === 0 ? 0xbff06a : 0xffa62a));
      }
      scfa.frustumCulled = false; root.add(scfa);

      /* ================= parts + labels ================= */
      // The mucus is a 26-unit tube: a label pointing at it would zoom out of the colon. An invisible patch of the
      // mucus layer next to the label gives the zoom/highlight a local target (profile reversed so it faces inward).
      var LM = V(-3.6, -2.6, -1.5), phM = Math.atan2(LM.x, -LM.y);
      var patchProf = prof.filter(function (p) { return p.y > -4.2 && p.y < 1.2; }).map(function (p) { return new T.Vector2(p.x - 0.6, p.y); }).reverse();
      var mucPatch = new T.Mesh(new T.LatheGeometry(patchProf, 16, phM - 0.55, 1.1), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
      mucPatch.rotation.x = Math.PI / 2; root.add(mucPatch);
      var crowd = [];
      TYPES.forEach(function (ty) { crowd.push(ty.mesh); if (ty.fmesh) crowd.push(ty.fmesh); });
      api.part("Mukus tabakası", [muIn, muOut, strands, mucPatch]);
      api.part("Arka plandaki bakteriler", crowd);
      api.part("Lifler ve bütirat", [fibMesh, fib0, scfa]);
      var lblMucus = api.label("Mukus tabakası", LM, { part: [mucPatch] });
      var lblFiber = api.label("Lif → bütirat (KZYA)", V(1.6, -1.55, 1.4), { cls: 'good', part: [fib0] });
      var lblDiv = api.label("Çeşitlilik: yüksek", V(0, 2.4, 0.5), { cls: 'good', part: TYPES.map(function (ty) { return ty.smesh; }) });

      /* ================= animation ================= */
      var fx = { inflam: 0, muc: 1, fiber: 1, dys: 0 }, Z0 = new T.Matrix4().makeScale(0, 0, 0);
      var bob = V();
      api.onFrame(function (t, dt) {
        var blend = api.reduced ? 1 : Math.min(1, dt * 2.2);
        for (var k = 0; k < TYPES.length; k++) {
          var ty = TYPES[k];
          for (var i = 0; i < ty.max; i++) {
            var d = ty.data[i];
            d.s += (d.tgt - d.s) * blend;
            if (d.show) {
              bob.copy(d.pos); bob.x += Math.sin(t * 0.5 + k) * 0.12; bob.y += Math.cos(t * 0.6 + k * 2) * 0.1;
              dm.position.copy(bob);
              dm.rotation.set(0.6 + Math.sin(t * 0.4 + k) * 0.4, t * 0.35 + k, 0.9 + Math.cos(t * 0.3 + k) * 0.3);
              ty.anchor.copy(bob).y += 0.55;
              var ss = d.s < 0.01 ? 0.0001 : d.s * d.sc;
              ty.smesh.position.copy(bob); ty.smesh.rotation.copy(dm.rotation); ty.smesh.scale.setScalar(ss); ty.smesh.visible = d.s >= 0.01;
              if (ty.sflag) { ty.sflag.position.copy(bob); ty.sflag.rotation.copy(dm.rotation); ty.sflag.scale.setScalar(ss); ty.sflag.visible = ty.smesh.visible; }
              ty.mesh.setMatrixAt(i, Z0); if (ty.fmesh) ty.fmesh.setMatrixAt(i, Z0);
              continue;
            } else {
              var z = ((d.z + t * d.sp - ZMIN) % ZL + ZL) % ZL + ZMIN;
              var rho = d.rho + (ty.key === 'prot' ? fx.dys * 0.7 * Math.min(1, d.rho / 3) : 0);
              var a = d.a + Math.sin(t * 0.3 + d.ph) * 0.06;
              dm.position.set(Math.cos(a) * rho, Math.sin(a) * rho + Math.sin(t * 1.1 + d.ph) * 0.08, z);
              dm.rotation.set(d.rot.x + t * d.spin, d.rot.y + Math.sin(t + d.ph) * 0.5, d.rot.z + t * d.spin * 0.6);
            }
            dm.scale.setScalar(d.s < 0.01 ? 0.0001 : d.s * d.sc);
            dm.updateMatrix(); ty.mesh.setMatrixAt(i, dm.matrix);
            if (ty.fmesh) ty.fmesh.setMatrixAt(i, dm.matrix);
          }
          ty.mesh.instanceMatrix.needsUpdate = true;
          if (ty.fmesh) ty.fmesh.instanceMatrix.needsUpdate = true;
        }
        // short-chain fatty acids: released along fibres, drift outward and are taken up by the wall
        for (var j = 0; j < NS; j++) {
          var sd = sData[j], u = (sd.off + t * sd.sp) % 1;
          var r0 = Math.hypot(sd.p0.x, sd.p0.y), r1 = 4.35, rr3 = r0 + (r1 - r0) * u;
          var aa = sd.ang + Math.sin(u * 6 + j) * 0.05;
          dm.position.set(Math.cos(aa) * rr3, Math.sin(aa) * rr3, sd.p0.z + Math.sin(u * 9 + j) * 0.15);
          var on = (j / NS) < fx.fiber * 0.95 + 0.05 ? 1 : 0;
          dm.scale.setScalar(on * Math.min(1, u * 8, (1 - u) * 5) + 0.0001); dm.rotation.set(0, 0, 0);
          dm.updateMatrix(); scfa.setMatrixAt(j, dm.matrix);
        }
        scfa.instanceMatrix.needsUpdate = true;
        wallMat.emissiveIntensity = fx.inflam * (0.16 + 0.07 * Math.sin(t * 1.6));
        fibMesh.scale.setScalar(0.25 + 0.75 * fx.fiber); fib0.scale.copy(fibMesh.scale);
        fibMesh.position.set(0, 0, 0);
      });

      function setState(id) {
        var dys = id === "dysbiosis";
        TYPES.forEach(function (ty) {
          var n = Math.min(ty.max, low ? Math.ceil((dys ? ty.dys : ty.div) * 0.5) : (dys ? ty.dys : ty.div));
          ty.data.forEach(function (d, i) { d.tgt = i < n ? 1 : 0; });
          if (ty.key !== 'prot') ty.data[0].tgt = dys ? 0 : 1;
          ty.label.show(dys ? ty.key === 'prot' : ['rose', 'cocc', 'spir', 'vib', 'bifi'].indexOf(ty.key) >= 0);
        });
        TYPES[8].data[0].tgt = dys ? 1 : 0;
        api.tween(fx, 'dys', dys ? 1 : 0, 2);
        api.tween(fx, 'inflam', dys ? 1 : 0, 2);
        api.tween(fx, 'fiber', dys ? 0.15 : 1, 2);
        api.tween(innerMat, 'opacity', dys ? 0.08 : 0.26, 1.8);
        api.tween(outerMat, 'opacity', dys ? 0.03 : 0.08, 1.8);
        api.tween(strands.material, 'opacity', dys ? 0.12 : 0.45, 1.8);
        api.lerpColor(wallMat, dys ? 0xff9a90 : 0xffffff, 1.6);
        var fc = dys ? 0x3a1216 : 0x2b131b; api.scene.fog.color.set(fc);
        api.lerpColor(lamp, dys ? 0xffc0b0 : 0xffe2d4, 1.5);
        lblDiv.setText(dys ? "Çeşitlilik çöktü" : "Çeşitlilik: yüksek");
        lblDiv.el.classList.toggle('warn', dys); lblDiv.el.classList.toggle('good', !dys);
        lblMucus.setText(dys ? "İncelmiş mukus" : "Mukus tabakası");
        lblFiber.setText(dys ? "Az lif, az bütirat" : "Lif → bütirat (KZYA)");
        lblFiber.el.classList.toggle('warn', dys); lblFiber.el.classList.toggle('good', !dys);
        api.moveCamera(dys ? [-0.4, 0.9, 6.1] : [0.7, 0.5, 5.6], [0, -0.15, 0], 1.5);
      }
      setState('diverse');
      TYPES.forEach(function (ty) { ty.data.forEach(function (d) { d.s = d.tgt; }); });
      return { setState: setState };
    }
  };
})();
