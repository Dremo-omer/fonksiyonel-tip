/* Bağırsak-beyin ekseni: kıvrımlı beyin + beyin sapı, gerçek sinir demeti olarak vagus siniri,
   kesit penceresi açılmış bağırsak (lümende mikrobiyota, duvarda enterik sinir ağı) ve büyütülmüş bir nöron
   (soma, dendritler, miyelinli akson, Ranvier düğümleri, sinaps). */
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
  function lerp(a, b, t) { return a + (b - a) * t; }

  FM_SCENES.neuron = {
    title: 'Bağırsak-beyin ekseni',
    states: [
      { id: 'normal', label: 'Dengeli iletişim',
        info: 'Beyin ve bağırsak, beyin sapından karına inen vagus siniriyle sürekli konuşur; bu sinirdeki liflerin yaklaşık %80’i bilgiyi bağırsaktan beyne taşır. Bağırsak duvarındaki enterik sinir sistemi (sarı ağ) kendi başına da çalışan “ikinci beyin”dir ve bağırsak hareketlerini dalga gibi düzenler. Mikrobiyota kısa zincirli yağ asitleri (KZYA) ve serotonin öncülleri gibi sinyaller üretir (yeşil). Sağdaki büyütülmüş nöronda elektrik sinyali, miyelin kılıfın aralarındaki Ranvier düğümlerinden atlayarak hızla ilerler ve sinapsta kimyasal habercilere dönüşür.' },
      { id: 'stressed', label: 'Stres altında',
        info: 'Kronik stres altında beyin “alarm” tonuna geçer: sinyaller düzensizleşir, nöronlar sık ve dağınık ateşlenir (kırmızı). Bağırsak hareketleri düzenli dalga yerine titrek ve düzensiz hale gelir; mikrobiyotadan gelen yararlı sinyaller azalır. Bu çift yönlü bozulma hem ruh halini hem sindirimi etkileyebilir; nefes egzersizleri, uyku ve düzenli hareket vagal tonu destekleyen, kanıtı giderek artan yaklaşımlardır.' }
    ],
    camera: { pos: [0.6, 0.7, 16.4], target: [0.4, 0.75, 0] },
    bg: ['#1c2a3a', '#060a11'],
    bloom: { strength: 0.6, radius: 0.5, threshold: 0.9 },

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D(), col = new T.Color();
      var rand = rng(5);
      // a little below the stage default (1.05): ACES was bleaching the pinks/purples into near-white so parts blended
      api.renderer.toneMappingExposure = 0.82;
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      function rr(a, b) { return a + rand() * (b - a); }
      var tmp = V(), tmp2 = V();
      var glowMat = function (c) { return new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false }); };

      /* ================= brain ================= */
      var brain = new T.Group(); brain.position.set(0, 4.9, 0); brain.scale.setScalar(1.15); root.add(brain);
      function hemisphere(side, seed) {
        var g = new T.SphereGeometry(1, low ? 90 : 150, low ? 64 : 110), p = g.attributes.position, v = V(), f = 5.4;
        for (var i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          var s = Math.sin(v.x * f * 1.3 + Math.sin(v.y * f * 0.9 + seed) * 1.6) * Math.sin(v.y * f * 1.1 + Math.sin(v.z * f * 0.8 + seed * 2) * 1.6) * Math.sin(v.z * f + Math.sin(v.x * f * 1.2 + seed * 3) * 1.6);
          var groove = Math.exp(-(s * s) / 0.0035);
          var r = 1 - 0.075 * groove + 0.02 * s;
          var x = v.x * r * 0.64, y = v.y * r * 0.92, z = v.z * r * 1.42;
          if (y < -0.25) y = -0.25 + (y + 0.25) * 0.55;                      // flatter base
          if (x * side < -0.42) x = side * (-0.42 + (x * side + 0.42) * 0.25);  // flat medial surface
          if (y < 0.05 && z > -0.3 && z < 0.9) x += side * 0.06 * (1 - Math.abs(z - 0.3) / 0.6); // temporal lobe bulge
          p.setXYZ(i, x, y, z);
        }
        g.computeVertexNormals();
        g.translate(side * 0.47, 0, 0);
        return g;
      }
      // cerebrum, cerebellum and brainstem get distinct values/hues so they read as separate structures
      var brainMat = api.tissue(0xb5555f, { roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.45, sheen: 0.1, envMapIntensity: 0.35, emissive: 0xff2010, emissiveIntensity: 0 });
      var hemL = new T.Mesh(hemisphere(-1, 1.3), brainMat), hemR = new T.Mesh(hemisphere(1, 2.1), brainMat);
      brain.add(hemL); brain.add(hemR);
      // cerebellum with fine folia
      var cg = new T.SphereGeometry(1, low ? 60 : 96, low ? 40 : 64), cp = cg.attributes.position, cv = V();
      for (var i = 0; i < cp.count; i++) { cv.fromBufferAttribute(cp, i); var fol = Math.abs(Math.sin((cv.y + 0.25 * cv.z * cv.z) * 24)); var rr0 = 1 - 0.05 * (1 - fol) + 0.02 * Math.sin(cv.x * 9); cp.setXYZ(i, cv.x * rr0 * 0.82, cv.y * rr0 * 0.42, cv.z * rr0 * 0.55); }
      cg.computeVertexNormals();
      var cereb = new T.Mesh(cg, api.tissue(0x9c4f6c, { roughness: 0.55, clearcoat: 0.3, sheen: 0.1, envMapIntensity: 0.35, emissive: 0xff2010, emissiveIntensity: 0 }));
      cereb.position.set(0, -0.55, -1.0); brain.add(cereb);
      // brainstem (midbrain, pons, medulla)
      var stemProf = [[0.001, 0], [0.26, -0.02], [0.33, -0.3], [0.36, -0.5], [0.29, -0.75], [0.22, -1.1], [0.2, -1.5], [0.17, -1.9], [0.001, -1.95]].map(function (q) { return new T.Vector2(q[0], q[1]); });
      var stem = new T.Mesh(api.wobble(new T.LatheGeometry(stemProf, 28), 0.01, 8, 1), api.tissue(0x7e5a52, { roughness: 0.6, clearcoat: 0.2, sheen: 0, envMapIntensity: 0.35 }));
      stem.position.set(0, -0.2, -0.45); stem.rotation.x = 0.2; brain.add(stem);
      api.shadow(brain, true, false);
      // neural activity sparkles on the cortex
      var NSp = low ? 30 : 70, spark = new T.InstancedMesh(new T.SphereGeometry(0.04, 8, 6), glowMat(0xffffff), NSp), spD = [];
      var hp = hemL.geometry.attributes.position;
      for (i = 0; i < NSp; i++) {
        var hm = i % 2 ? hemR : hemL, idx = Math.floor(rand() * hm.geometry.attributes.position.count), sp = V().fromBufferAttribute(hm.geometry.attributes.position, idx);
        spD.push({ p: sp.multiplyScalar(1.02), ph: rand() * 10, f: rr(0.6, 1.4) }); spark.setColorAt(i, col.set(0x8fe8ff));
      }
      spark.frustumCulled = false; brain.add(spark);

      /* ================= vagus nerve: real nerve bundle ================= */
      var trunk = new T.CatmullRomCurve3([V(0.22, 3.25, -0.62), V(0.7, 2.45, -0.25), V(0.9, 1.2, 0.15), V(0.55, -0.2, 0.32), V(0.02, -1.6, 0.3), V(-0.22, -2.8, 0.18), V(-0.3, -3.42, 0.04)]);
      var NSeg = low ? 90 : 160, frames = trunk.computeFrenetFrames(NSeg, false);
      var fasGeos = [], NF = low ? 5 : 7;
      for (var k = 0; k < NF; k++) {
        var pts = [], a0 = k / NF * Math.PI * 2, rf = k === 0 ? 0 : 0.085;
        for (var j = 0; j <= NSeg; j++) {
          var u = j / NSeg, pc = trunk.getPointAt(u), a = a0 + u * 9, w = 1 - 0.25 * u;
          pts.push(pc.clone().addScaledVector(frames.normals[j], Math.cos(a) * rf * w).addScaledVector(frames.binormals[j], Math.sin(a) * rf * w));
        }
        fasGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), NSeg, (k === 0 ? 0.055 : 0.048) * 1, 8, false));
      }
      var fasMat = api.phys(0xd9a43a, { roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.35, envMapIntensity: 0.4, emissive: 0xff3010, emissiveIntensity: 0 });
      var fasM = new T.Mesh(merge(T, fasGeos), fasMat); root.add(fasM);
      var sheathMat = api.phys(0xfff2d6, { roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.1, depthWrite: false });
      var sheathM = new T.Mesh(new T.TubeGeometry(trunk, NSeg, 0.19, 16, false), sheathMat); root.add(sheathM);
      // vasa nervorum: a small artery running along the nerve
      var vpts = []; for (j = 0; j <= 60; j++) { var uu = j / 60, fi = Math.round(uu * NSeg); vpts.push(trunk.getPointAt(uu).addScaledVector(frames.normals[fi], 0.2 * Math.cos(uu * 14)).addScaledVector(frames.binormals[fi], 0.2 * Math.sin(uu * 14))); }
      var vasaM = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(vpts), 200, 0.022, 6, false), api.phys(0xc4283a, { roughness: 0.35, clearcoat: 0.8 })); root.add(vasaM);

      /* ================= gut with a cut-away window ================= */
      var gutC = new T.CatmullRomCurve3([V(-4.6, -3.9, 0), V(-2.8, -4.7, 0), V(-0.6, -4.25, 0), V(1.3, -4.8, 0), V(3.2, -4.25, 0), V(4.7, -4.7, 0)]);
      var GR = 0.66, GT = low ? 110 : 200, GRad = low ? 20 : 32;
      api.renderer.localClippingEnabled = true;
      var clip = [new T.Plane(V(0, 0, -1), 0.12), new T.Plane(V(-1, 0, 0), -2.1), new T.Plane(V(1, 0, 0), -2.5)];
      var gutTex = canvasTex(T, 512, 128, function (g, w, h) {
        g.fillStyle = '#d88a84'; g.fillRect(0, 0, w, h);
        for (var x = 0; x < w; x += 6) { g.fillStyle = 'rgba(150,50,60,' + rr(0.1, 0.25) + ')'; g.fillRect(x, 0, 2, h); }
        for (var q = 0; q < 50; q++) { g.strokeStyle = 'rgba(170,30,50,0.4)'; g.lineWidth = rr(1, 2.5); var x2 = rand() * w, y2 = rand() * h; g.beginPath(); g.moveTo(x2, y2); for (var s = 0; s < 5; s++) { x2 += rr(-12, 12); y2 += rr(-14, 14); g.lineTo(x2, y2); } g.stroke(); }
      });
      gutTex.repeat.set(6, 1);
      var mucTex = canvasTex(T, 256, 256, function (g, w, h) {
        g.fillStyle = '#c45a62'; g.fillRect(0, 0, w, h);
        for (var q = 0; q < 900; q++) { var gx = rand() * w, gy = rand() * h, gr = g.createRadialGradient(gx, gy, 0, gx, gy, 6); gr.addColorStop(0, 'rgba(255,190,180,0.9)'); gr.addColorStop(1, 'rgba(255,190,180,0)'); g.fillStyle = gr; g.fillRect(gx - 6, gy - 6, 12, 12); }
      });
      mucTex.repeat.set(10, 2);
      var outerG = new T.TubeGeometry(gutC, GT, GR, GRad, false), innerG = new T.TubeGeometry(gutC, GT, GR * 0.86, GRad, false);
      var gutMat = api.tissue(0xe49a96, { map: gutTex, bumpMap: gutTex, bumpScale: 0.6, roughness: 0.5, clearcoat: 0.5, envMapIntensity: 0.5, clippingPlanes: clip, clipIntersection: true, clipShadows: true, emissive: 0xff2010, emissiveIntensity: 0 });
      var mucMat = api.tissue(0xe08a8a, { map: mucTex, bumpMap: mucTex, bumpScale: 1.2, roughness: 0.4, clearcoat: 0.9, side: T.BackSide, clippingPlanes: clip, clipIntersection: true });
      var gutOut = new T.Mesh(outerG, gutMat), gutIn = new T.Mesh(innerG, mucMat);
      root.add(gutOut); root.add(gutIn); api.shadow(gutOut, true, true);
      // peristalsis: per-ring radial scaling, computed on the CPU
      var gFrames = gutC.computeFrenetFrames(GT, false), centers = [];
      for (j = 0; j <= GT; j++) centers.push(gutC.getPointAt(j / GT));
      function baseOf(geo) { return Float32Array.from(geo.attributes.position.array); }
      var baseOut = baseOf(outerG), baseIn = baseOf(innerG);
      function deform(geo, base, ks) {
        var p = geo.attributes.position.array, per = GRad + 1;
        for (var r = 0; r <= GT; r++) { var c = centers[r], kk = ks[r]; for (var q = 0; q < per; q++) { var o = (r * per + q) * 3; p[o] = c.x + (base[o] - c.x) * kk; p[o + 1] = c.y + (base[o + 1] - c.y) * kk; p[o + 2] = c.z + (base[o + 2] - c.z) * kk; } }
        geo.attributes.position.needsUpdate = true;
      }
      var ks = new Float32Array(GT + 1);
      // enteric nervous system: plexus net with ganglia wrapped around the gut
      var ensGeos = [], gangl = [], NRing = low ? 16 : 26, NLong = low ? 7 : 10, RN = GR * 1.07;
      function surf(u, a, r, out) { var fi = Math.min(GT, Math.round(u * GT)); return out.copy(gutC.getPointAt(u)).addScaledVector(gFrames.normals[fi], Math.cos(a) * r).addScaledVector(gFrames.binormals[fi], Math.sin(a) * r); }
      for (k = 0; k < NRing; k++) {
        var ur = 0.03 + 0.94 * k / (NRing - 1), rp = [];
        for (j = 0; j <= 24; j++) rp.push(surf(ur + 0.006 * Math.sin(j * 1.7 + k), j / 24 * Math.PI * 2, RN, V()));
        ensGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(rp, true), 40, 0.017, 4, true));
        for (var l = 0; l < NLong; l++) gangl.push(surf(ur, (l + 0.5) / NLong * Math.PI * 2, RN, V()));
      }
      for (l = 0; l < NLong; l++) {
        var lp = []; for (j = 0; j <= 60; j++) lp.push(surf(j / 60, (l + 0.5) / NLong * Math.PI * 2 + 0.12 * Math.sin(j * 0.9 + l), RN, V()));
        ensGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(lp), 160, 0.017, 4, false));
      }
      var ensMat = api.phys(0xffd23a, { roughness: 0.4, emissive: 0xd09a20, emissiveIntensity: 0.55, clippingPlanes: clip, clipIntersection: true });
      var ensM = new T.Mesh(merge(T, ensGeos), ensMat); root.add(ensM);
      var gangMat = api.phys(0xffd860, { roughness: 0.35, emissive: 0xffb020, emissiveIntensity: 0.6, clippingPlanes: clip, clipIntersection: true });
      var gang = new T.InstancedMesh(new T.SphereGeometry(0.05, 10, 8), gangMat, gangl.length);
      gangl.forEach(function (p, q) { dm.position.copy(p); dm.rotation.set(0, 0, 0); dm.scale.set(1.3, 0.8, 1); dm.updateMatrix(); gang.setMatrixAt(q, dm.matrix); });
      root.add(gang);
      // vagal branches spreading over the gut
      var trunkEnd = trunk.getPointAt(1), branches = [];
      [0.3, 0.42, 0.55, 0.68].forEach(function (u, q) {
        var end = surf(u, Math.PI * (0.35 + 0.12 * q), RN * 1.03, V());
        var mid = trunkEnd.clone().lerp(end, 0.5); mid.y += 0.35; mid.z -= 0.25;
        branches.push(new T.CatmullRomCurve3([trunkEnd.clone(), mid, end]));
      });
      var brM = new T.Mesh(merge(T, branches.map(function (b) { return new T.TubeGeometry(b, 30, 0.04, 6, false); })), fasMat); root.add(brM);

      // microbiota inside the opened lumen
      var NMb = low ? 30 : 70, mbG = new T.CapsuleGeometry(0.045, 0.12, 4, 8), mbD = [];
      var mb = new T.InstancedMesh(mbG, api.phys(0xffffff, { roughness: 0.3, clearcoat: 1 }), NMb);
      var mbCols = [0x3fc08f, 0x4a90e2, 0x9a72e0, 0xe8a030, 0xe0607a];
      for (i = 0; i < NMb; i++) {
        var ub = rr(0.36, 0.64), ab = rr(Math.PI * 0.45, Math.PI * 1.55), rb = rr(0.1, 0.48);
        mbD.push({ u: ub, a: ab, r: rb, ph: rand() * 6, rot: V(rand() * 6, rand() * 6, rand() * 6) }); mb.setColorAt(i, col.set(mbCols[i % 5]));
      }
      mb.frustumCulled = false; root.add(mb);

      /* ================= magnified neuron ================= */
      var NG = new T.Group(); NG.position.set(3.9, 1.0, 0.3); NG.scale.setScalar(0.95); root.add(NG);
      var somaMat = api.phys(0x8a4cb2, { roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.6, transmission: low ? 0 : 0.35, thickness: 0.6, transparent: low, opacity: low ? 0.85 : 1, emissive: 0x6a2a90, emissiveIntensity: 0.15 });
      var SOMA = V(0, 2.1, 0);
      var soma = new T.Mesh(api.wobble(new T.IcosahedronGeometry(0.42, 5), 0.05, 4, 2), somaMat); soma.position.copy(SOMA); soma.scale.set(1, 1.15, 0.9); NG.add(soma);
      var nuc = new T.Mesh(new T.SphereGeometry(0.16, 20, 14), api.phys(0x4a2a7a, { roughness: 0.4 })); nuc.position.copy(SOMA); NG.add(nuc);
      var nucl = new T.Mesh(new T.SphereGeometry(0.06, 12, 8), api.phys(0x2a103a, { roughness: 0.4 })); nucl.position.copy(SOMA).add(V(0.05, 0.04, 0.1)); NG.add(nucl);
      var dendGeos = [], dendMat = api.phys(0x6a3a9c, { roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.4, emissive: 0x4a1a70, emissiveIntensity: 0.15 });
      function branch(p0, dir, len, r, depth) {
        var pts = [p0.clone()], p = p0.clone(), d = dir.clone();
        for (var s = 0; s < 4; s++) { d.add(V(rr(-0.35, 0.35), rr(-0.25, 0.35), rr(-0.35, 0.35))).normalize(); p = p.clone().addScaledVector(d, len / 4); pts.push(p); }
        var c = new T.CatmullRomCurve3(pts), tg = new T.TubeGeometry(c, 18, r, 6, false);
        // taper the tube towards its tip
        var pa = tg.attributes.position, per = 7;
        for (var q = 0; q <= 18; q++) { var cc = c.getPointAt(q / 18), kk = 1 - 0.6 * q / 18; for (var m = 0; m < per; m++) { var o = q * per + m; pa.setXYZ(o, cc.x + (pa.getX(o) - cc.x) * kk, cc.y + (pa.getY(o) - cc.y) * kk, cc.z + (pa.getZ(o) - cc.z) * kk); } }
        tg.computeVertexNormals(); dendGeos.push(tg);
        if (depth > 0) for (var b = 0; b < 2; b++) branch(p, d.clone().add(V(rr(-0.8, 0.8), rr(-0.2, 0.6), rr(-0.8, 0.8))).normalize(), len * 0.62, r * 0.55, depth - 1);
        else { var sph = new T.SphereGeometry(r * 0.6, 6, 4); sph.translate(p.x, p.y, p.z); dendGeos.push(sph); }
      }
      for (k = 0; k < (low ? 5 : 7); k++) { var da = k / 7 * Math.PI * 2; branch(SOMA.clone().add(V(Math.cos(da) * 0.3, 0.2, Math.sin(da) * 0.25)), V(Math.cos(da), rr(0.4, 1.2), Math.sin(da) * 0.8).normalize(), rr(1.0, 1.4), 0.07, low ? 1 : 2); }
      var dendM = new T.Mesh(merge(T, dendGeos), dendMat); NG.add(dendM);
      // axon with myelin sheath segments (Schwann cells) and nodes of Ranvier
      var axon = new T.CatmullRomCurve3([V(0, 1.72, 0), V(0.06, 1.2, 0.05), V(-0.1, 0.3, 0.1), V(0.08, -0.6, 0), V(-0.06, -1.5, -0.05), V(0, -2.15, 0)]);
      var axonM = new T.Mesh(new T.TubeGeometry(axon, 80, 0.035, 8, false), api.phys(0x9a5ac0, { roughness: 0.4, emissive: 0x5a2080, emissiveIntensity: 0.3 })); NG.add(axonM);
      var hill = new T.Mesh(new T.ConeGeometry(0.16, 0.35, 16, 1, true), dendMat); hill.position.set(0, 1.75, 0); hill.rotation.x = Math.PI; NG.add(hill);
      var NMy = 7, myGeos = [], nodes = [];
      for (k = 0; k < NMy; k++) {
        var u0 = 0.06 + k / NMy * 0.88, u1 = u0 + 0.88 / NMy - 0.022, a1 = axon.getPointAt(u0), a2 = axon.getPointAt(u1);
        var cap = new T.CapsuleGeometry(0.085, Math.max(0.01, a1.distanceTo(a2) - 0.17), 6, 14);
        var q4 = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), a2.clone().sub(a1).normalize());
        cap.applyQuaternion(q4); var mid2 = a1.clone().add(a2).multiplyScalar(0.5); cap.translate(mid2.x, mid2.y, mid2.z); myGeos.push(cap);
        nodes.push(axon.getPointAt(u1 + 0.011));
      }
      nodes.unshift(axon.getPointAt(0.04));
      var myelinMat = api.phys(0xe6dcc6, { roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.2, envMapIntensity: 0.45 });
      var myM = new T.Mesh(merge(T, myGeos), myelinMat); NG.add(myM);
      // axon terminals → boutons → synaptic cleft → postsynaptic dendrite
      var term = axon.getPointAt(1), boutons = [], tGeos = [];
      [V(-0.42, -2.75, 0.15), V(-0.14, -2.85, -0.12), V(0.16, -2.84, 0.12), V(0.44, -2.74, -0.08)].forEach(function (b) {
        var c = new T.CatmullRomCurve3([term.clone(), term.clone().lerp(b, 0.5).add(V(0, 0.05, 0)), b]); tGeos.push(new T.TubeGeometry(c, 10, 0.025, 6, false));
        var s = new T.SphereGeometry(0.1, 16, 12); s.scale(1, 0.8, 1); s.translate(b.x, b.y, b.z); tGeos.push(s); boutons.push(b);
      });
      var boutMat = api.phys(0x8a50b0, { roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.6, emissive: 0x7a30a0, emissiveIntensity: 0.25 });
      var boutM = new T.Mesh(merge(T, tGeos), boutMat); NG.add(boutM);
      var post = new T.CatmullRomCurve3([V(-1.1, -3.0, 0.1), V(-0.4, -3.08, 0), V(0.3, -3.06, 0.02), V(1.1, -2.98, -0.1)]);
      var postM = new T.Mesh(new T.TubeGeometry(post, 40, 0.11, 12, false), api.phys(0x2f9cb8, { roughness: 0.45, clearcoat: 0.5, envMapIntensity: 0.4, emissive: 0x1a5a6a, emissiveIntensity: 0.3 })); NG.add(postM);
      // neurotransmitter quanta crossing the cleft
      var NNt = low ? 24 : 60, nt = new T.InstancedMesh(new T.SphereGeometry(0.018, 6, 4), glowMat(0x9ff6ff), NNt), ntD = [];
      for (i = 0; i < NNt; i++) ntD.push({ b: boutons[i % 4], dx: rr(-0.06, 0.06), dz: rr(-0.06, 0.06), off: rand() });
      nt.frustumCulled = false; NG.add(nt);
      // action-potential glows (saltatory: they hop node to node)
      var NAP = 5, apMat = glowMat(0x7ff0ff), ap = new T.InstancedMesh(new T.SphereGeometry(0.13, 12, 8), apMat, NAP); ap.frustumCulled = false; NG.add(ap);
      var somaGlow = new T.Mesh(new T.SphereGeometry(0.6, 20, 14), new T.MeshBasicMaterial({ color: 0x7ff0ff, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }));
      somaGlow.position.copy(SOMA); NG.add(somaGlow);
      // magnifier link from the nerve to the neuron
      var linkMat = new T.LineDashedMaterial({ color: 0x9fd8ff, dashSize: 0.12, gapSize: 0.08, transparent: true, opacity: 0.55 });
      var lk = new T.Line(new T.BufferGeometry().setFromPoints([trunk.getPointAt(0.32), V(3.9 - 0.9, 1.0 + 2.1 * 0.95, 0.3)]), linkMat); lk.computeLineDistances(); root.add(lk);
      var ringM = new T.Mesh(new T.TorusGeometry(0.3, 0.012, 6, 40), new T.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.6 })); ringM.position.copy(trunk.getPointAt(0.32)); root.add(ringM);

      /* ================= signals ================= */
      var NV = low ? 16 : 30, vag = new T.InstancedMesh(new T.SphereGeometry(0.12, 14, 10), glowMat(0xffffff), NV), vD = [];
      vag.material.opacity = 0.42;
      for (i = 0; i < NV; i++) { var up = i % 5 !== 0; vD.push({ up: up, off: rand(), sp: rr(0.1, 0.16), ph: rand() * 6 }); }
      vag.frustumCulled = false; root.add(vag);
      var NSg = low ? 20 : 44, sig = new T.InstancedMesh(new T.IcosahedronGeometry(0.065, 1), glowMat(0x7dffb0), NSg), sgD = [];
      for (i = 0; i < NSg; i++) sgD.push({ m: Math.floor(rand() * NMb), br: i % 4, off: rand(), sp: rr(0.06, 0.1) });
      sig.frustumCulled = false; root.add(sig);

      /* ================= labels ================= */
      var brainParts = [hemL, hemR, cereb], vagusParts = [fasM, sheathM, vasaM, brM];
      api.part('Beyin yarıküreleri', [hemL, hemR, cereb, spark]);
      api.part('Bağırsak duvarı', [gutOut, gutIn]);
      api.part('Büyütülmüş nöron', [NG, lk, ringM]);
      api.part('Sinyal ışıkları', [vag, sig]);
      var L = {
        brain: api.label('Beyin', V(-1.2, 6.5, 0.4), { cls: 'big', part: brainParts }),
        stem: api.label('Beyin sapı', V(-0.35, 3.3, -0.5), { part: [stem] }),
        vagus: api.label('Vagus siniri (sinir demeti)', V(1.15, 0.5, 0.4), { part: vagusParts }),
        neuron: api.label('Nöron (büyütülmüş)', V(4.6, 3.6, 0.4), { part: [soma, nuc, nucl, dendM, hill] }),
        myelin: api.label('Miyelin + Ranvier düğümleri', V(4.45, 1.1, 0.4), { part: [myM, axonM] }),
        syn: api.label('Sinaps', V(4.9, -1.75, 0.4), { part: [boutM, postM, nt] }),
        ens: api.label('Enterik sinir sistemi', V(-3.9, -3.0, 0.4), { part: [ensM, gang] }),
        micro: api.label('Mikrobiyota sinyalleri', V(0.3, -5.45, 0.3), { cls: 'good', part: [mb, sig] }),
        alarm: api.label('Düzensiz, sık ateşleme', V(-1.4, 6.6, 0.4), { cls: 'warn', part: brainParts.concat([spark]) }),
        motil: api.label('Düzensiz bağırsak hareketi', V(-3.6, -5.3, 0.4), { cls: 'warn', part: [gutOut, gutIn] })
      };
      var SHOW = { normal: ['brain', 'stem', 'vagus', 'neuron', 'myelin', 'syn', 'ens', 'micro'], stressed: ['alarm', 'vagus', 'neuron', 'syn', 'motil', 'micro'] };

      /* ================= animation ================= */
      var fx = { st: 0 }, pulses = [], nextFire = 0.3, lastT = 0;
      var calm = new T.Color(0x38c8f0), alarm = new T.Color(0xff4a30), cAff = new T.Color(0x30c0f0), cEff = new T.Color(0xf0a030);
      function hash(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
      api.onFrame(function (t, dt) {
        var st = fx.st, i;
        if (t < lastT) { pulses.length = 0; nextFire = t + 0.3; }
        lastT = t;
        // ---- gut motility: regular peristaltic wave vs. erratic jitter
        for (i = 0; i <= GT; i++) {
          var u = i / GT, wave = Math.pow(Math.max(0, Math.sin((u * 3 - t * 0.35) * Math.PI * 2)), 6);
          var jit = Math.pow(Math.max(0, Math.sin(u * 23 + t * 6.3) * Math.sin(u * 9 - t * 3.1 + Math.sin(t * 1.7) * 3)), 3);
          ks[i] = 1 - 0.16 * wave * (1 - st) - 0.17 * jit * st;
        }
        deform(outerG, baseOut, ks); deform(innerG, baseIn, ks);
        // ---- microbes drift in the lumen
        for (i = 0; i < NMb; i++) {
          var m = mbD[i], fi = Math.round(m.u * GT), kk = ks[fi];
          surf(m.u, m.a + Math.sin(t * 0.6 + m.ph) * 0.2, m.r * kk, tmp);
          dm.position.copy(tmp); dm.rotation.set(m.rot.x + t * 0.8, m.rot.y, m.rot.z + t * 0.5); dm.scale.setScalar(1); dm.updateMatrix(); mb.setMatrixAt(i, dm.matrix);
          m.pos = m.pos || V(); m.pos.copy(tmp);
        }
        mb.instanceMatrix.needsUpdate = true;
        // ---- microbial signals: microbe → vagal ending → branch → trunk
        for (i = 0; i < NSg; i++) {
          var s = sgD[i], us = (s.off + t * s.sp) % 1, b = branches[s.br], vis = 1;
          if (us < 0.2) { b.getPointAt(1, tmp2); tmp.copy(mbD[s.m].pos).lerp(tmp2, us / 0.2); }
          else if (us < 0.38) b.getPointAt(1 - (us - 0.2) / 0.18, tmp);
          else { var ut = 1 - (us - 0.38) / 0.62, fr = Math.min(NSeg, Math.round(ut * NSeg)), sa = ut * 30 + i; trunk.getPointAt(ut, tmp).addScaledVector(frames.normals[fr], Math.cos(sa) * 0.24).addScaledVector(frames.binormals[fr], Math.sin(sa) * 0.24); }
          vis = Math.min(1, us * 20, (1 - us) * 12) * (i < NSg * (1 - 0.7 * st) ? 1 : 0);
          dm.position.copy(tmp); dm.rotation.set(t, t, 0); dm.scale.setScalar(vis + 0.0001); dm.updateMatrix(); sig.setMatrixAt(i, dm.matrix);
        }
        sig.instanceMatrix.needsUpdate = true;
        // ---- vagal traffic: afferent (up, cyan) and efferent (down, amber); stress makes it erratic and red
        for (i = 0; i < NV; i++) {
          var vd = vD[i], spd = vd.sp * (1 + st * (0.9 * Math.sin(t * 5 + vd.ph) + 0.6)), uv = ((vd.off + t * spd) % 1 + 1) % 1;
          trunk.getPointAt(vd.up ? 1 - uv : uv, tmp);
          var burst = st > 0 ? (0.6 + 0.4 * (hash(Math.floor(t * 6) + i) > 0.35 ? 1 : 0)) : 1;
          dm.position.copy(tmp); dm.rotation.set(0, 0, 0); dm.scale.setScalar((1 + 0.3 * st) * Math.min(1, uv * 10, (1 - uv) * 10) * lerp(1, burst, st) + 0.0001);
          dm.updateMatrix(); vag.setMatrixAt(i, dm.matrix);
          col.copy(vd.up ? cAff : cEff).lerp(alarm, st); vag.setColorAt(i, col);
        }
        vag.instanceMatrix.needsUpdate = true; if (vag.instanceColor) vag.instanceColor.needsUpdate = true;
        // ---- cortex sparkles
        for (i = 0; i < NSp; i++) {
          var sd = spD[i], f = sd.f * (1 + 2.5 * st), on = Math.pow(Math.max(0, Math.sin(t * f * 2 + sd.ph)), 12 - 8 * st);
          dm.position.copy(sd.p); dm.scale.setScalar(on * (1 + 0.5 * st) + 0.0001); dm.rotation.set(0, 0, 0); dm.updateMatrix(); spark.setMatrixAt(i, dm.matrix);
          spark.setColorAt(i, col.copy(calm).lerp(alarm, st));
        }
        spark.instanceMatrix.needsUpdate = true; if (spark.instanceColor) spark.instanceColor.needsUpdate = true;
        // ---- action potentials in the magnified neuron
        if (!api.reduced && t >= nextFire) {
          pulses.push(t); if (pulses.length > NAP) pulses.shift();
          nextFire = t + (st > 0.5 ? 0.12 + hash(t * 13.1) * 0.6 : 1.5);
        }
        var dur = lerp(0.9, 0.55, st), somaFlash = 0, termFlash = 0;
        for (i = 0; i < NAP; i++) {
          var p0 = pulses[i], show = 0;
          if (api.reduced && i === 0) { p0 = -0.5 * dur; t = 0; }
          if (p0 != null) {
            var pp = (t - p0) / dur;
            if (pp >= 0 && pp <= 1) {
              var ni = Math.min(nodes.length - 1, Math.floor(pp * nodes.length)), frac = pp * nodes.length - ni;
              tmp.copy(nodes[ni]); if (frac > 0.85 && ni < nodes.length - 1) tmp.lerp(nodes[ni + 1], (frac - 0.85) / 0.15);
              show = 1; somaFlash = Math.max(somaFlash, 1 - pp * 5); termFlash = Math.max(termFlash, (pp - 0.85) * 6);
            } else if (pp > 1 && pp < 1.5) termFlash = Math.max(termFlash, 1 - (pp - 1) * 2);
          }
          dm.position.copy(show ? tmp : SOMA); dm.rotation.set(0, 0, 0); dm.scale.setScalar(show ? 1 : 0.0001); dm.updateMatrix(); ap.setMatrixAt(i, dm.matrix);
        }
        ap.instanceMatrix.needsUpdate = true;
        apMat.color.copy(calm).lerp(alarm, st);
        somaGlow.material.color.copy(calm).lerp(alarm, st); somaGlow.material.opacity = clamp01(somaFlash) * 0.3;
        boutMat.emissiveIntensity = 0.25 + clamp01(termFlash) * 1.2;
        // neurotransmitter release after each arrival (continuous trickle + bursts)
        for (i = 0; i < NNt; i++) {
          var nd = ntD[i], un = (nd.off + t * 0.7) % 1, bb = nd.b;
          dm.position.set(bb.x + nd.dx * (1 + un), bb.y - 0.08 - un * 0.17, bb.z + nd.dz * (1 + un));
          dm.scale.setScalar((0.35 + clamp01(termFlash) * 1.2) * Math.sin(un * Math.PI) + 0.0001); dm.rotation.set(0, 0, 0); dm.updateMatrix(); nt.setMatrixAt(i, dm.matrix);
        }
        nt.instanceMatrix.needsUpdate = true;
        // stress tints
        brainMat.emissiveIntensity = st * (0.45 + 0.15 * Math.sin(t * 7));
        cereb.material.emissiveIntensity = brainMat.emissiveIntensity;
        fasMat.emissiveIntensity = st * (0.6 + 0.2 * Math.sin(t * 9));
        gutMat.emissiveIntensity = st * 0.15;
        ensMat.emissive.copy(new T.Color(0xd09a20)).lerp(alarm, st); gangMat.emissive.copy(new T.Color(0xffb020)).lerp(alarm, st);
        gangMat.emissiveIntensity = 0.6 + 0.4 * Math.sin(t * (2 + 8 * st));
      });

      function setState(id) {
        var s = id === 'stressed';
        api.tween(fx, 'st', s ? 1 : 0, 1.4);
        Object.keys(L).forEach(function (k) { L[k].show(SHOW[s ? 'stressed' : 'normal'].indexOf(k) >= 0); });
        L.micro.setText(s ? 'Mikrobiyal sinyaller azaldı' : 'Mikrobiyota sinyalleri');
        L.micro.el.classList.toggle('warn', s); L.micro.el.classList.toggle('good', !s);
        L.vagus.setText(s ? 'Vagus: alarm tonu' : 'Vagus siniri (sinir demeti)');
        L.vagus.el.classList.toggle('warn', s);
        api.moveCamera(s ? [-1.4, 0.9, 16.0] : [0.6, 0.7, 16.4], [0.4, 0.75, 0], 1.4);
      }
      Object.keys(L).forEach(function (k) { L[k].show(SHOW.normal.indexOf(k) >= 0); });
      return { setState: setState };
    }
  };
})();
