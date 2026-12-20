/* Scene: glucose — a patch of cell membrane in cross-section: blood side above (red blood cells, insulin, glucose
   rings), cytoplasm below. Insulin binds the dimeric insulin receptor (Λ-shaped ectodomain, kinase domains inside),
   the kinases autophosphorylate and signal IRS-1 → PI3K → Akt, GLUT4 storage vesicles rise and fuse with the membrane
   and glucose enters through the new GLUT4 channels. Resistant: weak signalling, few GLUT4, glucose and extra insulin
   pile up in the blood. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function merge(T, list) {
    var pos = [], nor = [], idx = [], off = 0;
    list.forEach(function (g) {
      var p = g.attributes.position, n = g.attributes.normal;
      if (!n) { g.computeVertexNormals(); n = g.attributes.normal; }
      for (var i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); }
      if (g.index) for (var j = 0; j < g.index.count; j++) idx.push(g.index.getX(j) + off);
      else for (var k = 0; k < p.count; k++) idx.push(k + off);
      off += p.count; g.dispose();
    });
    var out = new T.BufferGeometry();
    out.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    out.setIndex(idx);
    return out;
  }
  function seeded(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp01(x); return x * x * (3 - 2 * x); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  FM_SCENES.glucose = {
    title: 'İnsülin ve glikoz: hücre kapısı',
    states: [
      { id: 'sensitive', label: 'İnsüline duyarlı',
        info: 'İnsülin, reseptörünün dış kollarına bağlanır; içerideki kinaz uçları birbirini fosforlar ve sinyal IRS-1 → PI3K → Akt zinciriyle iletilir. Bu sinyal, GLUT4 taşıyıcılarını taşıyan keseciklerin zara kaynaşmasını sağlar ve glikoz halkaları hızla hücreye girer. Kan şekeri az miktarda insülinle dengede kalır.' },
      { id: 'resistant', label: 'İnsülin direnci',
        info: 'Reseptör insüline bağlansa da içerideki sinyal zayıftır: az sayıda GLUT4 zara ulaşır ve glikoz kan tarafında birikir. Pankreas bunu daha fazla insülin salgılayarak telafi etmeye çalışır; yüksek insülin, kan şekeri yükselmeden yıllar önce başlayabilir. Hareket, uyku, kas kütlesi ve beslenme bu sinyali güçlendirebilir.' }
    ],
    camera: { pos: [0.3, 2.2, 13.8], target: [0, 0.2, 0] },
    bg: ['#3a2a3e', '#0a0710'],
    bloom: { strength: 0.5, radius: 0.45, threshold: 0.9 },

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D(), PI = Math.PI;
      var UP = new T.Vector3(0, 1, 0), S = { k: 0 }, i, j;
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      function X(geo, x, y, z, rx, ry, rz, s) { dm.position.set(x || 0, y || 0, z || 0); dm.rotation.set(rx || 0, ry || 0, rz || 0); dm.scale.setScalar(s || 1); dm.updateMatrix(); geo.applyMatrix4(dm.matrix); return geo; }
      function P(c, o) { return api.phys(c, Object.assign({ roughness: 0.42, clearcoat: 0.3, envMapIntensity: 0.45, emissive: c, emissiveIntensity: 0.06 }, o || {})); }
      function setI(mesh, k, x, y, z, s, rx, ry, rz) { dm.position.set(x, y, z); dm.rotation.set(rx || 0, ry || 0, rz || 0); dm.scale.setScalar(s + 0.0001); dm.updateMatrix(); mesh.setMatrixAt(k, dm.matrix); }

      /* ================= MEMBRANE (cross-section) ================= */
      var MX = 7.2, MZ = 3.4, HY = 0.42;
      var REC = [[-4.7, -1.3], [-0.7, 1.5], [2.4, -1.2], [5.2, 1.1]], HERO = 1;
      var GL = [[-5.9, 1.2], [-3.1, -0.2], [-2.6, 2.0], [0.9, 0.0], [1.9, 2.1], [3.7, 0.7], [4.1, -2.0], [6.1, -0.4]];
      var FUSE_RES = { 3: 1 };
      var SP = low ? 0.42 : 0.32, hp = [];
      for (var lx = -MX + SP / 2; lx < MX; lx += SP) for (var lz = -MZ + SP / 2; lz < MZ; lz += SP) {
        var nearR = REC.some(function (r) { return Math.abs(lx - r[0]) < 0.6 && Math.abs(lz - r[1]) < 0.35; });
        if (nearR) continue;
        hp.push([lx, HY, lz]); hp.push([lx + SP / 2, -HY, lz]);
      }
      var headMat = P(0xe98b7c, { roughness: 0.35, emissiveIntensity: 0.04 });
      var heads = new T.InstancedMesh(new T.SphereGeometry(SP * 0.5, 6, 4), headMat, hp.length);
      hp.forEach(function (h, k) { setI(heads, k, h[0], h[1], h[2], 1); });
      root.add(heads); heads.receiveShadow = !low;
      // heads that must make room for each fused GLUT4
      var glHeads = GL.map(function (g) { var l = []; hp.forEach(function (h, k) { if (Math.hypot(h[0] - g[0], h[2] - g[1]) < 0.5) l.push(k); }); return l; });
      // core with lipid-tail texture on the cut face
      var tc = document.createElement('canvas'); tc.width = 256; tc.height = 64;
      var tg = tc.getContext('2d'); tg.fillStyle = '#efc56a'; tg.fillRect(0, 0, 256, 64);
      tg.strokeStyle = 'rgba(180,110,40,0.6)'; tg.lineWidth = 2.2;
      for (var tx = 3; tx < 256; tx += 7) { tg.beginPath(); tg.moveTo(tx, 0); tg.bezierCurveTo(tx + 3, 14, tx - 3, 22, tx, 29); tg.moveTo(tx + 3, 35); tg.bezierCurveTo(tx + 6, 43, tx, 50, tx + 3, 64); tg.stroke(); }
      var tailTex = new T.CanvasTexture(tc); tailTex.wrapS = T.RepeatWrapping; tailTex.repeat.set(16, 1);
      if (T.sRGBEncoding) tailTex.encoding = T.sRGBEncoding;
      var core = new T.Mesh(new T.BoxGeometry(MX * 2, HY * 2 - 0.1, MZ * 2), api.tissue(0xffffff, { map: tailTex, roughness: 0.7, sheen: 0, envMapIntensity: 0.5 }));
      root.add(core); core.receiveShadow = !low;

      /* ================= BLOOD SIDE: red blood cells ================= */
      var rbcProf = [], RR = 0.95;
      for (i = 0; i <= 24; i++) { var rho = i / 24, z = Math.sqrt(Math.max(0, 1 - rho * rho)) * (0.207 + 2.003 * rho * rho - 1.123 * Math.pow(rho, 4)) * 0.5; rbcProf.push(new T.Vector2(rho * RR, z * RR)); }
      for (i = 23; i >= 0; i--) rbcProf.push(new T.Vector2(rbcProf[i].x, -rbcProf[i].y));
      var rbcGeo = new T.LatheGeometry(rbcProf, low ? 24 : 40);
      var rbcMat = api.tissue(0x960f1c, { roughness: 0.45, sheen: 0.4, sheenColor: new T.Color(0xff8a80), envMapIntensity: 0.5 });
      var RBC = [[-5.4, 3.7, -3.2, 0.9, 0.2], [-2.0, 4.4, -3.8, 1.3, -0.4], [1.6, 3.9, -3.0, 0.5, 0.6], [4.6, 4.5, -3.6, 1.1, 0.1], [6.6, 3.3, -2.4, 0.7, -0.6], [-7.0, 2.6, -1.6, 1.0, 0.5]];
      var rbc = new T.InstancedMesh(rbcGeo, rbcMat, RBC.length); root.add(rbc);
      RBC.forEach(function (r, k) { setI(rbc, k, r[0], r[1], r[2], 1, r[3], r[4], 0.3); });

      /* ================= CYTOPLASM floor + cytoskeleton ================= */
      var floor = new T.Mesh(new T.PlaneGeometry(MX * 2 + 6, MZ * 2 + 4), new T.MeshBasicMaterial({ color: 0x6fb9cf, transparent: true, opacity: 0.12, depthWrite: false }));
      floor.rotation.x = -PI / 2; floor.position.y = -3.4;
      var fgs = [], rf = seeded(9);
      for (i = 0; i < (low ? 4 : 7); i++) {
        var pts = [], x0 = (rf() - 0.5) * 13, z0 = (rf() - 0.5) * 6;
        for (j = 0; j < 5; j++) pts.push(V(x0 + j * 0.9 * (rf() - 0.3), -1.4 - rf() * 1.8, z0 + (rf() - 0.5) * 1.5));
        fgs.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, 0.014, 4, false));
      }
      var cytoSk = new T.Mesh(merge(T, fgs), P(0x3f8f86, { emissiveIntensity: 0.05 })); root.add(cytoSk);

      /* ================= INSULIN RECEPTORS (dimeric, Λ-shaped) ================= */
      var aMat = P(0x1aa596, { roughness: 0.4 }), bMat = P(0x137a90), kinMat = P(0x2fc7a9, { emissiveIntensity: 0.1 });
      function recGeos() {
        var al = [], bl = [], kl = [];
        [-1, 1].forEach(function (s) {
          var path = [V(s * 0.24, HY + 0.05, 0), V(s * 0.42, 1.0, 0.02), V(s * 0.62, 1.6, 0), V(s * 0.5, 2.15, -0.02), V(s * 0.16, 2.2, 0)];
          var cv = new T.CatmullRomCurve3(path);
          al.push(new T.TubeGeometry(cv, 30, 0.1, 8, false));
          for (var d = 0; d < 7; d++) { var p = cv.getPoint(d / 6); al.push(X(new T.SphereGeometry(0.17 - d * 0.006, 12, 9), p.x, p.y, p.z + (d % 2 ? 0.07 : -0.07))); }
          bl.push(X(new T.CylinderGeometry(0.075, 0.075, HY * 2 + 0.3, 8), s * 0.22, 0, 0));
          bl.push(X(new T.CylinderGeometry(0.06, 0.06, 0.5, 8), s * 0.26, -HY - 0.25, 0));
          var rk = seeded(s > 0 ? 3 : 4);
          for (var q = 0; q < 9; q++) kl.push(X(new T.SphereGeometry(0.15 + rk() * 0.06, 10, 8), s * 0.36 + (rk() - 0.5) * 0.35, -1.15 + (rk() - 0.5) * 0.4, (rk() - 0.5) * 0.35));
        });
        bl.push(X(new T.CylinderGeometry(0.03, 0.03, 0.34, 6), 0, 2.2, 0, 0, 0, PI / 2)); // disulfide bridge
        return [merge(T, al), merge(T, bl), merge(T, kl)];
      }
      var rg = recGeos();
      var recs = REC.map(function (r) {
        var g = new T.Group(); g.position.set(r[0], 0, r[1]); root.add(g);
        g.add(new T.Mesh(rg[0], aMat)); g.add(new T.Mesh(rg[1], bMat));
        var kin = new T.Mesh(rg[2], kinMat); g.add(kin);
        api.shadow(g, true, false);
        return { g: g, kin: kin };
      });
      // phosphate tags (P) on the kinase domains
      var phosMat = new T.MeshStandardMaterial({ color: 0xffa630, emissive: 0xff8a00, emissiveIntensity: 0.9, roughness: 0.3 });
      var NP = REC.length * 4, phos = new T.InstancedMesh(new T.SphereGeometry(0.08, 10, 8), phosMat, NP); phos.frustumCulled = false; root.add(phos);

      /* ================= SIGNALLING CASCADE ================= */
      var R0 = REC[HERO], g4 = GL[3];
      function cluster(seed, n, cx, cy, cz, sx, r0, r1) { var rn = seeded(seed), l = []; for (var q = 0; q < n; q++) l.push(X(new T.SphereGeometry(r0 + rn() * (r1 - r0), 10, 8), cx + (rn() - 0.5) * sx, cy + (rn() - 0.5) * sx, cz + (rn() - 0.5) * sx)); return merge(T, l); }
      var NODES = [
        { name: 'IRS-1', p: V(R0[0] + 1.0, -1.75, R0[1] + 0.2), c: 0x2a5ae0 },
        { name: 'PI3K', p: V(R0[0] + 1.9, -1.1, R0[1] - 0.3), c: 0x8a30e0 },
        { name: 'Akt', p: V(R0[0] + 2.6, -2.0, R0[1] - 0.9), c: 0xe0287a }
      ];
      var nodeMats = [];
      NODES.forEach(function (n, k) {
        var m = P(n.c, { emissiveIntensity: 0.15 }); nodeMats.push(m);
        var mesh = new T.Mesh(cluster(31 + k, 8, 0, 0, 0, 0.42, 0.13, 0.19), m); mesh.position.copy(n.p); root.add(mesh); n.mesh = mesh;
      });
      var heroPath = new T.CatmullRomCurve3([V(R0[0] + 0.3, -1.2, R0[1]), NODES[0].p, NODES[1].p, V(NODES[1].p.x + 0.2, -0.6, NODES[1].p.z), NODES[2].p, V(g4[0], -2.3, g4[1])]);
      var otherPaths = REC.map(function (r, k) {
        var g = GL[[1, 3, 5, 7][k]];
        return new T.CatmullRomCurve3([V(r[0], -1.25, r[1]), V((r[0] + g[0]) / 2, -2.2, (r[1] + g[1]) / 2), V(g[0], -2.3, g[1])]);
      });
      var pathMat = new T.MeshBasicMaterial({ color: 0x6ff0d6, transparent: true, opacity: 0.35, depthWrite: false });
      var heroTube = new T.Mesh(new T.TubeGeometry(heroPath, 90, 0.025, 6, false), pathMat); root.add(heroTube);
      otherPaths.forEach(function (c, k) { if (k !== HERO) root.add(new T.Mesh(new T.TubeGeometry(c, 30, 0.02, 5, false), pathMat)); });
      var pulseMat = new T.MeshBasicMaterial({ color: 0xa6fff0, transparent: true, opacity: 1, depthWrite: false, blending: T.AdditiveBlending });
      var NPu = 18, pulses = new T.InstancedMesh(new T.SphereGeometry(0.09, 10, 8), pulseMat, NPu); pulses.frustumCulled = false; root.add(pulses);
      // PIP3 lipids lighting up on the inner leaflet
      var NPip = 14, pipMat = new T.MeshStandardMaterial({ color: 0xd6a0ff, emissive: 0xb070ff, emissiveIntensity: 0.9 });
      var pip = new T.InstancedMesh(new T.SphereGeometry(0.1, 8, 6), pipMat, NPip); pip.frustumCulled = false; root.add(pip);
      var pipPos = [];
      for (i = 0; i < NPip; i++) { var a = i / NPip * PI * 2; pipPos.push(V(NODES[1].p.x + Math.cos(a) * (0.5 + (i % 3) * 0.18), -HY - 0.02, NODES[1].p.z + Math.sin(a) * (0.4 + (i % 2) * 0.2))); }

      /* ================= GLUT4: storage vesicles → membrane ================= */
      var glutParts = [];
      for (i = 0; i < 12; i++) { var aa = i / 12 * PI * 2; glutParts.push(X(new T.CapsuleGeometry(0.075, 1.45, 3, 8), Math.cos(aa) * 0.26, 0, Math.sin(aa) * 0.26, Math.sin(aa) * 0.18, 0, -Math.cos(aa) * 0.18)); }
      var glutMat = P(0x1838d8, { emissive: 0x1030b0, emissiveIntensity: 0.4, roughness: 0.32, clearcoat: 0.5 }); // saturated blue so the channel never reads as one of the white glucose rings
      var glut = new T.InstancedMesh(merge(T, glutParts), glutMat, GL.length); glut.frustumCulled = false; root.add(glut); glut.castShadow = !low;
      var vesMat = api.phys(0x9fc4ff, { transparent: true, opacity: 0.16, roughness: 0.15, clearcoat: 0.4, depthWrite: false, envMapIntensity: 0.25, emissive: 0x3a6fd8, emissiveIntensity: 0.25 }); // thin veil: the GLUT4 cargo inside stays visible
      var ves = new T.InstancedMesh(new T.SphereGeometry(0.62, 24, 16), vesMat, GL.length); ves.frustumCulled = false; root.add(ves);
      var GU = GL.map(function (g, k) { return { x: g[0], z: g[1], p: 0, d: k * 0.09, depth: -2.35 - (k % 3) * 0.3 }; });
      var lastFused = GL.map(function () { return -1; });

      /* ================= INSULIN + GLUCOSE ================= */
      var insParts = [X(new T.CapsuleGeometry(0.06, 0.2, 3, 8), 0, 0.05, 0, 0, 0, 0.3), X(new T.CapsuleGeometry(0.06, 0.28, 3, 8), 0.06, -0.07, 0.04, 0, 0, -0.4)];
      var insMat = new T.MeshStandardMaterial({ color: 0xf6b52a, emissive: 0xd07a00, emissiveIntensity: 0.45, roughness: 0.3, metalness: 0.2 });
      var NI = low ? 40 : 70, ins = new T.InstancedMesh(merge(T, insParts), insMat, NI); ins.frustumCulled = false; root.add(ins);
      var rh = seeded(13), insHome = [];
      for (i = 0; i < NI; i++) insHome.push(V((rh() - 0.5) * 13.5, 1.4 + rh() * 2.8, (rh() - 0.5) * 6.4));
      var NG = low ? 90 : 150;
      var ringGeo = merge(T, [new T.TorusGeometry(0.17, 0.045, 6, 6), X(new T.CylinderGeometry(0.025, 0.025, 0.14, 5), 0.2, 0.08, 0, 0, 0, 0.9), X(new T.CylinderGeometry(0.025, 0.025, 0.14, 5), -0.17, -0.12, 0, 0, 0, 2.3)]);
      var gluMat = P(0xf4f6ff, { emissiveIntensity: 0.12, roughness: 0.3 });
      var glu = new T.InstancedMesh(ringGeo, gluMat, NG); glu.frustumCulled = false; root.add(glu);
      var oxy = new T.InstancedMesh(new T.SphereGeometry(0.06, 8, 6), P(0xf0453a), NG); oxy.frustumCulled = false; root.add(oxy);
      var rg2 = seeded(29), gS = [];
      for (i = 0; i < NG; i++) gS.push({ x: (rg2() - 0.5) * 13.6, y: 1.0 + rg2() * 3.4, z: (rg2() - 0.5) * 6.4, p: rg2(), h: rg2(), r: rg2() * 6 });
      var ringO = V(0.17, 0, 0);

      /* ================= LABELS ================= */
      var nodeMeshes = NODES.map(function (n) { return n.mesh; });
      api.part('Hücre zarı', [heads, core]);
      api.part('Glikoz', [glu, oxy]);
      api.part('Alyuvarlar', [rbc]);
      api.part('İnsülin', [ins]);
      var L = {
        blood: api.label('Kan (hücre dışı)', [-6.2, 4.3, -2.0], { cls: 'big', part: [rbc] }),
        cyto: api.label('Hücre içi', [-6.4, -2.9, 2.4], { cls: 'big', part: [cytoSk] }),
        rec: api.label('İnsülin reseptörü', [R0[0] - 0.2, 2.75, R0[1]], { part: [recs[HERO].g] }),
        ins: api.label('İnsülin', [R0[0] + 0.1, 2.25, R0[1] + 0.4], { cls: 'good', part: 'İnsülin' }),
        glut: api.label('GLUT4 kanalı', [g4[0] + 0.5, 0.9, g4[1] + 0.5], { cls: 'good', part: [glut] }),
        glu: api.label('Glikoz', [gS[5].x, gS[5].y + 0.45, gS[5].z], { part: 'Glikoz' }),
        cas: api.label('IRS-1 → PI3K → Akt', [NODES[1].p.x + 0.4, -2.75, NODES[1].p.z + 0.4], { part: nodeMeshes.concat([heroTube]) }),
        mem: api.label('Hücre zarı', [6.4, 0.7, 3.4], { part: 'Hücre zarı' }),
        weak: api.label('Sinyal zayıf', [NODES[1].p.x, -0.95, NODES[1].p.z + 0.6], { cls: 'warn', part: nodeMeshes.concat([heroTube]) }),
        pile: api.label('Glikoz kanda birikiyor', [1.8, 4.9, 0], { cls: 'warn', part: 'Glikoz' }),
        more: api.label('Daha fazla insülin', [-2.8, 3.0, 1.6], { cls: 'warn', part: 'İnsülin' })
      };
      L.weak.show(false); L.pile.show(false); L.more.show(false);

      /* ================= ANIMATION ================= */
      var tmp = V(0, 0, 0), aV = V(0, 0, 0), bV = V(0, 0, 0), clock = 0;
      api.onFrame(function (t, dt) {
        var k = S.k; clock += dt;
        // receptors: kinase glow + phosphates
        recs.forEach(function (r, n) {
          var on = lerp(1, 0.25, k), pul = 0.7 + 0.3 * Math.sin(t * 3 + n);
          r.kin.scale.x = lerp(0.86, 1, k); // kinases pulled together when active
          for (var q = 0; q < 4; q++) {
            var s2 = q < 2 ? -1 : 1, ph = (q % 2) * 0.3;
            var vis = clamp01(on * 1.6 - q * 0.15 * k * 3);
            setI(phos, n * 4 + q, REC[n][0] + s2 * (0.52 + ph * 0.3) * r.kin.scale.x, -1.0 - ph, REC[n][1] + 0.25, vis * pul);
          }
        });
        phos.instanceMatrix.needsUpdate = true;
        kinMat.emissiveIntensity = lerp(0.45, 0.05, k) * (0.8 + 0.2 * Math.sin(t * 3));
        nodeMats.forEach(function (m, q) { m.emissiveIntensity = lerp(0.5, 0.06, k) * (0.75 + 0.25 * Math.sin(t * 3 - q)); });
        pathMat.opacity = lerp(0.45, 0.1, k);
        // signal pulses: hero path dense, other paths lighter
        var nOn = Math.round(lerp(NPu, 4, k));
        for (var q2 = 0; q2 < NPu; q2++) {
          var hero = q2 < 10, u = ((q2 % 10) / 10 + clock * (hero ? 0.22 : 0.35)) % 1;
          (hero ? heroPath : otherPaths[(q2 % 4)]).getPoint(u, tmp);
          setI(pulses, q2, tmp.x, tmp.y, tmp.z, (q2 < nOn ? 1 : 0) * (0.7 + 0.5 * Math.sin(u * PI)));
        }
        pulses.instanceMatrix.needsUpdate = true;
        for (q2 = 0; q2 < NPip; q2++) setI(pip, q2, pipPos[q2].x, pipPos[q2].y, pipPos[q2].z, lerp(1, 0.25, k) * (0.8 + 0.2 * Math.sin(t * 4 + q2)));
        pip.instanceMatrix.needsUpdate = true;
        // GLUT4 vesicles: rise, fuse, channel sits in the membrane
        for (var g = 0; g < GU.length; g++) {
          var G = GU[g];
          var want = lerp(1, FUSE_RES[g] ? 1 : 0, k);
          if (api.reduced) G.p = want; else G.p += (want - G.p) * Math.min(1, dt * (0.9 - G.d));
          var rise = ease(G.p / 0.7), fuse = ease((G.p - 0.7) / 0.3);
          var vy = lerp(G.depth, -0.95, rise), bob = (1 - G.p) * 0.08 * Math.sin(t * 1.3 + g);
          setI(ves, g, G.x, vy + bob - fuse * 0.3, G.z, 1 - fuse * 0.95);
          ves.setMatrixAt(g, (dm.scale.set(1 - fuse * 0.3, Math.max(0.02, 1 - fuse), 1 - fuse * 0.3).multiplyScalar(fuse > 0.97 ? 0.0001 : 1), dm.updateMatrix(), dm.matrix));
          setI(glut, g, G.x, lerp(vy + 0.25 + bob, 0, fuse), G.z, lerp(0.7, 1, fuse), 0, t * 0.1 + g, 0);
          var fused = fuse > 0.6 ? 1 : 0;
          if (fused !== lastFused[g]) { lastFused[g] = fused; glHeads[g].forEach(function (hk) { var h = hp[hk]; setI(heads, hk, h[0], h[1], h[2], fused ? 0 : 1); }); heads.instanceMatrix.needsUpdate = true; }
          G.fuse = fuse;
        }
        ves.instanceMatrix.needsUpdate = true; glut.instanceMatrix.needsUpdate = true;
        // insulin: bound pairs on receptors + free hormone (more in resistance)
        var visIns = lerp(18, NI, k);
        for (i = 0; i < NI; i++) {
          var sc = clamp01(visIns - i);
          if (i < REC.length * 2) {
            var rr = REC[i >> 1], sd = i % 2 ? 1 : -1;
            setI(ins, i, rr[0] + sd * 0.22, 2.02 + 0.03 * Math.sin(t * 2 + i), rr[1] + 0.12, 1.1, 0, 0, sd * 0.4);
          } else {
            var H = insHome[i];
            setI(ins, i, H.x + 0.35 * Math.sin(t * 0.35 + i), H.y + 0.25 * Math.sin(t * 0.5 + i * 2), H.z + 0.3 * Math.cos(t * 0.3 + i), sc, t * 0.5 + i, t * 0.4, 0);
          }
        }
        ins.instanceMatrix.needsUpdate = true;
        // glucose: drifting in blood, entering through fused GLUT4s
        var enterFrac = lerp(0.85, 0.12, k);
        for (i = 0; i < NG; i++) {
          var q = gS[i], e = clamp01((enterFrac - q.h) * 10);
          var gi = [3, 0, 1, 2, 4, 5, 6, 7][i % 8]; if (k > 0.5) gi = 3;
          var GG = GU[gi]; if (!(GG.fuse > 0.6)) { GG = GU[3]; }
          var pile = k * (q.h > 0.6 ? 1 : 0);
          aV.set(q.x + 0.35 * Math.sin(t * 0.3 + i), q.y - pile * (q.y - 1.0) * 0.55 + 0.25 * Math.sin(t * 0.5 + i * 1.3), q.z + 0.3 * Math.cos(t * 0.27 + i));
          var u = (q.p + clock * 0.1) % 1, scl = 1;
          if (u < 0.55) { var f = ease(u / 0.55); bV.set(lerp(q.x, GG.x, f), lerp(q.y + 0.4, 0.9, f), lerp(q.z, GG.z, f)); }
          else if (u < 0.72) { var f2 = (u - 0.55) / 0.17; bV.set(GG.x, lerp(0.9, -0.9, f2), GG.z); }
          else { var f3 = ease((u - 0.72) / 0.28); bV.set(GG.x + (q.x - GG.x) * 0.2 * f3, lerp(-0.9, -2.8, f3), GG.z + (q.z - GG.z) * 0.2 * f3); scl = 1 - f3 * 0.85; }
          tmp.copy(aV).lerp(bV, e);
          var s3 = lerp(1, scl, e);
          dm.position.copy(tmp); dm.rotation.set(0.6 + q.r + t * 0.3, q.r + t * 0.4, 0.3); dm.scale.setScalar(s3); dm.updateMatrix(); glu.setMatrixAt(i, dm.matrix);
          aV.copy(ringO).applyEuler(dm.rotation).multiplyScalar(s3).add(tmp);
          setI(oxy, i, aV.x, aV.y, aV.z, s3);
        }
        glu.instanceMatrix.needsUpdate = true; oxy.instanceMatrix.needsUpdate = true;
      });

      return {
        setState: function (id) {
          var res = id === 'resistant';
          api.tween(S, 'k', res ? 1 : 0, 1.8);
          L.weak.show(res); L.pile.show(res); L.more.show(res);
          L.cas.el.classList.toggle('warn', res);
          api.lerpColor(gluMat, res ? 0xfff2e0 : 0xf4f6ff, 1.2);
          api.moveCamera(res ? [0.6, 2.8, 13.2] : [0.3, 2.2, 13.8], res ? [0.3, 0.6, 0] : [0, 0.2, 0], 1.4);
        }
      };
    }
  };
})();
