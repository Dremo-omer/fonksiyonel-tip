/* 3B tabak: standart (rafine) tabak vs dengeli fonksiyonel tabak.
   Ahşap masa, keten peçete ve çatal-bıçak üzerinde sırlı seramik tabak; yiyecekler tek tek modellenmiştir
   (brokoli çiçekleri, parlak çeri domatesler, kıvrık yeşillikler, havuç, biber, somon, nohut, bulgur, zeytinyağı;
   standart tabakta spagetti yığını, beyaz ekmek ve sosis). Durum değişince yiyecekler sırayla kalkar / iner. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function rng(seed) { var s = seed; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function easeBack(x) { x = clamp01(x); var c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function tex(T, c, rx, ry) {
    var t = new T.CanvasTexture(c); if (T.sRGBEncoding) t.encoding = T.sRGBEncoding; t.anisotropy = 8;
    if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry || rx); }
    return t;
  }

  /* ---------- procedural textures ---------- */
  function woodCanvas(R) {
    var c = cv(1024, 1024), g = c.getContext('2d'), planks = 6, ph = 1024 / planks;
    for (var p = 0; p < planks; p++) {
      var base = [[122, 84, 56], [133, 92, 60], [112, 76, 50], [128, 88, 58]][p % 4];
      g.fillStyle = 'rgb(' + base.join(',') + ')'; g.fillRect(0, p * ph, 1024, ph);
      for (var i = 0; i < 70; i++) {
        var y = p * ph + R() * ph, a = 0.05 + R() * 0.14, dark = R() < 0.6;
        g.strokeStyle = dark ? 'rgba(60,36,20,' + a + ')' : 'rgba(200,160,120,' + a * 0.7 + ')';
        g.lineWidth = 0.6 + R() * 2.2; g.beginPath(); g.moveTo(0, y);
        var f = R() * 0.01 + 0.004, amp = 2 + R() * 6, ph0 = R() * 6;
        for (var x = 0; x <= 1024; x += 16) g.lineTo(x, y + Math.sin(x * f + ph0) * amp + Math.sin(x * f * 3.1) * amp * 0.3);
        g.stroke();
      }
      // knot
      if (R() < 0.7) {
        var kx = R() * 1024, ky = p * ph + ph * (0.3 + R() * 0.4);
        for (var k = 6; k > 0; k--) { g.strokeStyle = 'rgba(70,40,22,' + (0.12 + k * 0.03) + ')'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(kx, ky, k * 7, k * 3, 0, 0, 6.283); g.stroke(); }
      }
      g.fillStyle = 'rgba(30,16,8,0.55)'; g.fillRect(0, p * ph, 1024, 3);
    }
    return c;
  }
  function linenCanvas(R) {
    var c = cv(256, 256), g = c.getContext('2d');
    g.fillStyle = '#d9d2c2'; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 256; i += 2) {
      g.fillStyle = 'rgba(255,255,255,' + (0.08 + R() * 0.12) + ')'; g.fillRect(0, i, 256, 1);
      g.fillStyle = 'rgba(90,80,60,' + (0.05 + R() * 0.1) + ')'; g.fillRect(i, 0, 1, 256);
    }
    for (i = 0; i < 400; i++) { g.fillStyle = 'rgba(120,105,80,' + R() * 0.15 + ')'; g.fillRect(R() * 256, R() * 256, 1 + R() * 6, 1); }
    return c;
  }
  function leafCanvas(R) {
    // lettuce leaf: alpha silhouette with ruffled edge (alpha in red channel of alphaMap) + vein map
    var c = cv(256, 256), g = c.getContext('2d');
    var gr = g.createRadialGradient(128, 230, 10, 128, 150, 150); gr.addColorStop(0, '#f4ffe0'); gr.addColorStop(1, '#b9d78f');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(250,255,235,0.9)'; g.lineWidth = 7; g.beginPath(); g.moveTo(128, 256); g.quadraticCurveTo(124, 140, 130, 20); g.stroke();
    g.lineWidth = 2.2; g.strokeStyle = 'rgba(240,255,220,0.7)';
    for (var y = 230; y > 40; y -= 22) {
      g.beginPath(); g.moveTo(127, y); g.quadraticCurveTo(170, y - 20, 220, y - 60); g.stroke();
      g.beginPath(); g.moveTo(127, y); g.quadraticCurveTo(84, y - 20, 36, y - 60); g.stroke();
    }
    var a = cv(256, 256), ga = a.getContext('2d');
    ga.fillStyle = '#000'; ga.fillRect(0, 0, 256, 256); ga.fillStyle = '#fff'; ga.beginPath();
    for (var i = 0; i <= 64; i++) {
      var t = i / 64 * Math.PI * 2, rr = 1 + 0.06 * Math.sin(t * 17) + 0.04 * Math.sin(t * 29 + 1);
      var x = 128 + Math.sin(t) * 112 * rr, yy = 140 - Math.cos(t) * 118 * rr * (Math.cos(t) < 0 ? 0.95 : 1);
      if (i) ga.lineTo(x, yy); else ga.moveTo(x, yy);
    }
    ga.fill();
    return { map: c, alpha: a };
  }
  function salmonCanvas() {
    var c = cv(512, 512), g = c.getContext('2d');
    var gr = g.createLinearGradient(0, 0, 512, 512); gr.addColorStop(0, '#e0602e'); gr.addColorStop(0.5, '#ec7440'); gr.addColorStop(1, '#d95826');
    g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = 'rgba(255,236,222,0.85)';
    for (var i = -6; i < 16; i++) {
      g.lineWidth = 5 + (i % 3) * 2; g.beginPath();
      var x0 = i * 42;
      g.moveTo(x0, 512); g.bezierCurveTo(x0 + 60, 360, x0 - 30, 200, x0 + 70, 0); g.stroke();
    }
    // seared edges
    var e = g.createRadialGradient(256, 256, 150, 256, 256, 360); e.addColorStop(0, 'rgba(120,50,20,0)'); e.addColorStop(1, 'rgba(120,55,25,0.55)');
    g.fillStyle = e; g.fillRect(0, 0, 512, 512);
    return c;
  }
  function crumbCanvas(R) {
    var c = cv(256, 256), g = c.getContext('2d');
    g.fillStyle = '#f6eedb'; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 900; i++) {
      var x = R() * 256, y = R() * 256, s = 0.6 + R() * R() * 5;
      g.fillStyle = R() < 0.6 ? 'rgba(190,165,120,' + (0.2 + R() * 0.35) + ')' : 'rgba(255,255,245,0.6)';
      g.beginPath(); g.ellipse(x, y, s, s * (0.5 + R() * 0.5), R() * 3, 0, 6.283); g.fill();
    }
    return c;
  }
  function sausageCanvas() {
    var c = cv(256, 64), g = c.getContext('2d');
    var gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#8a3a22'); gr.addColorStop(0.5, '#b4553a'); gr.addColorStop(1, '#8a3a22');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 64);
    g.strokeStyle = 'rgba(45,18,8,0.75)'; g.lineWidth = 7;
    for (var x = 30; x < 256; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 26, 64); g.stroke(); }
    return c;
  }
  function carrotCapCanvas() {
    var c = cv(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, '#ffb04a'); gr.addColorStop(0.45, '#f7a23a'); gr.addColorStop(0.5, '#e8832a'); gr.addColorStop(0.9, '#f08a2a'); gr.addColorStop(1, '#d26a1c');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = 'rgba(255,220,150,0.35)'; g.lineWidth = 1;
    for (var i = 0; i < 18; i++) { var a = i / 18 * 6.283; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.cos(a) * 60, 64 + Math.sin(a) * 60); g.stroke(); }
    return c;
  }
  function tomatoCutCanvas() {
    var c = cv(128, 128), g = c.getContext('2d');
    g.fillStyle = '#d7262e'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#f0574f'; g.beginPath(); g.arc(64, 64, 52, 0, 6.283); g.fill();
    for (var i = 0; i < 3; i++) {
      var a = i / 3 * 6.283 + 0.5;
      g.fillStyle = 'rgba(255,170,120,0.9)'; g.beginPath(); g.ellipse(64 + Math.cos(a) * 26, 64 + Math.sin(a) * 26, 16, 11, a, 0, 6.283); g.fill();
      g.fillStyle = '#f6e7a8';
      for (var s = 0; s < 5; s++) { g.beginPath(); g.ellipse(64 + Math.cos(a) * (18 + s * 4), 64 + Math.sin(a) * (18 + s * 4) + (s % 2 ? 4 : -4), 2.6, 1.6, a, 0, 6.283); g.fill(); }
    }
    g.fillStyle = '#f7c6b0'; g.beginPath(); g.arc(64, 64, 8, 0, 6.283); g.fill();
    return c;
  }
  function lemonCanvas() {
    var c = cv(128, 128), g = c.getContext('2d');
    g.fillStyle = '#f4dc3a'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(64, 64, 56, 0, 6.283); g.fill();
    for (var i = 0; i < 10; i++) {
      var a0 = i / 10 * 6.283 + 0.04, a1 = (i + 1) / 10 * 6.283 - 0.04;
      g.fillStyle = '#f7e66a'; g.beginPath(); g.moveTo(64, 64); g.arc(64, 64, 52, a0, a1); g.closePath(); g.fill();
    }
    return c;
  }
  function shadowCanvas() {
    var c = cv(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 30, 64, 64, 64);
    gr.addColorStop(0, 'rgba(30,15,5,0.5)'); gr.addColorStop(1, 'rgba(30,15,5,0)');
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
  function radTube(T, curve, seg, rad, rf) {
    var g = new T.TubeGeometry(curve, seg, 1, rad, false), p = g.attributes.position, P = new T.Vector3();
    for (var i = 0; i <= seg; i++) {
      var u = i / seg, r = rf(u); curve.getPointAt(u, P);
      for (var j = 0; j <= rad; j++) { var k = i * (rad + 1) + j; p.setXYZ(k, P.x + (p.getX(k) - P.x) * r, P.y + (p.getY(k) - P.y) * r, P.z + (p.getZ(k) - P.z) * r); }
    }
    g.computeVertexNormals(); return g;
  }

  FM_SCENES.plate = {
    title: 'Tabak modeli',
    states: [
      { id: 'standard', label: 'Standart tabak',
        info: 'Tabağın büyük kısmı beyaz makarna ve beyaz ekmek gibi rafine karbonhidratlar, yanında işlenmiş et ve çok az sebze. Bu düzen kan şekerinde hızlı dalgalanmaya ve lif, polifenol eksikliğine yol açar.' },
      { id: 'healthy', label: 'Dengeli tabak',
        info: 'Tabağın yarısı farklı renklerde sebze, dörtte biri protein (balık, baklagil), dörtte biri tam tahıl (ör. bulgur) ve üzerinde zeytinyağı. Renk çeşitliliği hem lif hem de farklı fitobesin (bitki bileşiği) demektir.' }
    ],
    camera: { pos: [0, 6.6, 6.4], target: [0, 0.2, 0.25] },
    bg: ['#4a3426', '#1a100a'],
    bloom: { strength: 0.2, radius: 0.3, threshold: 0.95 },
    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, R = rng(4242);
      var V = function (x, y, z) { return new T.Vector3(x, y, z); };
      var S = { k: 0 }, dm = new T.Object3D(), i, j;
      var BASE = 0.1, col = new T.Color();
      api.renderer.toneMappingExposure = 0.68; // warm, slightly darker food-photo exposure (renderer is per scene)

      /* ======================= TABLE ======================= */
      var wood = tex(T, woodCanvas(R), 2, 2);
      var table = new T.Mesh(new T.PlaneGeometry(36, 36), api.phys(0xffffff, { map: wood, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4 }));
      table.rotation.x = -Math.PI / 2; table.position.y = -0.02; root.add(table); api.shadow(table, false, true);
      var soft = new T.Mesh(new T.PlaneGeometry(11, 11), new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadowCanvas()), transparent: true, depthWrite: false }));
      soft.rotation.x = -Math.PI / 2; soft.position.y = -0.01; root.add(soft);
      // linen napkin with fork (left) and knife (right)
      var linen = tex(T, linenCanvas(R), 3, 3);
      var napGeo = new T.BoxGeometry(2.4, 0.06, 4.6, 24, 1, 40), np = napGeo.attributes.position;
      for (i = 0; i < np.count; i++) { var nx = np.getX(i), nz = np.getZ(i); np.setY(i, np.getY(i) + 0.03 * Math.sin(nz * 3.1 + nx) + 0.02 * Math.sin(nx * 5.3) + (Math.abs(nz) > 2.1 ? 0.04 : 0)); }
      napGeo.computeVertexNormals();
      var napkin = new T.Mesh(napGeo, api.tissue(0x9fb59a, { map: linen, roughness: 0.92, clearcoat: 0, sheen: 1, sheenColor: new T.Color(0xe8f0e0) }));
      napkin.position.set(-5.7, 0.03, 0.3); napkin.rotation.y = 0.06; root.add(napkin); api.shadow(napkin, true, true);
      var steel = api.phys(0xd8dde2, { metalness: 1, roughness: 0.18, clearcoat: 0.4 });
      var fork = [], h = new T.BoxGeometry(0.22, 0.05, 2.4); h.translate(0, 0, 1.0); fork.push(h);
      var neck = new T.BoxGeometry(0.3, 0.05, 0.5); neck.translate(0, 0.0, -0.35); fork.push(neck);
      for (i = 0; i < 4; i++) { var tn = new T.BoxGeometry(0.05, 0.04, 0.9); tn.translate(-0.12 + i * 0.08, 0.0, -1.0); fork.push(tn); }
      var forkM = new T.Mesh(merge(T, fork), steel); forkM.position.set(-5.7, 0.12, 0.4); forkM.rotation.y = 0.06; root.add(forkM); api.shadow(forkM, true, false);
      var ks = new T.Shape(); ks.moveTo(0, -1.6); ks.lineTo(0.2, -1.6); ks.lineTo(0.2, 1.2); ks.quadraticCurveTo(0.18, 1.9, -0.08, 2.1); ks.lineTo(-0.02, 1.2); ks.lineTo(0, -1.6);
      var knife = new T.Mesh(new T.ExtrudeGeometry(ks, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 }), steel);
      knife.rotation.set(-Math.PI / 2, 0, 0.04); knife.position.set(5.5, 0.04, 0.5); root.add(knife); api.shadow(knife, true, false);

      /* ======================= PLATE ======================= */
      var prof = [[0, 0.0], [2.9, 0.0], [3.05, 0.02], [3.2, 0.06], [3.3, 0.1], [3.45, 0.18], [3.9, 0.33], [4.25, 0.42], [4.34, 0.41], [4.36, 0.37], [4.3, 0.33], [3.95, 0.24], [3.4, 0.13], [3.25, 0.1], [3.0, 0.1], [0, 0.1]].map(function (p) { return new T.Vector2(p[0], p[1]); });
      // glaze a touch darker/warmer than pure white so pale foods (pasta, chickpeas, bread) separate from the plate
      var glaze = api.phys(0xe9e3d6, { roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06, side: T.DoubleSide, sheen: 0.2, sheenColor: new T.Color(0xffffff) });
      var plate = new T.Mesh(new T.LatheGeometry(prof, low ? 96 : 160), glaze); root.add(plate); api.shadow(plate, true, true);
      var foot = new T.Mesh(new T.TorusGeometry(2.6, 0.04, 8, 120), glaze); foot.rotation.x = Math.PI / 2; foot.position.y = 0.0; root.add(foot);
      var band = api.phys(0x2a7f86, { roughness: 0.25, clearcoat: 1 });
      [[4.12, 0.018, 0.39], [3.98, 0.008, 0.345]].forEach(function (b) { var t = new T.Mesh(new T.TorusGeometry(b[0], b[1], 8, 200), band); t.rotation.x = Math.PI / 2; t.position.y = b[2]; root.add(t); });
      // section guides for the balanced plate (fine teal lines on the glaze)
      var divMat = new T.MeshBasicMaterial({ color: 0x2a7f86, transparent: true, opacity: 0, depthWrite: false });
      var d1 = new T.Mesh(new T.PlaneGeometry(0.035, 6.3), divMat); d1.rotation.x = -Math.PI / 2; d1.position.set(0, BASE + 0.005, 0); root.add(d1);
      var d2 = new T.Mesh(new T.PlaneGeometry(3.15, 0.035), divMat); d2.rotation.x = -Math.PI / 2; d2.position.set(1.58, BASE + 0.005, 0); root.add(d2);

      var std = [], hlt = [];
      function item(list, delay) { var g = new T.Group(); root.add(g); g.userData.delay = delay; list.push(g); return g; }

      /* ======================= STANDARD ======================= */
      // spaghetti nest
      var pasta = item(std, 0);
      var strands = [], NSt = low ? 26 : 64;
      for (i = 0; i < NSt; i++) {
        var pts = [], a0 = R() * 6.283, r0 = 0.2 + R() * 1.4, dir = R() < 0.5 ? 1 : -1, lay = 0.55 + R() * 0.45;
        for (j = 0; j < 14; j++) {
          var a = a0 + dir * j * (0.45 + R() * 0.2), rr = Math.max(0.1, Math.min(1.75, r0 + Math.sin(j * 0.9 + i) * 0.45 + (R() - 0.5) * 0.25));
          var hh = 0.95 * Math.max(0, 1 - (rr / 1.85) * (rr / 1.85));
          pts.push(V(Math.cos(a) * rr, BASE + 0.04 + hh * lay + R() * 0.05, Math.sin(a) * rr));
        }
        strands.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), low ? 40 : 70, 0.034, 5, false));
      }
      var pastaM = new T.Mesh(merge(T, strands), api.phys(0xd9a84c, { roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3, sheen: 0.3 }));
      pasta.add(pastaM); api.shadow(pastaM, true, true); pasta.position.set(-1.0, 0, 0.25);
      // white bread slices
      var bs = new T.Shape();
      bs.moveTo(-0.6, -0.65); bs.lineTo(0.6, -0.65); bs.lineTo(0.62, 0.25);
      bs.bezierCurveTo(0.98, 0.35, 0.88, 0.9, 0.35, 0.82); bs.bezierCurveTo(0.15, 0.98, -0.15, 0.98, -0.35, 0.82);
      bs.bezierCurveTo(-0.88, 0.9, -0.98, 0.35, -0.62, 0.25); bs.lineTo(-0.6, -0.65);
      var bg = new T.ExtrudeGeometry(bs, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 3, curveSegments: 20 });
      var crumb = tex(T, crumbCanvas(R)); crumb.repeat.set(0.8, 0.8); crumb.offset.set(0.5, 0.5); crumb.wrapS = crumb.wrapT = T.RepeatWrapping;
      var breadMats = [api.tissue(0xffffff, { map: crumb, roughness: 0.95, clearcoat: 0, sheen: 0.6, sheenColor: new T.Color(0xfff4dc) }), api.phys(0xc8884a, { roughness: 0.6, clearcoat: 0.2 })];
      var bread = item(std, 0.12);
      for (i = 0; i < 2; i++) {
        var sl = new T.Mesh(bg, breadMats);
        sl.rotation.set(-Math.PI / 2 + 0.22, 0, 0.35 - i * 0.3); sl.position.set(i * 0.5, BASE + 0.22 + i * 0.16, i * 0.28);
        bread.add(sl);
      }
      api.shadow(bread, true, true); bread.position.set(1.55, 0, 1.25);
      // sausages
      var meat = item(std, 0.24);
      var sMat = api.phys(0xffffff, { map: tex(T, sausageCanvas()), roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.2 });
      for (i = 0; i < 3; i++) {
        var sc = new T.CatmullRomCurve3([V(-0.9, 0, 0.06), V(0, 0, -0.14), V(0.9, 0, 0.06)]);
        var sg = new T.Mesh(radTube(T, sc, 40, 18, function (u) { return 0.24 * Math.pow(Math.sin(Math.PI * u), 0.28) + 0.002; }), sMat);
        sg.position.set(i * 0.12, BASE + 0.24, -0.55 * i); sg.rotation.y = 0.35 + i * 0.1; meat.add(sg);
      }
      api.shadow(meat, true, true); meat.position.set(1.4, 0, -0.85);
      // a few peas
      var fewVeg = item(std, 0.34);
      var peaMat = api.phys(0x6fbf4a, { roughness: 0.35, clearcoat: 0.6 });
      for (i = 0; i < 7; i++) { var pea = new T.Mesh(new T.SphereGeometry(0.11, 16, 12), peaMat); pea.position.set((R() - 0.5) * 0.6, BASE + 0.1, (R() - 0.5) * 0.5); fewVeg.add(pea); }
      api.shadow(fewVeg, true, false); fewVeg.position.set(-1.7, 0, -2.1);

      /* ======================= BALANCED ======================= */
      // leafy greens: ruffled lettuce leaves (alpha-cut, vein texture)
      var lc = leafCanvas(R), lmap = tex(T, lc.map), lalpha = new T.CanvasTexture(lc.alpha);
      var leaves = item(hlt, 0);
      var LC = [0x5c9a38, 0x4a862e, 0x6aa844, 0x3f7a28, 0x62a040];
      var NLf = low ? 5 : 9;
      for (i = 0; i < NLf; i++) {
        var lg = new T.PlaneGeometry(1.5, 1.6, 18, 18), lp = lg.attributes.position;
        for (j = 0; j < lp.count; j++) {
          var lx = lp.getX(j), ly = lp.getY(j), edge = Math.min(1, Math.hypot(lx / 0.75, (ly - 0.1) / 0.8));
          lp.setZ(j, lx * lx * 0.32 + Math.sin(lx * 14 + ly * 6 + i) * 0.05 * edge * edge + Math.sin(ly * 11) * 0.03 * edge);
        }
        lg.computeVertexNormals();
        var lf = new T.Mesh(lg, api.tissue(LC[i % LC.length], { map: lmap, alphaMap: lalpha, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.5, clearcoat: 0.3, sheen: 0.4, sheenColor: new T.Color(0xeaffd0) }));
        lf.rotation.set(-Math.PI / 2 + 0.12 + (R() - 0.5) * 0.2, (R() - 0.5) * 0.2, R() * 6.283);
        lf.position.set(-2.1 + (i % 3) * 0.6 + (R() - 0.5) * 0.3, BASE + 0.08 + i * 0.022, -1.6 + Math.floor(i / 3) * 0.75 + (R() - 0.5) * 0.3);
        leaves.add(lf);
      }
      api.shadow(leaves, true, true);
      // broccoli florets: branching stems + instanced bud clusters
      var broc = item(hlt, 0.08);
      var stems = [], budSpots = [];
      [[-1.6, -0.95, 0.0], [-2.45, -0.25, 1.4], [-1.05, -0.35, 2.6], [-2.2, -1.5, 4.0]].forEach(function (b, n) {
        var bx = b[0], bz = b[1], rot = b[2], sgl = 0.55;
        var stem = new T.CatmullRomCurve3([V(bx, BASE + 0.05, bz), V(bx + 0.03, BASE + 0.3, bz), V(bx, BASE + sgl, bz + 0.02)]);
        stems.push(radTube(T, stem, 10, 10, function (u) { return 0.15 - u * 0.05; }));
        for (var s = 0; s < 5; s++) {
          var aa = rot + s / 5 * 6.283, top = V(bx + Math.cos(aa) * 0.3, BASE + sgl + 0.2 + (s % 2) * 0.06, bz + Math.sin(aa) * 0.3);
          var c2 = new T.CatmullRomCurve3([V(bx, BASE + sgl - 0.12, bz), V(bx + Math.cos(aa) * 0.15, BASE + sgl + 0.05, bz + Math.sin(aa) * 0.15), top]);
          stems.push(radTube(T, c2, 8, 7, function (u) { return 0.065 - u * 0.03; }));
          budSpots.push({ c: top, r: 0.24 });
        }
        budSpots.push({ c: V(bx, BASE + sgl + 0.34, bz), r: 0.26 });
      });
      var stemM = new T.Mesh(merge(T, stems), api.tissue(0x9cc76b, { roughness: 0.55, clearcoat: 0.2, sheen: 0.5 })); broc.add(stemM);
      var budPer = low ? 26 : 60, NBud = budSpots.length * budPer;
      var buds = new T.InstancedMesh(new T.IcosahedronGeometry(0.058, 0), api.tissue(0xffffff, { roughness: 0.75, clearcoat: 0.1, sheen: 0.6, sheenColor: new T.Color(0x9fd28a) }), NBud);
      var q = new T.Vector3();
      for (i = 0; i < NBud; i++) {
        var bsp = budSpots[Math.floor(i / budPer)], th = R() * 6.283, ph = Math.acos(1 - R() * 0.95);
        q.set(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
        dm.position.copy(bsp.c).addScaledVector(q, bsp.r * (0.85 + R() * 0.15)).add(V(0, -bsp.r * 0.35, 0));
        dm.rotation.set(R() * 3, R() * 3, R() * 3); dm.scale.setScalar(0.8 + R() * 0.7); dm.updateMatrix();
        buds.setMatrixAt(i, dm.matrix); buds.setColorAt(i, col.setHSL(0.3 + R() * 0.05, 0.55 + R() * 0.2, 0.17 + R() * 0.12));
      }
      broc.add(buds); api.shadow(broc, true, true);
      // cherry tomatoes (glossy) + one halved
      var toms = item(hlt, 0.16);
      var tomMat = api.phys(0xa50c16, { roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.03 });
      var calMat = api.tissue(0x3f7f2c, { roughness: 0.6 });
      var star = new T.Shape();
      for (i = 0; i <= 10; i++) { var sa = i / 10 * 6.283, sr = i % 2 ? 0.05 : 0.16; if (i) star.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr); else star.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr); }
      var calGeo = new T.ExtrudeGeometry(star, { depth: 0.015, bevelEnabled: false }); calGeo.rotateX(-Math.PI / 2);
      var tomGeo = new T.SphereGeometry(0.3, 40, 28); tomGeo.scale(1, 0.88, 1);
      [[-0.95, 1.05], [-1.55, 1.6], [-0.55, 1.85], [-2.15, 1.05], [-1.25, 2.35]].forEach(function (p, n) {
        var tm = new T.Mesh(tomGeo, tomMat); tm.position.set(p[0], BASE + 0.26, p[1]); toms.add(tm);
        var cal = new T.Mesh(calGeo, calMat); cal.position.set(p[0], BASE + 0.535, p[1]); cal.rotation.y = n; toms.add(cal);
        var st = new T.Mesh(new T.CylinderGeometry(0.018, 0.024, 0.1, 6), calMat); st.position.set(p[0], BASE + 0.59, p[1]); toms.add(st);
      });
      var half = new T.Group(); half.position.set(-0.3, BASE + 0.02, 1.2); half.rotation.set(0, 0.6, 0);
      var hs = new T.Mesh(new T.SphereGeometry(0.3, 40, 20, 0, 6.283, 0, Math.PI / 2), tomMat); hs.rotation.x = Math.PI / 2; hs.scale.set(1, 1, 0.88); half.add(hs);
      var cut = new T.Mesh(new T.CircleGeometry(0.3, 40), api.tissue(0xffffff, { map: tex(T, tomatoCutCanvas()), roughness: 0.3, clearcoat: 0.8 }));
      cut.rotation.y = Math.PI; half.add(cut); toms.add(half);
      half.rotation.set(1.3, 0, 0.5); half.position.set(-0.3, BASE + 0.26, 1.3);
      api.shadow(toms, true, true);
      // carrot coins + sticks
      var car = item(hlt, 0.22);
      var carSide = api.phys(0xea7c1e, { roughness: 0.4, clearcoat: 0.6 }), carCap = api.phys(0xffffff, { map: tex(T, carrotCapCanvas()), roughness: 0.35, clearcoat: 0.8 });
      var coinGeo = new T.CylinderGeometry(0.2, 0.2, 0.07, 28);
      for (i = 0; i < 7; i++) {
        var coin = new T.Mesh(coinGeo, [carSide, carCap, carCap]);
        coin.position.set(-2.75 + (i % 4) * 0.2, BASE + 0.05 + (i % 2) * 0.05 + Math.floor(i / 4) * 0.05, 0.2 + Math.floor(i / 4) * 0.32 + (i % 2) * 0.08);
        coin.rotation.set((R() - 0.5) * 0.4, R() * 3, (R() - 0.5) * 0.4); car.add(coin);
      }
      for (i = 0; i < 3; i++) {
        var cs = new T.Mesh(radTube(T, new T.LineCurve3(V(0, 0, -0.5), V(0, 0, 0.5)), 12, 10, function (u) { return 0.07 * Math.pow(Math.sin(Math.PI * Math.min(0.5, u * 6)) , 0.3) * (1 - u * 0.35) + 0.001; }), carSide);
        cs.position.set(-2.6 + i * 0.17, BASE + 0.12 + i * 0.03, 0.95); cs.rotation.y = 0.5 + i * 0.15; car.add(cs);
      }
      api.shadow(car, true, true);
      // bell pepper strips (red & yellow)
      var pep = item(hlt, 0.28);
      var pShape = new T.Shape(); pShape.absarc(0, 0, 0.5, 0.2, 1.4, false); pShape.absarc(0, 0, 0.42, 1.4, 0.2, true);
      var pg = new T.ExtrudeGeometry(pShape, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 18 });
      var redP = api.phys(0xc8161f, { roughness: 0.15, clearcoat: 1 }), yelP = api.phys(0xf3b81c, { roughness: 0.15, clearcoat: 1 });
      for (i = 0; i < 6; i++) {
        var pm = new T.Mesh(pg, i % 2 ? redP : yelP);
        pm.rotation.set(-Math.PI / 2 + (R() - 0.5) * 0.3, 0, i * 1.1); pm.position.set(-0.95 + (i % 3) * 0.28, BASE + 0.05 + i * 0.015, 0.3 + Math.floor(i / 3) * 0.32);
        pep.add(pm);
      }
      api.shadow(pep, true, true);
      // salmon fillet with flake lines, lemon slice
      var fish = item(hlt, 0.36);
      var fs = new T.Shape();
      fs.moveTo(-0.95, -0.42); fs.bezierCurveTo(-0.3, -0.62, 0.6, -0.58, 0.98, -0.22); fs.bezierCurveTo(1.12, 0.12, 0.82, 0.46, 0.3, 0.47);
      fs.bezierCurveTo(-0.3, 0.52, -0.9, 0.36, -1.06, 0.05); fs.bezierCurveTo(-1.12, -0.2, -1.02, -0.36, -0.95, -0.42);
      var fg = new T.ExtrudeGeometry(fs, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 5, curveSegments: 28 });
      var sTex = tex(T, salmonCanvas()); sTex.wrapS = sTex.wrapT = T.RepeatWrapping; sTex.repeat.set(1 / 2.3, 1 / 1.2); sTex.offset.set(0.48, 0.5);
      var fishMesh = new T.Mesh(fg, [api.tissue(0xffffff, { map: sTex, roughness: 0.42, clearcoat: 0.7, clearcoatRoughness: 0.3, sheen: 0.4, sheenColor: new T.Color(0xffd0b8) }), api.tissue(0xf2a07c, { roughness: 0.5, clearcoat: 0.4 })]);
      fishMesh.rotation.x = -Math.PI / 2; fishMesh.position.y = BASE + 0.12; fish.add(fishMesh);
      var lem = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.07, 40, 1, false, 0, Math.PI), [api.phys(0xf2d22a, { roughness: 0.4, clearcoat: 0.6 }), api.tissue(0xffffff, { map: tex(T, lemonCanvas()), roughness: 0.25, clearcoat: 1 }), api.tissue(0xffffff, { map: tex(T, lemonCanvas()) })]);
      lem.position.set(0.85, BASE + 0.48, 0.45); lem.rotation.set(0.35, 0.5, 0.25); fish.add(lem);
      // dill sprigs
      var dill = [];
      for (i = 0; i < 4; i++) {
        var dx = -0.4 + i * 0.28, base0 = V(dx, BASE + 0.5, -0.05 + (i % 2) * 0.1);
        for (j = 0; j < 7; j++) { var da = j / 7 * 6.283 + i; dill.push(new T.TubeGeometry(new T.LineCurve3(base0, base0.clone().add(V(Math.cos(da) * 0.16, 0.03, Math.sin(da) * 0.16))), 2, 0.008, 4, false)); }
      }
      fish.add(new T.Mesh(merge(T, dill), api.tissue(0x3c7a2a, { roughness: 0.6 })));
      api.shadow(fish, true, true); fish.position.set(1.5, 0, -1.5); fish.rotation.y = 0.15; fish.scale.setScalar(1.12);
      // chickpeas
      var peas = item(hlt, 0.42);
      var NCh = low ? 22 : 46;
      var chGeo = api.wobble(new T.SphereGeometry(0.11, 16, 12), 0.012, 9, 2);
      var chm = new T.InstancedMesh(chGeo, api.tissue(0xffffff, { roughness: 0.6, clearcoat: 0.25, sheen: 0.4 }), NCh);
      for (i = 0; i < NCh; i++) {
        var cr2 = Math.sqrt(R()) * 0.62, ca2 = R() * 6.283;
        dm.position.set(Math.cos(ca2) * cr2, BASE + 0.1 + (0.62 - cr2) * 0.3 + (i > NCh * 0.7 ? 0.08 : 0), Math.sin(ca2) * cr2);
        dm.rotation.set(R() * 3, R() * 3, R() * 3); dm.scale.set(1, 0.92, 1.05); dm.updateMatrix(); chm.setMatrixAt(i, dm.matrix);
        chm.setColorAt(i, col.setHSL(0.09 + R() * 0.03, 0.6 + R() * 0.15, 0.52 + R() * 0.08));
      }
      peas.add(chm); api.shadow(peas, true, true); peas.position.set(2.65, 0, -0.35);
      // bulgur mound (instanced grains) + parsley
      var grain = item(hlt, 0.5);
      var NGr = low ? 450 : 1300;
      var grm = new T.InstancedMesh(new T.SphereGeometry(0.05, 6, 4), api.tissue(0xffffff, { roughness: 0.55, clearcoat: 0.3, sheen: 0.3 }), NGr);
      for (i = 0; i < NGr; i++) {
        var gr = Math.sqrt(R()) * 1.25, ga = R() * 6.283, mh = 0.62 * (1 - (gr / 1.3) * (gr / 1.3));
        dm.position.set(Math.cos(ga) * gr, BASE + 0.04 + mh * (0.55 + 0.45 * Math.pow(R(), 0.3)), Math.sin(ga) * gr);
        dm.rotation.set(R() * 3, R() * 3, R() * 3); dm.scale.set(1, 0.7, 1.5); dm.updateMatrix(); grm.setMatrixAt(i, dm.matrix);
        grm.setColorAt(i, col.setHSL(0.09 + R() * 0.03, 0.55 + R() * 0.2, 0.36 + R() * 0.14));
      }
      grain.add(grm);
      var NPa = low ? 40 : 120;
      var pars = new T.InstancedMesh(new T.PlaneGeometry(0.09, 0.07), api.tissue(0x2e7d32, { roughness: 0.6, side: T.DoubleSide }), NPa);
      for (i = 0; i < NPa; i++) {
        var pa = R() * 6.283, prr = Math.sqrt(R()) * 1.1;
        dm.position.set(Math.cos(pa) * prr, BASE + 0.08 + 0.62 * (1 - prr * prr / 1.69) * 0.98, Math.sin(pa) * prr);
        dm.rotation.set(-Math.PI / 2 + (R() - 0.5), 0, R() * 6); dm.scale.setScalar(0.7 + R() * 0.8); dm.updateMatrix(); pars.setMatrixAt(i, dm.matrix);
        pars.setColorAt(i, col.setHSL(0.3 + R() * 0.05, 0.6, 0.22 + R() * 0.12));
      }
      grain.add(pars); api.shadow(grain, true, true);
      grain.position.set(1.7, 0, 1.55);
      // olive oil drizzle + droplets
      var oil = item(hlt, 0.62);
      var oilPts = [];
      for (i = 0; i <= 30; i++) { var u = i / 30; oilPts.push(V(-2.8 + u * 2.3, BASE + 0.72 + 0.07 * Math.sin(u * 22), -1.5 + u * 2.7 + 0.35 * Math.sin(u * 11))); }
      var oilMat = api.phys(0xc99a12, { roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.82, emissive: 0x6a5200, emissiveIntensity: 0.25, ior: 1.47 });
      oil.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(oilPts), 160, 0.042, 8, false), oilMat));
      for (i = 0; i < 9; i++) { var drop = new T.Mesh(new T.SphereGeometry(0.06, 14, 10), oilMat); drop.scale.set(1.2, 0.45, 1); drop.position.copy(oilPts[i * 3 + 2]).add(V(0.1 * Math.sin(i * 2), -0.04, 0.12 * Math.cos(i))); oil.add(drop); }

      /* ======================= ANIMATION ======================= */
      function apply(list, p) {
        for (var n = 0; n < list.length; n++) {
          var g = list[n], x = clamp01((p - g.userData.delay) / 0.45), s = easeBack(x);
          g.scale.setScalar(Math.max(0.001, s));
          g.visible = x > 0.002;
          g.position.y = (1 - clamp01(x * 1.3)) * 1.6;
        }
      }
      api.onFrame(function (t) {
        var k = S.k;
        apply(std, (1 - k) * 1.2);
        apply(hlt, k * 1.2);
        divMat.opacity = k * 0.45;
        oilMat.emissiveIntensity = 0.2 + 0.08 * Math.sin(t * 2);
      });

      /* ======================= LABELS ======================= */
      var L = {
        std: [
          api.label('Rafine karbonhidrat (beyaz makarna)', [-1.0, 1.75, 0.25], { cls: 'warn', part: [pasta] }),
          api.label('Beyaz ekmek', [2.0, 1.25, 1.9], { part: [bread] }),
          api.label('İşlenmiş et (sosis)', [1.9, 0.95, -1.6], { cls: 'warn', part: [meat] }),
          api.label('Çok az sebze', [-1.7, 0.65, -2.3], { part: [fewVeg] })
        ],
        hlt: [
          api.label('Sebzeler · tabağın yarısı', [-1.7, 1.55, -0.2], { cls: 'good', part: [leaves, broc, toms, car, pep] }),
          api.label('Protein · ¼ (balık, nohut)', [2.0, 1.1, -1.45], { part: [fish, peas] }),
          api.label('Tam tahıl · ¼ (bulgur)', [1.7, 1.25, 1.65], { part: [grain] }),
          api.label('Zeytinyağı', [-2.9, 1.15, -1.5], { part: [oil] })
        ]
      };
      var first = true;
      function setState(id) {
        var h = id === 'healthy';
        api.tween(S, 'k', h ? 1 : 0, first ? 0 : 2.4);
        L.std.forEach(function (l) { l.show(!h); });
        L.hlt.forEach(function (l) { l.show(h); });
        first = false;
      }
      setState('standard');
      return { setState: setState };
    }
  };
})();
