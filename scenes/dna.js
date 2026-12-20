/* Scene: dna — accurate right-handed B-DNA (major/minor grooves, colour-coded base pairs) continuing into
   nucleosomes (DNA wrapped ~1.65 turns around histone octamers) and a chromatin fibre; RNA polymerase
   transcribes the open gene and mRNA emerges. Methylation: CH3 tags pop onto CpG cytosines, methyl-binding
   proteins dock, the chromatin compacts toward the gene and transcription stops. */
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

  FM_SCENES.dna = {
    title: "DNA ve epigenetik",
    states: [
      { id: "default", label: "Açık gen", info: "DNA, sağa dönen bir çift sarmaldır: şeker-fosfat omurgalar dışta, baz çiftleri (A-T, G-C) içte basamak gibi dizilir; sarmalın büyük ve küçük olukları proteinlerin DNA'yı 'okuduğu' yerlerdir. DNA histon proteinlerine sarılarak nükleozomları oluşturur. Bu bölge gevşek ve açık olduğu için RNA polimeraz geni okuyup mesaj (mRNA) üretebilir." },
      { id: "methylation", label: "Metilasyon", info: "CpG bölgelerindeki sitozinlere küçük metil grupları (CH3, pembe) eklenir. Bu işaretleri tanıyan proteinler bağlanır, kromatin sıkışır ve RNA polimeraz geni artık okuyamaz: gen susturulur. Gen dizisi değişmez; beslenme (folat, B12, kolin gibi metil vericiler), stres ve çevre bu işaretleri etkileyebilir — epigenetiğin özü budur." }
    ],
    camera: { pos: [0.2, 1.0, 9.8], target: [-1.0, 0.25, 0] },
    bg: ['#22365a', '#060a14'],
    bloom: { strength: 0.5, radius: 0.45, threshold: 0.9 },
    rim: { strength: 0.14 }, // thin tubes are mostly edge: the default rim frosted the whole helix

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D(), PI = Math.PI;
      var m4 = new T.Matrix4();
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      function X(geo, x, y, z, s) { dm.position.set(x || 0, y || 0, z || 0); dm.rotation.set(0, 0, 0); dm.scale.setScalar(s || 1); dm.updateMatrix(); geo.applyMatrix4(dm.matrix); return geo; }
      // Colours are pushed part-way toward their linear value: the renderer treats hex colours as linear, so the
      // authored oranges, greens and blues came out as near-identical pastels and parts blended together.
      function deep(hex) { var c = new T.Color(hex); return c.lerp(c.clone().convertSRGBToLinear(), 0.55).getHex(); }
      function P(c, o) { c = deep(c); return api.phys(c, Object.assign({ roughness: 0.42, clearcoat: 0.3, envMapIntensity: 0.4, emissive: c, emissiveIntensity: 0.06 }, o || {})); }

      /* ================= DOUBLE HELIX (right-handed B-DNA along +x) ================= */
      var HX0 = -0.7, NBP = 36, RISE = 0.17, HR = 0.52, TW = 2 * PI / 10.5, OFF = 2.4, Y0 = 0.75;
      function hp(i, s, r) { var t = i * TW + (s ? OFF : 0), rr = r == null ? HR : r; return V(HX0 + i * RISE, Y0 + rr * Math.cos(t), rr * Math.sin(t)); }
      var helix = new T.Group(); root.add(helix);
      var bbMatA = P(0xf09a38), bbMatB = P(0xf3c552), backbone = [];
      [bbMatA, bbMatB].forEach(function (m, s) {
        var pts = [];
        for (var i = -0.6; i <= NBP - 0.4; i += 0.25) pts.push(hp(i, s));
        var bb = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), NBP * 8, 0.06, low ? 6 : 10, false), m);
        helix.add(bb); backbone.push(bb);
      });
      // a short stretch of both strands (rungs i0..i1), drawn over the backbone, so a groove label can name it
      function strandSeg(i0, i1) {
        return [bbMatA, bbMatB].map(function (m, s) {
          var pts = []; for (var i = i0; i <= i1; i += 0.25) pts.push(hp(i, s));
          var sm = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), (i1 - i0) * 8, 0.062, low ? 6 : 10, false), m);
          helix.add(sm); return sm;
        });
      }
      var phos = new T.InstancedMesh(new T.SphereGeometry(0.085, low ? 8 : 12, low ? 6 : 9), P(0xffffff), NBP * 2);
      var colA = new T.Color(deep(0xf09a38)), colB = new T.Color(deep(0xf3c552));
      for (var i = 0; i < NBP; i++) for (var s = 0; s < 2; s++) {
        dm.position.copy(hp(i + 0.5, s, HR + 0.03)); dm.rotation.set(0, 0, 0); dm.scale.setScalar(1); dm.updateMatrix();
        phos.setMatrixAt(i * 2 + s, dm.matrix); phos.setColorAt(i * 2 + s, s ? colB : colA);
      }
      helix.add(phos);
      // base pairs: two coloured slabs per rung meeting in the middle
      var BASE = { A: 0x3cc363, T: 0xe8483a, G: 0xf0b429, C: 0x3a7ee8 }, PAIR = { A: "T", T: "A", G: "C", C: "G" };
      var seq = "ATGCGTACCGATCGGACGTTACGCGATTCGATCGCA".split("");
      var baseMat = P(0xffffff, { roughness: 0.35, emissiveIntensity: 0.0 });
      var slabGeo = new T.BoxGeometry(1, 0.2, 0.065);
      var slabs = new T.InstancedMesh(slabGeo, baseMat, NBP * 2);
      var col = new T.Color(), meSites = [];
      // the A–T and G–C rungs the labels point at are separate meshes (labels name exactly that pair)
      var gi = 0; while (seq[gi] !== "G") gi++;
      var ai = 5; while (seq[ai] !== "A") ai++;
      var heroRung = {}, rungMats = [], ZERO = new T.Matrix4().makeScale(0, 0, 0);
      for (i = 0; i < NBP; i++) {
        var a = hp(i, 0, HR - 0.02), b = hp(i, 1, HR - 0.02), mid = a.clone().add(b).multiplyScalar(0.5);
        var axis = V(HX0 + i * RISE, Y0, 0), mdir = mid.clone().sub(axis).normalize();
        var bases = [seq[i], PAIR[seq[i]]];
        [a, b].forEach(function (e, k) {
          var u = mid.clone().sub(e), len = u.length() - 0.015; u.normalize();
          var w = V(1, 0, 0), v = new T.Vector3().crossVectors(w, u);
          m4.makeBasis(u, v, w); dm.quaternion.setFromRotationMatrix(m4);
          dm.position.copy(e).addScaledVector(u, len / 2); dm.scale.set(len, 1, 1); dm.updateMatrix();
          slabs.setColorAt(i * 2 + k, col.set(deep(BASE[bases[k]])));
          if (i === ai || i === gi) {
            var rm = P(BASE[bases[k]], { roughness: 0.35, emissiveIntensity: 0.0 }); rungMats.push({ m: rm, c: deep(BASE[bases[k]]) });
            var hm = new T.Mesh(slabGeo, rm); hm.matrixAutoUpdate = false; hm.matrix.copy(dm.matrix); helix.add(hm);
            (heroRung[i] = heroRung[i] || []).push(hm); slabs.setMatrixAt(i * 2 + k, ZERO);
          } else slabs.setMatrixAt(i * 2 + k, dm.matrix);
          var cpg = bases[k] === "C" && (k === 0 ? seq[i + 1] === "G" : i > 0 && seq[i - 1] === "C");
          if (cpg) meSites.push({ p: e.clone().addScaledVector(u, len * 0.4).addScaledVector(mdir, -0.16), out: mdir.clone().negate(), i: i });
        });
      }
      helix.add(slabs);

      /* ================= METHYL TAGS (CH3) on CpG cytosines ================= */
      var NMe = meSites.length;
      var cMat = new T.MeshStandardMaterial({ color: 0xff4fa8, emissive: 0xff2a90, emissiveIntensity: 0.9, roughness: 0.3 });
      var hMat = P(0xffffff, { emissiveIntensity: 0.15 });
      var carb = new T.InstancedMesh(new T.SphereGeometry(0.1, 14, 10), cMat, NMe), hyd = new T.InstancedMesh(new T.SphereGeometry(0.05, 10, 8), hMat, NMe * 3);
      var meRing = new T.InstancedMesh(new T.TorusGeometry(0.2, 0.015, 6, 28), new T.MeshBasicMaterial({ color: 0xff7ac0, transparent: true, opacity: 0.7, depthWrite: false, blending: T.AdditiveBlending }), NMe);
      carb.frustumCulled = hyd.frustumCulled = meRing.frustumCulled = false; helix.add(carb); helix.add(hyd); helix.add(meRing);
      // methyl-CpG-binding proteins (MBD) that dock on the tags
      var mbdParts = [], rn = seeded(5);
      for (var q = 0; q < 9; q++) mbdParts.push(X(new T.SphereGeometry(0.11 + rn() * 0.06, 10, 8), (rn() - 0.5) * 0.35, rn() * 0.25, (rn() - 0.5) * 0.3));
      var mbdMat = P(0x9f8fd0, { roughness: 0.5 });
      var mbd = new T.InstancedMesh(merge(T, mbdParts), mbdMat, NMe); mbd.frustumCulled = false; helix.add(mbd);
      var UPV = V(0, 1, 0);

      /* ================= RNA POLYMERASE + mRNA ================= */
      var polParts = [], rp = seeded(17);
      for (q = 0; q < (low ? 26 : 44); q++) {
        var ux, uy, uz; do { ux = rp() * 2 - 1; uy = rp() * 2 - 1; uz = rp() * 2 - 1; } while (ux * ux + uy * uy + uz * uz > 1);
        var rr = Math.sqrt(uy * uy + uz * uz); if (rr < 0.55) { uy *= 0.75 / Math.max(rr, 0.01); uz *= 0.75 / Math.max(rr, 0.01); }
        polParts.push(X(new T.SphereGeometry(0.2 + rp() * 0.14, low ? 9 : 13, low ? 7 : 10), ux * 0.62, uy * 0.78, uz * 0.78));
      }
      var polMat = P(0x22b58c, { transparent: true, opacity: 1, roughness: 0.45, emissiveIntensity: 0.1 });
      var pol = new T.Mesh(merge(T, polParts), polMat); root.add(pol); pol.castShadow = !low;
      var NM = low ? 26 : 46, mrnaMat = P(0xffffff, { emissiveIntensity: 0.0, roughness: 0.3 });
      var mrna = new T.InstancedMesh(new T.SphereGeometry(0.075, 10, 8), mrnaMat, NM); mrna.frustumCulled = false; root.add(mrna);
      var RNAC = [0x3cc363, 0xb05ce8, 0xf0b429, 0x3a7ee8];
      for (q = 0; q < NM; q++) mrna.setColorAt(q, col.set(deep(RNAC[(q * 7 + 3) % 4])));
      var mrnaLink = new T.InstancedMesh(new T.CylinderGeometry(0.025, 0.025, 1, 6), P(0xffe0a0), NM); mrnaLink.frustumCulled = false; root.add(mrnaLink);

      /* ================= NUCLEOSOMES ================= */
      var HC = [0x4f9be8, 0x58c98a, 0xf2c23a, 0xe8615a]; // H3, H4, H2A, H2B
      var hMats = HC.map(function (c) { return P(c, { roughness: 0.5, clearcoat: 0.2, emissiveIntensity: 0.05 }); });
      function octamerGeos() {
        var per = [[], [], [], []], r2 = seeded(3);
        for (var k = 0; k < 8; k++) {
          var top = k < 4, ci = k % 4, a0 = (k % 4) / 4 * PI * 2 + (top ? 0 : PI / 4), y = top ? 0.15 : -0.15;
          for (var j = 0; j < 3; j++) {
            var a = a0 + (j - 1) * 0.32, rr2 = 0.3 + (j === 1 ? 0.04 : 0);
            per[ci].push(X(new T.SphereGeometry(0.17 + r2() * 0.04, low ? 9 : 12, low ? 7 : 9), Math.cos(a) * rr2, y + (r2() - 0.5) * 0.06, Math.sin(a) * rr2));
          }
          // N-terminal tail
          var tp = [], ta = a0 + 0.2;
          for (j = 0; j < 6; j++) tp.push(V(Math.cos(ta + j * 0.15) * (0.4 + j * 0.13), y * (1 + j * 0.6) + Math.sin(j * 1.7 + k) * 0.06, Math.sin(ta + j * 0.15) * (0.4 + j * 0.13)));
          per[ci].push(new T.TubeGeometry(new T.CatmullRomCurve3(tp), 16, 0.028, 5, false));
        }
        return per.map(function (l) { return merge(T, l); });
      }
      var octGeo = octamerGeos();
      // double-stranded DNA along any curve: two twisted strand tubes
      function dsGeos(curve, len, segs) {
        var n = segs, fr = curve.computeFrenetFrames(n, false), sA = [], sB = [], om = 2 * PI / 0.42;
        for (var k = 0; k <= n; k++) {
          var u = k / n, p = curve.getPointAt(u), ph = u * len * om;
          var N = fr.normals[k], B = fr.binormals[k];
          sA.push(p.clone().addScaledVector(N, Math.cos(ph) * 0.07).addScaledVector(B, Math.sin(ph) * 0.07));
          sB.push(p.clone().addScaledVector(N, Math.cos(ph + OFF) * 0.07).addScaledVector(B, Math.sin(ph + OFF) * 0.07));
        }
        return [new T.TubeGeometry(new T.CatmullRomCurve3(sA), n * 2, 0.036, 5, false), new T.TubeGeometry(new T.CatmullRomCurve3(sB), n * 2, 0.036, 5, false)];
      }
      var WR = 0.68, WT = 1.65, WH = 0.52;
      function wrapLocal(u) { var a = u * WT * 2 * PI; return V(WR * Math.cos(a), (u - 0.5) * WH, WR * Math.sin(a)); }
      var wrapPts = []; for (q = 0; q <= 64; q++) wrapPts.push(wrapLocal(q / 64));
      var wrapCurve = new T.CatmullRomCurve3(wrapPts);
      var wg = dsGeos(wrapCurve, wrapCurve.getLength(), low ? 70 : 130);
      var NN = 7;
      var openC = [V(-2.2, 0.05, 0.35), V(-3.55, -0.9, -0.35), V(-4.9, 0.15, 0.35), V(-6.25, -0.8, -0.25), V(-7.6, 0.2, 0.25), V(-8.95, -0.7, 0), V(-10.3, 0.1, 0)];
      var openR = [[0.5, 0.2, 1.2], [1.3, 0.4, 0.3], [0.3, 0.9, -0.9], [1.1, -0.3, 0.6], [0.4, 0.5, 1.4], [1.0, 0.2, 0.2], [0.5, 0.6, 1.0]];
      var compC = [], compR = [];
      for (q = 0; q < NN; q++) { compC.push(V(-1.75 - q * 0.82, 0.2 + (q % 2 ? 0.5 : -0.5), q % 2 ? -0.45 : 0.45)); compR.push([q % 2 ? 0.45 : -0.45, 0.2, 1.57]); }
      var nucs = [];
      for (q = 0; q < NN; q++) {
        var g = new T.Group(); root.add(g);
        octGeo.forEach(function (geo, ci) { var m = new T.Mesh(geo, hMats[ci]); m.castShadow = !low; g.add(m); });
        g.add(new T.Mesh(wg[0], bbMatA)); g.add(new T.Mesh(wg[1], bbMatB));
        nucs.push({ g: g, q0: new T.Quaternion().setFromEuler(new T.Euler(openR[q][0], openR[q][1], openR[q][2])), q1: new T.Quaternion().setFromEuler(new T.Euler(compR[q][0], compR[q][1], compR[q][2])) });
      }
      // linker DNA (rebuilt whenever the chromatin compaction changes)
      var linkA = [], linkB = [];
      for (q = 0; q < NN; q++) { var la = new T.Mesh(new T.BufferGeometry(), bbMatA), lb = new T.Mesh(new T.BufferGeometry(), bbMatB); root.add(la); root.add(lb); linkA.push(la); linkB.push(lb); }
      var kState = { k: 0 }, lastK = -1, tmpQ = new T.Quaternion();
      function layout(k) {
        nucs.forEach(function (n, j) {
          n.g.position.copy(openC[j]).lerp(compC[j], k);
          tmpQ.copy(n.q0).slerp(n.q1, k); n.g.quaternion.copy(tmpQ); n.g.updateMatrixWorld(true);
        });
        var prevEnd = hp(-0.6, 0, 0).setY(Y0).setZ(0), prevTan = V(-1, 0, 0);
        nucs.forEach(function (n, j) {
          var st = wrapLocal(0).applyMatrix4(n.g.matrixWorld), st2 = wrapLocal(0.03).applyMatrix4(n.g.matrixWorld);
          var tanIn = st.clone().sub(st2).normalize();
          var dist = prevEnd.distanceTo(st), c = new T.CatmullRomCurve3([prevEnd.clone(), prevEnd.clone().addScaledVector(prevTan, dist * 0.35), st.clone().addScaledVector(tanIn, dist * 0.35), st.clone()]);
          var gg = dsGeos(c, c.getLength(), low ? 24 : 40);
          linkA[j].geometry.dispose(); linkB[j].geometry.dispose(); linkA[j].geometry = gg[0]; linkB[j].geometry = gg[1];
          var en = wrapLocal(1).applyMatrix4(n.g.matrixWorld), en2 = wrapLocal(0.97).applyMatrix4(n.g.matrixWorld);
          prevEnd = en; prevTan = en.clone().sub(en2).normalize();
        });
      }

      /* ================= LABELS ================= */
      var majorAt = function (i) { var t = i * TW + OFF / 2 + PI; return V(HX0 + i * RISE, Y0 + (HR + 0.25) * Math.cos(t), (HR + 0.25) * Math.sin(t)); };
      var minorAt = function (i) { var t = i * TW + OFF / 2; return V(HX0 + i * RISE, Y0 + (HR + 0.2) * Math.cos(t), (HR + 0.2) * Math.sin(t)); };
      // find rungs where grooves face the camera (+z) for readable groove labels
      function facingIdx(fn, from) { var best = from, bz = -9; for (var j = from; j < from + 11; j++) { var p = fn(j); if (p.z > bz) { bz = p.z; best = j; } } return best; }
      var majI = facingIdx(majorAt, 12), minI = facingIdx(minorAt, 22);
      // the grooves are gaps, not objects: their label names the two strand stretches that bound them
      var majSeg = strandSeg(majI - 3, majI + 3), minSeg = strandSeg(minI - 2, minI + 2);
      var chromatin = nucs.map(function (n) { return n.g; }).concat(linkA, linkB);
      var gene = backbone.concat([phos, slabs], heroRung[ai], heroRung[gi], majSeg, minSeg);
      var L = {
        def: [
          api.label("Çift sarmal (sağa dönen)", hp(30, 0, HR + 0.5).setZ(0.3), { part: gene }),
          api.label("A–T", slabPos(ai, 0), { cls: "good", part: heroRung[ai] }),
          api.label("G–C", slabPos(gi, 0), { cls: "good", part: heroRung[gi] }),
          api.label("Büyük oluk", majorAt(majI), { part: majSeg }),
          api.label("Küçük oluk", minorAt(minI), { part: minSeg }),
          api.label("Histonlar (nükleozom)", openC[1].clone().add(V(0, -0.95, 0.4)), { part: [nucs[1].g] }),
          api.label("RNA polimeraz", V(0, 0, 0), { cls: "big", part: [pol] }),
          api.label("mRNA", V(0, 0, 0), { cls: "good", part: [mrna, mrnaLink] })
        ],
        me: [
          api.label("Metil grubu (CH3) — CpG", meSites.length ? meSites[2].p.clone().add(V(0, 0.45, 0.35)) : V(0, 2, 0), { cls: "big", part: [carb, hyd, meRing] }),
          api.label("Metil-bağlayan proteinler", meSites.length > 5 ? meSites[5].p.clone().add(V(0, -0.65, 0.4)) : V(2, 0, 0), { part: [mbd] }),
          api.label("Sıkışmış kromatin", compC[2].clone().add(V(0, 1.05, 0.3)), { cls: "warn", part: chromatin }),
          api.label("Gen susturuldu: mRNA yok", V(3.4, 2.3, 0.3), { cls: "warn", part: gene })
        ]
      };
      function slabPos(i, k) { var a = hp(i, 0), b = hp(i, 1); return a.lerp(b, 0.5).add(V(0, 0, 0.25)); }
      var lblPol = L.def[6], lblM = L.def[7];
      L.me.forEach(function (l) { l.show(false); });

      /* ================= ANIMATION ================= */
      var fx = { pol: 1, me: 0, mbd: 0 }, v = V(0, 0, 0), v2 = V(0, 0, 0), up = V(0, 1, 0);
      var meBase = meSites.map(function (m) { return { p: m.p, out: m.out, q: new T.Quaternion().setFromUnitVectors(V(0, 0, 1), m.out) }; });
      api.onFrame(function (t) {
        if (Math.abs(kState.k - lastK) > 0.002) { layout(kState.k); lastK = kState.k; }
        // polymerase travels along the open gene
        var u = api.reduced ? 0.55 : (t * 0.05) % 1, pi2 = 3 + u * (NBP - 8);
        var px = HX0 + pi2 * RISE;
        pol.position.set(px, Y0, 0); pol.rotation.x = -pi2 * TW;
        var ps = fx.pol; pol.scale.setScalar(Math.max(0.001, ps)); polMat.opacity = Math.min(1, ps * 1.2);
        pol.visible = ps > 0.02;
        lblPol.target = pol.position.clone().add(V(0, 1.05, 0.4)); lblPol.show(ps > 0.4);
        // mRNA chain trailing from the exit channel
        var grown = Math.floor(NM * Math.min(1, 0.15 + u * 1.1));
        var prev = null;
        for (var i = 0; i < NM; i++) {
          var s = i * 0.13, vis = i < grown ? ps : 0;
          v.set(px - 0.15 - s * 0.55, Y0 + 0.95 + s * 0.42 + Math.sin(s * 2.6 - t * 1.6) * 0.18, 0.35 + s * 0.22 + Math.cos(s * 2.1 - t) * 0.12);
          dm.position.copy(v); dm.quaternion.identity(); dm.scale.setScalar(vis + 0.0001); dm.updateMatrix(); mrna.setMatrixAt(i, dm.matrix);
          if (prev) {
            v2.copy(v).sub(prev); var ln = v2.length();
            dm.position.copy(prev).addScaledVector(v2, 0.5); dm.quaternion.setFromUnitVectors(up, v2.normalize()); dm.scale.set(vis + 0.0001, ln, vis + 0.0001); dm.updateMatrix();
            mrnaLink.setMatrixAt(i, dm.matrix);
          } else { dm.scale.setScalar(0.0001); dm.updateMatrix(); mrnaLink.setMatrixAt(i, dm.matrix); }
          prev = (prev || V(0, 0, 0)).copy(v);
          if (i === Math.min(grown, NM) - 1 || (i === 8)) { if (i === 8) lblM.target = v.clone().add(V(0, 0.3, 0)); }
        }
        mrna.instanceMatrix.needsUpdate = true; mrnaLink.instanceMatrix.needsUpdate = true;
        lblM.show(ps > 0.4);
        // methyl tags pop in one after another
        for (i = 0; i < NMe; i++) {
          var m = meBase[i], sc = Math.max(0, Math.min(1, fx.me * (NMe + 2) - i * 1.0)), pop = sc > 0 ? 1 + 0.25 * Math.sin(Math.min(1, sc) * PI) : 0;
          dm.position.copy(m.p); dm.quaternion.identity(); dm.scale.setScalar(sc * pop + 0.0001); dm.updateMatrix(); carb.setMatrixAt(i, dm.matrix);
          for (var h = 0; h < 3; h++) {
            var a = h / 3 * PI * 2 + i;
            v.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.07).applyQuaternion(m.q);
            dm.position.copy(m.p).addScaledVector(v, sc); dm.scale.setScalar(sc + 0.0001); dm.updateMatrix(); hyd.setMatrixAt(i * 3 + h, dm.matrix);
          }
          dm.position.copy(m.p); dm.quaternion.copy(m.q); dm.scale.setScalar((sc > 0.99 ? 1 + 0.3 * Math.sin(t * 3 + i) : sc) + 0.0001); dm.updateMatrix(); meRing.setMatrixAt(i, dm.matrix);
          var mb = Math.max(0, Math.min(1, fx.mbd * (NMe + 2) - i));
          dm.position.copy(m.p).addScaledVector(m.out, 0.42).add(V(0, 0, 0.0)); dm.quaternion.setFromUnitVectors(UPV, m.out); dm.scale.setScalar(mb * 0.7 + 0.0001); dm.updateMatrix(); mbd.setMatrixAt(i, dm.matrix);
        }
        carb.instanceMatrix.needsUpdate = true; hyd.instanceMatrix.needsUpdate = true; meRing.instanceMatrix.needsUpdate = true; mbd.instanceMatrix.needsUpdate = true;
        meRing.material.opacity = 0.5 + 0.3 * Math.sin(t * 3);
        // nucleosomes breathe slightly
        nucs.forEach(function (n, j) { n.g.children[0].rotation.y = Math.sin(t * 0.6 + j) * 0.04; });
      });
      layout(0); lastK = 0;

      function setState(id) {
        var m = id === "methylation";
        api.tween(fx, "me", m ? 1 : 0, m ? 2.2 : 0.8);
        api.tween(fx, "mbd", m ? 1 : 0, m ? 3.0 : 0.8);
        api.tween(fx, "pol", m ? 0 : 1, 1.2);
        api.tween(kState, "k", m ? 1 : 0, 2.0);
        api.lerpColor(bbMatA, deep(m ? 0xb88a5c : 0xf09a38), 1.4);
        api.lerpColor(bbMatB, deep(m ? 0xbfa66a : 0xf3c552), 1.4);
        api.tween(baseMat.color, "r", m ? 0.72 : 1, 1.4); api.tween(baseMat.color, "g", m ? 0.72 : 1, 1.4); api.tween(baseMat.color, "b", m ? 0.76 : 1, 1.4);
        rungMats.forEach(function (r) { api.lerpColor(r.m, m ? new T.Color(r.c).multiplyScalar(0.72).getHex() : r.c, 1.4); });
        L.me.forEach(function (l) { l.show(m); });
        L.def.forEach(function (l, j) { if (j < 6) l.show(!m || j === 5); });
        api.moveCamera(m ? [0.6, 1.8, 8.6] : [0.2, 1.0, 9.8], m ? [0.3, 0.5, 0] : [-1.0, 0.25, 0], 1.6);
      }
      return { setState: setState };
    }
  };
})();
