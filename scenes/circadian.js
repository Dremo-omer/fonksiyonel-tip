/* Sirkadiyen ritim: lüks bir saat kadranı gibi 24 saatlik kadran; güneş ve ay yörüngede, gökyüzü ve ışık gün/gece
   boyunca değişir, geceleri yıldızlar çıkar. Kortizol ve melatonin eğrileri kadranın çevresinde parlayan 3B
   şeritler olarak durur; "şimdi" işaretçisi (ibre + ışık sütunu) eğriler üzerinde ilerler. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function hash(i) { var s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function wrapD(h, c) { var d = h - c; while (d > 12) d -= 24; while (d < -12) d += 24; return d; }
  // yaklaşık fizyolojik profiller (0..1)
  function cortisol(h) {
    var d = wrapD(h, 7.5);
    if (d < 0) return 0.12 + 0.88 * Math.exp(-(d * d) / (2 * 1.6 * 1.6));
    return 0.08 + 0.92 * Math.exp(-d / 5.5);
  }
  function melatonin(h) { var d = wrapD(h, 2.5); return Math.exp(-(d * d) / (2 * 2.6 * 2.6)) * (Math.abs(d) < 8 ? 1 : 0); }
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function glowCanvas() {
    var c = cv(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,255,255,0.6)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.15)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c;
  }
  // Watch dial: day/night gradient, sunburst guilloché, minute track, 24 numerals (00 at top = far side).
  function dialCanvas() {
    var S = 1024, c = cv(S, S), g = c.getContext('2d'), cx = S / 2, R = S / 2;
    var grad;
    if (g.createConicGradient) {
      grad = g.createConicGradient(-Math.PI / 2, cx, cx);
      [[0, '#121c3e'], [0.17, '#1d2c5c'], [0.25, '#d99a6c'], [0.33, '#efe0c6'], [0.5, '#f7efdf'], [0.67, '#efe0c6'], [0.75, '#cf8462'], [0.83, '#1d2c5c'], [1, '#121c3e']].forEach(function (s) { grad.addColorStop(s[0], s[1]); });
    } else { grad = g.createLinearGradient(0, 0, 0, S); grad.addColorStop(0, '#121c3e'); grad.addColorStop(1, '#f7efdf'); }
    g.fillStyle = grad; g.fillRect(0, 0, S, S);
    // sunburst guilloché
    for (var i = 0; i < 720; i++) {
      var a = i / 720 * Math.PI * 2;
      g.strokeStyle = i % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(cx + Math.sin(a) * 40, cx - Math.cos(a) * 40); g.lineTo(cx + Math.sin(a) * R * 0.74, cx - Math.cos(a) * R * 0.74); g.stroke();
    }
    // concentric rings
    g.strokeStyle = 'rgba(200,170,110,0.75)'; g.lineWidth = 2;
    [0.74, 0.955].forEach(function (k) { g.beginPath(); g.arc(cx, cx, R * k, 0, Math.PI * 2); g.stroke(); });
    g.lineWidth = 1; g.beginPath(); g.arc(cx, cx, R * 0.9, 0, Math.PI * 2); g.stroke();
    // minute track (every 15 min)
    for (i = 0; i < 96; i++) {
      var b = i / 96 * Math.PI * 2, big = i % 4 === 0;
      var night = Math.cos(b) > 0.25;
      g.strokeStyle = night ? 'rgba(230,220,200,0.85)' : 'rgba(60,45,30,0.8)'; g.lineWidth = big ? 3 : 1.5;
      var r0 = R * (big ? 0.9 : 0.925), r1 = R * 0.95;
      g.beginPath(); g.moveTo(cx + Math.sin(b) * r0, cx - Math.cos(b) * r0); g.lineTo(cx + Math.sin(b) * r1, cx - Math.cos(b) * r1); g.stroke();
    }
    // numerals
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (var hr = 0; hr < 24; hr++) {
      var t = hr / 24 * Math.PI * 2, nightN = Math.cos(t) > 0.2, major = hr % 6 === 0;
      g.font = (major ? '600 64px ' : '500 40px ') + 'Georgia, "Times New Roman", serif';
      g.fillStyle = nightN ? 'rgba(240,228,205,0.95)' : 'rgba(58,44,30,0.92)';
      var rr = R * (major ? 0.81 : 0.82);
      g.fillText((hr < 10 ? '0' : '') + hr, cx + Math.sin(t) * rr, cx - Math.cos(t) * rr);
    }
    g.font = '500 30px Georgia, serif'; g.fillStyle = 'rgba(210,180,120,0.95)';
    g.fillText('S I R K A D İ Y E N', cx, cx + R * 0.3);
    g.font = '400 24px Georgia, serif'; g.fillText('24 saat', cx, cx + R * 0.38);
    return c;
  }
  function moonCanvas() {
    var c = cv(256, 128), g = c.getContext('2d');
    g.fillStyle = '#d9dce6'; g.fillRect(0, 0, 256, 128);
    for (var i = 0; i < 70; i++) {
      var x = hash(i) * 256, y = hash(i + 9) * 128, r = 2 + hash(i + 3) * 12;
      g.fillStyle = 'rgba(120,125,145,' + (0.15 + hash(i + 5) * 0.3) + ')'; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 1; g.beginPath(); g.arc(x - 0.6, y - 0.6, r, 3.6, 5.6); g.stroke();
    }
    return c;
  }

  FM_SCENES.circadian = {
    title: 'Sirkadiyen ritim: kortizol ve melatonin',
    states: [
      { id: 'day', label: 'Sabah / gündüz',
        info: 'Uyanıştan kısa süre sonra kortizol zirve yapar (kortizol uyanış yanıtı) ve gün boyunca yavaşça düşer; sabah ışığı bu saati ayarlar. Melatonin gündüz neredeyse sıfırdır.' },
      { id: 'night', label: 'Gece',
        info: 'Karanlıkla birlikte melatonin akşam yükselmeye başlar ve gecenin ortasında zirve yapar; kortizol en düşük seviyesindedir. Gece parlak ışık (özellikle ekran ışığı) melatonini baskılayarak bu ritmi bozabilir.' }
    ],
    camera: { pos: [0, 6.4, 13.2], target: [0, 1.0, 0] },
    bloom: { strength: 0.5, radius: 0.5, threshold: 0.93 },
    bg: ['#1b3550', '#060b16'],
    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low;
      var glow = new T.CanvasTexture(glowCanvas());
      var S = { base: 8, n: 0 }, dm = new T.Object3D(), i;
      var R = 4.4;
      function hp(h, r, y, out) { var a = h / 24 * Math.PI * 2; return out.set(Math.sin(a) * r, y, -Math.cos(a) * r); }
      var V = function (x, y, z) { return new T.Vector3(x, y, z); };

      /* ---- stage lights: scaled with daylight ---- */
      var stageLights = [];
      api.scene.children.forEach(function (o) { if (o.isLight) stageLights.push({ l: o, i: o.intensity }); });
      var sunLight = new T.DirectionalLight(0xffe0b0, 0); root.add(sunLight); root.add(sunLight.target);
      var moonLight = new T.DirectionalLight(0x8fa8ff, 0); root.add(moonLight); root.add(moonLight.target);

      /* ---- sky dome ---- */
      var skyU = {
        top: { value: new T.Color() }, hor: { value: new T.Color() }, gnd: { value: new T.Color(0x05080f) },
        sunDir: { value: new T.Vector3(0, 1, 0) }, sunCol: { value: new T.Color(0xffc98a) }, glowAmt: { value: 0 }
      };
      var sky = new T.Mesh(new T.SphereGeometry(70, 48, 24), new T.ShaderMaterial({
        uniforms: skyU, side: T.BackSide, depthWrite: false,
        vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 gnd; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glowAmt; varying vec3 vP;' +
          'void main(){ vec3 d = normalize(vP); float h = d.y; vec3 c = mix(hor, top, smoothstep(-0.05, 0.6, h)); c = mix(c, gnd, smoothstep(-0.05, -0.7, h));' +
          ' float s = max(dot(d, normalize(sunDir)), 0.0); c += sunCol * (pow(s, 6.0) * 0.55 + pow(s, 60.0) * 0.8) * glowAmt; gl_FragColor = vec4(c, 1.0);\n' +
          ' #include <tonemapping_fragment>\n #include <encodings_fragment>\n }'
      }));
      sky.renderOrder = -10; root.add(sky);
      // stars: two twinkling layers
      var starLayers = [0, 1].map(function (L) {
        var g = new T.BufferGeometry(), sp = [], NSt = low ? 250 : 700;
        for (var k = 0; k < NSt; k++) {
          var q = k * 2 + L, th = hash(q) * 6.283, ph = Math.acos(0.05 + hash(q + 1000) * 0.95), rr = 60;
          sp.push(Math.sin(ph) * Math.cos(th) * rr, Math.cos(ph) * rr, Math.sin(ph) * Math.sin(th) * rr);
        }
        g.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
        var m = new T.PointsMaterial({ color: L ? 0xcfe0ff : 0xffffff, size: L ? 2.2 : 3.2, sizeAttenuation: false, map: glow, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending });
        root.add(new T.Points(g, m)); return m;
      });

      /* ---- watch case & dial ---- */
      var caseMat = api.phys(0xc9ac72, { metalness: 1, roughness: 0.28, clearcoat: 0.5, clearcoatRoughness: 0.2 });
      var steel = api.phys(0xcfd5dc, { metalness: 1, roughness: 0.32 });
      var prof = [[0.01, -0.45], [4.75, -0.45], [5.0, -0.36], [5.12, -0.14], [5.1, 0.1], [4.98, 0.24], [4.72, 0.28], [4.56, 0.22], [4.47, 0.07], [4.44, 0.0], [0.01, 0.0]].map(function (p) { return new T.Vector2(p[0], p[1]); });
      var wcase = new T.Mesh(new T.LatheGeometry(prof, low ? 96 : 160), caseMat); root.add(wcase); api.shadow(wcase, true, true);
      // knurled bezel notches
      var NN = low ? 72 : 144, notches = new T.InstancedMesh(new T.BoxGeometry(0.05, 0.1, 0.16), steel, NN);
      for (i = 0; i < NN; i++) { var a = i / NN * Math.PI * 2; dm.position.set(Math.sin(a) * 5.1, 0.0, -Math.cos(a) * 5.1); dm.rotation.set(0, -a, 0); dm.updateMatrix(); notches.setMatrixAt(i, dm.matrix); }
      root.add(notches);
      var dialTex = new T.CanvasTexture(dialCanvas()); if (T.sRGBEncoding) dialTex.encoding = T.sRGBEncoding; dialTex.anisotropy = 8;
      var dialMat = api.phys(0xc4c4c4, { map: dialTex, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.25, envMapIntensity: 0.5 });
      var dial = new T.Mesh(new T.CircleGeometry(R, 128), dialMat); dial.rotation.x = -Math.PI / 2; dial.position.y = 0.012; root.add(dial); api.shadow(dial, false, true);
      // applied hour indices (polished gold), larger at 00/06/12/18
      var idx = new T.InstancedMesh(new T.BoxGeometry(0.07, 0.07, 0.34), caseMat, 24), tv = new T.Vector3();
      for (i = 0; i < 24; i++) {
        hp(i, R * 0.655, 0.05, tv); dm.position.copy(tv); dm.rotation.set(0, -i / 24 * Math.PI * 2, 0);
        var mj = i % 6 === 0; dm.scale.set(mj ? 1.8 : 1, mj ? 1.4 : 1, mj ? 1.3 : 0.8); dm.updateMatrix(); idx.setMatrixAt(i, dm.matrix);
      }
      root.add(idx); api.shadow(idx, true, false);
      // hour hand (lance) + counterweight + jewel cap
      var hand = new T.Group(); root.add(hand);
      var hs = new T.Shape(); hs.moveTo(-0.09, -0.6); hs.lineTo(0.09, -0.6); hs.lineTo(0.12, 1.2); hs.lineTo(0.2, 2.7); hs.lineTo(0, 3.5); hs.lineTo(-0.2, 2.7); hs.lineTo(-0.12, 1.2); hs.lineTo(-0.09, -0.6);
      var cw = new T.Path(); cw.absarc(0, -0.45, 0.07, 0, Math.PI * 2, true); hs.holes.push(cw);
      var hg = new T.ExtrudeGeometry(hs, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
      hg.rotateX(-Math.PI / 2); // tip toward -z (00 direction) at rotation 0
      var handM = new T.Mesh(hg, caseMat); handM.position.y = 0.16; hand.add(handM); api.shadow(handM, true, false);
      var lume = new T.Mesh(new T.PlaneGeometry(0.1, 1.2), new T.MeshBasicMaterial({ color: 0xbfffe8, transparent: true, opacity: 0.0 }));
      lume.rotation.x = -Math.PI / 2; lume.position.set(0, 0.23, -2.1); hand.add(lume);
      var capM = new T.Mesh(new T.CylinderGeometry(0.26, 0.3, 0.14, 48), caseMat); capM.position.y = 0.2; root.add(capM);
      var jewel = new T.Mesh(new T.SphereGeometry(0.13, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), api.phys(0x2a5bd7, { roughness: 0.05, clearcoat: 1, metalness: 0.2, emissive: 0x112a70, emissiveIntensity: 0.3 }));
      jewel.position.y = 0.27; root.add(jewel);
      var soft = new T.Mesh(new T.CircleGeometry(7.5, 64), new T.MeshBasicMaterial({ map: glow, color: 0x000000, transparent: true, opacity: 0.5, depthWrite: false }));
      soft.rotation.x = -Math.PI / 2; soft.position.y = -0.5; root.add(soft);

      /* ---- hormone ribbons around the dial ---- */
      var AMP = 2.4;
      function ribbon(fn, r, color, seg) {
        var objs = [], pos = [], hh = [], ix = [], pts = [], NSeg = low ? 144 : 288, v = new T.Vector3();
        for (var s = 0; s <= NSeg; s++) {
          var h = s / NSeg * 24, y = 0.05 + fn(h) * AMP;
          hp(h, r, y, v); pts.push(v.clone());
          pos.push(v.x, -0.1, v.z, v.x, y, v.z); hh.push(0, 1);
          if (s < NSeg) { var b = s * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
        }
        var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('hh', new T.Float32BufferAttribute(hh, 1)); g.setIndex(ix);
        var u = { c: { value: new T.Color(color) }, op: { value: 0.6 } };
        var fill = new T.ShaderMaterial({
          uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide,
          vertexShader: 'attribute float hh; varying float vH; void main(){ vH = hh; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
          fragmentShader: 'uniform vec3 c; uniform float op; varying float vH; void main(){ gl_FragColor = vec4(c, op * (0.04 + 0.5 * pow(vH, 2.0))); }'
        });
        var fm = new T.Mesh(g, fill); fm.renderOrder = 3; root.add(fm); objs.push(fm);
        var curve = new T.CatmullRomCurve3(pts, true);
        var line = new T.MeshBasicMaterial({ color: new T.Color(color), toneMapped: false });
        var tube = new T.Mesh(new T.TubeGeometry(curve, low ? 240 : 480, 0.045, 8, true), line); root.add(tube); objs.push(tube);
        var track = new T.Mesh(new T.TorusGeometry(r, 0.02, 6, 200), new T.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.5 }));
        track.rotation.x = Math.PI / 2; track.position.y = -0.1; root.add(track); objs.push(track);
        // hour posts every 3 h
        for (var k = 0; k < 24; k += 3) { var pst = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, AMP + 0.1, 5), new T.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.18, depthWrite: false })); hp(k, r, AMP / 2 - 0.05, v); pst.position.copy(v); root.add(pst); objs.push(pst); }
        // a stretch of the curve (seg = [from h, to h]) that a label names, drawn as a tube on top of the line
        var segM = null;
        if (seg) {
          var sp2 = [];
          for (var q = 0; q <= 48; q++) { var hq = seg[0] + (seg[1] - seg[0]) * q / 48; sp2.push(hp(hq, r, 0.05 + fn(hq) * AMP, new T.Vector3())); }
          segM = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sp2), 96, 0.05, 8, false), line); root.add(segM); objs.push(segM);
        }
        return { u: u, line: line, base: new T.Color(color), objs: objs, seg: segM };
      }
      var CORT_R = 5.7, MEL_R = 6.3;
      // cortisol: a saturated orange rather than the old pale amber, which melted into the gold case
      var cort = ribbon(cortisol, CORT_R, 0xff7a1a, [4.8, 10.5]);
      var mel = ribbon(melatonin, MEL_R, 0x8b7cff, [19.5, 26.5]);
      // "now" markers on the curves + light column
      var cDot = new T.Mesh(new T.SphereGeometry(0.14, 20, 14), new T.MeshBasicMaterial({ color: 0xffe2a8, toneMapped: false }));
      var mDot = new T.Mesh(new T.SphereGeometry(0.14, 20, 14), new T.MeshBasicMaterial({ color: 0xd9d2ff, toneMapped: false }));
      var cHalo = new T.Sprite(new T.SpriteMaterial({ map: glow, color: 0xff7a1a, transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending }));
      var mHalo = new T.Sprite(new T.SpriteMaterial({ map: glow, color: 0x8b7cff, transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending }));
      cHalo.scale.set(1.1, 1.1, 1); mHalo.scale.set(1.1, 1.1, 1); cDot.add(cHalo); mDot.add(mHalo); root.add(cDot); root.add(mDot);
      cort.objs.push(cDot); mel.objs.push(mDot);
      var colMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false, blending: T.AdditiveBlending });
      var column = new T.Mesh(new T.CylinderGeometry(0.025, 0.025, AMP + 0.6, 8), colMat); root.add(column);
      var nowRing = new T.Mesh(new T.TorusGeometry(0.22, 0.02, 6, 32), colMat); nowRing.rotation.x = Math.PI / 2; root.add(nowRing);
      var nowAnchor = new T.Object3D(); root.add(nowAnchor);

      /* ---- sun & moon ---- */
      var sun = new T.Mesh(new T.SphereGeometry(0.6, 40, 24), new T.MeshBasicMaterial({ color: 0xffd98a, toneMapped: false }));
      var corona = new T.Sprite(new T.SpriteMaterial({ map: glow, color: 0xffc46b, transparent: true, opacity: 0.85, depthWrite: false, blending: T.AdditiveBlending }));
      corona.scale.set(3.6, 3.6, 1); sun.add(corona); root.add(sun);
      var moonTex = new T.CanvasTexture(moonCanvas()); if (T.sRGBEncoding) moonTex.encoding = T.sRGBEncoding;
      var moon = new T.Mesh(new T.SphereGeometry(0.45, 40, 24), api.mat(0xffffff, { map: moonTex, roughness: 0.95, emissive: 0x9aa8d8, emissiveIntensity: 0.55, emissiveMap: moonTex }));
      var moonHalo = new T.Sprite(new T.SpriteMaterial({ map: glow, color: 0xb8c8ff, transparent: true, opacity: 0.45, depthWrite: false, blending: T.AdditiveBlending }));
      moonHalo.scale.set(3, 3, 1); moon.add(moonHalo); root.add(moon);

      /* ---- labels ---- */
      var hv = new T.Vector3();
      // The two curves overlap from most angles: each can be hidden to read the other.
      api.part('Kortizol eğrisi', cort.objs);
      api.part('Melatonin eğrisi', mel.objs);
      var lC = api.label('Kortizol', hp(9.2, CORT_R, 0.05 + cortisol(9.2) * AMP + 0.45, hv).toArray(), { cls: 'good', part: 'Kortizol eğrisi' });
      var lM = api.label('Melatonin', hp(23.3, MEL_R + 0.2, 0.05 + melatonin(23.3) * AMP + 0.45, hv).toArray(), { part: 'Melatonin eğrisi' });
      var lCAR = api.label('Uyanış yanıtı', hp(6.2, CORT_R + 0.3, 1.2, hv).toArray(), { part: [cort.seg] });
      var lEve = api.label('Akşam: melatonin yükselir', hp(21.2, MEL_R + 0.3, 1.0, hv).toArray(), { part: [mel.seg] });
      var lNow = api.label('', nowAnchor, { cls: 'big', part: [cDot, mDot, column, nowRing] });

      /* ---- frame update ---- */
      var dayTop = new T.Color(0x2f6fc8), dayHor = new T.Color(0xa9d4f0), duskTop = new T.Color(0x3a4a86), duskHor = new T.Color(0xf09a64),
          nTop = new T.Color(0x070d24), nHor = new T.Color(0x1f3468), tmp = new T.Color(), tmp2 = new T.Color();
      var sp = new T.Vector3(), mp = new T.Vector3(), lastTxt = '';
      api.onFrame(function (t) {
        var h = S.base + (api.reduced ? 0 : 0.9 * Math.sin(t * 0.22));
        h = ((h % 24) + 24) % 24;
        var a = h / 24 * Math.PI * 2, elev = -Math.cos(a);
        var day = smooth(-0.28, 0.3, elev), night = 1 - day, dusk = Math.max(0, 1 - Math.abs(elev) / 0.38) * 0.9;
        // sky
        tmp.copy(nTop).lerp(dayTop, day).lerp(duskTop, dusk * 0.5); skyU.top.value.copy(tmp);
        tmp2.copy(nHor).lerp(dayHor, day).lerp(duskHor, dusk); skyU.hor.value.copy(tmp2);
        skyU.gnd.value.copy(tmp2).multiplyScalar(0.55).lerp(tmp, 0.3).convertSRGBToLinear();
        skyU.top.value.convertSRGBToLinear(); skyU.hor.value.convertSRGBToLinear();
        // sun & moon on a tilted orbit (noon high in front, midnight below the dial)
        sp.set(Math.sin(a) * 9, elev * 6.5 + 0.8, -Math.cos(a) * 4.5 - 2);
        mp.set(-Math.sin(a) * 9, -elev * 6.5 + 0.8, Math.cos(a) * 4.5 - 2);
        sun.position.copy(sp); moon.position.copy(mp);
        sun.visible = sp.y > -0.6; moon.visible = mp.y > -0.6;
        skyU.sunDir.value.copy(sp).normalize(); skyU.glowAmt.value = smooth(-0.3, 0.1, elev) * (0.6 + dusk);
        skyU.sunCol.value.setHex(0xffc98a).lerp(tmp.setHex(0xff8a4a), dusk);
        corona.material.opacity = (0.75 + 0.1 * Math.sin(t * 2)) * smooth(-0.3, 0.1, elev);
        moonHalo.material.opacity = 0.45 * night;
        starLayers[0].opacity = night * (0.85 + 0.15 * Math.sin(t * 1.7));
        starLayers[1].opacity = night * (0.7 + 0.3 * Math.sin(t * 2.3 + 1));
        // lights
        stageLights.forEach(function (s) { s.l.intensity = s.i * lerp(0.32, 1, day); });
        sunLight.position.copy(sp); sunLight.intensity = 0.55 * smooth(-0.1, 0.25, elev);
        sunLight.color.setHex(0xffe6c0).lerp(tmp.setHex(0xff9a5a), dusk);
        moonLight.position.copy(mp); moonLight.intensity = 0.55 * night;
        api.renderer.toneMappingExposure = lerp(0.95, 1.05, day);
        // hand, markers
        hand.rotation.y = -a;
        lume.material.opacity = night * 0.85;
        var cv0 = cortisol(h), mv0 = melatonin(h);
        hp(h, CORT_R, 0.05 + cv0 * AMP, cDot.position); hp(h, MEL_R, 0.05 + mv0 * AMP, mDot.position);
        var pulse = 1 + (api.reduced ? 0 : 0.18 * Math.sin(t * 4));
        cDot.scale.setScalar(pulse); mDot.scale.setScalar(pulse);
        hp(h, (CORT_R + MEL_R) / 2, (AMP + 0.6) / 2 - 0.1, column.position);
        hp(h, (CORT_R + MEL_R) / 2, -0.1, nowRing.position);
        hp(h, (CORT_R + MEL_R) / 2, AMP + 0.75, nowAnchor.position);
        // ribbon emphasis follows the hormone that dominates now
        var cw = smooth(0.15, 0.6, cv0 - mv0 + 0.4), mw = 1 - cw;
        cort.u.op.value = lerp(0.35, 1, cw); mel.u.op.value = lerp(0.35, 1, mw);
        cort.line.color.copy(cort.base).multiplyScalar(lerp(0.5, 1, cw)); mel.line.color.copy(mel.base).multiplyScalar(lerp(0.5, 1, mw));
        var hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 5) * 5;
        var txt = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ' · ' + (cv0 >= mv0 ? 'Kortizol %' + Math.round(cv0 * 100) : 'Melatonin %' + Math.round(mv0 * 100));
        if (txt !== lastTxt) { lNow.setText(txt); lastTxt = txt; }
      });

      var first = true;
      function setState(id) {
        var night = id === 'night';
        var target = night ? 2.5 : 8, cur = S.base;
        var diff = ((target - (cur % 24)) % 24 + 24) % 24;
        if (diff > 0.01) api.tween(S, 'base', cur + diff, first ? 0 : 3.0);
        lC.el.className = 'lbl' + (night ? '' : ' good');
        lM.el.className = 'lbl' + (night ? ' good' : '');
        lCAR.show(!night); lEve.show(night);
        if (!first) api.moveCamera(night ? [-2.0, 6.4, 13.0] : [2.0, 6.4, 13.0], [0, 1.0, 0], 2.0);
        first = false;
      }
      setState('day');
      return { setState: setState };
    }
  };
})();
