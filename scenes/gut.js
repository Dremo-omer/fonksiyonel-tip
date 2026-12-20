/* Scene: gut — cross-section block of the small-intestine wall.
   Front face is a histology-style cut: villi sliced open (epithelial cells, brush border, tight junctions,
   capillary loop, lacteal, immune cells), crypts, submucosa vessels and muscle layers. Lumen above. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function canvasTex(T, w, h, paint) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    paint(c.getContext('2d'), w, h);
    var t = new T.CanvasTexture(c); if (T.sRGBEncoding) t.encoding = T.sRGBEncoding; t.anisotropy = 4;
    return t;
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

  FM_SCENES.gut = {
    title: "Bağırsak duvarı",
    states: [
      { id: "healthy", label: "Sağlıklı bariyer", info: "İnce bağırsak duvarının kesiti: parmak gibi villuslar emilim yüzeyini büyütür; her villusu tek sıra epitel hücresi kaplar ve hücrelerin üst yüzünde mikrovillus “fırça kenarı” bulunur. Hücreler arasındaki sıkı bağlantılar (tight junction, yeşil) fermuar gibi kapalıdır; besinler hücrelerin içinden kontrollü emilir, şekerler ve amino asitler kılcal damara, yağlar lakteale (lenf kanalı) geçer. Üstteki mukus tabakası bakterileri uzakta tutar, bağışıklık hücreleri sakin bekler." },
      { id: "leaky", label: "Artmış geçirgenlik", info: "Stres, alkol, bazı ilaçlar (ör. NSAİİ), enfeksiyon veya dengesiz mikrobiyom sıkı bağlantıları gevşetebilir. Hücreler arasındaki aralıklardan bakteri bileşenleri (LPS, mor) ve sindirilmemiş besin parçaları (sarı) dokuya ve kılcal damara sızar. Mukus incelir, villuslar kısalır, bağışıklık hücreleri alarma geçip iltihap sinyalleri (kırmızı) salar. Not: mekanizma gerçektir, ancak “sızdıran bağırsak” bağımsız bir hastalık tanısı olarak tartışmalıdır." }
    ],
    camera: { pos: [2.6, 3.4, 8.8], target: [0, 0.85, 1.0] },
    bg: ['#4a3340', '#140c12'],
    bloom: { strength: 0.45, radius: 0.5, threshold: 0.93 },

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, dm = new T.Object3D(), col = new T.Color();
      var rand = rng(7);
      function V(x, y, z) { return new T.Vector3(x, y, z); }
      function rr(a, b) { return a + rand() * (b - a); }

      var ZF = 2.4;              // front cut plane
      var X0 = -5, X1 = 5, ZB = -3.0, DEP = 2.6;
      var PX = 153.6;            // canvas px per unit on the front face

      /* ================= villus profile ================= */
      var R = 0.3, H = 1.95;
      function rAt(y) { return R * (1.06 - 0.12 * y / H); }
      var Hs = H - R * 0.92, rt = rAt(Hs), Htop = Hs + rt;
      var prof = [V(R * 1.55, -0.02, 0), V(R * 1.2, 0.05, 0)];      // basal flare (lathe profile, right half)
      var sideUp = [];
      for (var i = 0; i <= 12; i++) { var yy = 0.12 + (Hs - 0.12) * i / 12; sideUp.push(new T.Vector2(rAt(yy), yy)); }
      for (i = 1; i <= 9; i++) { var a = i / 9 * Math.PI / 2; sideUp.push(new T.Vector2(rt * Math.cos(a), Hs + rt * Math.sin(a))); }
      var lathePts = [new T.Vector2(R * 1.55, -0.02), new T.Vector2(R * 1.2, 0.05)].concat(sideUp);

      // closed outline (left side up, over the tip, right side down) resampled by arclength for the cell lining
      var outline = sideUp.map(function (p) { return new T.Vector2(-p.x, p.y); });                 // left side going up
      var rightDown = sideUp.slice(0, -1).reverse();                                           // right side going down
      outline = outline.concat(rightDown);
      var cum = [0];
      for (i = 1; i < outline.length; i++) cum.push(cum[i - 1] + outline[i].distanceTo(outline[i - 1]));
      var LEN = cum[cum.length - 1];
      function at(s) {   // point + outward normal at arclength s
        s = Math.max(0, Math.min(LEN - 1e-4, s));
        var k = 1; while (cum[k] < s) k++;
        var a = outline[k - 1], b = outline[k], f = (s - cum[k - 1]) / (cum[k] - cum[k - 1]);
        var dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy);
        return { x: a.x + dx * f, y: a.y + dy * f, nx: -dy / l, ny: dx / l };
      }

      /* ================= textures ================= */
      var mosaic = canvasTex(T, 256, 512, function (g, w, h) {     // villus surface: epithelial cell mosaic + goblet cells
        g.fillStyle = '#c97a70'; g.fillRect(0, 0, w, h);
        var cw = 16, chh = 12;
        for (var y = 0; y < h; y += chh) for (var x = -cw; x < w + cw; x += cw) {
          var ox = x + ((y / chh) % 2) * cw / 2 + rand() * 3, l = 58 + rand() * 9;
          g.fillStyle = 'hsl(' + (4 + rand() * 8) + ',58%,' + l + '%)';
          g.beginPath(); g.ellipse(ox, y + 6, 7.2, 5.4, 0, 0, Math.PI * 2); g.fill();
          if (rand() < 0.07) { g.fillStyle = 'rgba(235,228,240,0.9)'; g.beginPath(); g.ellipse(ox, y + 6, 4, 4.5, 0, 0, Math.PI * 2); g.fill(); }
        }
        g.globalAlpha = 0.12; g.fillStyle = '#7a2a2a';
        for (i = 0; i < 900; i++) g.fillRect(rand() * w, rand() * h, 1, 1);
        g.globalAlpha = 1;
      });
      mosaic.wrapS = mosaic.wrapT = T.RepeatWrapping; mosaic.repeat.set(3, 1.4);

      var lpTex = canvasTex(T, 256, 256, function (g, w, h) {     // lamina propria: loose connective tissue
        g.fillStyle = '#e99c92'; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(255,220,210,0.35)'; g.lineWidth = 1.2;
        for (i = 0; i < 60; i++) { g.beginPath(); var x = rand() * w, y = rand() * h; g.moveTo(x, y); g.bezierCurveTo(x + rr(-30, 30), y + rr(-30, 30), x + rr(-30, 30), y + rr(-30, 30), x + rr(-40, 40), y + rr(-40, 40)); g.stroke(); }
        for (i = 0; i < 70; i++) { g.fillStyle = 'rgba(120,70,150,' + rr(0.25, 0.5) + ')'; g.beginPath(); g.ellipse(rand() * w, rand() * h, rr(1.5, 3), rr(1, 2), rand() * 3, 0, Math.PI * 2); g.fill(); }
      });
      lpTex.wrapS = lpTex.wrapT = T.RepeatWrapping; lpTex.repeat.set(2.2, 2.2);

      var cryptX = [];
      for (i = 0; i < 14; i++) cryptX.push(-4.68 + i * 0.72);
      var frontTex = canvasTex(T, 1536, 400, function (g, w, h) {   // histology-style cross-section of the wall
        function Y(u) { return u * PX; } function X(x) { return (x - X0) * PX; }
        function band(y0, y1, c0, c1) { var gr = g.createLinearGradient(0, Y(y0), 0, Y(y1)); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fillRect(0, Y(y0), w, Y(y1) - Y(y0) + 1); }
        band(0, 0.78, '#ec9f93', '#e08d83');                 // lamina propria (mucosa)
        band(0.78, 0.85, '#b9545a', '#b04d55');              // muscularis mucosae
        band(0.85, 1.62, '#f3cdbd', '#eebfae');              // submucosa
        band(1.62, 2.18, '#bd4c4f', '#a9404a');              // circular muscle
        band(2.18, 2.24, '#e6c24a', '#e6c24a');              // myenteric plexus line
        band(2.24, 2.5, '#9c3842', '#8f323d');               // longitudinal muscle
        band(2.5, 2.6, '#f6ddd5', '#efd0c6');                // serosa
        var k, x, y;
        // speckle
        for (k = 0; k < 5000; k++) { g.fillStyle = 'rgba(' + (rand() < 0.5 ? '255,235,230' : '110,40,60') + ',' + rr(0.05, 0.16) + ')'; g.fillRect(rand() * w, rand() * Y(0.8), 2, 2); }
        // crypts of Lieberkühn: cell-lined pits between villi
        cryptX.forEach(function (cx) {
          var px = X(cx), d = Y(0.66), ww = 15;
          g.fillStyle = '#f7d9cf'; g.beginPath(); g.moveTo(px - ww, 0); g.lineTo(px - ww, d); g.arc(px, d, ww, Math.PI, 0, true); g.lineTo(px + ww, 0); g.fill();
          g.fillStyle = '#fbeee8'; g.fillRect(px - 2, 0, 4, d);
          for (var yy = 6; yy < d + 10; yy += 9) [-1, 1].forEach(function (sd) {
            g.fillStyle = 'rgba(96,64,150,0.85)'; g.beginPath(); g.ellipse(px + sd * (ww - 4), Math.min(yy, d + 6), 3.2, 2.4, 0, 0, Math.PI * 2); g.fill();
          });
          g.fillStyle = '#d2463c';   // Paneth cell granules at the crypt base
          for (var q = 0; q < 6; q++) { g.beginPath(); g.arc(px + rr(-9, 9), d + rr(4, 12), 2.2, 0, Math.PI * 2); g.fill(); }
        });
        // capillaries + immune cells in lamina propria
        for (k = 0; k < 60; k++) { x = rand() * w; y = rr(8, Y(0.74)); g.strokeStyle = 'rgba(190,40,55,0.7)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + rr(-14, 14), y + rr(-10, 10), x + rr(-18, 18), y + rr(-10, 10)); g.stroke(); }
        for (k = 0; k < 90; k++) { g.fillStyle = 'rgba(85,50,140,0.8)'; g.beginPath(); g.arc(rand() * w, rr(6, Y(0.74)), rr(2, 3.4), 0, Math.PI * 2); g.fill(); }
        // muscularis mucosae fibres
        g.strokeStyle = 'rgba(255,190,190,0.35)'; g.lineWidth = 1;
        for (k = 0; k < 6; k++) { g.beginPath(); g.moveTo(0, Y(0.79 + k * 0.01)); g.lineTo(w, Y(0.79 + k * 0.01)); g.stroke(); }
        // submucosa: wavy collagen, fat cells, vessels, Meissner plexus
        g.strokeStyle = 'rgba(205,140,130,0.55)'; g.lineWidth = 1.5;
        for (k = 0; k < 140; k++) { x = rand() * w; y = rr(Y(0.88), Y(1.58)); g.beginPath(); g.moveTo(x, y); for (var s = 1; s < 6; s++) g.lineTo(x + s * 9, y + Math.sin(s * 1.7 + k) * 3); g.stroke(); }
        for (k = 0; k < 24; k++) { x = rand() * w; y = rr(Y(1.2), Y(1.55)); g.fillStyle = 'rgba(255,252,240,0.9)'; g.strokeStyle = 'rgba(200,160,140,0.8)'; g.beginPath(); g.arc(x, y, rr(7, 11), 0, Math.PI * 2); g.fill(); g.stroke(); }
        function vessel(x, y, r, wall, wallC, lumC) {
          g.fillStyle = wallC; g.beginPath(); g.ellipse(x, y, r + wall, (r + wall) * 0.85, 0, 0, Math.PI * 2); g.fill();
          g.fillStyle = lumC; g.beginPath(); g.ellipse(x, y, r, r * 0.85, 0, 0, Math.PI * 2); g.fill();
          for (var q = 0; q < r / 3; q++) { g.fillStyle = 'rgba(220,40,40,0.9)'; g.beginPath(); g.ellipse(x + rr(-r, r) * 0.6, y + rr(-r, r) * 0.5, 3.5, 2.4, rand() * 3, 0, Math.PI * 2); g.fill(); }
        }
        for (k = 0; k < 6; k++) {
          x = 120 + k * 250 + rr(-30, 30); y = Y(1.22) + rr(-12, 12);
          vessel(x, y, 13, 8, '#a8283a', '#5a0f1c');                 // arteriole: thick wall
          vessel(x + 42, y + 8, 21, 3, '#7a3a6e', '#3d1430');         // venule: thin wall, wide lumen
          g.fillStyle = '#f8edc8'; g.strokeStyle = '#d8c48a'; g.lineWidth = 2; g.beginPath(); g.ellipse(x - 34, y + 14, 12, 8, 0, 0, Math.PI * 2); g.fill(); g.stroke(); // lymph
          g.fillStyle = '#f2cf4e'; for (var q2 = 0; q2 < 5; q2++) { g.beginPath(); g.arc(x + 90 + rr(-8, 8), Y(1.0) + rr(-6, 6), 3, 0, Math.PI * 2); g.fill(); }
        }
        // circular muscle (cut across: short fibres with nuclei) and longitudinal muscle (long fibres)
        for (k = 0; k < 900; k++) { x = rand() * w; y = rr(Y(1.64), Y(2.16)); g.strokeStyle = 'rgba(120,20,40,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr(-2, 2), y + rr(6, 12)); g.stroke(); }
        for (k = 0; k < 160; k++) { g.fillStyle = 'rgba(70,30,90,0.6)'; g.beginPath(); g.ellipse(rand() * w, rr(Y(1.66), Y(2.15)), 1.5, 4, 0, 0, Math.PI * 2); g.fill(); }
        for (k = 0; k < 18; k++) { g.fillStyle = '#f5d35a'; g.beginPath(); g.ellipse(rand() * w, Y(2.21), rr(8, 14), 5, 0, 0, Math.PI * 2); g.fill(); }
        g.strokeStyle = 'rgba(70,10,30,0.35)'; g.lineWidth = 1.5;
        for (k = 0; k < 10; k++) { y = Y(2.26 + k * 0.023); g.beginPath(); g.moveTo(0, y); for (x = 0; x < w; x += 40) g.lineTo(x, y + Math.sin(x * 0.02 + k) * 1.5); g.stroke(); }
        // soft vignette towards the bottom
        var vg = g.createLinearGradient(0, 0, 0, h); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(30,0,10,0.25)'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
      });
      var topTex = canvasTex(T, 512, 256, function (g, w, h) {
        g.fillStyle = '#e9a296'; g.fillRect(0, 0, w, h);
        for (var k = 0; k < 400; k++) { g.fillStyle = 'rgba(120,40,50,' + rr(0.15, 0.35) + ')'; g.beginPath(); g.arc(rand() * w, rand() * h, rr(1.5, 3), 0, Math.PI * 2); g.fill(); }
      });

      /* ================= wall block ================= */
      var faceMat = api.tissue(0xffffff, { map: frontTex, bumpMap: frontTex, bumpScale: 0.6, roughness: 0.62, clearcoat: 0.35, sheen: 0.4 });
      var topMat = api.tissue(0xffffff, { map: topTex, roughness: 0.6 });
      var sideMat = api.tissue(0xc96a6c, { roughness: 0.6 });
      var block = new T.Mesh(new T.BoxGeometry(X1 - X0, DEP, ZF - ZB), [sideMat, sideMat, topMat, sideMat, faceMat, sideMat]);
      block.position.set(0, -DEP / 2, (ZF + ZB) / 2); root.add(block);
      api.shadow(block, false, true);
      // Face patches: exact copies of a region of the cut face (same material, same UVs), so a label can
      // name a band that only exists in the texture (crypts, muscle layers) and keep it lit while the rest fades.
      function facePatch(x0, x1, y0, y1) {
        var g = new T.PlaneGeometry(x1 - x0, y1 - y0), uv = g.attributes.uv;
        for (var q = 0; q < uv.count; q++) {
          var u = uv.getX(q), w = uv.getY(q);
          uv.setXY(q, (x0 + (x1 - x0) * u - X0) / (X1 - X0), 1 + (y0 + (y1 - y0) * w) / DEP);
        }
        var m = new T.Mesh(g, faceMat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, ZF + 0.001);
        api.shadow(m, false, true); root.add(m); return m;
      }
      var cryptPatch = facePatch(cryptX[1] - 0.36, cryptX[5] + 0.36, -0.78, 0);
      var musclePatch = facePatch(X0, X1, -2.5, -1.62);

      /* ================= villi (instanced, organic) ================= */
      var villusMat = api.tissue(0xffffff, { map: mosaic, bumpMap: mosaic, bumpScale: 0.9, roughness: 0.5, clearcoat: 0.45, clearcoatRoughness: 0.3, sheen: 0.35, emissive: 0xff3020, emissiveIntensity: 0 });
      var vGeo = api.wobble(new T.LatheGeometry(lathePts, low ? 12 : 14), 0.018, 7, 3);
      var vData = [], rows = low ? [1.72, 1.04, 0.36, -0.32] : [1.72, 1.04, 0.36, -0.32, -1.0, -1.68, -2.36];
      rows.forEach(function (z, ri) {
        var off = ri % 2 ? 0 : 0.36, n = ri % 2 ? 13 : 12;
        for (var c = 0; c < n; c++) vData.push({ x: -4.32 + off + c * 0.72 + rr(-0.07, 0.07), z: z + rr(-0.08, 0.08), h: rr(0.86, 1.08), ph: rand() * 6, tx: rr(-0.07, 0.07), tz: rr(-0.07, 0.07), ry: rand() * 6 });
      });
      var villi = new T.InstancedMesh(vGeo, villusMat, vData.length); root.add(villi);
      vData.forEach(function (d, k) { villi.setColorAt(k, col.setHSL(0.015 + rr(-0.01, 0.01), 0.1, rr(0.92, 1))); });
      api.shadow(villi, true, true);

      /* ================= front row: villi cut open ================= */
      var cutX = [];
      for (i = 0; i < 13; i++) cutX.push(-4.32 + i * 0.72);
      var heroCut = low ? [4, 6, 8] : [2, 3, 4, 5, 6, 7, 8, 9, 10];   // which cut villi get 3D cell lining
      var shellGeos = [], faceGeos = [], lactGeos = [], artGeos = [], venGeos = [];
      var shape = new T.Shape();
      shape.moveTo(-R * 1.55, -0.02);
      outline.forEach(function (p) { shape.lineTo(p.x, p.y); });
      shape.lineTo(R * 1.55, -0.02); shape.lineTo(-R * 1.55, -0.02);
      var artCurve = new T.CatmullRomCurve3([V(-0.13, -0.05, 0), V(-0.14, 0.6, 0), V(-0.12, 1.2, 0), V(-0.1, Hs, 0), V(0, Hs + 0.17, 0)]);
      var venCurve = new T.CatmullRomCurve3([V(0, Hs + 0.17, 0), V(0.1, Hs, 0), V(0.12, 1.2, 0), V(0.14, 0.6, 0), V(0.13, -0.05, 0)]);
      var loopCurve = new T.CatmullRomCurve3(artCurve.points.concat(venCurve.points.slice(1)));
      cutX.forEach(function (cx) {
        var sg = new T.LatheGeometry(lathePts, low ? 10 : 18, Math.PI / 2, Math.PI); sg.translate(cx, 0, ZF); shellGeos.push(sg);
        var fg = new T.ShapeGeometry(shape, 2); fg.translate(cx, 0, ZF + 0.002); faceGeos.push(fg);
        var lg = new T.TubeGeometry(new T.CatmullRomCurve3([V(0, 0.02, 0), V(0.01, 0.6, 0), V(-0.01, 1.1, 0), V(0, Hs - 0.06, 0)]), 20, 0.05, 8, false);
        lg.translate(cx, 0, ZF + 0.012); lactGeos.push(lg);
        var tip = new T.SphereGeometry(0.05, 10, 8); tip.translate(cx, Hs - 0.06, ZF + 0.012); lactGeos.push(tip);
        var ag = new T.TubeGeometry(artCurve, 24, 0.019, 6, false); ag.translate(cx, 0, ZF + 0.02); artGeos.push(ag);
        var vg = new T.TubeGeometry(venCurve, 24, 0.023, 6, false); vg.translate(cx, 0, ZF + 0.02); venGeos.push(vg);
        [0.45, 0.85, 1.25].forEach(function (y, q) {
          var xg = new T.TubeGeometry(new T.CatmullRomCurve3([V(-0.13, y, 0), V(0, y + 0.05 * (q % 2 ? 1 : -1), 0), V(0.13, y + 0.02, 0)]), 8, 0.012, 5, false);
          xg.translate(cx, 0, ZF + 0.018); (q % 2 ? venGeos : artGeos).push(xg);
        });
      });
      var cutGroup = new T.Group(); root.add(cutGroup);
      var shell = new T.Mesh(merge(T, shellGeos), villusMat); cutGroup.add(shell); api.shadow(shell, true, false);
      var lpMat = api.tissue(0xffffff, { map: lpTex, roughness: 0.65, clearcoat: 0.2, emissive: 0xff2a1a, emissiveIntensity: 0 });
      var lpFace = new T.Mesh(merge(T, faceGeos), lpMat); cutGroup.add(lpFace);
      var lactMat = api.phys(0xd09a18, { roughness: 0.35, clearcoat: 0.8, emissive: 0x8a5a00, emissiveIntensity: 0.3 });   // saturated yellow: lymph, apart from the pink core
      var lactMesh = new T.Mesh(merge(T, lactGeos), lactMat); cutGroup.add(lactMesh);
      var artMat = api.phys(0xb00818, { roughness: 0.35, clearcoat: 0.8, emissive: 0x700010, emissiveIntensity: 0.35 });
      var venMat = api.phys(0x4a0c58, { roughness: 0.35, clearcoat: 0.8, emissive: 0x30003a, emissiveIntensity: 0.35 });
      var artMesh = new T.Mesh(merge(T, artGeos), artMat), venMesh = new T.Mesh(merge(T, venGeos), venMat);
      cutGroup.add(artMesh); cutGroup.add(venMesh);

      /* epithelial lining of the cut villi: columnar cells, nuclei, microvilli, tight junctions */
      var CW = 0.068, CH = 0.17, cells = [];
      heroCut.forEach(function (vi) {
        var cx = cutX[vi], k = 0;
        for (var s = 0.06; s < LEN - 0.06; s += CW, k++) {
          var p = at(s), pj = at(s + CW / 2);
          cells.push({ cx: cx, p: p, pj: pj, gob: (k % 7 === 3), ang: Math.atan2(p.ny, p.nx) - Math.PI / 2, angJ: Math.atan2(pj.ny, pj.nx) - Math.PI / 2, last: s + CW >= LEN - 0.06 });
        }
      });
      var NCell = cells.length, MVPer = low ? 2 : 3;
      var cellMat = api.phys(0xffffff, { roughness: 0.45, clearcoat: 0.55, clearcoatRoughness: 0.3, emissive: 0xff2010, emissiveIntensity: 0 });
      var cellMesh = new T.InstancedMesh(new T.CapsuleGeometry(0.031, CH - 0.062, 2, 7), cellMat, NCell); root.add(cellMesh);
      var nucMesh = new T.InstancedMesh(new T.SphereGeometry(0.026, 7, 5), api.phys(0x5c3f9a, { roughness: 0.35, clearcoat: 0.6 }), NCell); root.add(nucMesh);
      var mvMesh = new T.InstancedMesh(new T.CylinderGeometry(0.0055, 0.0065, 0.05, 4, 1, true), api.phys(0xe2a898, { roughness: 0.45 }), NCell * MVPer); root.add(mvMesh);
      var tjMat = api.phys(0x34d1b8, { emissive: 0x1fc7a8, emissiveIntensity: 0.9, roughness: 0.3 });
      var tjMesh = new T.InstancedMesh(new T.SphereGeometry(0.014, 6, 4), tjMat, NCell); root.add(tjMesh);
      cells.forEach(function (c, k) { cellMesh.setColorAt(k, col.set(c.gob ? 0xbfc6dc : 0x8e3624).offsetHSL(0, 0, rr(-0.03, 0.03))); }); // epithelium darker than the pale lamina propria core
      [cellMesh, nucMesh, mvMesh, tjMesh].forEach(function (m) { m.frustumCulled = false; });
      var mvZ = []; for (i = 0; i < NCell * MVPer; i++) mvZ.push(rr(-0.016, 0.022));

      /* immune cells inside the cut villi */
      var imm = [];
      cutX.forEach(function (cx, vi) {
        imm.push({ x: cx + rr(-0.08, 0.08), y: rr(0.3, 0.7), r: 0.05, mac: true, ph: rand() * 6 });
        imm.push({ x: cx + rr(-0.06, 0.06), y: rr(0.95, 1.45), r: 0.036, mac: false, ph: rand() * 6 });
      });
      var immGeo = api.wobble(new T.IcosahedronGeometry(1, 3), 0.12, 3.2, 5);
      var immMat = api.phys(0xffffff, { roughness: 0.5, clearcoat: 0.5, emissive: 0xff1800, emissiveIntensity: 0 });
      var immMesh = new T.InstancedMesh(immGeo, immMat, imm.length); root.add(immMesh);
      imm.forEach(function (m, k) { immMesh.setColorAt(k, col.set(m.mac ? 0xc7b3e6 : 0x7b5bc0)); });
      var NCy = low ? 30 : 70, cyto = new T.InstancedMesh(new T.SphereGeometry(0.012, 6, 4), new T.MeshBasicMaterial({ color: 0xff6040, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false }), NCy);
      root.add(cyto); cyto.frustumCulled = false;
      var cyData = []; for (i = 0; i < NCy; i++) cyData.push({ m: imm[(i * 7) % imm.length], dir: V(rr(-1, 1), rr(-1, 1), rr(0, 0.6)).normalize(), off: rand() });

      /* red blood cells streaming through the villus capillary loops */
      var NRb = low ? 26 : 78, rbc = new T.InstancedMesh(new T.SphereGeometry(0.02, 8, 6).scale(1, 0.55, 1), api.phys(0xc0182c, { roughness: 0.35, clearcoat: 0.8 }), NRb);
      root.add(rbc); rbc.frustumCulled = false;
      var rbData = []; for (i = 0; i < NRb; i++) rbData.push({ cx: cutX[i % 13], off: rand() });

      /* ================= lumen: mucus, food, bacteria ================= */
      var mucGeo = new T.PlaneGeometry(10, 5.4, 60, 32); mucGeo.rotateX(-Math.PI / 2);
      api.wobble(mucGeo, 0.12, 1.1, 2);
      var mucMat = new T.MeshStandardMaterial({ color: 0x40c0a8, emissive: 0x0d5a50, emissiveIntensity: 0.6, transparent: true, opacity: 0.2, roughness: 0.6, envMapIntensity: 0.2, side: T.DoubleSide, depthWrite: false });
      var mucus = new T.Mesh(mucGeo, mucMat); mucus.position.set(0, Htop + 0.25, -0.3); root.add(mucus);

      var NF = low ? 18 : 38, food = new T.InstancedMesh(api.wobble(new T.IcosahedronGeometry(0.12, 2), 0.03, 14, 1), api.phys(0xffffff, { roughness: 0.55, clearcoat: 0.4 }), NF);
      var fCols = [0xc08a28, 0xa85a18, 0x8a9a28, 0xc8a060], fData = [];   // warm food browns/olive
      for (i = 0; i < NF; i++) { fData.push({ x: rr(-5, 5), y: rr(Htop + 0.6, 4.3), z: rr(-2.6, 2.2), s: rr(0.6, 1.6), sp: rr(0.12, 0.28), r: rand() * 6 }); food.setColorAt(i, col.set(fCols[i % 4])); }
      root.add(food); food.frustumCulled = false;
      var NFat = low ? 8 : 18, fat = new T.InstancedMesh(new T.SphereGeometry(0.08, 14, 10), api.phys(0xffe9a0, { roughness: 0.08, clearcoat: 1, transmission: 0.3, thickness: 0.2, emissive: 0x6a4a10, emissiveIntensity: 0.15 }), NFat);
      var fatData = []; for (i = 0; i < NFat; i++) fatData.push({ x: rr(-5, 5), y: rr(Htop + 0.5, 4.2), z: rr(-2.6, 2.2), s: rr(0.6, 1.4), sp: rr(0.1, 0.22), r: rand() * 6 });
      root.add(fat); fat.frustumCulled = false;
      var NB = low ? 20 : 44, bact = new T.InstancedMesh(new T.CapsuleGeometry(0.06, 0.2, 4, 10), api.phys(0xffffff, { roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }), NB);
      var bCols = [0x18a040, 0x1860c8, 0x6030b8, 0x0a8a80], bData = [];   // saturated cool bacteria colours so they never read as food
      for (i = 0; i < NB; i++) { bData.push({ x: rr(-5, 5), y: rr(Htop + 0.55, 4.0), z: rr(-2.6, 2.3), sp: rr(0.16, 0.36), r: rand() * 6 }); bact.setColorAt(i, col.set(bCols[i % 4])); }
      root.add(bact); bact.frustumCulled = false;

      /* ================= leaking particles (LPS + food fragments) ================= */
      var NLk = low ? 16 : 36, leakVillus = low ? [4, 6, 8] : [3, 5, 6, 7, 9];
      var leak = new T.InstancedMesh(new T.IcosahedronGeometry(0.03, 1), new T.MeshBasicMaterial({ color: 0xffffff }), NLk);
      var lkData = [];
      for (i = 0; i < NLk; i++) {
        var s0 = rr(0.35, 1.35), side = rand() < 0.5;
        var sArc = side ? s0 : LEN - s0;   // a junction on the left or right flank
        sArc = Math.round((sArc - 0.06) / CW) * CW + 0.06 + CW / 2;
        lkData.push({ cx: cutX[leakVillus[i % leakVillus.length]], p: at(sArc), off: rand(), lps: i % 3 !== 0, dz: rr(0.15, 0.6) });
        leak.setColorAt(i, col.set(i % 3 !== 0 ? 0x8a18e0 : 0xe0a000));
      }
      root.add(leak); leak.frustumCulled = false;

      /* ================= labels ================= */
      var hv = 6;
      api.part("Mukus tabakası", [mucus]);
      api.part("Lümen içeriği", [food, fat, bact]);
      var L = {
        lumen: api.label("Lümen (bağırsak boşluğu)", V(-3.0, 3.7, 0.6), { part: "Lümen içeriği" }),
        villus: api.label("Villuslar", V(vData[vData.length - 9].x, Htop + 0.1, vData[vData.length - 9].z), { part: [villi, shell] }),
        mucus: api.label("Mukus tabakası", V(3.6, Htop + 0.35, 0.6), { part: "Mukus tabakası" }),
        tj: api.label("Epitel + sıkı bağlantılar", V(cutX[hv] - rt - 0.02, 1.15, ZF + 0.06), { cls: "good", part: [cellMesh, nucMesh, tjMesh] }),
        brush: api.label("Mikrovillus fırça kenarı", V(cutX[hv] + 0.16, Htop + 0.03, ZF + 0.05), { part: [mvMesh] }),
        cap: api.label("Kılcal damar", V(cutX[hv + 2] + 0.13, 0.75, ZF + 0.04), { part: [artMesh, venMesh, rbc] }),
        lact: api.label("Lakteal (lenf)", V(cutX[hv - 4], 0.8, ZF + 0.04), { part: [lactMesh] }),
        crypt: api.label("Kript", V(cryptX[3], -0.45, ZF + 0.01), { part: [cryptPatch] }),
        muscle: api.label("Kas katmanları", V(3.3, -1.95, ZF + 0.01), { part: [musclePatch] }),
        imm: api.label("Bağışıklık alarmı", V(cutX[hv] + 0.05, 0.5, ZF + 0.06), { cls: "warn", part: [immMesh, cyto] }),
        leak: api.label("LPS ve besin parçaları sızıyor", V(cutX[7] - 0.35, 1.55, ZF + 0.08), { cls: "warn", part: [leak] })
      };
      var SHOW = {
        healthy: ['lumen', 'villus', 'mucus', 'tj', 'brush', 'cap', 'lact', 'crypt'],
        leaky: ['villus', 'mucus', 'tj', 'cap', 'imm', 'leak']
      };

      /* ================= animation ================= */
      var fx = { gap: 0, leak: 0, inflam: 0, hb: 1, muc: 1 }, lastKey = '', v = V(0, 0, 0);
      function placeCells() {
        var hb = fx.hb, open = fx.gap, k, m = 0;
        for (k = 0; k < NCell; k++) {
          var c = cells[k], p = c.p;
          dm.rotation.set(0, 0, c.ang);
          dm.position.set(c.cx + p.x - p.nx * CH * 0.5, (p.y - p.ny * CH * 0.5) * hb, ZF);
          dm.scale.set(1.08 - open * 0.36, 1, 1); dm.updateMatrix(); cellMesh.setMatrixAt(k, dm.matrix);
          dm.position.set(c.cx + p.x - p.nx * CH * 0.74, (p.y - p.ny * CH * 0.74) * hb, ZF + 0.02);
          dm.scale.set(0.9 - open * 0.2, 1.35, 0.9); dm.updateMatrix(); nucMesh.setMatrixAt(k, dm.matrix);
          for (var q = 0; q < MVPer; q++) {
            var sh = (q - (MVPer - 1) / 2) * 0.019 * (1 - open * 0.3), tx = p.ny, ty = -p.nx;
            dm.position.set(c.cx + p.x + p.nx * 0.022 + tx * sh, (p.y + p.ny * 0.022 + ty * sh) * hb, ZF + mvZ[m]);
            dm.scale.set(1, 1 - open * 0.45, 1); dm.updateMatrix(); mvMesh.setMatrixAt(m++, dm.matrix);
          }
          var pj = c.pj, js = c.last ? 0.0001 : 1 - open * 0.7;
          dm.rotation.set(0, 0, c.angJ);
          dm.position.set(c.cx + pj.x - pj.nx * 0.03, (pj.y - pj.ny * 0.03) * hb, ZF + 0.028);
          dm.scale.set(js, js * 1.8, js); dm.updateMatrix(); tjMesh.setMatrixAt(k, dm.matrix);
        }
        cellMesh.instanceMatrix.needsUpdate = nucMesh.instanceMatrix.needsUpdate = mvMesh.instanceMatrix.needsUpdate = tjMesh.instanceMatrix.needsUpdate = true;
      }
      function seg(a, b, f) { return a + (b - a) * f; }

      api.onFrame(function (t) {
        var i, k;
        var key = fx.gap.toFixed(3) + fx.hb.toFixed(3);
        if (key !== lastKey) { placeCells(); lastKey = key; }
        cutGroup.scale.y = fx.hb;
        // villi sway gently; blunt + widen when damaged
        for (i = 0; i < vData.length; i++) {
          var d = vData[i], w = 1 + (1 - fx.hb) * 0.5;
          dm.position.set(d.x, 0, d.z);
          dm.rotation.set(d.tx + Math.sin(t * 0.8 + d.ph) * 0.035, d.ry, d.tz + Math.cos(t * 0.6 + d.ph) * 0.035);
          dm.scale.set(w, d.h * fx.hb, w); dm.updateMatrix(); villi.setMatrixAt(i, dm.matrix);
        }
        villi.instanceMatrix.needsUpdate = true;
        // lumen drift
        for (i = 0; i < NF; i++) {
          var f = fData[i], x = ((f.x + t * f.sp + 5) % 10 + 10) % 10 - 5;
          dm.position.set(x, f.y + Math.sin(t * 0.7 + f.r) * 0.1, f.z); dm.rotation.set(t * 0.3 + f.r, f.r, t * 0.2); dm.scale.setScalar(f.s); dm.updateMatrix(); food.setMatrixAt(i, dm.matrix);
        }
        food.instanceMatrix.needsUpdate = true;
        for (i = 0; i < NFat; i++) {
          var fa = fatData[i], fx2 = ((fa.x + t * fa.sp + 5) % 10 + 10) % 10 - 5;
          dm.position.set(fx2, fa.y + Math.sin(t + fa.r) * 0.08, fa.z); dm.rotation.set(0, 0, 0); dm.scale.setScalar(fa.s); dm.updateMatrix(); fat.setMatrixAt(i, dm.matrix);
        }
        fat.instanceMatrix.needsUpdate = true;
        var bDrop = (1 - fx.muc) * 0.9;   // thinner mucus lets bacteria sink towards the villi
        for (i = 0; i < NB; i++) {
          var b = bData[i], bx = ((b.x + t * b.sp + 5) % 10 + 10) % 10 - 5;
          dm.position.set(bx, b.y - bDrop * (b.y - Htop) * 0.6 + Math.sin(t * 2 + b.r) * 0.08, b.z);
          dm.rotation.set(b.r, Math.sin(t * 2.4 + b.r) * 0.7, Math.PI / 2 + Math.sin(t * 1.7 + b.r) * 0.5);
          dm.scale.setScalar(1); dm.updateMatrix(); bact.setMatrixAt(i, dm.matrix);
        }
        bact.instanceMatrix.needsUpdate = true;
        mucus.position.y = Htop * fx.hb + 0.25 + Math.sin(t * 0.5) * 0.03;
        // blood flow in capillary loops
        for (i = 0; i < NRb; i++) {
          var r = rbData[i], u = (r.off + t * 0.09) % 1;
          loopCurve.getPointAt(u, v);
          dm.position.set(r.cx + v.x, v.y * fx.hb, ZF + 0.035); dm.rotation.set(t + i, 0, u * 6); dm.scale.setScalar(1); dm.updateMatrix(); rbc.setMatrixAt(i, dm.matrix);
        }
        rbc.instanceMatrix.needsUpdate = true;
        // immune cells (activate in leaky state)
        for (i = 0; i < imm.length; i++) {
          var m = imm[i], s = m.r * (1 + fx.inflam * (0.75 + 0.15 * Math.sin(t * 4 + m.ph)));
          dm.position.set(m.x + Math.sin(t * 0.6 + m.ph) * 0.02, m.y * fx.hb, ZF + 0.03); dm.rotation.set(t * 0.3, m.ph, 0);
          dm.scale.set(s, s, s * 0.7); dm.updateMatrix(); immMesh.setMatrixAt(i, dm.matrix);
        }
        immMesh.instanceMatrix.needsUpdate = true;
        immMat.emissiveIntensity = fx.inflam * (1.1 + 0.5 * Math.sin(t * 4));
        lpMat.emissiveIntensity = fx.inflam * (0.22 + 0.08 * Math.sin(t * 2));
        for (i = 0; i < NCy; i++) {
          var cd = cyData[i], uc = (cd.off + t * 0.45) % 1;
          dm.position.set(cd.m.x, cd.m.y * fx.hb, ZF + 0.04).addScaledVector(cd.dir, 0.05 + uc * 0.25); dm.rotation.set(0, 0, 0);
          dm.scale.setScalar(fx.inflam * (1 - uc) + 0.0001); dm.updateMatrix(); cyto.setMatrixAt(i, dm.matrix);
        }
        cyto.instanceMatrix.needsUpdate = true;
        // leak: lumen -> open junction -> lamina propria -> capillary -> away
        for (i = 0; i < NLk; i++) {
          var lk = lkData[i], p = lk.p, ul = (lk.off + t * 0.16) % 1, px, py, pz = ZF + 0.05;
          var capX = p.nx < 0 ? -0.13 : 0.13;
          if (ul < 0.35) { var f1 = ul / 0.35, e1 = f1 * f1 * (3 - 2 * f1); px = seg(p.x + p.nx * 0.7, p.x + p.nx * 0.02, e1); py = seg(p.y + p.ny * 0.7 + 0.25, p.y, e1); pz = seg(ZF + lk.dz, ZF + 0.05, e1); px += Math.sin(ul * 30 + i) * 0.02 * (1 - f1); }
          else if (ul < 0.5) { var f2 = (ul - 0.35) / 0.15; px = seg(p.x, p.x - p.nx * 0.2, f2); py = seg(p.y, p.y - p.ny * 0.2, f2); }
          else if (ul < 0.62) { var f3 = (ul - 0.5) / 0.12; px = seg(p.x - p.nx * 0.2, capX, f3); py = seg(p.y - p.ny * 0.2, p.y - 0.08, f3); }
          else { var f4 = (ul - 0.62) / 0.38; px = capX; py = seg(p.y - 0.08, -0.35, f4); }
          var vis = fx.leak * Math.min(1, ul * 12, (1 - ul) * 6);
          dm.position.set(lk.cx + px, py * fx.hb, pz); dm.rotation.set(t * 2 + i, t, 0);
          dm.scale.setScalar(vis + 0.0001); dm.updateMatrix(); leak.setMatrixAt(i, dm.matrix);
        }
        leak.instanceMatrix.needsUpdate = true;
      });

      function setState(id) {
        var lk = id === "leaky";
        api.tween(fx, "gap", lk ? 1 : 0, 1.4);
        api.tween(fx, "leak", lk ? 1 : 0, 1.4);
        api.tween(fx, "inflam", lk ? 1 : 0, 1.8);
        api.tween(fx, "hb", lk ? 0.74 : 1, 1.8);
        api.tween(fx, "muc", lk ? 0 : 1, 1.6);
        api.tween(mucMat, "opacity", lk ? 0.07 : 0.2, 1.6);
        api.lerpColor(tjMat, lk ? 0xff4a30 : 0x34d1b8, 1.0);
        tjMat.emissive.set(lk ? 0xe0301c : 0x1fc7a8);
        api.tween(villusMat, "emissiveIntensity", lk ? 0.12 : 0, 1.4);
        api.tween(cellMat, "emissiveIntensity", lk ? 0.1 : 0, 1.4);
        api.lerpColor(immMat, lk ? 0xff7060 : 0xffffff, 1.4);
        L.tj.setText(lk ? "Açılmış sıkı bağlantılar" : "Epitel + sıkı bağlantılar");
        L.tj.el.classList.toggle("warn", lk); L.tj.el.classList.toggle("good", !lk);
        L.villus.setText(lk ? "Kısalmış villuslar" : "Villuslar");
        L.mucus.setText(lk ? "İncelmiş mukus" : "Mukus tabakası");
        L.cap.setText(lk ? "Kana geçiş" : "Kılcal damar");
        Object.keys(L).forEach(function (k) { L[k].show(SHOW[lk ? 'leaky' : 'healthy'].indexOf(k) >= 0); });
        if (lk) api.moveCamera([cutX[6] + 0.9, 1.65, ZF + 2.6], [cutX[6] + 0.05, 0.95, ZF], 1.6);
        else api.moveCamera([2.6, 3.4, 8.8], [0, 0.85, 1.0], 1.4);
      }
      Object.keys(L).forEach(function (k) { L[k].show(SHOW.healthy.indexOf(k) >= 0); });
      return { setState: setState };
    }
  };
})();
