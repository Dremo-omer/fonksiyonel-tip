/* Scene: cell — premium textbook-style cut-away eukaryotic cell.
   Glassy phospholipid bilayer (visible thickness, heads + tails on the cut faces) with receptors, channels and
   glycoproteins; cytoskeleton; nucleus with double envelope, pores, nucleolus and chromatin; rough ER studded with
   ribosomes; smooth ER; Golgi stack with vesicles; cut-open mitochondria showing cristae; lysosomes, peroxisomes,
   centrosome. States fly the camera to a part and highlight it. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  // Merge indexed / non-indexed geometries (position + normal) into one draw call.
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
  // Seamless blotchy bump texture (lipid-head / granular surface feel).
  function bumpTex(T, n, rep, rmin, rmax) {
    var c = document.createElement('canvas'); c.width = c.height = 256;
    var g = c.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < n; i++) {
      var x = Math.random() * 256, y = Math.random() * 256, r = rmin + Math.random() * (rmax - rmin), l = Math.random() < 0.55 ? 255 : 0;
      for (var ox = -256; ox <= 256; ox += 256) for (var oy = -256; oy <= 256; oy += 256) {
        var X = x + ox, Y = y + oy; if (X < -r || X > 256 + r || Y < -r || Y > 256 + r) continue;
        var gr = g.createRadialGradient(X, Y, 0, X, Y, r);
        gr.addColorStop(0, 'rgba(' + l + ',' + l + ',' + l + ',0.45)'); gr.addColorStop(1, 'rgba(' + l + ',' + l + ',' + l + ',0)');
        g.fillStyle = gr; g.fillRect(X - r, Y - r, 2 * r, 2 * r);
      }
    }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); return t;
  }
  function capsProf(T, r, h, n) {
    var pts = [];
    for (var i = 0; i <= n; i++) {
      var y = -h + 2 * h * i / n, cap = h - r, ay = Math.abs(y);
      var rr = ay > cap ? r * Math.sqrt(Math.max(0, 1 - Math.pow((ay - cap) / r, 2))) : r;
      pts.push(new T.Vector2(Math.max(rr, 0.002), y));
    }
    return pts;
  }

  FM_SCENES.cell = {
    title: "İnsan hücresi",
    states: [
      { id: "overview", label: "Genel bakış", info: "Vücudumuz trilyonlarca hücreden oluşur ve her biri küçük bir fabrika gibi çalışır: zar kapı ve anten, çekirdek yönetim merkezi, mitokondriler enerji santrali, ER ve Golgi üretim ve paketleme hattıdır. Sağlık, sonuçta bu hücrelerin ne kadar iyi beslendiği ve korunduğuyla ilgilidir." },
      { id: "membrane", label: "Hücre zarı", info: "Hücre zarı iki sıra fosfolipitten (çift tabaka) oluşur: suyu seven başlar dışa, yağ kuyrukları içe bakar. Zara gömülü reseptörler hormon ve besin sinyallerini yakalar, kanal proteinleri madde geçirir. Zarın yağ yapısı beslenmeyle (örneğin omega-3) değişir; bu da sinyallerin ne kadar iyi alındığını etkiler." },
      { id: "mitochondria", label: "Mitokondriler", info: "Mitokondriler besinlerden ve oksijenden enerji molekülü ATP üretir; iç zarın kıvrımları (kristalar) üretim yüzeyini büyütür. Sayıları ve verimleri hareket, beslenme ve uykuyla artabilir; bozulduklarında yorgunluk ortaya çıkar." },
      { id: "nucleus", label: "Çekirdek", info: "Çekirdek DNA'mızı, yani genetik talimatları saklar. Çift katlı zarfındaki porlardan mesajlar (mRNA) dışarı çıkar, çekirdekçik ribozom üretir. Hangi genlerin okunacağı ise yaşam tarzı ve çevreyle değişebilir (epigenetik)." }
    ],
    camera: { pos: [2.1, 2.3, 8.7], target: [0, -0.1, 0] },
    bg: ['#1f5466', '#05141d'],
    bloom: { strength: 0.4, radius: 0.4, threshold: 0.93 },

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D();
      var UP = new T.Vector3(0, 1, 0), ZZ = new T.Vector3(0, 0, 1), PI = Math.PI;
      var R = 3.2, MT = 0.22, PHI0 = PI * 0.75, PHIL = PI * 1.5;
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      function sph(r, th, ph) { return V(-r * Math.cos(ph) * Math.sin(th), r * Math.cos(th), r * Math.sin(ph) * Math.sin(th)); }
      function phiOf(p) { var a = Math.atan2(p.z, -p.x); return a < 0 ? a + 2 * PI : a; }
      function inGap(p, m) { var a = phiOf(p); m = m || 0; return a > PI * 0.25 - m && a < PI * 0.75 + m; }
      function X(geo, x, y, z, rx, ry, rz, sx, sy, sz) {
        dm.position.set(x || 0, y || 0, z || 0); dm.rotation.set(rx || 0, ry || 0, rz || 0);
        dm.scale.set(sx || 1, sy || sx || 1, sz || sx || 1); dm.updateMatrix(); geo.applyMatrix4(dm.matrix); return geo;
      }
      function rnd(a, b) { return api.rand(a, b); }
      function randDir() { var u = rnd(-1, 1), a = rnd(0, 2 * PI), s = Math.sqrt(1 - u * u); return V(s * Math.cos(a), u, s * Math.sin(a)); }

      // Material registry: per-part highlight via emissive.
      var REG = {};
      function M(key, color, o, phys) {
        // little sheen / env: the whitish sheen washed every organelle to the same pastel
        o = Object.assign({ emissive: color, emissiveIntensity: 0.04, envMapIntensity: 0.45, sheen: phys ? 0 : 0.12 }, o || {});
        var m = phys ? api.phys(color, o) : api.tissue(color, o);
        (REG[key] = REG[key] || []).push({ m: m, e: m.emissiveIntensity });
        return m;
      }
      // Occupancy list so organelles do not intersect.
      var occ = [];
      function free(p, r) {
        for (var i = 0; i < occ.length; i++) if (p.distanceTo(occ[i].p) < r + occ[i].r) return false;
        return true;
      }
      function inside(p, r) { return p.length() < R - MT - r - 0.05; }

      /* ================= MEMBRANE ================= */
      var bump = bumpTex(T, 1600, [12, 6], 2, 5);
      var shellMat = M('membrane', 0xd88f78, { transparent: true, opacity: 0.94, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.25, bumpMap: bump, bumpScale: 0.5 }, true);
      var SEG = low ? 56 : 96;
      var shell = new T.Mesh(new T.SphereGeometry(R, SEG, Math.round(SEG * 0.6), PHI0, PHIL), shellMat);
      shell.renderOrder = 2; root.add(shell);
      // dark cytoplasm-side wall: a backdrop the organelles stand out against (was the same pale tone as them)
      var innerMat = M('membrane', 0x3e2230, { side: T.BackSide, roughness: 0.6, sheen: 0, envMapIntensity: 0.25, bumpMap: bump, bumpScale: 0.9 });
      innerMat._rim = 1; // no stage edge light here: seen from inside, the whole wall is at a grazing angle and turned into a pale haze
      var innerShell = new T.Mesh(new T.SphereGeometry(R - MT, SEG, Math.round(SEG * 0.6), PHI0, PHIL), innerMat);
      innerShell.receiveShadow = !low; root.add(innerShell);

      var headMat = M('membrane', 0xf06f6c, { roughness: 0.32, emissiveIntensity: 0.06 });
      var tailMat = M('membrane', 0xf5cf6e, { roughness: 0.55, side: T.DoubleSide, emissiveIntensity: 0.06 });
      var bandMat = M('membrane', 0xef9c88, { side: T.DoubleSide, roughness: 0.5 });
      var EDGES = [PI * 0.25, PI * 0.75];
      var memObjs = [shell, innerShell], cutFace = [[], []]; // cutFace[e]: meshes of the bilayer cut face at EDGES[e]
      function gapN(ph) { var s = ph < PI * 0.5 ? 1 : -1; return V(Math.sin(ph) * s, 0, Math.cos(ph) * s); }
      EDGES.forEach(function (ph, e) {
        [[R - 0.06, R, bandMat], [R - MT + 0.06, R - 0.06, tailMat], [R - MT, R - MT + 0.06, bandMat]].forEach(function (b) {
          var ring = new T.Mesh(new T.RingGeometry(b[0], b[1], 128, 1, -PI / 2, PI), b[2]);
          ring.rotation.y = ph + PI; root.add(ring); cutFace[e].push(ring);
        });
      });
      // phospholipid heads + paired tails along both cut faces (one mesh pair per face, so a label can name one face)
      var headGeo = new T.IcosahedronGeometry(0.036, 0), tailGeo = new T.CylinderGeometry(0.008, 0.005, 0.07, 3, 1, true);
      var lat = V(0, 0, 0);
      EDGES.forEach(function (ph, e) {
        var n = gapN(ph), hp = [];
        [R - 0.034, R - MT + 0.034].forEach(function (r, layer) {
          var st = 0.07 / r;
          for (var th = st * 0.5; th < PI; th += st) hp.push({ p: sph(r, th, ph).addScaledVector(n, 0.014), o: sph(1, th, ph).multiplyScalar(layer ? 1 : -1), n: n });
        });
        var heads = new T.InstancedMesh(headGeo, headMat, hp.length);
        var tails = low ? null : new T.InstancedMesh(tailGeo, tailMat, hp.length * 2);
        hp.forEach(function (h, i) {
          dm.position.copy(h.p); dm.quaternion.identity(); dm.scale.setScalar(1); dm.updateMatrix(); heads.setMatrixAt(i, dm.matrix);
          if (!tails) return;
          lat.crossVectors(h.o, h.n).normalize();
          dm.quaternion.setFromUnitVectors(UP, h.o);
          for (var s = -1; s <= 1; s += 2) {
            dm.position.copy(h.p).addScaledVector(h.o, 0.068).addScaledVector(lat, s * 0.012).addScaledVector(h.n, -0.004);
            dm.updateMatrix(); tails.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), dm.matrix);
          }
        });
        root.add(heads); cutFace[e].push(heads);
        if (tails) { root.add(tails); cutFace[e].push(tails); }
      });
      memObjs = memObjs.concat(cutFace[0], cutFace[1]);

      // membrane proteins (local +y = outward, origin = bilayer mid-plane)
      var recGeo = merge(T, [
        X(new T.CylinderGeometry(0.045, 0.045, 0.3, 7), 0, 0, 0),
        X(new T.CylinderGeometry(0.03, 0.04, 0.2, 6), 0, 0.24, 0),
        X(new T.CapsuleGeometry(0.04, 0.14, 3, 6), -0.07, 0.42, 0, 0, 0, 0.55),
        X(new T.CapsuleGeometry(0.04, 0.14, 3, 6), 0.07, 0.42, 0, 0, 0, -0.55),
        X(new T.SphereGeometry(0.075, 8, 6), 0, -0.21, 0)
      ]);
      var chPts = [];
      for (var ci = 0; ci <= 10; ci++) { var cy = -0.19 + ci * 0.038; chPts.push(new T.Vector2(0.085 - 0.022 * Math.cos((cy / 0.19) * PI / 2), cy)); }
      var chanGeo = merge(T, [
        new T.LatheGeometry(chPts, 10),
        X(new T.TorusGeometry(0.075, 0.022, 4, 10), 0, 0.19, 0, PI / 2),
        X(new T.TorusGeometry(0.07, 0.02, 4, 10), 0, -0.19, 0, PI / 2)
      ]);
      var glyParts = [X(new T.CylinderGeometry(0.035, 0.035, 0.28, 8), 0, 0.02, 0), X(new T.CylinderGeometry(0.014, 0.014, 0.16, 5), 0, 0.23, 0)];
      [[0, 0.33, 0], [0.04, 0.38, 0.01], [-0.04, 0.4, -0.01], [0.07, 0.44, 0.02], [-0.02, 0.46, 0.03], [-0.07, 0.47, -0.02], [0.03, 0.51, -0.02]].forEach(function (s) {
        glyParts.push(X(new T.SphereGeometry(0.026, 5, 4), s[0], s[1], s[2]));
      });
      var glyGeo = merge(T, glyParts);
      var recMat = M('membrane', 0x2fb7a8, { roughness: 0.35, emissiveIntensity: 0.08 });
      var chanMat = M('membrane', 0x3a5ad8, { roughness: 0.35, emissiveIntensity: 0.06 });
      var glyMat = M('membrane', 0xf3d36b, { roughness: 0.4, emissiveIntensity: 0.08 });
      var NRc = low ? 22 : 40, NCh = low ? 24 : 46, NGl = low ? 30 : 64;
      // hero[i] instances are drawn as separate meshes (mesh.heroes) so labels can point at exactly one protein
      var ZERO = new T.Matrix4().makeScale(0, 0, 0);
      function placeOnShell(mesh, count, hero) {
        var list = []; mesh.heroes = [];
        for (var i = 0; i < count; i++) {
          var th, ph, p;
          if (hero && i < hero.length) { th = hero[i][0]; ph = hero[i][1]; }
          else {
            do { th = Math.acos(rnd(-0.93, 0.93)); ph = rnd(0, 2 * PI); p = sph(1, th, ph); } while (inGap(p, 0.06));
          }
          var n = sph(1, th, ph);
          dm.position.copy(n).multiplyScalar(R - MT / 2); dm.quaternion.setFromUnitVectors(UP, n);
          dm.rotateY(rnd(0, PI * 2)); dm.scale.setScalar(rnd(0.9, 1.15)); dm.updateMatrix();
          if (hero && i < hero.length) {
            var hm = new T.Mesh(mesh.geometry, mesh.material); hm.matrixAutoUpdate = false; hm.matrix.copy(dm.matrix);
            hm.castShadow = !low; root.add(hm); mesh.heroes.push(hm); mesh.setMatrixAt(i, ZERO);
          } else mesh.setMatrixAt(i, dm.matrix);
          list.push(n);
        }
        mesh.castShadow = !low; root.add(mesh); memObjs.push(mesh); memObjs = memObjs.concat(mesh.heroes); return list;
      }
      var recM = new T.InstancedMesh(recGeo, recMat, NRc), chanM = new T.InstancedMesh(chanGeo, chanMat, NCh), glyM = new T.InstancedMesh(glyGeo, glyMat, NGl);
      var recN = placeOnShell(recM, NRc, [[PI * 0.33, PI * 0.75 - 0.012], [PI * 0.3, PI * 0.25 + 0.012]]);
      var chanN = placeOnShell(chanM, NCh, [[PI * 0.4, PI * 0.75 - 0.012]]);
      var glyN = placeOnShell(glyM, NGl, [[PI * 0.37, PI * 0.75 - 0.016], [PI * 0.27, PI * 0.75 - 0.016]]);

      // hormone / signal molecules docking on receptors (membrane state)
      var NLg = low ? 8 : 16;
      var ligMat = new T.MeshStandardMaterial({ color: 0xffb321, emissive: 0xff9500, emissiveIntensity: 0.55, roughness: 0.3 });
      var lig = new T.InstancedMesh(new T.IcosahedronGeometry(0.05, 1), ligMat, NLg); lig.frustumCulled = false; root.add(lig);
      var ligData = [];
      for (var li = 0; li < NLg; li++) ligData.push({ n: recN[li % Math.min(6, NRc)], side: randDir(), off: li / NLg });

      /* ================= NUCLEUS ================= */
      var NC = V(-0.35, 0.25, -0.55), NR = 1.3;
      occ.push({ p: NC, r: NR + 0.1 });
      var nuc = new T.Group(); nuc.position.copy(NC); root.add(nuc);
      var nbump = bumpTex(T, 900, [7, 4], 2, 6);
      var envMat = M('nucleus', 0x8a6cc8, { roughness: 0.4, bumpMap: nbump, bumpScale: 1.0, sheenColor: new T.Color(0xe9dcff) });
      var envOut = new T.Mesh(new T.SphereGeometry(NR, low ? 48 : 88, low ? 32 : 60, PHI0, PHIL), envMat); nuc.add(envOut);
      // dark nucleoplasm wall (no edge light / sheen, same reason as the cell wall) so chromatin and nucleolus read
      var envIn = M('nucleus', 0x2c1e4e, { side: T.BackSide, roughness: 0.7, sheen: 0, envMapIntensity: 0.25 }); envIn._rim = 1;
      var envInM = new T.Mesh(new T.SphereGeometry(NR - 0.08, low ? 40 : 64, low ? 28 : 44, PHI0, PHIL), envIn); nuc.add(envInM);
      var envObjs = [envOut, envInM];
      var envRim = M('nucleus', 0xcdb8f5, { side: T.DoubleSide, emissiveIntensity: 0.12 });
      EDGES.forEach(function (ph) {
        [[NR - 0.028, NR], [NR - 0.08, NR - 0.052]].forEach(function (b) {
          var ring = new T.Mesh(new T.RingGeometry(b[0], b[1], 96, 1, -PI / 2, PI), envRim); ring.rotation.y = ph + PI; nuc.add(ring); envObjs.push(ring);
        });
      });
      var NPo = low ? 60 : 150;
      var poreMat = M('nucleus', 0xe3d6ff, { roughness: 0.3, emissiveIntensity: 0.15 });
      var pores = new T.InstancedMesh(new T.TorusGeometry(0.062, 0.026, 4, 10), poreMat, NPo);
      var plugs = new T.InstancedMesh(new T.SphereGeometry(0.03, 5, 4), poreMat, NPo);
      var poreN = [];
      for (var pi = 0; pi < NPo; pi++) {
        var pn; do { pn = randDir(); } while (inGap(pn, 0.05));
        dm.position.copy(pn).multiplyScalar(NR + 0.005); dm.quaternion.setFromUnitVectors(ZZ, pn); dm.scale.setScalar(1); dm.updateMatrix();
        pores.setMatrixAt(pi, dm.matrix); plugs.setMatrixAt(pi, dm.matrix); poreN.push(pn);
      }
      nuc.add(pores); nuc.add(plugs);
      var nolMat = M('nucleus', 0x3b2470, { roughness: 0.6, emissiveIntensity: 0.08, sheen: 0 });
      var nolGeo = api.wobble(new T.SphereGeometry(0.42, 48, 32), 0.045, 5, 3);
      var nucleolus = new T.Mesh(nolGeo, nolMat); nucleolus.position.set(0.02, -0.18, -0.08); nuc.add(nucleolus);
      var NGr = low ? 60 : 160, gran = new T.InstancedMesh(new T.SphereGeometry(0.028, 5, 4), M('nucleus', 0x6a4aa8, { roughness: 0.5 }), NGr);
      for (var gi = 0; gi < NGr; gi++) {
        var gd = randDir(); dm.position.copy(gd).multiplyScalar(0.43).add(nucleolus.position); dm.quaternion.identity(); dm.scale.setScalar(rnd(0.7, 1.3)); dm.updateMatrix(); gran.setMatrixAt(gi, dm.matrix);
      }
      nuc.add(gran);
      // chromatin: random-walk fibres inside the intact part of the nucleus
      var chromGeos = [], NCs = low ? 8 : 16;
      for (var cs = 0; cs < NCs; cs++) {
        var pts = [], p0;
        do { p0 = randDir().multiplyScalar(rnd(0.3, 1.0)); } while (inGap(p0, 0.1));
        pts.push(p0.clone());
        for (var st = 0; st < 34; st++) {
          var nx, tries = 0;
          do { nx = p0.clone().add(randDir().multiplyScalar(0.16)); tries++; } while ((nx.length() > 1.12 || inGap(nx, 0.02)) && tries < 20);
          if (tries >= 20) break;
          p0 = nx; pts.push(nx.clone());
        }
        if (pts.length > 4) chromGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), pts.length * 3, 0.022, 4, false));
      }
      var chromMat = M('nucleus', 0xd860cc, { roughness: 0.45, emissiveIntensity: 0.14 });
      var chrom = new T.Mesh(merge(T, chromGeos), chromMat); nuc.add(chrom);
      var NHc = low ? 20 : 46, hetero = new T.InstancedMesh(new T.SphereGeometry(0.07, 7, 5), M('nucleus', 0x6c3f93, { roughness: 0.6 }), NHc);
      for (var hc = 0; hc < NHc; hc++) {
        var hd; do { hd = randDir(); } while (inGap(hd, 0.05));
        dm.position.copy(hd).multiplyScalar(NR - 0.15); dm.quaternion.identity(); dm.scale.set(rnd(0.8, 1.6), rnd(0.6, 1.0), rnd(0.8, 1.6)); dm.updateMatrix(); hetero.setMatrixAt(hc, dm.matrix);
      }
      nuc.add(hetero);
      // mRNA leaving through pores (nucleus state)
      var NMr = low ? 14 : 30;
      var mrnaMat = new T.MeshStandardMaterial({ color: 0xff9a4a, emissive: 0xff7a1a, emissiveIntensity: 1.1, roughness: 0.4 });
      var mrna = new T.InstancedMesh(new T.SphereGeometry(0.03, 8, 6), mrnaMat, NMr); mrna.frustumCulled = false; nuc.add(mrna);
      var mrData = [];
      for (var mi = 0; mi < NMr; mi++) mrData.push({ n: poreN[(mi * 7) % NPo], off: mi / NMr });

      /* ================= ROUGH ER + RIBOSOMES ================= */
      var erGeos = [];
      [1.58, 1.74, 1.9, 2.04].forEach(function (r, k) {
        var g = new T.SphereGeometry(r, low ? 40 : 84, low ? 12 : 20, PHI0 + 0.3 + k * 0.06, PHIL - 0.6 - k * 0.12, PI * (0.27 + k * 0.025), PI * (0.5 - k * 0.05));
        api.wobble(g, 0.055, 2.4, k + 1); g.translate(NC.x, NC.y, NC.z); erGeos.push(g);
      });
      var erGeo = merge(T, erGeos);
      var erMat = M('er', 0x5f9fd6, { side: T.DoubleSide, roughness: 0.42, sheenColor: new T.Color(0xcfe8ff) });
      var er = new T.Mesh(erGeo, erMat); root.add(er);
      var NRb = low ? 400 : 850, ribMat = M('er', 0x1f3f86, { roughness: 0.45, emissiveIntensity: 0.05 });
      var ribo = new T.InstancedMesh(new T.IcosahedronGeometry(0.026, 0), ribMat, NRb);
      var ep = erGeo.attributes.position, en = erGeo.attributes.normal;
      for (var ri = 0; ri < NRb; ri++) {
        var vi = Math.floor(Math.random() * ep.count), sd = Math.random() < 0.5 ? 1 : -1;
        dm.position.set(ep.getX(vi) + en.getX(vi) * 0.03 * sd, ep.getY(vi) + en.getY(vi) * 0.03 * sd, ep.getZ(vi) + en.getZ(vi) * 0.03 * sd);
        dm.quaternion.identity(); dm.scale.setScalar(rnd(0.8, 1.2)); dm.updateMatrix(); ribo.setMatrixAt(ri, dm.matrix);
      }
      root.add(ribo);
      for (var eo = 0; eo < 14; eo++) occ.push({ p: NC.clone().add(sph(1.8, PI * (0.3 + 0.4 * Math.random()), PHI0 + 0.3 + Math.random() * (PHIL - 0.6))), r: 0.35 });

      /* ================= SMOOTH ER ================= */
      var SE = V(-1.7, -1.35, 0.45), seGeos = [];
      occ.push({ p: SE, r: 0.75 });
      for (var se = 0; se < (low ? 7 : 14); se++) {
        var sp = [];
        for (var sk = 0; sk < 5; sk++) sp.push(SE.clone().add(randDir().multiplyScalar(rnd(0.1, 0.7))));
        seGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(sp), 40, 0.045, 7, false));
      }
      var seMat = M('er', 0x8fd0ef, { roughness: 0.38 });
      var ser = new T.Mesh(merge(T, seGeos), seMat); root.add(ser);

      /* ================= GOLGI ================= */
      var GC = V(1.5, 0.85, -0.85);
      occ.push({ p: GC, r: 0.85 });
      var golgi = new T.Group(); golgi.position.copy(GC); golgi.rotation.set(0.55, -0.5, 0.35); root.add(golgi);
      var golMat = M('golgi', 0xf2b544, { roughness: 0.38, sheenColor: new T.Color(0xfff0c0) });
      var golGeos = [];
      for (var gk = 0; gk < 6; gk++) {
        var a = 0.66 - gk * 0.04, h = 0.035, prof = [new T.Vector2(0.002, -h)];
        for (var q = 0; q <= 8; q++) { var an = -PI / 2 + q / 8 * PI; prof.push(new T.Vector2(a - h + Math.cos(an) * h, Math.sin(an) * h)); }
        prof.push(new T.Vector2(0.002, h));
        var pg = new T.LatheGeometry(prof, low ? 24 : 40);
        var pp = pg.attributes.position;
        for (var pv = 0; pv < pp.count; pv++) {
          var px = pp.getX(pv), pz = pp.getZ(pv) * 0.5;
          pp.setXYZ(pv, px, pp.getY(pv) + 0.55 * px * px + gk * 0.105, pz);
        }
        pg.computeVertexNormals(); golGeos.push(pg);
      }
      var golMesh = new T.Mesh(merge(T, golGeos), golMat); golgi.add(golMesh);
      var NGv = low ? 10 : 22, vesMat = M('golgi', 0xffe49a, { roughness: 0.15, transparent: true, opacity: 0.8, clearcoat: 1 }, true);
      var gves = new T.InstancedMesh(new T.SphereGeometry(0.05, 12, 9), vesMat, NGv);
      for (var gv = 0; gv < NGv; gv++) {
        var lay = gv % 6, aa = 0.66 - lay * 0.04 + rnd(0.04, 0.16), sgn = gv % 2 ? 1 : -1;
        dm.position.set(sgn * aa, 0.55 * aa * aa + lay * 0.105 + rnd(-0.05, 0.08), rnd(-0.18, 0.18)); dm.quaternion.identity(); dm.scale.setScalar(rnd(0.7, 1.3)); dm.updateMatrix();
        gves.setMatrixAt(gv, dm.matrix);
      }
      golgi.add(gves);

      /* ================= MITOCHONDRIA ================= */
      var mR = 0.24, mH = 0.62;
      var mOuterGeo = new T.LatheGeometry(capsProf(T, mR, mH, low ? 14 : 22), low ? 12 : 18, 0, PI);
      var innerParts = [new T.LatheGeometry(capsProf(T, mR - 0.04, mH - 0.04, low ? 14 : 22), low ? 12 : 18, 0, PI)];
      var NCr = 9;
      for (var cr = 0; cr < NCr; cr++) {
        var yy = -mH + 0.2 + cr * (2 * mH - 0.4) / (NCr - 1), ri2 = (mR - 0.045) * 0.78, s2 = cr % 2 ? 1 : -1;
        innerParts.push(X(new T.CylinderGeometry(ri2, ri2, 0.028, 10, 1, false, 0, PI), 0, yy, s2 * (mR - 0.045) * 0.24, 0, 0, 0, 1, 1, 1));
      }
      var mInnerGeo = merge(T, innerParts);
      var mitoOutMat = M('mito', 0xe8622a, { roughness: 0.42, side: T.DoubleSide, sheenColor: new T.Color(0xffd2b8) });
      var mitoInMat = M('mito', 0xa8241c, { roughness: 0.5, side: T.DoubleSide, emissiveIntensity: 0.06 });
      var H = V(1.2, -1.32, 0.42), mitoList = [{ p: H, q: new T.Quaternion().setFromEuler(new T.Euler(0, PI / 2, 1.25, 'ZYX')), s: 1.25 }];
      occ.push({ p: H, r: 0.75 });
      var NMt = low ? 8 : 13, guard = 0;
      while (mitoList.length < NMt && guard++ < 4000) {
        var mp = randDir().multiplyScalar(rnd(1.2, 2.45));
        if (!inside(mp, 0.6) || !free(mp, 0.62) || inGap(mp, 0.25)) continue;
        occ.push({ p: mp, r: 0.62 });
        mitoList.push({ p: mp, q: new T.Quaternion().setFromEuler(new T.Euler(rnd(0, 6), rnd(0, 6), rnd(0, 6))), s: rnd(0.85, 1.1) });
      }
      // the hero mitochondrion (index 0, the cut-open one the labels point at) is its own mesh pair
      var mitoOut = new T.InstancedMesh(mOuterGeo, mitoOutMat, mitoList.length - 1), mitoIn = new T.InstancedMesh(mInnerGeo, mitoInMat, mitoList.length - 1);
      var heroOut = new T.Mesh(mOuterGeo, mitoOutMat), heroIn = new T.Mesh(mInnerGeo, mitoInMat);
      heroOut.matrixAutoUpdate = heroIn.matrixAutoUpdate = false;
      root.add(mitoOut); root.add(mitoIn); root.add(heroOut); root.add(heroIn);
      function placeMitos(t) {
        mitoList.forEach(function (m, i) {
          dm.position.copy(m.p); dm.position.y += Math.sin(t * 0.6 + i) * 0.02;
          dm.quaternion.copy(m.q); dm.rotateY(Math.sin(t * 0.35 + i * 2) * (i ? 0.05 : 0.0)); dm.scale.setScalar(m.s); dm.updateMatrix();
          if (i === 0) { heroOut.matrix.copy(dm.matrix); heroIn.matrix.copy(dm.matrix); }
          else { mitoOut.setMatrixAt(i - 1, dm.matrix); mitoIn.setMatrixAt(i - 1, dm.matrix); }
        });
        mitoOut.instanceMatrix.needsUpdate = true; mitoIn.instanceMatrix.needsUpdate = true;
      }
      placeMitos(0);
      // ATP bursts
      var NA = low ? 24 : 60;
      var atpMat = new T.MeshStandardMaterial({ color: 0xffd36b, emissive: 0xffb020, emissiveIntensity: 1.4, roughness: 0.3 });
      var atp = new T.InstancedMesh(new T.IcosahedronGeometry(0.035, 1), atpMat, NA); atp.frustumCulled = false; root.add(atp);
      var atpData = [];
      for (var ai = 0; ai < NA; ai++) atpData.push({ m: ai < NA * 0.5 ? 0 : ai % mitoList.length, dir: randDir(), off: Math.random() });

      /* ================= LYSOSOMES, PEROXISOMES, VESICLES ================= */
      function scatter(count, r0, r1, list) {
        var g2 = 0;
        while (list.length < count && g2++ < 3000) {
          var p = randDir().multiplyScalar(rnd(0.9, 2.6)), r = rnd(r0, r1);
          if (!inside(p, r) || !free(p, r + 0.06) || inGap(p, 0.12)) continue;
          occ.push({ p: p, r: r }); list.push({ p: p, r: r });
        }
        return list;
      }
      var lysoL = scatter(low ? 5 : 8, 0.16, 0.24, []);
      var lysoMat = M('other', 0xc8407a, { roughness: 0.45, bumpMap: nbump, bumpScale: 1.5 });
      var lyso = new T.InstancedMesh(api.wobble(new T.SphereGeometry(1, 20, 14), 0.06, 3, 7), lysoMat, lysoL.length);
      lysoL.forEach(function (l, i) { dm.position.copy(l.p); dm.quaternion.identity(); dm.scale.setScalar(l.r); dm.updateMatrix(); lyso.setMatrixAt(i, dm.matrix); });
      root.add(lyso);
      var peroL = scatter(low ? 3 : 6, 0.1, 0.14, []);
      var pero = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), M('other', 0x7cc46a, { roughness: 0.4 }), peroL.length);
      peroL.forEach(function (l, i) { dm.position.copy(l.p); dm.quaternion.identity(); dm.scale.setScalar(l.r); dm.updateMatrix(); pero.setMatrixAt(i, dm.matrix); });
      root.add(pero);
      var vesL = scatter(low ? 12 : 28, 0.06, 0.11, []);
      var glassMat = api.phys(0xcfeaff, { transparent: true, opacity: 0.42, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false });
      var ves = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), glassMat, vesL.length);
      vesL.forEach(function (l, i) { dm.position.copy(l.p); dm.quaternion.identity(); dm.scale.setScalar(l.r); dm.updateMatrix(); ves.setMatrixAt(i, dm.matrix); });
      root.add(ves);

      /* ================= CENTROSOME + CYTOSKELETON ================= */
      var CC = V(0.95, -0.3, -1.75);
      for (var cg = 0; cg < 400 && (!free(CC, 0.25) || inGap(CC, 0.35) || CC.z > 0.2); cg++) CC = randDir().multiplyScalar(rnd(1.0, 2.0));
      occ.push({ p: CC, r: 0.25 });
      var cenMat = M('other', 0x9fe6cf, { roughness: 0.35, emissiveIntensity: 0.12 });
      var cen = new T.InstancedMesh(new T.CylinderGeometry(0.011, 0.011, 0.3, 6), cenMat, 54), ck = 0;
      [new T.Euler(0, 0, 0), new T.Euler(PI / 2, 0, 0)].forEach(function (eu, c) {
        var base = new T.Quaternion().setFromEuler(eu), off = c ? V(0.12, 0.05, 0) : V(-0.12, 0, 0);
        for (var tr = 0; tr < 9; tr++) for (var m3 = 0; m3 < 3; m3++) {
          var ang = tr / 9 * PI * 2, rr = 0.085 + m3 * 0.0, tang = ang + PI / 2 - 0.5;
          var lp = V(Math.cos(ang) * rr + Math.cos(tang) * (m3 - 1) * 0.022, 0, Math.sin(ang) * rr + Math.sin(tang) * (m3 - 1) * 0.022).applyQuaternion(base);
          dm.position.copy(CC).add(off).add(lp); dm.quaternion.copy(base); dm.scale.setScalar(1); dm.updateMatrix(); cen.setMatrixAt(ck++, dm.matrix);
        }
      });
      root.add(cen);
      var mtCurves = [], mtGeos = [];
      for (var mt = 0; mt < (low ? 14 : 30); mt++) {
        var end; do { end = randDir().multiplyScalar(R - MT - 0.04); } while (inGap(end, 0.04));
        var mid = CC.clone().lerp(end, 0.5).add(randDir().multiplyScalar(0.3));
        if (mid.length() > R - MT - 0.1) mid.setLength(R - MT - 0.3);
        var cv = new T.CatmullRomCurve3([CC.clone(), mid, end]); mtCurves.push(cv);
        mtGeos.push(new T.TubeGeometry(cv, 48, 0.011, 4, false));
      }
      var mtMat = M('other', 0x7fe5d2, { roughness: 0.3, emissiveIntensity: 0.22 });
      var mtM = new T.Mesh(merge(T, mtGeos), mtMat); root.add(mtM);
      var ifGeos = [];
      for (var fi = 0; fi < (low ? 6 : 14); fi++) {
        var fp = [], f0; do { f0 = randDir().multiplyScalar(rnd(1.6, 2.6)); } while (inGap(f0, 0.05));
        fp.push(f0.clone());
        for (var fs = 0; fs < 5; fs++) { f0 = f0.clone().add(randDir().multiplyScalar(0.45)); if (f0.length() > R - MT - 0.05) f0.setLength(R - MT - 0.1); fp.push(f0.clone()); }
        ifGeos.push(new T.TubeGeometry(new T.CatmullRomCurve3(fp), 60, 0.008, 4, false));
      }
      var ifM = new T.Mesh(merge(T, ifGeos), M('other', 0xc8ea8c, { roughness: 0.4, emissiveIntensity: 0.12 })); root.add(ifM);
      // transport vesicles walking along microtubules
      var NTv = low ? 6 : 12, tvMat = api.phys(0xfff0b8, { roughness: 0.1, clearcoat: 1, emissive: 0xffd27a, emissiveIntensity: 0.25 });
      var tves = new T.InstancedMesh(new T.SphereGeometry(0.055, 12, 9), tvMat, NTv); tves.frustumCulled = false; root.add(tves);
      // free ribosomes in the cytosol
      var NFr = low ? 200 : 500, fr = new T.InstancedMesh(new T.IcosahedronGeometry(0.022, 0), ribMat, NFr), fk = 0, fg = 0;
      while (fk < NFr && fg++ < 20000) {
        var rp = randDir().multiplyScalar(rnd(0.4, R - MT - 0.08));
        if (rp.distanceTo(NC) < NR + 0.05 || inGap(rp, -0.05)) continue;
        dm.position.copy(rp); dm.quaternion.identity(); dm.scale.setScalar(rnd(0.7, 1.2)); dm.updateMatrix(); fr.setMatrixAt(fk++, dm.matrix);
      }
      fr.count = fk; root.add(fr);

      // shadows: everything inside the cell casts/receives; the outer glass shell does not
      [nuc, er, golgi, mitoOut, mitoIn, heroOut, heroIn, lyso, pero, ribo].forEach(function (o) { api.shadow(o, true, true); });
      envOut.receiveShadow = true;

      /* ================= LABELS ================= */
      /* ================= PARTS (show/hide chips + label targets) ================= */
      api.part("Hücre zarı", memObjs);
      api.part("Hücre iskeleti", [mtM, ifM, cen, tves]);
      api.part("Kaba ER", [er, ribo]);
      api.part("Serbest ribozomlar", [fr]);

      var Pedge = sph(R, PI * 0.36, PI * 0.75);
      var LB = {
        overview: [
          api.label("Hücre zarı", sph(R + 0.1, PI * 0.2, PI * 1.15), { part: "Hücre zarı" }),
          api.label("Çekirdek", NC.clone().add(V(-0.3, NR + 0.2, 0)), { part: [nuc] }),
          api.label("Mitokondri", H.clone().add(V(0, 0.5, 0)), { part: [heroOut, heroIn, mitoOut, mitoIn] }),
          api.label("Kaba ER (ribozomlu)", NC.clone().add(sph(1.95, PI * 0.62, PI * 1.05)), { part: "Kaba ER" }),
          api.label("Golgi aygıtı", GC.clone().add(V(0.1, 0.75, 0)), { part: [golgi] }),
          api.label("Lizozom", lysoL.length ? lysoL[0].p.clone().add(V(0, 0.3, 0)) : V(0, -2, 0), { part: [lyso] }),
          api.label("Hücre iskeleti", CC.clone().lerp(mtCurves[0].getPoint(1), 0.6), { part: "Hücre iskeleti" })
        ],
        membrane: [
          api.label("Fosfolipit çift tabaka", sph(R - MT / 2, PI * 0.42, PI * 0.75).addScaledVector(gapN(PI * 0.75), 0.05), { cls: "big", part: cutFace[1] }),
          api.label("Reseptör", recN[0].clone().multiplyScalar(R + 0.42), { cls: "good", part: [recM.heroes[0]] }),
          api.label("Kanal proteini", chanN[0].clone().multiplyScalar(R + 0.2).add(V(0.25, 0, 0)), { part: [chanM.heroes[0]] }),
          api.label("Glikoprotein (şeker zinciri)", glyN[1].clone().multiplyScalar(R + 0.45), { part: [glyM.heroes[1]] }),
          api.label("Hormon sinyali", recN[0].clone().multiplyScalar(R + 1.0), { cls: "good", part: [lig] })
        ],
        mitochondria: [
          api.label("Mitokondri", H.clone().add(V(-0.2, 0.55, 0.2)), { cls: "big", part: [heroOut, heroIn] }),
          api.label("Kristalar (iç zar)", H.clone().add(V(0.25, -0.05, 0.35)), { part: [heroIn] }),
          api.label("ATP (enerji)", H.clone().add(V(0.75, 0.5, 0.3)), { cls: "good", part: [atp] })
        ],
        nucleus: [
          api.label("Çekirdek zarfı (çift zar)", NC.clone().add(sph(NR + 0.05, PI * 0.25, PI * 0.8)), { cls: "big", part: envObjs }),
          api.label("Nükleer por", NC.clone().add(poreN[2].clone().multiplyScalar(NR + 0.1)), { part: [pores, plugs] }),
          api.label("Çekirdekçik", NC.clone().add(nucleolus.position).add(V(0, 0.5, 0.1)), { part: [nucleolus, gran] }),
          api.label("Kromatin (DNA)", NC.clone().add(V(-0.45, -0.55, -0.2)), { part: [chrom, hetero] }),
          api.label("mRNA çıkışı", NC.clone().add(poreN[7].clone().multiplyScalar(NR + 0.45)), { cls: "good", part: [mrna] })
        ]
      };

      /* ================= ANIMATION ================= */
      var fx = { lig: 0, atp: 0.35, mrna: 0, pulse: 0 }, focus = null, v = V(0, 0, 0);
      api.onFrame(function (t) {
        placeMitos(t);
        nucleolus.rotation.y = t * 0.1;
        // ligands: approach, dock, stay
        for (var i = 0; i < NLg; i++) {
          var d = ligData[i], u = (d.off + t * 0.18) % 1, k = Math.min(1, u / 0.6), e = 1 - Math.pow(1 - k, 3);
          v.copy(d.n).multiplyScalar(R + 0.5 + (1 - e) * 1.6).addScaledVector(d.side, (1 - e) * 0.9);
          dm.position.copy(v); dm.rotation.set(t * 2 + i, t, 0); dm.scale.setScalar(fx.lig * (u > 0.92 ? (1 - u) / 0.08 : 1) + 0.0001); dm.updateMatrix(); lig.setMatrixAt(i, dm.matrix);
        }
        lig.instanceMatrix.needsUpdate = true;
        // ATP leaving mitochondria
        for (i = 0; i < NA; i++) {
          var A = atpData[i], m = mitoList[A.m], ua = (A.off + t * 0.35) % 1;
          v.copy(A.dir).multiplyScalar((0.25 + ua * 0.9) * m.s).add(m.p);
          var vis = A.m === 0 ? fx.atp : fx.atp * 0.6;
          dm.position.copy(v); dm.rotation.set(t, t, 0); dm.scale.setScalar(vis * Math.sin(ua * PI) + 0.0001); dm.updateMatrix(); atp.setMatrixAt(i, dm.matrix);
        }
        atp.instanceMatrix.needsUpdate = true;
        // mRNA out of nuclear pores
        for (i = 0; i < NMr; i++) {
          var Mr = mrData[i], um = (Mr.off + t * 0.3) % 1;
          dm.position.copy(Mr.n).multiplyScalar(NR - 0.2 + um * 0.75); dm.quaternion.identity(); dm.scale.setScalar(fx.mrna * Math.sin(um * PI) + 0.0001); dm.updateMatrix(); mrna.setMatrixAt(i, dm.matrix);
        }
        mrna.instanceMatrix.needsUpdate = true;
        // transport vesicles
        for (i = 0; i < NTv; i++) {
          var cvv = mtCurves[(i * 3) % mtCurves.length], uv = (i / NTv + t * 0.06) % 1;
          cvv.getPoint(i % 2 ? uv : 1 - uv, v); dm.position.copy(v); dm.quaternion.identity(); dm.scale.setScalar(1); dm.updateMatrix(); tves.setMatrixAt(i, dm.matrix);
        }
        tves.instanceMatrix.needsUpdate = true;
        // focus pulse
        if (focus && REG[focus]) {
          var pl = fx.pulse * (0.75 + 0.25 * Math.sin(t * 2.4));
          REG[focus].forEach(function (r) { r.m.emissiveIntensity = r.e + 0.32 * pl; });
        }
      });

      var VIEW = {
        overview: { pos: [2.1, 2.3, 8.7], tgt: [0, -0.1, 0], f: null },
        membrane: { pos: Pedge.clone().addScaledVector(gapN(PI * 0.75), 1.9).addScaledVector(Pedge.clone().normalize(), 1.15).add(V(0, 0.35, 0)).toArray(), tgt: Pedge.clone().addScaledVector(Pedge.clone().normalize(), -0.05).toArray(), f: 'membrane' },
        mitochondria: { pos: H.clone().add(V(0.55, 0.65, 2.25)).toArray(), tgt: H.toArray(), f: 'mito' },
        nucleus: { pos: NC.clone().add(V(0.55, 0.75, 3.1)).toArray(), tgt: NC.clone().add(V(0.15, -0.05, 0)).toArray(), f: 'nucleus' }
      };
      function setState(id) {
        var S = VIEW[id] || VIEW.overview; id = VIEW[id] ? id : 'overview';
        // reset previous focus to base
        Object.keys(REG).forEach(function (k) {
          REG[k].forEach(function (r) { api.tween(r.m, 'emissiveIntensity', S.f && k !== S.f ? r.e * 0.4 : r.e, 0.6); });
        });
        focus = S.f; fx.pulse = 0; api.tween(fx, 'pulse', S.f ? 1 : 0, 0.9);
        api.tween(shellMat, 'opacity', id === 'overview' ? 0.94 : id === 'membrane' ? 0.97 : 0.45, 0.9);
        api.tween(fx, 'lig', id === 'membrane' ? 1 : 0, 0.8);
        api.tween(fx, 'atp', id === 'mitochondria' ? 1 : (S.f ? 0.0 : 0.45), 0.8);
        api.tween(fx, 'mrna', id === 'nucleus' ? 1 : 0, 0.8);
        Object.keys(LB).forEach(function (k) { LB[k].forEach(function (l) { l.show(k === id); }); });
        api.moveCamera(S.pos, S.tgt, 1.5);
      }
      Object.keys(LB).forEach(function (k) { LB[k].forEach(function (l) { l.show(k === 'overview'); }); });
      return { setState: setState };
    }
  };
})();
