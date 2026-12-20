/* Scene: mito — premium cut-away mitochondrion (double membrane, folded cristae with lumens, matrix granules,
   mtDNA rings) + zoomed inner-membrane panel: complexes I–IV, CoQ, cytochrome c and a rotating ATP synthase,
   with electrons, protons (H+), ATP, ADP and water moving along their real paths. */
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
  function capsProf(T, r, h, n) {
    var pts = [];
    for (var i = 0; i <= n; i++) {
      var y = -h + 2 * h * i / n, cap = h - r, ay = Math.abs(y);
      var rr = ay > cap ? r * Math.sqrt(Math.max(0, 1 - Math.pow((ay - cap) / r, 2))) : r;
      pts.push(new T.Vector2(Math.max(rr, 0.002), y));
    }
    return pts;
  }
  function stadium(T, path, h, r, hole) {
    var c = h - r;
    if (!hole) { path.moveTo(-c, -r); path.lineTo(c, -r); path.absarc(c, 0, r, -Math.PI / 2, Math.PI / 2, false); path.lineTo(-c, r); path.absarc(-c, 0, r, Math.PI / 2, Math.PI * 1.5, false); }
    else { path.moveTo(-c, -r); path.absarc(-c, 0, r, Math.PI * 1.5, Math.PI / 2, true); path.lineTo(c, r); path.absarc(c, 0, r, Math.PI / 2, -Math.PI / 2, true); path.lineTo(-c, -r); }
    return path;
  }

  FM_SCENES.mito = {
    title: "Mitokondri ve enerji üretimi",
    states: [
      { id: "healthy", label: "Sağlıklı", info: "Besinlerden gelen elektronlar (mavi) iç zardaki komplekslerden (I → CoQ → III → sitokrom c → IV) geçer ve sonunda oksijenle birleşip suya dönüşür. Bu sırada kompleksler protonları (H+, pembe) zarlar arası boşluğa pompalar; protonlar ATP sentazdan geri akarken onu bir türbin gibi döndürür ve altın renkli ATP üretilir. Yeterli besin öğesi ve oksijenle zincir akıcı çalışır." },
      { id: "stressed", label: "Stres altında", info: "Besin öğesi eksikliği (örneğin B vitaminleri, demir, CoQ10), toksinler, iltihap veya hareketsizlik zinciri yavaşlatır: akış kesik kesik ilerler, proton farkı azalır ve çok daha az ATP üretilir. Zincirden sızan elektronlar serbest radikallere (ROS, kırmızı kıvılcımlar) dönüşür ve kristaları hasar verir. Bu, yorgunluk ve hücre hasarının ortak bir mekanizmasıdır." }
    ],
    camera: { pos: [0, -0.6, 10.2], target: [0, -0.5, 0] },
    bg: ['#2a3550', '#070a14'],
    bloom: { strength: 0.55, radius: 0.45, threshold: 0.9 },

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D(), PI = Math.PI;
      var UP = new T.Vector3(0, 1, 0);
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      // less env/specular glare than the default tissue: the warm reds were washing out to the same pale pink
      function tis(c, o) { return api.tissue(c, Object.assign({ sheen: 0.0, clearcoat: 0.12, envMapIntensity: 0.28, specularIntensity: 0.55 }, o || {})); }
      function X(geo, x, y, z, rx, ry, rz, s) { dm.position.set(x || 0, y || 0, z || 0); dm.rotation.set(rx || 0, ry || 0, rz || 0); dm.scale.setScalar(s || 1); dm.updateMatrix(); geo.applyMatrix4(dm.matrix); return geo; }

      /* ================= MITOCHONDRION BODY ================= */
      var BY = 2.15, BS = 0.82;
      var body = new T.Group(); body.position.set(0, BY, -0.6); body.scale.setScalar(BS); root.add(body);
      var HO = 4.1, RO = 1.55, HI = 3.88, RI = 1.33;
      var outerMat = tis(0xd9683f, { side: T.DoubleSide, roughness: 0.42, emissive: 0xd9683f, emissiveIntensity: 0.05 });
      var innerMat = tis(0xb3372a, { side: T.DoubleSide, roughness: 0.5, emissive: 0xb3372a, emissiveIntensity: 0.04 });
      // matrix: pale ochre, so the deep-red cristae folds read clearly against it (both used to be salmon)
      var matrixMat = tis(0xd2a862, { side: T.BackSide, roughness: 0.6 });
      var LS = low ? 24 : 40;
      var outer = new T.Mesh(new T.LatheGeometry(capsProf(T, RO, HO, low ? 30 : 56), LS, PI / 2, PI), outerMat);
      var inner = new T.Mesh(new T.LatheGeometry(capsProf(T, RI, HI, low ? 30 : 56), LS, PI / 2, PI), innerMat);
      var matrixWall = new T.Mesh(new T.LatheGeometry(capsProf(T, RI - 0.05, HI - 0.05, low ? 30 : 56), LS, PI / 2, PI), matrixMat);
      [outer, inner, matrixWall].forEach(function (m) { m.rotation.z = PI / 2; body.add(m); });
      // cut-face bands (double membrane seen in section)
      function band(h1, r1, h2, r2, mat) {
        var s = stadium(T, new T.Shape(), h1, r1);
        s.holes.push(stadium(T, new T.Path(), h2, r2, true));
        var m = new T.Mesh(new T.ShapeGeometry(s, 48), mat); m.position.z = 0.004; body.add(m); return m;
      }
      var rimOMat = tis(0xf2a07a, { side: T.DoubleSide, emissive: 0xf2a07a, emissiveIntensity: 0.08 });
      var rimIMat = tis(0xe0604a, { side: T.DoubleSide, emissive: 0xe0604a, emissiveIntensity: 0.08 });
      var outerBand = band(HO, RO, HO - 0.08, RO - 0.08, rimOMat);
      var innerBand = band(HI + 0.02, RI + 0.02, HI - 0.06, RI - 0.06, rimIMat);
      api.shadow(body, true, true);

      // cristae: tongue-shaped double-membrane folds with an inner lumen, bent and fitted to the curved wall
      var cristaMat = tis(0xa8201a, { side: T.DoubleSide, roughness: 0.45, emissive: 0xa8201a, emissiveIntensity: 0.12 });
      var cristae = [], NC = low ? 9 : 13, rr = seeded(7);
      for (var i = 0; i < NC; i++) {
        var top = i % 2 === 0, L = 1.3 + rr() * 0.55, w = 0.32 + rr() * 0.07, D = 1.45;
        var sh = new T.Shape();
        sh.moveTo(-w / 2, 0.12); sh.lineTo(-w / 2, -L + w / 2); sh.absarc(0, -L + w / 2, w / 2, PI, 2 * PI, false); sh.lineTo(w / 2, 0.12); sh.lineTo(-w / 2, 0.12);
        var hw = w / 2 - 0.045, hl = L - 0.05, hole = new T.Path();
        hole.moveTo(-hw, 0.06); hole.lineTo(hw, 0.06); hole.lineTo(hw, -hl + hw); hole.absarc(0, -hl + hw, hw, 2 * PI, PI, true); hole.lineTo(-hw, 0.06);
        sh.holes.push(hole);
        var g = new T.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false, curveSegments: 8, steps: low ? 4 : 8 });
        g.translate(0, 0, -D);
        var p = g.attributes.position, ph = rr() * 6;
        for (var v = 0; v < p.count; v++) {
          var px = p.getX(v), py = p.getY(v), pz = p.getZ(v);
          px += 0.07 * Math.sin(pz * 3.2 + py * 2.4 + ph);
          p.setXYZ(v, px, py, pz);
        }
        g.computeVertexNormals();
        var m = new T.Mesh(g, cristaMat);
        var cx = -3.05 + i * (6.1 / (NC - 1)) + (rr() - 0.5) * 0.15;
        m.position.set(cx, top ? RI : -RI, 0); m.rotation.z = top ? 0 : PI;
        body.add(m); m.castShadow = !low;
        cristae.push({ m: m, cx: cx, top: top, dmg: 0.35 + rr() * 0.6, tilt: (rr() - 0.5) * 0.6 });
      }
      // clamp cristae depth to the rounded wall (done once in body space)
      cristae.forEach(function (c) {
        var g = c.m.geometry, p = g.attributes.position;
        for (var v = 0; v < p.count; v++) {
          var yb = (c.top ? 1 : -1) * p.getY(v) + (c.top ? RI : -RI);
          var lim = Math.sqrt(Math.max(0.0001, RI * RI - yb * yb)) * 0.96;
          if (p.getZ(v) < -lim) p.setZ(v, -lim);
        }
        g.computeVertexNormals();
      });
      // matrix contents: granules, ribosomes, mtDNA rings
      var gr = seeded(21), NGr = low ? 40 : 90;
      var granMat = tis(0x7a2a20, { roughness: 0.6 });
      var gran = new T.InstancedMesh(new T.IcosahedronGeometry(0.06, 1), granMat, NGr);
      var granPos = [];
      for (i = 0; i < NGr; i++) {
        var gx = (gr() - 0.5) * 6.6, gy = (gr() - 0.5) * 1.9, gz = -0.15 - gr() * 0.75;
        granPos.push(V(gx, gy, gz)); dm.position.set(gx, gy, gz); dm.rotation.set(0, 0, 0); dm.scale.setScalar(0.6 + gr() * 0.9); dm.updateMatrix(); gran.setMatrixAt(i, dm.matrix);
      }
      body.add(gran);
      var dnaMat = tis(0xb68cff, { emissive: 0x8a5cff, emissiveIntensity: 0.35, roughness: 0.35 });
      var dnaGeos = [], dnaSpots = [[-1.85, -0.35, -0.35], [0.55, 0.45, -0.45], [2.35, -0.5, -0.3]];
      dnaSpots.forEach(function (s, k) {
        var pts = [];
        for (var a = 0; a < 18; a++) { var an = a / 18 * PI * 2, r = 0.22 + 0.05 * Math.sin(an * 3 + k); pts.push(V(s[0] + Math.cos(an) * r, s[1] + Math.sin(an) * r * 0.8, s[2] + Math.sin(an * 2 + k) * 0.06)); }
        dnaGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts, true), 72, 0.022, 5, true));
      });
      var dna = new T.Mesh(merge(T, dnaGeos), dnaMat); body.add(dna);

      // ATP leaving the whole mitochondrion
      var atpMat = new T.MeshStandardMaterial({ color: 0xffc23a, emissive: 0xffa000, emissiveIntensity: 0.75, roughness: 0.25, metalness: 0.2 });
      var NBA = low ? 16 : 30, bigAtp = new T.InstancedMesh(new T.IcosahedronGeometry(0.08, 1), atpMat, NBA);
      bigAtp.frustumCulled = false; root.add(bigAtp);
      var bigData = [];
      for (i = 0; i < NBA; i++) bigData.push({ start: V(api.rand(-3, 3), BY + api.rand(-0.7, 0.7), -0.4), dir: V(api.rand(-0.5, 0.5), api.rand(-1, 1), api.rand(0.5, 1)).normalize(), off: Math.random() });

      /* ================= INSET: INNER MEMBRANE ================= */
      var IY = -2.45;
      var inset = new T.Group(); inset.position.set(0, IY, 0); root.add(inset);
      var MW = 9.0, MD = 2.0;
      // tails texture for the slab core
      var tc = document.createElement('canvas'); tc.width = 256; tc.height = 64;
      var tg = tc.getContext('2d'); tg.fillStyle = '#f2c66a'; tg.fillRect(0, 0, 256, 64);
      tg.strokeStyle = 'rgba(190,120,40,0.55)'; tg.lineWidth = 2;
      for (var tx = 2; tx < 256; tx += 8) { tg.beginPath(); tg.moveTo(tx, 0); tg.bezierCurveTo(tx + 3, 16, tx - 3, 22, tx, 30); tg.moveTo(tx, 34); tg.bezierCurveTo(tx + 3, 42, tx - 3, 48, tx, 64); tg.stroke(); }
      var tailTex = new T.CanvasTexture(tc); tailTex.wrapS = T.RepeatWrapping; tailTex.repeat.set(9, 1);
      if (T.sRGBEncoding) tailTex.encoding = T.sRGBEncoding;
      var coreMat = tis(0xffffff, { map: tailTex, roughness: 0.7 });
      var core = new T.Mesh(new T.BoxGeometry(MW, 0.4, MD), coreMat); inset.add(core); core.receiveShadow = !low;
      var foot = [[-3.95, -2.6], [-2.25, -1.55], [-1.25, 0.05], [0.5, 1.4], [2.4, 3.6]];
      function free(x, z) { if (Math.abs(z) > 0.62) return true; for (var f = 0; f < foot.length; f++) if (x > foot[f][0] && x < foot[f][1]) return false; return true; }
      var SPc = low ? 0.17 : 0.12, hl = [];
      for (var lx = -MW / 2 + SPc / 2; lx < MW / 2; lx += SPc) for (var lz = -MD / 2 + SPc / 2; lz < MD / 2; lz += SPc) if (free(lx, lz)) { hl.push([lx, 0.25, lz]); hl.push([lx + SPc * 0.5, -0.25, lz]); }
      var headMat = tis(0xee8577, { roughness: 0.35, emissive: 0xee8577, emissiveIntensity: 0.05 });
      var heads = new T.InstancedMesh(new T.IcosahedronGeometry(SPc * 0.55, 1), headMat, hl.length);
      hl.forEach(function (h, k) { dm.position.set(h[0], h[1], h[2]); dm.rotation.set(0, 0, 0); dm.scale.setScalar(1); dm.updateMatrix(); heads.setMatrixAt(k, dm.matrix); });
      inset.add(heads); heads.receiveShadow = !low;

      // proteins as bead clusters (reads like molecular surface renderings)
      var cplxMats = [];
      function pmat(c) { var m = tis(c, { roughness: 0.42, clearcoat: 0.15, envMapIntensity: 0.35, emissive: c, emissiveIntensity: 0.1 }); cplxMats.push(m); return m; }
      function blob(seed, n, cx, cy, cz, sx, sy, sz, r0, r1) {
        var rn = seeded(seed), list = [];
        for (var b = 0; b < n; b++) {
          var u, vv, ww; do { u = rn() * 2 - 1; vv = rn() * 2 - 1; ww = rn() * 2 - 1; } while (u * u + vv * vv + ww * ww > 1);
          var r = r0 + rn() * (r1 - r0);
          list.push(X(new T.SphereGeometry(r, low ? 8 : 12, low ? 6 : 9), cx + u * sx, cy + vv * sy, cz + ww * sz));
        }
        return list;
      }
      function addMesh(parts, mat, parent) { var m = new T.Mesh(merge(T, parts), mat); (parent || inset).add(m); m.castShadow = !low; return m; }
      var n1 = low ? 0.5 : 1;
      // Complex I: L-shaped — membrane arm + peripheral arm into the matrix
      var c1 = addMesh(blob(11, 34 * n1 | 0, -3.3, 0.0, 0, 0.62, 0.26, 0.36, 0.15, 0.22).concat(blob(12, 32 * n1 | 0, -2.95, -1.0, 0, 0.32, 0.72, 0.36, 0.16, 0.24)), pmat(0x1f6fc8));
      // Complex II: small, on the matrix face
      var c2 = addMesh(blob(21, 20 * n1 | 0, -1.9, -0.55, 0, 0.3, 0.45, 0.3, 0.14, 0.2), pmat(0x24a05a));
      // Complex III: dimer spanning the membrane
      var c3 = addMesh(blob(31, 28 * n1 | 0, -0.88, -0.1, 0, 0.28, 0.85, 0.36, 0.15, 0.22).concat(blob(32, 28 * n1 | 0, -0.32, -0.1, 0, 0.28, 0.85, 0.36, 0.15, 0.22)), pmat(0x5a46cc));
      // Complex IV
      var c4 = addMesh(blob(41, 30 * n1 | 0, 0.95, 0.0, 0, 0.38, 0.72, 0.36, 0.15, 0.22), pmat(0xa043bd));
      // mobile carriers
      var qMat = pmat(0xf2c41c), cMat = pmat(0xe8361e);
      var Q = new T.Mesh(new T.CapsuleGeometry(0.09, 0.22, 4, 10), qMat); Q.rotation.z = PI / 2; Q.position.set(-2.2, 0.02, 0.55); inset.add(Q);
      var CYT = addMesh(blob(51, 7, 0, 0, 0, 0.08, 0.08, 0.08, 0.08, 0.11), cMat); CYT.position.set(0.3, 0.92, 0.35);
      // ATP synthase
      var syn = new T.Group(); syn.name = 'ATP synthase'; syn.position.set(2.95, 0, 0); inset.add(syn);
      var rotor = new T.Group(); syn.add(rotor);
      var cRing = [], cMatR = pmat(0xe8502e), gMat = pmat(0xc0392b), aMat = pmat(0xe9a414), bMat = pmat(0xc9741a), stMat = pmat(0xb8443a);
      for (i = 0; i < 10; i++) { var aa = i / 10 * PI * 2; cRing.push(X(new T.CapsuleGeometry(0.075, 0.42, 3, 8), Math.cos(aa) * 0.33, 0, Math.sin(aa) * 0.33)); }
      cRing.push(X(new T.CylinderGeometry(0.07, 0.09, 1.0, 10), 0, -0.65, 0));
      cRing.push(X(new T.SphereGeometry(0.13, 12, 9), 0, -0.25, 0));
      var rotorMesh = addMesh(cRing, cMatR, rotor);
      var f1Parts = [], f1bParts = [];
      for (i = 0; i < 6; i++) {
        var an = i / 6 * PI * 2;
        (i % 2 ? f1Parts : f1bParts).push(X(new T.SphereGeometry(0.24, low ? 12 : 18, low ? 9 : 13), Math.cos(an) * 0.29, -1.42 + (i % 2 ? 0.02 : -0.02), Math.sin(an) * 0.29));
      }
      var f1a = addMesh(f1Parts, aMat, syn), f1b = addMesh(f1bParts, bMat, syn);
      var statorParts = [X(new T.CylinderGeometry(0.045, 0.045, 1.75, 8), 0.62, -0.62, 0, 0, 0, 0.12), X(new T.SphereGeometry(0.14, 12, 9), 0.42, 0.0, 0), X(new T.SphereGeometry(0.12, 12, 9), 0.22, -1.78, 0)];
      addMesh(statorParts, stMat, syn);

      // dashed zoom lines from a crista to the panel
      var zl = new T.BufferGeometry().setFromPoints([V(-0.45, BY - 0.6, 0), V(-4.5, IY + 1.0, 0.9), V(0.45, BY - 0.6, 0), V(4.5, IY + 1.0, 0.9)]);
      var zoomLines = new T.LineSegments(zl, new T.LineDashedMaterial({ color: 0x9fd8ff, dashSize: 0.15, gapSize: 0.1, transparent: true, opacity: 0.55 }));
      zoomLines.computeLineDistances(); root.add(zoomLines);
      var hi = new T.Mesh(new T.TorusGeometry(0.55, 0.02, 6, 48), new T.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.6 }));
      hi.position.set(0, BY - 0.55, 0.05); hi.scale.y = 0.6; root.add(hi);

      /* ================= PARTICLES ================= */
      var spark = function (c, o) { return new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending }); };
      // electrons: NADH → I → CoQ → III → cyt c → IV → O2
      var ePath = new T.CatmullRomCurve3([V(-2.95, -2.0, 0.5), V(-2.95, -1.0, 0.55), V(-3.1, -0.1, 0.55), V(-2.6, 0.02, 0.6), V(-1.6, 0.02, 0.62), V(-0.95, 0.1, 0.55), V(-0.6, 0.75, 0.55), V(-0.1, 0.95, 0.5), V(0.5, 0.95, 0.5), V(0.95, 0.6, 0.55), V(0.95, -0.3, 0.6), V(1.05, -0.95, 0.6)]);
      var e2Path = new T.CatmullRomCurve3([V(-1.9, -1.05, 0.5), V(-1.9, -0.45, 0.55), V(-1.75, 0.0, 0.6), V(-1.3, 0.04, 0.62)]);
      var NE = low ? 12 : 22, eMat = spark(0x7fe8ff, 1.0);
      var elec = new T.InstancedMesh(new T.SphereGeometry(0.065, 10, 8), eMat, NE + 4); elec.frustumCulled = false; inset.add(elec);
      // protons
      var NH = low ? 30 : 54, NHc = low ? 40 : 90, hMat = spark(0xff6f9a, 0.95);
      var prot = new T.InstancedMesh(new T.SphereGeometry(0.055, 8, 6), hMat, NH); prot.frustumCulled = false; inset.add(prot);
      var cloud = new T.InstancedMesh(new T.SphereGeometry(0.05, 8, 6), hMat, NHc); cloud.frustumCulled = false; inset.add(cloud);
      var pumps = [-3.35, -0.6, 0.95], hData = [], cData = [];
      for (i = 0; i < NH; i++) hData.push({ kind: i % 4 === 3 ? 1 : 0, x: pumps[i % 3] + api.rand(-0.15, 0.15), z: api.rand(-0.35, 0.45), off: Math.random(), sx: api.rand(-1.5, 1.5) });
      for (i = 0; i < NHc; i++) cData.push({ x: api.rand(-4.3, 4.3), y: api.rand(0.5, 1.5), z: api.rand(-0.9, 0.9), ph: Math.random() * 6 });
      // ATP, ADP, water, ROS
      var NA = low ? 12 : 22, atp = new T.InstancedMesh(new T.IcosahedronGeometry(0.1, 1), atpMat, NA); atp.frustumCulled = false; inset.add(atp);
      var aData = [];
      for (i = 0; i < NA; i++) aData.push({ dir: V(api.rand(-0.2, 1), api.rand(-1, -0.3), api.rand(0.2, 1)).normalize(), off: Math.random() });
      var NAd = low ? 6 : 10, adpMat = tis(0xb9c0cc, { roughness: 0.4 });
      var adp = new T.InstancedMesh(new T.IcosahedronGeometry(0.075, 1), adpMat, NAd); adp.frustumCulled = false; inset.add(adp);
      var NW = low ? 6 : 10, wMat = spark(0x6fb8ff, 0.8);
      var water = new T.InstancedMesh(new T.SphereGeometry(0.06, 8, 6), wMat, NW); water.frustumCulled = false; inset.add(water);
      var NR = low ? 24 : 48, rosMat = spark(0xff3b1f, 1.0);
      var ros = new T.InstancedMesh(new T.OctahedronGeometry(0.11, 0), rosMat, NR); ros.frustumCulled = false; inset.add(ros);
      var rData = [];
      for (i = 0; i < NR; i++) rData.push({ o: i % 2 ? V(-2.95, -0.7, 0.45) : V(-0.6, 0.3, 0.45), dir: V(api.rand(-1, 1), api.rand(-1, 1.2), api.rand(0.1, 1)).normalize(), off: Math.random() });
      var bodyRos = new T.InstancedMesh(new T.OctahedronGeometry(0.09, 0), rosMat, NR); bodyRos.frustumCulled = false; root.add(bodyRos);
      var brData = [];
      for (i = 0; i < NR; i++) brData.push({ o: V(api.rand(-3, 3) * BS, BY + api.rand(-0.8, 0.8) * BS, -0.3), dir: V(api.rand(-1, 1), api.rand(-1, 1), api.rand(0, 1)).normalize(), off: Math.random() });

      // The matrix side of the panel is empty space: an invisible box there gives the "Matriks" label a region to zoom to and outline.
      var matZone = new T.Mesh(new T.BoxGeometry(MW, 1.75, MD), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
      matZone.position.y = -1.23; inset.add(matZone);
      // inset labels (positions in world)
      function W(x, y, z) { return V(x, IY + y, z || 0); }
      var lblC = [
        api.label("I", W(-3.5, 0.6, 0.3), { part: [c1] }), api.label("II", W(-1.9, -1.25, 0.3), { part: [c2] }), api.label("III", W(-0.6, 1.05, 0.3), { part: [c3] }),
        api.label("IV", W(0.95, 0.95, 0.3), { part: [c4] }), api.label("CoQ", W(-2.2, 0.35, 0.8), { part: [Q] }), api.label("Sit c", W(0.3, 1.0, 0.5), { part: [CYT] }),
        api.label("ATP sentaz", W(3.45, 0.62, 0.3), { part: [syn] })
      ];
      var lblIMS = api.label("Zarlar arası boşluk: H+ birikir", W(-1.6, 1.65, 0.2), { part: [cloud] });
      var lblMat = api.label("Matriks", W(-4.1, -1.5, 0.4), { part: [matZone] });
      var lblAtp = api.label("ATP", W(3.75, -1.75, 0.6), { cls: "good", part: [atp] });
      var lblRos = api.label("Serbest radikaller (ROS)", W(-2.0, -1.55, 0.6), { cls: "warn", part: [ros] }); lblRos.show(false);
      var crMeshes = cristae.map(function (c) { return c.m; });
      var lblCr = api.label("Kristalar (iç zar kıvrımları)", V(2.1, BY + 1.05, 0.2), { part: crMeshes });
      var lblDna = api.label("mtDNA (halka)", V(-1.85 * BS, BY - 0.35 * BS - 0.38, -0.6), { part: [dna] });
      var lblDmg = api.label("Hasarlı kristalar", V(-1.5, BY + 1.0, 0.2), { cls: "warn", part: crMeshes }); lblDmg.show(false);
      // show/hide: the outer membrane over the cut-away, and the lipid bilayer / proton cloud that cover the proteins
      api.part("Dış zar", [outer, outerBand]);
      api.part("Zar lipitleri", [core, heads]);
      api.part("Protonlar (H+)", [prot, cloud]);


      var fx = { speed: 1, atp: 1, ros: 0, dmg: 0, grad: 1, sput: 0 }, ph = { e: 0 }, vv2 = V(0, 0, 0);
      function setI(mesh, i, x, y, z, s, rx, ry) { dm.position.set(x, y, z); dm.rotation.set(rx || 0, ry || 0, 0); dm.scale.setScalar(s + 0.0001); dm.updateMatrix(); mesh.setMatrixAt(i, dm.matrix); }
      api.onFrame(function (t, dt) {
        var sp = fx.speed * (1 - fx.sput * Math.max(0, Math.sin(t * 1.7) * Math.sin(t * 0.63 + 1)) * 1.6);
        ph.e += dt * Math.max(0.03, sp);
        var te = api.reduced ? 0.35 : ph.e;
        // electrons
        for (var i = 0; i < NE; i++) {
          var u = (i / NE + te * 0.11) % 1; ePath.getPoint(u, vv2);
          setI(elec, i, vv2.x, vv2.y, vv2.z, 0.8 + 0.3 * Math.sin(t * 8 + i));
        }
        for (i = 0; i < 4; i++) { var u2 = (i / 4 + te * 0.2) % 1; e2Path.getPoint(u2, vv2); setI(elec, NE + i, vv2.x, vv2.y, vv2.z, 0.8); }
        elec.instanceMatrix.needsUpdate = true;
        // pumped protons + flow through ATP synthase
        for (i = 0; i < NH; i++) {
          var h = hData[i], uh = (h.off + te * 0.2) % 1, s = Math.min(1, Math.sin(uh * PI) * 3);
          if (!h.kind) setI(prot, i, h.x + Math.sin(uh * 9 + i) * 0.06, -1.3 + uh * 2.7, h.z, s);
          else {
            if (uh < 0.45) { var k = uh / 0.45; setI(prot, i, 2.95 + h.sx * (1 - k), 1.35 - k * 0.6, h.z * (1 - k), s); }
            else { var k2 = (uh - 0.45) / 0.55, an = te * 3.2 + i; setI(prot, i, 2.95 + Math.cos(an) * 0.42, 0.75 - k2 * 1.4, Math.sin(an) * 0.42, s); }
          }
        }
        prot.instanceMatrix.needsUpdate = true;
        var vis = NHc * (0.25 + 0.75 * fx.grad);
        for (i = 0; i < NHc; i++) { var c = cData[i]; setI(cloud, i, c.x + Math.sin(t * 0.5 + c.ph) * 0.12, c.y + Math.sin(t * 0.7 + c.ph * 2) * 0.08, c.z + Math.cos(t * 0.4 + c.ph) * 0.1, i < vis ? 1 : 0); }
        cloud.instanceMatrix.needsUpdate = true;
        // rotor turns with proton flow
        rotor.rotation.y = te * 3.4;
        Q.position.x = -2.15 + Math.sin(te * 1.6) * 0.55; Q.rotation.x = te * 2;
        CYT.position.x = 0.3 + Math.sin(te * 1.6 + 1.2) * 0.42;
        // ATP out of F1, ADP + Pi in
        for (i = 0; i < NA; i++) {
          var A = aData[i], ua = (A.off + te * 0.28) % 1, on = i < NA * fx.atp;
          setI(atp, i, 2.95 + A.dir.x * ua * 2.0, -1.45 + A.dir.y * ua * 1.4, A.dir.z * ua * 1.6, on ? Math.sin(ua * PI) * 1.1 : 0, t, t * 0.7);
        }
        atp.instanceMatrix.needsUpdate = true;
        for (i = 0; i < NAd; i++) { var ud = (i / NAd + te * 0.22) % 1; setI(adp, i, 1.6 + ud * 1.0, -2.0 + ud * 0.55, 0.9 - ud * 0.6, Math.sin(ud * PI)); }
        adp.instanceMatrix.needsUpdate = true;
        for (i = 0; i < NW; i++) { var uw = (i / NW + te * 0.15) % 1; setI(water, i, 1.05 + Math.sin(i * 2.3) * uw * 0.5, -0.9 - uw * 1.0, 0.5 + Math.cos(i) * uw * 0.4, Math.sin(uw * PI)); }
        water.instanceMatrix.needsUpdate = true;
        for (i = 0; i < NR; i++) {
          var r = rData[i], ur = (r.off + t * 0.8) % 1, fl = 0.6 + 0.4 * Math.sin(t * 25 + i * 3);
          setI(ros, i, r.o.x + r.dir.x * ur * 1.3, r.o.y + r.dir.y * ur * 1.3, r.o.z + r.dir.z * ur * 1.3, fx.ros * fl * (1 - ur) * 1.4, t * 3, i);
          var b = brData[i], ub = (b.off + t * 0.6) % 1;
          setI(bodyRos, i, b.o.x + b.dir.x * ub * 0.8, b.o.y + b.dir.y * ub * 0.8, b.o.z + b.dir.z * ub * 0.8, fx.ros * fl * (1 - ub) * 1.1, t * 2, i);
        }
        ros.instanceMatrix.needsUpdate = true; bodyRos.instanceMatrix.needsUpdate = true;
        for (i = 0; i < NBA; i++) {
          var B = bigData[i], ub2 = (B.off + t * 0.16) % 1, vb = i < NBA * fx.atp;
          dm.position.copy(B.start).addScaledVector(B.dir, ub2 * 2.6); dm.rotation.set(t, 0, t);
          dm.scale.setScalar(vb ? Math.sin(ub2 * PI) + 0.0001 : 0.0001); dm.updateMatrix(); bigAtp.setMatrixAt(i, dm.matrix);
        }
        bigAtp.instanceMatrix.needsUpdate = true;
        // cristae: healthy = full folds; damaged = shortened, tilted, swollen
        cristae.forEach(function (c, k) {
          var d = fx.dmg * c.dmg;
          c.m.scale.set(1 + d * 0.9, 1 - d * 0.75, 1);
          c.m.rotation.z = (c.top ? 0 : PI) + d * c.tilt;
        });
        hi.material.opacity = 0.35 + 0.25 * Math.sin(t * 2);
      });

      function setState(id) {
        var s = id === "stressed", d = 1.2;
        api.tween(fx, "speed", s ? 0.4 : 1, d);
        api.tween(fx, "sput", s ? 1 : 0, d);
        api.tween(fx, "atp", s ? 0.25 : 1, d);
        api.tween(fx, "ros", s ? 1 : 0, d);
        api.tween(fx, "dmg", s ? 1 : 0, 1.6);
        api.tween(fx, "grad", s ? 0 : 1, d);
        api.lerpColor(outerMat, s ? 0x9c7060 : 0xd9683f, d);
        api.lerpColor(innerMat, s ? 0x7a4a42 : 0xb3372a, d);
        api.lerpColor(cristaMat, s ? 0x7a3e36 : 0xa8201a, d);
        api.lerpColor(matrixMat, s ? 0xa89470 : 0xd2a862, d);
        api.tween(atpMat, "emissiveIntensity", s ? 0.3 : 0.75, d);
        cplxMats.forEach(function (m) { api.tween(m, "emissiveIntensity", s ? 0.02 : 0.1, d); });
        api.tween(eMat, "opacity", s ? 0.5 : 1.0, d);
        lblRos.show(s); lblDmg.show(s);
        lblAtp.setText(s ? "ATP azaldı" : "ATP");
        lblIMS.setText(s ? "Proton farkı azaldı" : "Zarlar arası boşluk: H+ birikir");
        lblAtp.el.classList.toggle("warn", s); lblAtp.el.classList.toggle("good", !s);
        api.moveCamera(s ? [-0.4, -0.5, 10.0] : [0, -0.6, 10.2], s ? [-0.3, -0.5, 0] : [0, -0.5, 0], 1.4);
      }
      return { setState: setState };
    }
  };
})();
