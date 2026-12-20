/* Bağışıklık ve inflamasyon: kesilmiş bir kan damarı (endotel, bikonkav alyuvarlar, trombositler) ve yanındaki doku.
   Akut: yara + bakteri → nötrofiller yuvarlanır, yapışır, damardan çıkar (diapedez) → makrofajlar yutar → çözülme (döngü).
   Kronik: yaygın, düşük dereceli kızarıklık, her yerde sitokinler, ayrılmayan makrofajlar. */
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
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ss(a, b, x) { x = clamp01((x - a) / (b - a)); return x * x * (3 - 2 * x); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  FM_SCENES.immune = {
    title: 'Bağışıklık: akut ve kronik inflamasyon',
    states: [
      { id: 'acute', label: 'Akut inflamasyon',
        info: 'Bir yaralanmada bakteriler dokuya girer. Hasarlı hücreler ve makrofajlar alarm sinyalleri (sitokinler) salar; damar genişler ve endotel “yapışkan” hale gelir. Nötrofiller damar duvarı boyunca yuvarlanır, yapışır ve endotel hücrelerinin arasından sıkışarak dokuya çıkar (diapedez). Makrofajlar bakterileri yutar (fagositoz). İş bitince inflamasyon kendiliğinden söner: bu hızlı, lokal ve geçici yanıt iyileşmenin gereğidir. Animasyon bu döngüyü tekrar tekrar gösterir.' },
      { id: 'chronic', label: 'Kronik inflamasyon',
        info: 'Belirgin bir yara ya da mikrop yok; ama doku geneline yayılmış düşük dereceli bir kızarıklık ve her yerde sitokin sinyalleri var. Makrofajlar bölgeden ayrılmıyor, nötrofiller ara ara damardan çıkıyor ve olay hiç “çözülmüyor”. Bu sessiz, yaygın inflamasyon; obezite, insülin direnci, damar sertliği gibi pek çok kronik durumun ortak zemini olarak kabul edilir. Uyku, hareket, beslenme ve stres yönetimi bu zemini etkileyebilir.' }
    ],
    camera: { pos: [2.6, 5.4, 10.2], target: [0.6, 1.1, 1.0] },
    bg: ['#2f2633', '#0d0a10'],
    bloom: { strength: 0.5, radius: 0.5, threshold: 0.86 },

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D(), col = new T.Color();
      var rand = rng(21);
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      function rr(a, b) { return a + rand() * (b - a); }
      var VY = 2.05, RV = 1.25, VL = 14, TY = 0.5;          // vessel axis height, radius, length; tissue surface height
      var WOUND = V(1.7, TY, 3.3);
      var EXIT = -1.05;                                    // wall angle (rad) where neutrophils leave: front-bottom
      var tmp = V(), tmp2 = V();

      /* ================= tissue ================= */
      var tisTex = canvasTex(T, 512, 512, function (g, w, h) {
        g.fillStyle = '#c4706c'; g.fillRect(0, 0, w, h);
        for (var k = 0; k < 260; k++) {
          g.strokeStyle = 'rgba(' + (rand() < 0.5 ? '250,215,205' : '170,80,85') + ',' + rr(0.2, 0.45) + ')'; g.lineWidth = rr(1, 3);
          var x = rand() * w, y = rand() * h, a = rr(-0.5, 0.5); g.beginPath(); g.moveTo(x, y);
          for (var s = 0; s < 8; s++) { x += Math.cos(a) * 12; y += Math.sin(a) * 12 + Math.sin(s + k) * 3; g.lineTo(x, y); } g.stroke();
        }
        for (k = 0; k < 140; k++) { g.fillStyle = 'rgba(110,60,140,0.55)'; g.beginPath(); g.ellipse(rand() * w, rand() * h, rr(2, 4), rr(1, 2), rr(0, 3), 0, Math.PI * 2); g.fill(); }
      });
      tisTex.repeat.set(3, 2);
      var tisMat = api.tissue(0xffffff, { map: tisTex, bumpMap: tisTex, bumpScale: 1.2, roughness: 0.7, sheen: 0.15, clearcoat: 0.25, clearcoatRoughness: 0.65, envMapIntensity: 0.45, emissive: 0xff1a10, emissiveIntensity: 0 });
      var tg = new T.PlaneGeometry(26, 16, low ? 60 : 120, low ? 40 : 80); tg.rotateX(-Math.PI / 2);
      api.wobble(tg, 0.09, 1.3, 2);
      var tissue = new T.Mesh(tg, tisMat); tissue.position.set(0, TY, 1.8); root.add(tissue); api.shadow(tissue, false, true);
      // slab sides (cut tissue block)
      var sideMat = api.tissue(0xa84c54, { roughness: 0.6, sheen: 0.2 });
      var slab = new T.Mesh(new T.BoxGeometry(25.6, 1.6, 15.6), [sideMat, sideMat, sideMat, sideMat, sideMat, sideMat]);
      slab.position.set(0, TY - 1.0, 1.8); root.add(slab);
      // collagen fibres + fibroblasts lying on the tissue
      var fibGeos = [];
      for (var i = 0; i < (low ? 25 : 60); i++) {
        var p0 = V(rr(-8.5, 8.5), TY + 0.06, rr(-3.5, 7.2)), a0 = rr(0, Math.PI), pts = [];
        for (var q = 0; q < 6; q++) pts.push(V(p0.x + Math.cos(a0) * q * 0.5, TY + 0.06 + Math.sin(q * 1.7 + i) * 0.03, p0.z + Math.sin(a0) * q * 0.5 + Math.sin(q + i) * 0.12));
        fibGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 20, rr(0.018, 0.032), 5, false));
      }
      var fibMesh = new T.Mesh(merge(T, fibGeos), api.tissue(0xa86a62, { roughness: 0.8, sheen: 0, clearcoat: 0, envMapIntensity: 0.4 })); root.add(fibMesh);
      var NFb = low ? 14 : 30, fibro = new T.InstancedMesh(api.wobble(new T.SphereGeometry(1, 14, 10), 0.08, 3, 1), api.tissue(0x9a5a80, { roughness: 0.7, sheen: 0, clearcoat: 0.1, envMapIntensity: 0.4 }), NFb);
      for (i = 0; i < NFb; i++) { dm.position.set(rr(-8, 8), TY + 0.07, rr(-3, 7)); dm.rotation.set(0, rr(0, 3), 0); dm.scale.set(0.24, 0.035, 0.06); dm.updateMatrix(); fibro.setMatrixAt(i, dm.matrix); }
      root.add(fibro);

      // inflammation decals: focal (acute) and diffuse (chronic)
      var glowTex = canvasTex(T, 128, 128, function (g, w, h) {
        var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      });
      var focalMat = new T.MeshBasicMaterial({ map: glowTex, color: 0xe0200c, transparent: true, opacity: 0, depthWrite: false });
      var focal = new T.Mesh(new T.PlaneGeometry(5.5, 5.5), focalMat); focal.rotation.x = -Math.PI / 2; focal.position.set(WOUND.x, TY + 0.14, WOUND.z); root.add(focal);
      var diffMat = new T.MeshBasicMaterial({ map: glowTex, color: 0xd81c10, transparent: true, opacity: 0, depthWrite: false });
      var diffuse = new T.Group(); root.add(diffuse);
      for (i = 0; i < 9; i++) { var dp = new T.Mesh(new T.PlaneGeometry(6, 6), diffMat); dp.rotation.x = -Math.PI / 2; dp.position.set(-6 + (i % 3) * 6 + rr(-1, 1), TY + 0.13, -2 + Math.floor(i / 3) * 4 + rr(-0.6, 0.6)); diffuse.add(dp); }

      // wound: torn tissue crater with damaged cell debris
      var woundMat = api.tissue(0x6a1018, { roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.5, sheen: 0, envMapIntensity: 0.4, emissive: 0x500008, emissiveIntensity: 0.5 });
      var wg = api.wobble(new T.CircleGeometry(1.0, 40, 0), 0.0, 1, 1); wg.rotateX(-Math.PI / 2);
      var wp = wg.attributes.position; for (i = 0; i < wp.count; i++) { var ang = Math.atan2(wp.getZ(i), wp.getX(i)), rad = Math.hypot(wp.getX(i), wp.getZ(i)); var k2 = 1 + 0.25 * Math.sin(ang * 5) + 0.1 * Math.sin(ang * 11); wp.setXYZ(i, Math.cos(ang) * rad * k2, -0.05 * (1 - rad), Math.sin(ang) * rad * k2 * 0.7); }
      wg.computeVertexNormals();
      var wound = new T.Mesh(wg, woundMat); wound.position.set(WOUND.x, TY + 0.1, WOUND.z); root.add(wound);
      var NDb = low ? 8 : 16, debris = new T.InstancedMesh(api.wobble(new T.IcosahedronGeometry(0.1, 2), 0.03, 12, 2), api.phys(0x7a2a38, { roughness: 0.7, clearcoat: 0, envMapIntensity: 0.5 }), NDb);
      for (i = 0; i < NDb; i++) { dm.position.set(WOUND.x + rr(-0.9, 0.9), TY + 0.12, WOUND.z + rr(-0.6, 0.6)); dm.rotation.set(rr(0, 3), rr(0, 3), 0); dm.scale.setScalar(rr(0.6, 1.4)); dm.updateMatrix(); debris.setMatrixAt(i, dm.matrix); }
      root.add(debris);

      /* ================= blood vessel (cut away towards the viewer) ================= */
      var endoTex = canvasTex(T, 512, 256, function (g, w, h) {
        g.fillStyle = '#c4596a'; g.fillRect(0, 0, w, h);
        for (var y = 0; y < h; y += 14) for (var x = -40; x < w + 40; x += 46) {
          var ox = x + ((y / 14) % 2) * 23 + rr(-4, 4);
          g.fillStyle = 'hsl(' + rr(345, 358) + ',48%,' + rr(60, 68) + '%)';
          g.beginPath(); g.ellipse(ox, y + 7, 22, 6.2, 0, 0, Math.PI * 2); g.fill();
          g.fillStyle = 'rgba(110,50,120,0.55)'; g.beginPath(); g.ellipse(ox + rr(-4, 4), y + 7, 6, 3, 0, 0, Math.PI * 2); g.fill();
        }
      });
      endoTex.repeat.set(4, 2);
      var TH0 = 1.25, THL = Math.PI * 2 - 2.05;   // keep 1.25 rad .. ~5.48 rad (cut opening faces the camera)
      function vesselGeo(r, segs) { var g = new T.CylinderGeometry(r, r, VL, segs, 1, true, TH0, THL); g.rotateZ(Math.PI / 2); return g; }
      var endoMat = api.tissue(0xffffff, { map: endoTex, bumpMap: endoTex, bumpScale: 0.8, roughness: 0.45, clearcoat: 0.6, sheen: 0.15, envMapIntensity: 0.7, side: T.BackSide, emissive: 0xff2010, emissiveIntensity: 0 });
      var inner = new T.Mesh(vesselGeo(RV, low ? 40 : 80), endoMat); inner.position.y = VY; root.add(inner);
      var outerMat = api.tissue(0x5a0820, { roughness: 0.45, clearcoat: 0.5, sheen: 0.2, sheenColor: new T.Color(0xc04070) }); // raspberry wall: reads apart from the salmon tissue
      var outer = new T.Mesh(vesselGeo(RV + 0.16, low ? 40 : 80), outerMat); outer.position.y = VY; root.add(outer);
      api.shadow(outer, true, false);
      // the cut edges show the wall thickness (endothelium + smooth muscle)
      var edgeMat = api.tissue(0x4a0818, { roughness: 0.6, sheen: 0 }), edges = [];
      [TH0, TH0 + THL].forEach(function (th) {
        var e = new T.Mesh(new T.PlaneGeometry(VL, 0.16), edgeMat), rm = RV + 0.08;
        // cylinder angle th maps (after rotateZ) to y = r*sin(th), z = r*cos(th)
        e.position.set(0, VY + rm * Math.sin(th), rm * Math.cos(th));
        e.rotation.x = Math.PI / 2 - th; e.material.side = T.DoubleSide; root.add(e); edges.push(e);
      });
      // smooth-muscle rings on the outer wall
      var ringGeos = [];
      for (i = 0; i < (low ? 14 : 28); i++) { var rg = new T.TorusGeometry(RV + 0.17, 0.025, 5, 40, THL); rg.rotateZ(Math.PI - TH0 - THL); rg.rotateY(Math.PI / 2); rg.translate(-VL / 2 + 0.25 + i * (VL - 0.5) / ((low ? 14 : 28) - 1), 0, 0); ringGeos.push(rg); }
      var rings = new T.Mesh(merge(T, ringGeos), api.tissue(0x6a1028, { roughness: 0.5, sheen: 0.2 })); rings.position.y = VY; root.add(rings);

      // red blood cells: true biconcave discs (Evans–Fung profile)
      var prof = [], RB = 0.17;
      for (i = 0; i <= 10; i++) { var x = i / 10, hh = Math.sqrt(Math.max(0, 1 - x * x)) * (0.81 + 7.83 * x * x - 4.39 * x * x * x * x) / 7.82 * 2.1; prof.push(new T.Vector2(Math.max(0.0005, x * RB), hh * RB * 0.5 + 0.004)); }
      for (i = 10; i >= 0; i--) { var x2 = i / 10, h2 = Math.sqrt(Math.max(0, 1 - x2 * x2)) * (0.81 + 7.83 * x2 * x2 - 4.39 * x2 * x2 * x2 * x2) / 7.82 * 2.1; prof.push(new T.Vector2(Math.max(0.0005, x2 * RB), -(h2 * RB * 0.5 + 0.004))); }
      var rbcGeo = new T.LatheGeometry(prof, low ? 14 : 20);
      var NR = low ? 60 : 130, rbc = new T.InstancedMesh(rbcGeo, api.phys(0xb0121f, { roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.2, sheen: 0.6, sheenColor: new T.Color(0xff6a6a) }), NR);
      var rbD = [];
      for (i = 0; i < NR; i++) { var ra = rand() * Math.PI * 2, rrad = Math.sqrt(rand()) * (RV - 0.28); rbD.push({ x: rr(-VL / 2, VL / 2), a: ra, r: rrad, sp: 1.3 * (1 - (rrad / RV) * (rrad / RV)) + 0.25, rot: V(rr(0, 6), rr(0, 6), rr(0, 6)), spin: rr(-1.2, 1.2) }); rbc.setColorAt(i, col.setHSL(0.99, 0.75, rr(0.36, 0.44))); }
      rbc.frustumCulled = false; root.add(rbc);
      var NP = low ? 16 : 40, plate = new T.InstancedMesh(api.wobble(new T.SphereGeometry(0.06, 12, 8).scale(1, 0.35, 1), 0.01, 30, 3), api.phys(0xf0d08a, { roughness: 0.4, clearcoat: 0.6 }), NP);
      var plD = []; for (i = 0; i < NP; i++) plD.push({ x: rr(-VL / 2, VL / 2), a: rand() * Math.PI * 2, r: rr(0.85, 1.0) * (RV - 0.12), sp: rr(0.25, 0.45), rot: rr(0, 6) });
      plate.frustumCulled = false; root.add(plate);

      /* ================= leukocytes ================= */
      var neuGeo = api.wobble(new T.IcosahedronGeometry(0.21, 4), 0.012, 40, 2);
      var neuMat = api.phys(0x2a64a8, { roughness: 0.6, clearcoat: 0.4, envMapIntensity: 0.6, transparent: true, opacity: 0.88, emissive: 0xe02010, emissiveIntensity: 0, depthWrite: false });
      var lobes = []; [V(-0.07, 0.02, 0), V(0.03, 0.05, 0.03), V(0.08, -0.04, -0.02)].forEach(function (p, k) { var s = new T.SphereGeometry(0.06 + k * 0.005, 12, 8); s.translate(p.x, p.y, p.z); lobes.push(s); });
      var lobeGeo = merge(T, lobes);
      var NN = low ? 6 : 10, neu = new T.InstancedMesh(neuGeo, neuMat, NN), neuNuc = new T.InstancedMesh(lobeGeo, api.phys(0x26105a, { roughness: 0.4 }), NN);
      neu.frustumCulled = neuNuc.frustumCulled = false; root.add(neuNuc); root.add(neu);
      var nD = [];
      for (i = 0; i < NN; i++) {
        var xa = lerp(-0.4, 2.6, (i + 0.5) / NN) + rr(-0.15, 0.15);
        nD.push({ o: 0.02 + i * 0.03, xa: xa, tgt: V(WOUND.x + rr(-0.8, 0.8), TY + 0.2, WOUND.z + rr(-0.55, 0.55)), ph: rand() * 6,
          cpos: V(rr(-6, 6), TY + 0.2, rr(-2, 6.5)), cvis: i % 3 === 0 ? 1 : 0 });
      }
      // macrophages: big irregular cells with pseudopods
      var mg = [api.wobble(new T.IcosahedronGeometry(0.36, 4), 0.05, 7, 4)];
      for (i = 0; i < 6; i++) { var pd = new T.CapsuleGeometry(0.07, 0.28, 4, 8), aa = i / 6 * Math.PI * 2 + rr(-0.3, 0.3); pd.translate(0, 0.38, 0); pd.rotateZ(Math.PI / 2 + rr(-0.35, 0.35)); pd.rotateY(aa); mg.push(pd); }
      var macGeo = merge(T, mg);
      var macMat = api.phys(0x3a1468, { roughness: 0.6, clearcoat: 0.4, envMapIntensity: 0.6, emissive: 0xff3018, emissiveIntensity: 0 });
      var NM = low ? 5 : 7, mac = new T.InstancedMesh(macGeo, macMat, NM); mac.frustumCulled = false; root.add(mac);
      var mD = [];
      for (i = 0; i < NM; i++) {
        var ma = i / NM * Math.PI * 2;
        mD.push({ home: V(WOUND.x + Math.cos(ma) * 1.6, TY + 0.25, WOUND.z + Math.sin(ma) * 1.1), acute: i < 4, ph: rand() * 6,
          cpos: V(-6 + (i % 4) * 4 + rr(-0.8, 0.8), TY + 0.25, -1.8 + Math.floor(i / 4) * 5 + rr(0, 2.5)) });
      }
      // bacteria in the wound, each assigned to a macrophage and an engulf time
      var NB = low ? 14 : 30, bac = new T.InstancedMesh(new T.CapsuleGeometry(0.055, 0.17, 4, 10), api.phys(0x2f9a3a, { roughness: 0.4, clearcoat: 0.8, envMapIntensity: 0.5, emissive: 0x0a3a08, emissiveIntensity: 0.2 }), NB);
      var bD = [];
      for (i = 0; i < NB; i++) bD.push({ p: V(WOUND.x + rr(-0.8, 0.8), TY + 0.18 + rr(0, 0.12), WOUND.z + rr(-0.5, 0.5)), m: i % 4, e: rr(0.36, 0.66), rot: V(rr(0, 6), rr(0, 6), rr(0, 6)), ph: rand() * 6, byNeu: i % 3 === 0 });
      bac.frustumCulled = false; root.add(bac);

      // cytokines (signal molecules)
      var NC = low ? 70 : 180, cyto = new T.InstancedMesh(new T.IcosahedronGeometry(0.03, 1), new T.MeshBasicMaterial({ color: 0xffffff }), NC);
      var cD = [];
      for (i = 0; i < NC; i++) { cD.push({ dir: V(rr(-1, 1), rr(0.1, 1), rr(-1, 1)).normalize(), off: rand(), sp: rr(0.25, 0.5), home: V(rr(-7.5, 7.5), rr(TY + 0.2, VY + 1.4), rr(-2.5, 6.5)), ph: rand() * 6 }); cyto.setColorAt(i, col.set(i % 4 === 0 ? 0xffb020 : 0xff3a1a)); }
      cyto.frustumCulled = false; root.add(cyto);

      /* ================= labels ================= */
      var wall = [inner, outer, rings].concat(edges);
      api.part('Damar duvarı', wall);
      api.part('Alyuvarlar', [rbc]);
      api.part('Sitokinler', [cyto]);
      var L = {
        vessel: api.label('Kan damarı (endotel)', V(-4.6, VY + RV + 0.35, -0.4), { cls: 'big', part: 'Damar duvarı' }),
        rbc: api.label('Alyuvarlar (bikonkav)', V(-2.4, VY - 0.1, 0.6), { part: 'Alyuvarlar' }),
        plt: api.label('Trombositler', V(4.4, VY - RV + 0.25, -0.3), { part: [plate] }),
        neu: api.label('Nötrofil', V(), { part: [neu, neuNuc] }),
        mac: api.label('Makrofaj', V(), { part: [mac] }),
        phase: api.label('', V(WOUND.x + 2.2, TY + 1.0, WOUND.z + 0.4), { cls: 'warn', part: [wound, debris, bac, mac] }),
        wound: api.label('Yara + bakteriler', V(WOUND.x - 0.6, TY + 0.25, WOUND.z + 1.1), { part: [wound, debris, bac] }),
        cyto: api.label('Sitokinler her yerde', V(4.2, TY + 1.1, 2.2), { cls: 'warn', part: 'Sitokinler' }),
        haze: api.label('Yaygın, düşük dereceli inflamasyon', V(-1.8, TY + 0.4, 4.6), { cls: 'warn', part: [diffuse] }),
        stay: api.label('Ayrılmayan makrofajlar', V(), { part: [mac] })
      };

      /* ================= animation ================= */
      var fx = { chr: 0 }, P = 16, lastPhase = '';
      var tissueBase = new T.Color(0xffffff), tissueChronic = new T.Color(0xffb0a0);
      function wallPoint(x, ang, r, out) { return out.set(x, VY + r * Math.sin(ang), r * Math.cos(ang)); }

      api.onFrame(function (t) {
        var i, chr = fx.chr, ac = 1 - chr;
        var ph = api.reduced ? 0.47 : (t % P) / P;          // acute cycle phase (frozen mid-response if reduced)
        var infl = ss(0.0, 0.14, ph) * (1 - ss(0.62, 0.86, ph));
        var dilate = 1 + 0.04 * infl * ac;

        // blood flow (slows a little near an inflamed segment)
        for (i = 0; i < NR; i++) {
          var b = rbD[i], x = ((b.x + t * b.sp * (1 - 0.3 * infl * ac) + VL / 2) % VL + VL) % VL - VL / 2;
          dm.position.set(x, VY + Math.sin(b.a) * b.r * dilate, Math.cos(b.a) * b.r * dilate);
          dm.rotation.set(b.rot.x + t * b.spin, b.rot.y, b.rot.z + t * b.spin * 0.5); dm.scale.setScalar(1);
          dm.updateMatrix(); rbc.setMatrixAt(i, dm.matrix);
        }
        rbc.instanceMatrix.needsUpdate = true;
        for (i = 0; i < NP; i++) {
          var pl = plD[i], px = ((pl.x + t * pl.sp + VL / 2) % VL + VL) % VL - VL / 2;
          dm.position.set(px, VY + Math.sin(pl.a) * pl.r, Math.cos(pl.a) * pl.r); dm.rotation.set(pl.rot + t, pl.rot, 0); dm.scale.setScalar(1);
          dm.updateMatrix(); plate.setMatrixAt(i, dm.matrix);
        }
        plate.instanceMatrix.needsUpdate = true;
        inner.scale.set(1, dilate, dilate); outer.scale.set(1, dilate, dilate); rings.scale.set(1, dilate, dilate);

        // neutrophils: roll → adhere → squeeze out (diapedesis) → migrate → fight → apoptosis
        var showNeu = null;
        for (i = 0; i < NN; i++) {
          var n = nD[i], u = ph - n.o, s = 0, sx = 1, sy = 1, sz = 1, act = 0;
          var rIn = RV - 0.22, rOut = RV + 0.38;
          if (u >= 0 && u < 0.13) { var f = ss(0, 1, u / 0.13); wallPoint(lerp(-VL / 2 + 0.3, n.xa, f), EXIT, rIn, tmp); s = 1; dm.rotation.set(0, 0, -tmp.x / 0.21); }
          else if (u >= 0.13 && u < 0.18) { wallPoint(n.xa, EXIT, rIn, tmp); s = 1; sy = 0.85; sx = 1.12; dm.rotation.set(0, 0, 0); }
          else if (u >= 0.18 && u < 0.27) {
            var f2 = (u - 0.18) / 0.09, rad = lerp(rIn, rOut, ss(0, 1, f2)), sq = Math.sin(f2 * Math.PI);
            wallPoint(n.xa, EXIT, rad, tmp); s = 1; sy = 1 - 0.55 * sq; sx = 1 + 0.35 * sq; sz = 1 + 0.35 * sq;
            dm.rotation.set(Math.PI / 2 - EXIT, 0, 0); if (i === 2) showNeu = 'diap';
          }
          else if (u >= 0.27 && u < 0.42) { wallPoint(n.xa, EXIT, rOut, tmp2); var f3 = ss(0, 1, (u - 0.27) / 0.15); tmp.copy(tmp2).lerp(n.tgt, f3); tmp.y = lerp(tmp2.y, n.tgt.y, f3); s = 1; sy = 0.8; dm.rotation.set(0, t, 0); act = f3 * 0.6; }
          else if (u >= 0.42 && u < 0.78) { tmp.copy(n.tgt); tmp.x += Math.sin(t * 2 + n.ph) * 0.12; tmp.z += Math.cos(t * 1.7 + n.ph) * 0.1; s = 1 - ss(0.66, 0.78, u); sy = 0.8; dm.rotation.set(0, t * 0.5, 0); act = 0.8 + 0.2 * Math.sin(t * 5 + n.ph); }
          // chronic: a few neutrophils wander in the tissue, never leaving
          var cp = n.cpos;
          tmp2.set(cp.x + Math.sin(t * 0.3 + n.ph) * 0.4, cp.y, cp.z + Math.cos(t * 0.25 + n.ph) * 0.3);
          tmp.lerp(tmp2, chr); s = s * ac + n.cvis * chr; act = act * ac + 0.35 * chr;
          dm.position.copy(tmp); dm.scale.set(sx * (s + 0.0001), sy * (s + 0.0001), sz * (s + 0.0001));
          if (chr > 0.5) dm.rotation.set(0, t * 0.2 + i, 0);
          dm.updateMatrix(); neu.setMatrixAt(i, dm.matrix); neuNuc.setMatrixAt(i, dm.matrix);
          if (i === 2) L.neu.target.copy(tmp).y += 0.45;
        }
        neu.instanceMatrix.needsUpdate = neuNuc.instanceMatrix.needsUpdate = true;
        neuMat.emissiveIntensity = (infl * ac * 0.22 + chr * 0.12) * (0.8 + 0.2 * Math.sin(t * 4));

        // macrophages: resident near the wound, reach towards and engulf bacteria; chronic: scattered, lingering
        for (i = 0; i < NM; i++) {
          var m = mD[i], hunt = ss(0.28, 0.4, ph) * (1 - ss(0.72, 0.9, ph));
          tmp.copy(m.home).lerp(WOUND, 0.45 * hunt); tmp.y = m.home.y;
          tmp.x += Math.sin(t * 0.7 + m.ph) * 0.08; tmp.z += Math.cos(t * 0.6 + m.ph) * 0.08;
          var sA = m.acute ? 1 : 0;
          tmp2.set(m.cpos.x + Math.sin(t * 0.2 + m.ph) * 0.3, m.cpos.y, m.cpos.z + Math.cos(t * 0.17 + m.ph) * 0.25);
          tmp.lerp(tmp2, chr);
          var sc = (sA * ac + chr) * (1 + 0.06 * Math.sin(t * 2.2 + m.ph) + 0.12 * hunt * ac);
          dm.position.copy(tmp); dm.rotation.set(0, t * 0.15 + m.ph, Math.sin(t * 0.8 + m.ph) * 0.15); dm.scale.set(sc + 0.0001, (sc + 0.0001) * 0.75, sc + 0.0001);
          dm.updateMatrix(); mac.setMatrixAt(i, dm.matrix);
          m.cur = m.cur || V(); m.cur.copy(tmp);
        }
        mac.instanceMatrix.needsUpdate = true;
        macMat.emissiveIntensity = infl * ac * 0.35 + chr * (0.3 + 0.1 * Math.sin(t * 1.5));
        L.mac.target.copy(mD[0].cur).y += 0.65; L.stay.target.copy(mD[5 % NM].cur).y += 0.65;

        // bacteria: present from the start of the cycle, engulfed one by one
        for (i = 0; i < NB; i++) {
          var bb = bD[i], e = bb.e, sB = 1;
          tmp.copy(bb.p); tmp.x += Math.sin(t * 1.5 + bb.ph) * 0.05; tmp.z += Math.cos(t * 1.3 + bb.ph) * 0.05;
          if (ph > e - 0.05) {
            var g = ss(e - 0.05, e, ph), eater = bb.byNeu ? nD[i % NN].tgt : mD[bb.m].cur;
            tmp.lerp(eater, g); sB = 1 - ss(e - 0.01, e + 0.03, ph);
          }
          sB *= ss(0.0, 0.04, ph) * ac;
          dm.position.copy(tmp); dm.rotation.set(bb.rot.x + t, bb.rot.y, bb.rot.z); dm.scale.setScalar(sB + 0.0001);
          dm.updateMatrix(); bac.setMatrixAt(i, dm.matrix);
        }
        bac.instanceMatrix.needsUpdate = true;

        // cytokines: burst from the wound (acute) or drifting everywhere (chronic)
        for (i = 0; i < NC; i++) {
          var c = cD[i], uc = (c.off + t * c.sp * 0.6) % 1;
          tmp.copy(WOUND).addScaledVector(c.dir, 0.6 + uc * 3.2); tmp.y = TY + 0.25 + c.dir.y * uc * 2.4;
          var sa = infl * Math.sin(uc * Math.PI) * (i < NC * 0.6 ? 1 : 0);
          tmp2.set(c.home.x + Math.sin(t * 0.3 + c.ph) * 0.6, c.home.y + Math.sin(t * 0.5 + c.ph * 2) * 0.25, c.home.z + Math.cos(t * 0.27 + c.ph) * 0.6);
          tmp.lerp(tmp2, chr);
          var scl = sa * ac + chr * (1.1 + 0.5 * Math.sin(t * 2 + c.ph));
          dm.position.copy(tmp); dm.rotation.set(t, c.ph, 0); dm.scale.setScalar(scl + 0.0001);
          dm.updateMatrix(); cyto.setMatrixAt(i, dm.matrix);
        }
        cyto.instanceMatrix.needsUpdate = true;

        focalMat.opacity = infl * ac * (0.55 + 0.1 * Math.sin(t * 3));
        focal.scale.setScalar(0.8 + 0.4 * infl);
        diffMat.opacity = chr * (0.16 + 0.05 * Math.sin(t * 1.2));
        wound.scale.setScalar(Math.max(0.001, ac * (1 - 0.6 * ss(0.7, 0.95, ph))));
        debris.scale.setScalar(Math.max(0.001, ac * (1 - ss(0.62, 0.8, ph))));
        tisMat.emissiveIntensity = chr * (0.1 + 0.04 * Math.sin(t * 1.2));
        endoMat.emissiveIntensity = infl * ac * 0.25 + chr * 0.12;
        tisMat.color.copy(tissueBase).lerp(tissueChronic, chr);

        // phase caption for the acute sequence
        var txt = ph < 0.12 ? '1. Alarm: sitokinler salınıyor' : ph < 0.3 ? '2. Nötrofiller damardan çıkıyor' : ph < 0.66 ? '3. Makrofajlar bakterileri yutuyor' : '4. Çözülme: iltihap sönüyor';
        if (txt !== lastPhase) { L.phase.setText(txt); L.phase.el.classList.toggle('warn', ph < 0.66); L.phase.el.classList.toggle('good', ph >= 0.66); lastPhase = txt; }
        L.neu.setText(showNeu ? 'Nötrofil: damardan çıkış (diapedez)' : 'Nötrofil');
      });

      var SHOW = { acute: ['vessel', 'rbc', 'neu', 'mac', 'phase', 'wound', 'plt'], chronic: ['vessel', 'rbc', 'cyto', 'haze', 'stay'] };
      function setState(id) {
        var chr = id === 'chronic';
        api.tween(fx, 'chr', chr ? 1 : 0, 2.0);
        Object.keys(L).forEach(function (k) { L[k].show(SHOW[chr ? 'chronic' : 'acute'].indexOf(k) >= 0); });
        api.moveCamera(chr ? [0.5, 7.4, 11.8] : [2.6, 5.4, 10.2], chr ? [0, 0.8, 1.4] : [0.6, 1.1, 1.0], 1.6);
      }
      Object.keys(L).forEach(function (k) { L[k].show(SHOW.acute.indexOf(k) >= 0); });
      return { setState: setState };
    }
  };
})();
