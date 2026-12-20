/* Scene: tree — the "tree of health": roots (lifestyle, genetics, environment), trunk (core physiology), leaves (symptoms).
   Hero scene of the home page: recursive bark-textured trunk and branches, thousands of instanced swaying leaves,
   a translucent cut-away soil block with strata, a recursive root system and glowing nutrient sap rising to the crown. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function toTex(T, c, rep) {
    var t = new T.CanvasTexture(c);
    if (T.sRGBEncoding) t.encoding = T.sRGBEncoding;
    if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; }
    t.anisotropy = 4; return t;
  }
  // Bark: long wavy fissures along the branch (texture x = along the branch), tiled seamlessly.
  function barkCanvas(R) {
    var c = canvas(256, 256), g = c.getContext('2d');
    g.fillStyle = '#7b5538'; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 1100; i++) {
      var x = R() * 256, y = R() * 256, len = 25 + R() * 110, w = 0.8 + R() * 3.2, dark = R() < 0.62;
      g.strokeStyle = dark ? 'rgba(38,22,12,' + (0.25 + R() * 0.45) + ')' : 'rgba(186,146,104,' + (0.12 + R() * 0.25) + ')';
      g.lineWidth = w;
      var a = (R() - 0.5) * 6, b = (R() - 0.5) * 6, e = (R() - 0.5) * 5;
      for (var ox = -256; ox <= 256; ox += 256) for (var oy = -256; oy <= 256; oy += 256) {
        if (x + ox > 256 || x + ox + len < 0 || y + oy > 262 || y + oy < -6) continue;
        g.beginPath(); g.moveTo(x + ox, y + oy);
        g.bezierCurveTo(x + ox + len * 0.33, y + oy + a, x + ox + len * 0.66, y + oy + b, x + ox + len, y + oy + e); g.stroke();
      }
    }
    return c;
  }
  // Soil strata for the cut-away walls (texture top = surface).
  function strataCanvas(R) {
    var W = 1024, H = 256, c = canvas(W, H), g = c.getContext('2d');
    var bands = [[0, '#2f2016'], [0.07, '#3f2a1b'], [0.2, '#563821'], [0.42, '#7d5230'], [0.6, '#9a6c3e'], [0.76, '#b39062'], [0.88, '#77706a'], [1.0, '#5f5a55']];
    for (var b = 0; b < bands.length - 1; b++) {
      var y0 = bands[b][0] * H, y1 = bands[b + 1][0] * H;
      g.fillStyle = bands[b][1];
      g.beginPath(); g.moveTo(0, H);
      for (var x = 0; x <= W; x += 16) g.lineTo(x, y0 + Math.sin(x * 0.012 + b * 1.7) * 4 + Math.sin(x * 0.041 + b) * 2);
      g.lineTo(W, H); g.closePath(); g.fill();
    }
    for (var i = 0; i < 5200; i++) {
      var px = R() * W, py = R() * H, deep = py / H;
      var s = deep > 0.8 ? 1 + R() * 5 : 0.6 + R() * 1.8;
      g.fillStyle = R() < 0.5 ? 'rgba(20,12,6,' + (0.2 + R() * 0.4) + ')' : 'rgba(220,190,150,' + (0.08 + R() * 0.2) + ')';
      g.beginPath(); g.ellipse(px, py, s, s * (0.6 + R() * 0.4), R() * 3, 0, 6.283); g.fill();
    }
    // fine root threads near the top
    g.strokeStyle = 'rgba(210,170,120,0.35)'; g.lineWidth = 0.8;
    for (i = 0; i < 160; i++) { var rx = R() * W, ry = R() * H * 0.3; g.beginPath(); g.moveTo(rx, ry); g.quadraticCurveTo(rx + (R() - 0.5) * 20, ry + 10, rx + (R() - 0.5) * 30, ry + 14 + R() * 30); g.stroke(); }
    return c;
  }
  function leafCanvas() {
    var c = canvas(128, 128), g = c.getContext('2d');
    var gr = g.createLinearGradient(0, 128, 0, 0); gr.addColorStop(0, '#b9cfa2'); gr.addColorStop(1, '#eef5e2');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = 'rgba(255,255,230,0.95)'; g.lineWidth = 3; g.beginPath(); g.moveTo(64, 128); g.lineTo(64, 4); g.stroke();
    g.strokeStyle = 'rgba(120,150,90,0.55)'; g.lineWidth = 1.6;
    for (var y = 112; y > 16; y -= 13) {
      g.beginPath(); g.moveTo(64, y); g.quadraticCurveTo(84, y - 6, 112, y - 22); g.stroke();
      g.beginPath(); g.moveTo(64, y); g.quadraticCurveTo(44, y - 6, 16, y - 22); g.stroke();
    }
    return c;
  }
  function glowCanvas() {
    var c = canvas(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
  }
  function shadowCanvas() {
    var c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 10, 64, 64, 64);
    gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(0.6, 'rgba(0,0,0,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c;
  }

  function merge(T, list) {
    var pos = [], nor = [], uv = [], idx = [], off = 0;
    list.forEach(function (g) {
      var p = g.attributes.position.array, n = g.attributes.normal.array, u = g.attributes.uv ? g.attributes.uv.array : null, cnt = g.attributes.position.count;
      for (var i = 0; i < p.length; i++) { pos.push(p[i]); nor.push(n[i]); }
      for (i = 0; i < cnt * 2; i++) uv.push(u ? u[i] : 0);
      if (g.index) { var ix = g.index.array; for (i = 0; i < ix.length; i++) idx.push(ix[i] + off); }
      else for (i = 0; i < cnt; i++) idx.push(i + off);
      off += cnt; g.dispose();
    });
    var m = new T.BufferGeometry();
    m.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    m.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    m.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    m.setIndex(idx); m.computeBoundingSphere(); return m;
  }
  // Tube whose radius follows rf(u); light bark ridges; uv.x scaled with length so bark is not stretched.
  function taperTube(T, curve, seg, rad, rf, ridge, uvLen) {
    var g = new T.TubeGeometry(curve, seg, 1, rad, false);
    var p = g.attributes.position, uv = g.attributes.uv, P = new T.Vector3();
    for (var i = 0; i <= seg; i++) {
      var u = i / seg; curve.getPointAt(u, P); var r = rf(u);
      for (var j = 0; j <= rad; j++) {
        var k = i * (rad + 1) + j, th = j / rad * Math.PI * 2;
        var rr = r * (1 + ridge * (Math.sin(th * 7 + u * 5) * 0.6 + Math.sin(th * 13 - u * 9) * 0.4));
        p.setXYZ(k, P.x + (p.getX(k) - P.x) * rr, P.y + (p.getY(k) - P.y) * rr, P.z + (p.getZ(k) - P.z) * rr);
        uv.setX(k, uv.getX(k) * uvLen);
      }
    }
    return g;
  }

  FM_SCENES.tree = {
    title: "Sağlık ağacı",
    states: [
      { id: "whole", label: "Bütün ağaç", info: "Görünen yapraklar (belirtiler) toprağın altındaki köklerden beslenir. Fonksiyonel tıp yaprakları tek tek koparmak yerine kökleri ve gövdeyi iyileştirmeyi hedefler." },
      { id: "roots", label: "Kökler", info: "Kökler; beslenme, uyku, hareket, stres ve ilişkiler gibi yaşam tarzı faktörleri ile genetik ve çevresel etkilerdir. Kalıcı değişim çoğu zaman burada başlar: köklerden alınan besin, gövde boyunca yukarı taşınır." },
      { id: "trunk", label: "Gövde", info: "Gövde; sindirim, enerji üretimi, bağışıklık, hormonlar ve detoks gibi temel fizyolojik süreçleri temsil eder. Köklerden gelen etkiler bu süreçler üzerinden yapraklara ulaşır." },
      { id: "leaves", label: "Yapraklar", info: "Yapraklar belirtiler ve tanılardır: yorgunluk, migren, reflü, eklem ağrısı, egzama gibi. Aynı kökten farklı yapraklar çıkabilir; bu yüzden tanı adı tek başına nedeni anlatmaz." }
    ],
    camera: { pos: [0, 3.0, 17.5], target: [0, 2.5, 0] },
    bloom: { strength: 0.5, radius: 0.5, threshold: 0.82 },
    bg: ['#2b6a70', '#071c24'],

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, R = rng(20261218);
      var V3 = function (x, y, z) { return new T.Vector3(x, y, z); };
      var dm = new T.Object3D(), UP = V3(0, 1, 0);
      var SOIL_R = 4.2, SOIL_H = 3.2, SOIL_Y = -SOIL_H;
      var timeU = { value: 0 };

      var barkC = barkCanvas(R), barkMap = toTex(T, barkC, true);
      barkMap.repeat.set(1, 2);
      var bumpMap = new T.CanvasTexture(barkC); bumpMap.wrapS = bumpMap.wrapT = T.RepeatWrapping; bumpMap.repeat.set(1, 2);

      /* ======================= SOIL BLOCK ======================= */
      var strata = toTex(T, strataCanvas(R), true); strata.repeat.set(3, 1);
      var wallOut = new T.MeshStandardMaterial({ map: strata, roughness: 0.95, transparent: true, opacity: 0.62, depthWrite: false });
      var wallIn = new T.MeshStandardMaterial({ map: strata, color: 0x8a7a6a, roughness: 1, transparent: true, opacity: 0.5, depthWrite: false, side: T.BackSide });
      var wallGeo = new T.CylinderGeometry(SOIL_R, SOIL_R, SOIL_H, low ? 64 : 128, 1, true);
      var wIn = new T.Mesh(wallGeo, wallIn); wIn.position.y = SOIL_Y / 2; wIn.renderOrder = 1; root.add(wIn);
      var wOut = new T.Mesh(wallGeo, wallOut); wOut.position.y = SOIL_Y / 2; wOut.renderOrder = 4; root.add(wOut);
      var bed = new T.Mesh(new T.CircleGeometry(SOIL_R, 96), api.mat(0x55504a, { roughness: 1 }));
      bed.rotation.x = -Math.PI / 2; bed.position.y = SOIL_Y + 0.01; root.add(bed);
      // polished base plinth and top lip
      var plinth = new T.Mesh(new T.CylinderGeometry(SOIL_R + 0.12, SOIL_R + 0.22, 0.28, 128), api.phys(0x1d2b30, { roughness: 0.35, clearcoat: 0.8, metalness: 0.2 }));
      plinth.position.y = SOIL_Y - 0.14; root.add(plinth);
      var lip = new T.Mesh(new T.TorusGeometry(SOIL_R, 0.06, 10, 160), api.mat(0x2e2016, { roughness: 1 }));
      lip.rotation.x = Math.PI / 2; lip.position.y = -0.02; root.add(lip);
      var ringMat = new T.MeshBasicMaterial({ color: 0x9fe8d8, transparent: true, opacity: 0.35 });
      var glowRing = new T.Mesh(new T.TorusGeometry(SOIL_R + 0.2, 0.018, 6, 180), ringMat);
      glowRing.rotation.x = Math.PI / 2; glowRing.position.y = SOIL_Y - 0.0; root.add(glowRing);
      var cs = new T.Mesh(new T.PlaneGeometry(14, 14), new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadowCanvas()), transparent: true, depthWrite: false }));
      cs.rotation.x = -Math.PI / 2; cs.position.y = SOIL_Y - 0.3; root.add(cs);
      // stones embedded in the deeper strata
      var NS = low ? 24 : 60;
      var stoneGeo = api.wobble(new T.SphereGeometry(1, 14, 10), 0.18, 1.6, 3);
      var stones = new T.InstancedMesh(stoneGeo, api.mat(0xffffff, { roughness: 0.9 }), NS);
      var sc = new T.Color();
      for (var i = 0; i < NS; i++) {
        var a = R() * 6.283, r = 1.0 + Math.sqrt(R()) * 2.9, dep = -1.0 - R() * 2.0;
        dm.position.set(Math.cos(a) * r, dep, Math.sin(a) * r);
        dm.rotation.set(R() * 3, R() * 3, R() * 3);
        var s = 0.06 + R() * R() * 0.22; dm.scale.set(s * (1 + R() * 0.6), s * (0.6 + R() * 0.4), s);
        dm.updateMatrix(); stones.setMatrixAt(i, dm.matrix);
        stones.setColorAt(i, sc.setHSL(0.07 + R() * 0.05, 0.12 + R() * 0.15, 0.35 + R() * 0.25));
      }
      stones.frustumCulled = false; root.add(stones);

      /* ---- surface: soil cap, grass blades, tiny flowers ---- */
      var capMat = api.mat(0x3a2a1c, { roughness: 1 });
      var cap = new T.Mesh(new T.CircleGeometry(SOIL_R - 0.02, 96), capMat); cap.rotation.x = -Math.PI / 2; cap.position.y = -0.01; root.add(cap);
      api.shadow(cap, false, true);
      var bladeGeo = new T.PlaneGeometry(0.05, 0.32, 1, 4); bladeGeo.translate(0, 0.16, 0);
      var bp = bladeGeo.attributes.position;
      for (i = 0; i < bp.count; i++) { var by = bp.getY(i) / 0.32; bp.setX(i, bp.getX(i) * (1 - by * 0.92)); bp.setZ(i, by * by * 0.09); }
      bladeGeo.computeVertexNormals();
      var swayChunk = function (amp) {
        return '#include <begin_vertex>\n#ifdef USE_INSTANCING\n vec3 ip = instanceMatrix[3].xyz;\n float ph = ip.x * 1.7 + ip.z * 1.3 + ip.y * 2.1;\n' +
          ' transformed.z += sin(uTime * 2.1 + ph) * ' + amp + ' * transformed.y;\n transformed.x += sin(uTime * 1.5 + ph * 1.37) * ' + (amp * 0.4).toFixed(3) + ' * transformed.y;\n#endif';
      };
      function sway(m, amp, key) {
        m.onBeforeCompile = function (sh) {
          sh.uniforms.uTime = timeU;
          sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', swayChunk(amp));
        };
        m.customProgramCacheKey = function () { return key; };
      }
      var NG = low ? 900 : 3200;
      var grassMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, side: T.DoubleSide });
      sway(grassMat, '0.35', 'treeGrass');
      var grass = new T.InstancedMesh(bladeGeo, grassMat, NG);
      for (i = 0; i < NG; i++) {
        a = R() * 6.283; r = 0.55 + Math.sqrt(R()) * (SOIL_R - 0.65);
        dm.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        dm.rotation.set((R() - 0.5) * 0.4, R() * 6.283, (R() - 0.5) * 0.4);
        dm.scale.setScalar(0.6 + R() * 0.9); dm.updateMatrix(); grass.setMatrixAt(i, dm.matrix);
        grass.setColorAt(i, sc.setHSL(0.24 + R() * 0.07, 0.5 + R() * 0.3, 0.14 + R() * 0.14));
      }
      grass.frustumCulled = false; root.add(grass); api.shadow(grass, false, true);
      var NF = low ? 30 : 90;
      var flowers = new T.InstancedMesh(new T.IcosahedronGeometry(0.035, 1), api.mat(0xffffff, { roughness: 0.5 }), NF);
      var fcol = [0xffe27a, 0xf49ac1, 0xfff0c8, 0xb9a3ff];
      for (i = 0; i < NF; i++) {
        a = R() * 6.283; r = 1.0 + Math.sqrt(R()) * (SOIL_R - 1.2);
        dm.position.set(Math.cos(a) * r, 0.2 + R() * 0.15, Math.sin(a) * r); dm.rotation.set(0, 0, 0); dm.scale.set(1, 0.6, 1); dm.updateMatrix();
        flowers.setMatrixAt(i, dm.matrix); flowers.setColorAt(i, sc.setHex(fcol[i % 4]));
      }
      flowers.frustumCulled = false; root.add(flowers);

      /* ======================= ROOTS (recursive) ======================= */
      var GROUPS = [
        { name: "Yaşam tarzı", color: 0xffb347 },
        { name: "Genetik", color: 0xc58bff },
        { name: "Çevre", color: 0x4fd1a5 }
      ];
      var rootGeos = [[], [], []], rootPaths = [];
      function rootGrow(start, dir, len, r0, depth, g, path) {
        var r1 = depth === 0 ? 0.008 : r0 * 0.62;
        var pts = [start.clone()], d = dir.clone(), p = start.clone();
        for (var s = 1; s <= 3; s++) {
          d.add(V3(R() - 0.5, (R() - 0.5) * 0.6, R() - 0.5).multiplyScalar(0.5)); d.y -= 0.16; d.normalize();
          p = p.clone().addScaledVector(d, len / 3);
          var hr = Math.hypot(p.x, p.z);
          if (hr > SOIL_R - 0.3) { p.x *= (SOIL_R - 0.3) / hr; p.z *= (SOIL_R - 0.3) / hr; d.x *= -0.3; d.z *= -0.3; d.y = -0.8; d.normalize(); }
          if (p.y < SOIL_Y + 0.25) { p.y = SOIL_Y + 0.25; d.y = 0.05; d.normalize(); }
          pts.push(p);
        }
        var curve = new T.CatmullRomCurve3(pts);
        var seg = Math.max(4, Math.round(len * 7)), rad = depth >= 3 ? 10 : depth >= 2 ? 7 : 5;
        rootGeos[g].push(taperTube(T, curve, seg, rad, function (u) { return lerp(r0, r1, Math.pow(u, 0.8)); }, 0.03, len * 0.6));
        var np = path.concat(curve.getSpacedPoints(6).slice(1).map(function (q, k) { return { p: q, r: lerp(r0, r1, (k + 1) / 6) }; }));
        if (depth === 0) { rootPaths.push({ pts: np, g: g }); return; }
        var n = depth >= 3 ? 3 : 2, endDir = d.clone();
        for (var c = 0; c < n; c++) {
          var ax1 = new T.Vector3().crossVectors(endDir, Math.abs(endDir.y) > 0.9 ? V3(1, 0, 0) : UP).normalize();
          var ax2 = new T.Vector3().crossVectors(endDir, ax1).normalize();
          var phi = c / n * 6.283 + R() * 1.2, ang = 0.45 + R() * 0.4;
          var cd = endDir.clone().multiplyScalar(Math.cos(ang)).addScaledVector(ax1, Math.sin(ang) * Math.cos(phi)).addScaledVector(ax2, Math.sin(ang) * Math.sin(phi));
          rootGrow(curve.getPointAt(0.96), cd.normalize(), len * (0.66 + R() * 0.14), r1 * 0.95, depth - 1, g, np);
        }
      }
      var RD = low ? 3 : 4, rootBase = V3(0, 0.05, 0);
      for (var k = 0; k < 6; k++) {
        var ang = k / 6 * 6.283 + 0.35 + (R() - 0.5) * 0.3;
        var dir = V3(Math.cos(ang), -0.55 - R() * 0.25, Math.sin(ang)).normalize();
        var st = V3(Math.cos(ang) * 0.3, -0.05, Math.sin(ang) * 0.3);
        rootGrow(st, dir, 1.5 + R() * 0.3, 0.3, RD, Math.floor(k / 2), [{ p: rootBase, r: 0.45 }]);
      }
      var rootMats = GROUPS.map(function (G) {
        return api.tissue(0xc79b6c, { map: barkMap, bumpMap: bumpMap, bumpScale: 0.6, roughness: 0.75, clearcoat: 0.15, sheen: 0.4, emissive: G.color, emissiveIntensity: 0.16 }); // faint group tint so the three root groups read apart even in the whole view
      });
      var rootMeshes = rootGeos.map(function (list, g) { var m = new T.Mesh(merge(T, list), rootMats[g]); root.add(m); return m; });

      /* ======================= TRUNK + BRANCHES (recursive) ======================= */
      var barkMat = api.phys(0xffffff, { map: barkMap, bumpMap: bumpMap, bumpScale: 0.9, roughness: 0.85, clearcoat: 0.05, emissive: 0xffa040, emissiveIntensity: 0 });
      var branchGeos = [], tips = [], crownPaths = [], spots = [];
      var crown = new T.Group(); root.add(crown);
      var TRUNK_H = 3.3;
      var trunkCurve = new T.CatmullRomCurve3([V3(0, -0.35, 0), V3(0.06, 1.0, 0.03), V3(-0.08, 2.2, -0.02), V3(0.04, TRUNK_H, 0.05)]);
      var trunkR = function (u) { return 0.46 * (1 - 0.42 * u) + 0.42 * Math.exp(-u * 9); };
      var trunkGeo = taperTube(T, trunkCurve, low ? 18 : 30, low ? 16 : 24, trunkR, 0.05, 3.5); // own mesh so the trunk label can highlight it alone
      var trunkPath = trunkCurve.getSpacedPoints(10).map(function (q, k) { return { p: q, r: trunkR(k / 10) }; });
      // root flare buttresses hidden in the soil top
      function grow(start, dir, len, r0, depth, path) {
        var r1 = depth === 0 ? r0 * 0.22 : r0 * 0.66;
        var pts = [start.clone()], d = dir.clone(), p = start.clone();
        for (var s = 1; s <= 3; s++) {
          d.add(V3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.32)); d.y += 0.1; d.normalize();
          p = p.clone().addScaledVector(d, len / 3); pts.push(p);
        }
        var curve = new T.CatmullRomCurve3(pts);
        var seg = Math.max(3, Math.round(len * 6)), rad = depth >= 3 ? 12 : depth >= 2 ? 8 : 5;
        branchGeos.push(taperTube(T, curve, seg, rad, function (u) { return lerp(r0, r1, u); }, 0.03, len * 0.8));
        var np = path.concat(curve.getSpacedPoints(5).slice(1).map(function (q, k) { return { p: q, r: lerp(r0, r1, (k + 1) / 5) }; }));
        if (depth === 1) spots.push(curve.getPointAt(0.7));
        if (depth === 0) { tips.push({ p: pts[3].clone(), mid: curve.getPointAt(0.5), d: d.clone() }); crownPaths.push(np); return; }
        var n = depth >= 3 ? 3 : (R() < 0.55 ? 2 : 3), endDir = d.clone();
        for (var c = 0; c < n; c++) {
          var ax1 = new T.Vector3().crossVectors(endDir, Math.abs(endDir.y) > 0.95 ? V3(1, 0, 0) : UP).normalize();
          var ax2 = new T.Vector3().crossVectors(endDir, ax1).normalize();
          var phi = c / n * 6.283 + R() * 0.9 + depth, an = 0.5 + R() * 0.35;
          var cd = endDir.clone().multiplyScalar(Math.cos(an)).addScaledVector(ax1, Math.sin(an) * Math.cos(phi)).addScaledVector(ax2, Math.sin(an) * Math.sin(phi));
          grow(curve.getPointAt(0.95), cd.normalize(), len * (0.7 + R() * 0.12), r1 * (n === 2 ? 0.92 : 0.84), depth - 1, np);
        }
      }
      var BD = low ? 3 : 4, top = trunkCurve.getPointAt(0.97);
      for (k = 0; k < 3; k++) {
        var ba = k / 3 * 6.283 + 0.5;
        grow(top, V3(Math.cos(ba) * 0.62, 0.78, Math.sin(ba) * 0.62).normalize(), 1.55 + R() * 0.2, 0.27, BD, trunkPath);
      }
      var wood = new T.Mesh(merge(T, branchGeos), barkMat); crown.add(wood); api.shadow(wood, true, true);
      var trunkMesh = new T.Mesh(trunkGeo, barkMat); crown.add(trunkMesh); api.shadow(trunkMesh, true, true);
      // crown centre for outward orientation of leaves
      var cc = new T.Vector3(); tips.forEach(function (t) { cc.add(t.p); }); cc.divideScalar(tips.length); cc.y -= 0.8;

      /* ---- leaves ---- */
      var ls = new T.Shape(); ls.moveTo(0, 0); ls.quadraticCurveTo(0.42, 0.32, 0, 1); ls.quadraticCurveTo(-0.42, 0.32, 0, 0);
      var leafGeo = new T.ShapeGeometry(ls, 5), lp = leafGeo.attributes.position, luv = leafGeo.attributes.uv;
      for (i = 0; i < lp.count; i++) {
        var lx = lp.getX(i), ly = lp.getY(i);
        lp.setZ(i, Math.abs(lx) * 0.35 + ly * ly * 0.18);
        luv.setXY(i, lx / 0.5 * 0.5 + 0.5, ly);
      }
      leafGeo.computeVertexNormals();
      var leafMat = new T.MeshStandardMaterial({ map: toTex(T, leafCanvas()), roughness: 0.78, side: T.DoubleSide });
      sway(leafMat, '0.22', 'treeLeaf');
      var NL = low ? 1800 : 7500, per = Math.ceil(NL / tips.length);
      var leafBase = [], leafSym = new Array(NL), leafTip = [], leafMx = [], leafCl = new Int8Array(NL).fill(-1);
      var q = new T.Quaternion(), q2 = new T.Quaternion(), ld = new T.Vector3();
      for (i = 0; i < NL; i++) {
        var ti = Math.floor(i / per) % tips.length, tp = tips[ti];
        var along = R();
        var base = along < 0.55 ? tp.p : along < 0.85 ? tp.mid : spots[Math.floor(R() * spots.length)];
        var off = V3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(1.15);
        dm.position.copy(base).add(off).addScaledVector(tp.d, R() * 0.25);
        ld.copy(dm.position).sub(cc).normalize().multiplyScalar(0.8).add(V3(R() - 0.5, R() - 0.2, R() - 0.5)).normalize();
        q.setFromUnitVectors(UP, ld); q2.setFromAxisAngle(ld, R() * 6.283); dm.quaternion.copy(q).premultiply(q2);
        dm.scale.setScalar(0.24 + R() * 0.16); dm.updateMatrix(); leafMx.push(dm.matrix.clone());
        var c0 = new T.Color().setHSL(0.22 + R() * 0.11, 0.45 + R() * 0.3, 0.2 + R() * 0.17);
        leafBase.push(c0); leafTip.push(dm.position.clone());
      }

      // symptom clusters: five tips spread around the outside of the crown
      var SYM = [
        { name: "Yorgunluk", color: 0xf2c232 }, { name: "Migren", color: 0xd9455f }, { name: "Reflü", color: 0xf07b3f },
        { name: "Eklem ağrısı", color: 0xa46cd6 }, { name: "Egzama", color: 0xb8662a }
      ];
      var used = {};
      SYM.forEach(function (sy, n) {
        var want = n / SYM.length * 6.283 + 0.9, best = -1, bs = -1e9;
        tips.forEach(function (t, j) {
          if (used[j]) return;
          var az = Math.atan2(t.p.z - cc.z, t.p.x - cc.x), da = Math.abs(((az - want) % 6.283 + 9.425) % 6.283 - 3.1416);
          var score = -da * 3 + Math.hypot(t.p.x, t.p.z) * 0.6 + t.p.y * 0.15 - Math.abs(t.p.y - 6.0) * 0.4;
          if (score > bs) { bs = score; best = j; }
        });
        used[best] = true; sy.tip = best;
        sy.anchor = new T.Object3D(); sy.anchor.position.copy(tips[best].p).add(V3(0, 0.45, 0)); crown.add(sy.anchor);
      });
      for (i = 0; i < NL; i++) {
        var sy = null;
        SYM.forEach(function (c, ci) { if (leafTip[i].distanceTo(tips[c.tip].p) < 1.3) { sy = c; leafCl[i] = ci; } });
        if (sy) leafSym[i] = new T.Color(sy.color).offsetHSL((R() - 0.5) * 0.03, 0.1, (R() - 0.3) * 0.12);
        else if (R() < 0.07) leafSym[i] = new T.Color(SYM[Math.floor(R() * SYM.length)].color).lerp(leafBase[i], 0.35);
        else leafSym[i] = leafBase[i].clone().offsetHSL(0, -0.15, -0.04);
      }

      // Leaves are split into one InstancedMesh per symptom cluster (+ the rest), so a symptom label can
      // zoom to and highlight exactly its own leaves.
      var leafIdx = [[]].concat(SYM.map(function () { return []; }));
      for (i = 0; i < NL; i++) leafIdx[leafCl[i] + 1].push(i);
      var leafSets = leafIdx.map(function (idx) {
        var m = new T.InstancedMesh(leafGeo, leafMat, Math.max(1, idx.length));
        m.count = idx.length; m.frustumCulled = false; // r147 culls instanced meshes by the base geometry only
        idx.forEach(function (li, k) { m.setMatrixAt(k, leafMx[li]); m.setColorAt(k, leafBase[li]); });
        crown.add(m); api.shadow(m, true, false);
        return { m: m, idx: idx };
      });
      var leafMeshes = leafSets.map(function (ls) { return ls.m; });
      SYM.forEach(function (sy, n) { sy.mesh = leafSets[n + 1].m; });

      /* ---- trunk process rings (trunk state) ---- */
      var PROC = [["Sindirim", 0.18, 0x5fbf8a], ["Enerji üretimi", 0.36, 0xf2b632], ["Bağışıklık", 0.54, 0xe8735a], ["Hormonlar", 0.72, 0x4aa3df], ["Detoks", 0.88, 0x9b7fd1]];
      var procRings = [], procLabels = [];
      PROC.forEach(function (pr, n) {
        var u = pr[1], c = trunkCurve.getPointAt(u), rr = trunkR(u) * 1.12 + 0.02;
        var m = new T.MeshBasicMaterial({ color: pr[2], transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending });
        var ring = new T.Mesh(new T.TorusGeometry(rr, 0.05, 8, 64), m); ring.position.copy(c); ring.rotation.x = Math.PI / 2; crown.add(ring);
        procRings.push(m);
        var side = n % 2 ? -1 : 1;
        // invisible, normal-less framing helper: widens the label zoom to the ring + its label (no glow shell, never drawn)
        var pad = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([-(rr + 1.1), -0.45, -0.3, rr + 1.1, 0.45, 0.6], 3)), new T.MeshBasicMaterial({ visible: false }));
        pad.position.copy(c); crown.add(pad);
        procLabels.push(api.label(pr[0], c.clone().add(V3(side * (rr + 0.7), 0.05, 0.3)), { part: [ring, pad] }));
      });

      /* ======================= NUTRIENT SAP ======================= */
      // particle paths: root tip -> trunk base -> trunk -> a twig tip; offset onto the bark surface so they stay visible
      function buildPath(rp, cp) {
        var pts = rp.pts.slice().reverse().concat(cp), cum = [0], L = 0;
        for (var n = 1; n < pts.length; n++) { L += pts[n].p.distanceTo(pts[n - 1].p); cum.push(L); }
        var rootLen = 0; for (n = 1; n < rp.pts.length; n++) rootLen += rp.pts[n].p.distanceTo(rp.pts[n - 1].p);
        return { pts: pts, cum: cum, L: L, rootEnd: rootLen / L, trunkEnd: (rootLen + TRUNK_H + 0.4) / L, g: rp.g };
      }
      var NP = low ? 140 : 380;
      var sapPos = new Float32Array(NP * 3), sapCol = new Float32Array(NP * 3);
      var sapGeo = new T.BufferGeometry();
      sapGeo.setAttribute('position', new T.BufferAttribute(sapPos, 3));
      sapGeo.setAttribute('color', new T.BufferAttribute(sapCol, 3));
      var sapMat = new T.PointsMaterial({ size: 0.34, map: new T.CanvasTexture(glowCanvas()), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true });
      var sap = new T.Points(sapGeo, sapMat); sap.frustumCulled = false; sap.renderOrder = 2; root.add(sap);
      var parts = [];
      for (i = 0; i < NP; i++) {
        var path = buildPath(rootPaths[Math.floor(R() * rootPaths.length)], crownPaths[Math.floor(R() * crownPaths.length)]);
        parts.push({ path: path, off: R(), sp: (0.9 + R() * 0.6) / path.L, ang: R() * 6.283 });
      }
      var gold = new T.Color(0xffc857), green = new T.Color(0xc8ff8a), gcol = GROUPS.map(function (G) { return new T.Color(G.color); });
      var tmpC = new T.Color(), P0 = new T.Vector3(), tg = new T.Vector3(), nx = new T.Vector3(), ny = new T.Vector3();
      var S = { wr: 0.7, wt: 0.7, wc: 0.7, tint: 0, sym: 0, speed: 1, wall: 0.5 };

      function samplePath(pa, u, ang, out) {
        var d = u * pa.L, c = pa.cum, lo = 0, hi = c.length - 1;
        while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (c[mid] < d) lo = mid; else hi = mid; }
        var f = (d - c[lo]) / Math.max(1e-6, c[hi] - c[lo]), A = pa.pts[lo], B = pa.pts[hi];
        P0.copy(A.p).lerp(B.p, f); var r = lerp(A.r, B.r, f);
        tg.copy(B.p).sub(A.p).normalize();
        nx.crossVectors(tg, Math.abs(tg.y) > 0.9 ? V3(1, 0, 0) : UP).normalize(); ny.crossVectors(tg, nx);
        out.copy(P0).addScaledVector(nx, Math.cos(ang) * r * 1.02).addScaledVector(ny, Math.sin(ang) * r * 1.02);
      }

      // Show/hide chips: things that sit in front of other things (soil hides the roots, the crown hides the
      // branches, the sap particles sit on top of the bark).
      api.part("Yapraklar", leafMeshes);
      api.part("Toprak", [wOut, wIn, cap, grass, flowers, stones]);
      api.part("Besin akışı", [sap]);

      /* ======================= LABELS ======================= */
      var rootLabels = GROUPS.map(function (G, g) {
        var a1 = (2 * g + 0.5) / 6 * 6.283 + 0.35 + 0.52;
        return api.label(G.name, [Math.cos(a1) * 2.6, -1.5, Math.sin(a1) * 2.6], { cls: "good", part: [rootMeshes[g]] });
      });
      var LB = {
        roots: rootLabels,
        trunk: [api.label("Temel fizyolojik süreçler", [0.0, 3.75, 0.6], { part: [trunkMesh] })],
        leaves: [api.label("Belirtiler / Tanılar", [0, 8.0, 0.4], { part: "Yapraklar" })]
      };
      var DET = { trunk: procLabels, leaves: SYM.map(function (sy) { return api.label(sy.name, sy.anchor, { cls: "warn", part: [sy.mesh] }); }) };

      /* ======================= ANIMATION ======================= */
      var lastSym = -1, wp = new T.Vector3();
      api.onFrame(function (t, dt) {
        timeU.value = t;
        crown.rotation.z = Math.sin(t * 0.6) * 0.012;
        crown.rotation.x = Math.sin(t * 0.45 + 1) * 0.01;
        for (var n = 0; n < NP; n++) {
          var pa = parts[n], pth = pa.path, u = (pa.off + t * pa.sp * S.speed) % 1;
          samplePath(pth, u, pa.ang, wp);
          if (u > pth.rootEnd) wp.applyEuler(crown.rotation);
          sapPos[n * 3] = wp.x; sapPos[n * 3 + 1] = wp.y; sapPos[n * 3 + 2] = wp.z;
          var w, col;
          if (u < pth.rootEnd) { w = S.wr; col = tmpC.copy(gold).lerp(gcol[pth.g], S.tint); }
          else if (u < pth.trunkEnd) { w = S.wt; col = tmpC.copy(gold); }
          else { w = S.wc; col = tmpC.copy(gold).lerp(green, (u - pth.trunkEnd) / (1 - pth.trunkEnd)); }
          var fade = Math.min(1, u * 12, (1 - u) * 8) * w * 1.4 * (api.reduced ? 1 : 0.75 + 0.25 * Math.sin(t * 6 + n));
          sapCol[n * 3] = col.r * fade; sapCol[n * 3 + 1] = col.g * fade; sapCol[n * 3 + 2] = col.b * fade;
        }
        sapGeo.attributes.position.needsUpdate = true; sapGeo.attributes.color.needsUpdate = true;
        if (Math.abs(S.sym - lastSym) > 0.002) {
          lastSym = S.sym;
          leafSets.forEach(function (ls) {
            if (!ls.m.instanceColor) return;
            for (var k = 0; k < ls.idx.length; k++) { var li = ls.idx[k]; tmpC.copy(leafBase[li]).lerp(leafSym[li], S.sym); ls.m.setColorAt(k, tmpC); }
            ls.m.instanceColor.needsUpdate = true;
          });
        }
        wallOut.opacity = S.wall; wallIn.opacity = S.wall * 0.8;
        var pulse = api.reduced ? 1 : 0.8 + 0.2 * Math.sin(t * 2.2);
        procRings.forEach(function (m, k) { m.opacity = S.rings * (0.55 + 0.45 * Math.sin(t * 2 - k * 0.9)); });
        ringMat.opacity = 0.25 + 0.15 * pulse;
      });
      S.rings = 0;

      var VIEW = {
        whole: [[0, 3.0, 17.5], [0, 2.5, 0]],
        roots: [[0, -0.6, 10.8], [0, -1.5, 0]],
        trunk: [[1.8, 3.4, 7.4], [0, 1.7, 0]],
        leaves: [[0, 7.4, 10.5], [0, 5.6, 0]]
      };
      var first = true;
      function setState(id) {
        if (!VIEW[id]) id = "whole";
        var w = id === "whole", d = first ? 0 : 0.9;
        api.tween(S, "wr", id === "roots" ? 1.5 : w ? 0.8 : 0.25, d);
        api.tween(S, "wt", id === "trunk" ? 1.5 : w ? 0.8 : 0.3, d);
        api.tween(S, "wc", id === "leaves" ? 1.1 : w ? 0.8 : 0.3, d);
        api.tween(S, "tint", id === "roots" ? 1 : 0, d);
        api.tween(S, "speed", id === "whole" ? 1 : 1.5, d);
        api.tween(S, "wall", id === "roots" ? 0.3 : 0.5, d);
        api.tween(S, "sym", id === "leaves" ? 1 : 0, first ? 0 : 1.4);
        api.tween(S, "rings", id === "trunk" ? 1 : 0, d);
        rootMats.forEach(function (m, g) {
          api.tween(m, "emissiveIntensity", id === "roots" ? 0.55 : 0.16, d);
        });
        api.tween(barkMat, "emissiveIntensity", id === "trunk" ? 0.12 : 0, d);
        Object.keys(LB).forEach(function (k) {
          LB[k].forEach(function (l) { l.show(w || k === id); l.el.classList.toggle("big", k === id && k !== "roots"); });
        });
        Object.keys(DET).forEach(function (k) { DET[k].forEach(function (l) { l.show(k === id); }); });
        if (!first) api.moveCamera(VIEW[id][0], VIEW[id][1], 1.4);
        first = false;
      }
      setState("whole");
      return { setState: setState };
    }
  };
})();
