/* Electron transport chain and ATP synthase in the inner mitochondrial membrane (cutaway, step by step). */
(function () {
  var S = [
    { n: 'Kompleks I: NADH kapısı', e: 'NADH dehidrogenaz', co: 'B3 (NADH), B2 (FMN), 8 demir-kükürt kümesi', inh: 'Rotenon (pestisit), metformin (hafif)', x: 'NADH iki elektron bırakır. Elektronlar FMN’den demir-kükürt kümelerine atlaya atlaya CoQ10’a gider; bu sırada **4 proton** dışarı pompalanır.', k: 'Tarım ilacı rotenon ve MPTP, dopamin nöronunda Kompleks I’i durdurarak parkinsonizm yapar. LHON (genç erkekte ağrısız, ardışık görme kaybı) Kompleks I genlerindendir.' },
    { n: 'Kompleks II: FADH₂ girişi', e: 'Süksinat dehidrogenaz', co: 'B2 (FAD), demir-kükürt kümeleri, hem', inh: 'Malonat', x: 'Krebs döngüsünün 7. basamağıyla aynı enzimdir. Elektronları CoQ10’a verir ama **proton pompalamaz**; FADH₂ bu yüzden NADH’den az ATP getirir.' },
    { n: 'CoQ10: zar içindeki taksi', e: 'Taşıyıcı (enzim değil)', co: 'Kendi üretimimiz; kolesterolle ortak mevalonat yolu', inh: 'Statin (plazma düzeyini düşürür)', x: 'Yağda çözünen CoQ10, I ve II’den aldığı elektronları zarın içinde yüzerek Kompleks III’e taşır.', k: 'Statin plazma CoQ10’unu düşürür; bunun kas ağrısının nedeni olduğu gösterilememiştir ve takviye çalışmaları çelişkilidir.' },
    { n: 'Kompleks III: ikiye bölen çark', e: 'Sitokrom bc1', co: 'Hem demiri, demir-kükürt kümesi', inh: 'Atovakuon (parazitte), antimisin', x: 'Her elektron çiftinde **4 proton** dışarı verilir. Elektronlar burada tek tek ayrıldığı için süperoksit sızıntısının ana noktalarından biridir.' },
    { n: 'Sitokrom c: dış yüzeyde taşıma', e: 'Taşıyıcı (enzim değil)', co: 'Hem demiri', x: 'Zarın dış yüzünde yüzen küçük hemli protein, elektronları birer birer Kompleks IV’e götürür.', k: 'Hücre ağır hasar görünce sitokrom c sitoplazmaya kaçar ve **apoptozu** başlatır: aynı molekül hem yaşamın hem ölümün sinyalidir.' },
    { n: 'Kompleks IV: oksijenin kullanıldığı yer', e: 'Sitokrom c oksidaz', co: 'Hem demiri, bakır, oksijen', inh: 'Karbonmonoksit, siyanür, sülfür', x: 'Dört elektron, dört proton ve bir O₂ birleşir; **2 su** oluşur. Soluduğumuz oksijenin yaklaşık %90’ı burada harcanır.', k: 'CO ve siyanürde kanda oksijen vardır ama kullanılamaz: **laktat yüksektir, venöz kan parlak kırmızıdır**, pulse oksimetre CO’da yanıltır. Bakır eksikliği (bariatrik cerrahi, yüksek doz çinko) bu kompleksi de zayıflatır.' },
    { n: 'ATP sentaz: dönen türbin', e: 'Kompleks V', co: 'Magnezyum (Mg-ATP), fosfat', inh: 'Oligomisin', x: 'Dışarıda biriken protonlar rotordan geri akar ve onu **gerçekten döndürür**; her tam turda 3 ATP sıkışıp çıkar.', k: 'ATP hücrede magnezyuma bağlı çalışır. Yeniden beslenmede fosfatın düşmesi ATP yapımını doğrudan keser: solunum kası güçsüzlüğü, hemoliz, aritmi.' },
    { n: 'Kaçak: ısı ve serbest radikal', e: 'UCP1 (kahverengi yağ); savunmada SOD2 ve glutatyon peroksidaz', co: 'Mangan (SOD2), selenyum (GPx)', inh: 'DNP yapay kaçak açar: ölümcül', x: 'Protonlar türbine uğramadan dönerse enerji **ısı** olur. Elektronlar erken kaçarsa süperoksit oluşur; SOD2 ve glutatyon peroksidaz onu suya kadar indirger.', k: '“Yağ yakıcı” olarak satılan **dinitrofenol (DNP)** bu kaçağı zorla açar; öldürücü hipertermi yapar ve antidotu yoktur. Az miktarda radikal ise egzersize uyum sinyalidir: yüksek doz C ve E vitamini bu uyumu köreltebilir.' }
  ];
  var D = { id: 'ets', title: 'Elektron taşıma zinciri ve ATP sentaz', sub: '8 durak · mitokondri iç zarı', lessons: { 'm05-l3': 5 }, steps: S.map(function (s) { return { n: s.n, co: s.co ? s.co.split(', ') : [] }; }) };
  window.FM_PATHS = window.FM_PATHS || []; window.FM_PATHS.push(D);
  window.FM_SCENES = window.FM_SCENES || {};
  window.FM_SCENES.ets = {
    title: D.title, player: true, autoRotate: false, panLimit: 30, bloom: { strength: 0.1 }, rim: { strength: 0.16 }, bg: ['#123f4a', '#061d26'],
    camera: { pos: [0, 2.2, 20], target: [0, -0.4, 0] },
    states: [{ id: 'all', label: 'Genel bakış', info: 'Mitokondri iç zarının kesiti: üst taraf zarlar arası boşluk, alt taraf matriks. **Sarı** noktalar elektron, **kırmızı** noktalar protondur. Elektronlar soldan sağa akar, protonlar yukarı pompalanır ve en sağdaki türbinden geri dönerken ATP üretir.' }].concat(S.map(function (s, i) {
      var r = [[/taşıyıcı/i.test(s.e) ? 'Tür' : 'Protein', s.e]];
      if (s.co) r.push(['Yardımcılar', s.co]); if (s.inh) r.push(['Engelleyen', s.inh]); if (s.k) r.push(['Klinikte', s.k]);
      return { id: 's' + (i + 1), label: String(i + 1), name: s.n, info: s.x, rows: r };
    })),
    build: function (api) {
      api = window.FM_TRUECOL(api);
      var T = api.THREE, root = api.root, low = api.low, V = function (x, y, z) { return new T.Vector3(x, y, z || 0); };
      var X = { c1: -8.2, c2: -4.3, c3: -0.6, c4: 3.4, v: 8 };
      function blob(parent, x, y, z, rx, ry, rz, col, seed, op) {
        var g = api.wobble(new T.SphereGeometry(1, low ? 32 : 56, low ? 22 : 40), 0.055, 3.4, seed);
        var m = new T.Mesh(g, api.phys(col, { transparent: true, opacity: op || 0.62, roughness: 0.5, depthWrite: false, envMapIntensity: 0.6 }));
        m.scale.set(rx, ry, rz); m.position.set(x, y, z || 0); parent.add(m); return m;
      }
      var grp = function () { var g = new T.Group(); root.add(g); return g; };
      // --- lipid bilayer, left open where proteins sit
      var spots = [], nx = low ? 46 : 64, nz = low ? 5 : 8;
      for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) {
        var px = -11.5 + 23 * i / (nx - 1) + (j % 2) * 0.17, pz = -2.4 + 3.4 * j / (nz - 1);
        if ([[X.c1, 1.9], [X.c2, 0.95], [X.c3, 1.35], [X.c4, 1.3], [X.v, 1.05]].some(function (c) { return Math.abs(px - c[0]) < c[1] && pz > -1.5; })) continue;
        spots.push([px, pz]);
      }
      var heads = new T.InstancedMesh(new T.SphereGeometry(0.17, 12, 9), api.mat(0x5fa9c9, { roughness: 0.5 }), spots.length * 2);
      var tails = new T.InstancedMesh(new T.CylinderGeometry(0.045, 0.045, 0.8, 6), api.mat(0xd9b679, { roughness: 0.7 }), spots.length * 4), M = new T.Matrix4();
      spots.forEach(function (p, q) {
        [1, -1].forEach(function (s, h) {
          heads.setMatrixAt(q * 2 + h, M.makeTranslation(p[0], s * 1, p[1]));
          tails.setMatrixAt(q * 4 + h * 2, M.makeTranslation(p[0] - 0.07, s * 0.46, p[1])); tails.setMatrixAt(q * 4 + h * 2 + 1, M.makeTranslation(p[0] + 0.07, s * 0.46, p[1]));
        });
      });
      root.add(heads, tails);
      // --- cofactors drawn inside the see-through proteins
      function fes(p, x, y) { [[-1, -1, 1], [1, 1, 1], [1, -1, -1], [-1, 1, -1]].forEach(function (c, i) { [0, 1].forEach(function (k) { var m = new T.Mesh(new T.SphereGeometry(0.085, 10, 8), api.mat(k ? 0xf2c530 : 0xb5532a)); var s = k ? -0.09 : 0.09; m.position.set(x + c[0] * s, y + c[1] * s, 0.1 + c[2] * s); p.add(m); }); }); }
      function heme(p, x, y) { var g = new T.Group(), d = new T.Mesh(new T.TorusGeometry(0.19, 0.055, 8, 20), api.mat(0xc62f2f)), f = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), api.mat(0xf08a3a)); g.add(d, f); g.position.set(x, y, 0.1); p.add(g); }
      function dot(p, x, y, col, r) { var m = new T.Mesh(new T.SphereGeometry(r || 0.16, 14, 10), api.mat(col)); m.position.set(x, y, 0.1); p.add(m); return m; }
      var c1 = grp(); blob(c1, X.c1 - 0.1, 0, -0.3, 2, 1.25, 1.15, 0x4f8fd9, 1); blob(c1, X.c1 - 1.1, -2, -0.3, 0.85, 1.7, 0.95, 0x6aa5e6, 2);
      dot(c1, X.c1 - 1.15, -3, 0xf6e04a, 0.2); fes(c1, X.c1 - 1.1, -2.3); fes(c1, X.c1 - 1, -1.6); fes(c1, X.c1 - 0.75, -0.95);
      var c2 = grp(); blob(c2, X.c2, -0.1, -0.3, 0.8, 1.05, 0.9, 0xd98a3d, 3); blob(c2, X.c2, -1.75, -0.3, 1, 0.95, 0.95, 0xe6a262, 4);
      dot(c2, X.c2, -2.2, 0xf6e04a, 0.2); fes(c2, X.c2 + 0.05, -1.5); heme(c2, X.c2 + 0.1, -0.35);
      var c3 = grp(); blob(c3, X.c3, 0.1, -0.3, 1.25, 1.5, 1.1, 0x54b48a, 5); blob(c3, X.c3, -1.75, -0.3, 1.05, 0.85, 0.95, 0x79c9a5, 6);
      heme(c3, X.c3 - 0.2, -0.4); heme(c3, X.c3 - 0.1, 0.4); fes(c3, X.c3 + 0.2, 0.95); heme(c3, X.c3 + 0.6, 1.2);
      var c4 = grp(); blob(c4, X.c4, 0, -0.3, 1.2, 1.6, 1.1, 0xc4679f, 7); dot(c4, X.c4 - 0.35, 1.05, 0x3fa3c8); heme(c4, X.c4 - 0.1, 0.35); heme(c4, X.c4 + 0.25, -0.15); dot(c4, X.c4 + 0.5, -0.35, 0x3fa3c8);
      var q10 = grp(), qs = [0, 1, 2].map(function () { return dot(q10, 0, 0, 0xffc93d, 0.24); });
      var cyc = grp(), cb = blob(cyc, 0, 0, 0, 0.42, 0.42, 0.42, 0xe0574f, 8, 0.75); heme(cyc, 0, 0);
      // --- ATP synthase: the c-ring and stalk turn, the head stays
      var v = grp(), rotor = new T.Group(); v.position.set(X.v, 0, -0.2); v.add(rotor);
      for (var a = 0; a < 8; a++) { var c = new T.Mesh(new T.CapsuleGeometry ? new T.CapsuleGeometry(0.24, 1.5, 6, 12) : new T.CylinderGeometry(0.24, 0.24, 1.9, 12), api.phys(a % 2 ? 0x8f7be0 : 0x7460cc)); c.position.set(Math.cos(a * Math.PI / 4) * 0.62, 0, Math.sin(a * Math.PI / 4) * 0.62); rotor.add(c); }
      var stalk = new T.Mesh(new T.CylinderGeometry(0.17, 0.24, 2.6, 16), api.phys(0xe9d56b)); stalk.position.y = -2.1; rotor.add(stalk);
      var cam = new T.Mesh(new T.SphereGeometry(0.24, 14, 10), api.phys(0xe9d56b)); cam.position.set(0.2, -2.9, 0); rotor.add(cam);
      var headG = new T.Group(); v.add(headG); var lobes = [];
      for (a = 0; a < 6; a++) { var lb = blob(headG, Math.cos(a * Math.PI / 3) * 0.85, -3.3, Math.sin(a * Math.PI / 3) * 0.85, 0.62, 0.85, 0.62, a % 2 ? 0x46b0a5 : 0xe08b62, 20 + a, 0.7); lobes.push(lb); }
      var stat = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(1.05, 0.7), V(1.35, -0.8), V(1.6, -2.4), V(1.2, -3.9)]), 30, 0.12, 10), api.phys(0x9fb2b8)); v.add(stat); blob(v, 1.05, 0.1, 0, 0.4, 0.95, 0.5, 0x9fb2b8, 31, 0.8);
      var ucp = grp(); blob(ucp, 11.2, 0, 0.2, 0.55, 1.2, 0.6, 0xe06a4a, 33, 0.7);
      [c1, c2, c3, c4, v].forEach(function (g) { api.shadow(g, false, true); });
      api.shadow(rotor, true, true);

      // --- moving particles
      function paths(list, col, r, per) {
        var cs = list.map(function (p) { return new T.CatmullRomCurve3(p.map(function (q) { return V(q[0], q[1], q[2] == null ? 0.35 : q[2]); })); });
        var im = new T.InstancedMesh(new T.SphereGeometry(r, 12, 9), api.mat(col, { roughness: 0.35 }), cs.length * per), pt = V(0, 0); im.frustumCulled = false; root.add(im);
        return { m: im, step: function (t, sp) { cs.forEach(function (c, i) { for (var k = 0; k < per; k++) { c.getPoint((t * sp + k / per + i * 0.13) % 1, pt); im.setMatrixAt(i * per + k, M.makeTranslation(pt.x, pt.y, pt.z)); } }); im.instanceMatrix.needsUpdate = true; } };
      }
      var elec = paths([
        [[X.c1 - 1.15, -3], [X.c1 - 1.1, -2.3], [X.c1 - 1, -1.6], [X.c1 - 0.75, -0.95], [X.c1 + 0.9, -0.4]],
        [[X.c2, -2.2], [X.c2 + 0.05, -1.5], [X.c2 + 0.1, -0.35], [X.c2 + 0.7, -0.3]],
        [[X.c3 - 1, -0.3], [X.c3 - 0.2, -0.3], [X.c3 + 0.2, 0.95], [X.c3 + 0.6, 1.3]],
        [[X.c4 - 0.9, 1.4], [X.c4 - 0.35, 1.05], [X.c4 - 0.1, 0.35], [X.c4 + 0.5, -0.35]]], 0xffe14a, 0.085, low ? 3 : 4);
      var pump = [[X.c1 - 0.3], [X.c1 + 0.5], [X.c1 + 1.2], [X.c3 - 0.5], [X.c3 + 0.4], [X.c4 - 0.5], [X.c4 + 0.6]].map(function (p, i) { return [[p[0], -2.2, 0.9], [p[0], -0.8, 0.8], [p[0], 0.8, 0.8], [p[0] + 0.3, 2.4 + (i % 3) * 0.3, 0.9]]; });
      var prot = paths(pump, 0xe84a40, 0.1, low ? 2 : 3);
      var back = paths([[[X.v - 1.6, 2.6], [X.v - 0.8, 1.6, 0.9], [X.v - 0.5, 0, 0.95], [X.v - 0.9, -1.4, 0.9], [X.v - 1.6, -2.4]]], 0xe84a40, 0.1, 7);
      var leak = paths([[[11, 2.4], [11.2, 1, 0.8], [11.2, -1, 0.8], [11.4, -2.6]]], 0xff9a5a, 0.1, 5);
      var atp = paths([[[X.v - 0.5, -4, 0.9], [X.v - 1.4, -4.7, 0.9], [X.v - 2.6, -5]]], 0x5fe0b0, 0.17, 3);
      var ros = paths([[[X.c1 - 0.9, -1.5, 0.8], [X.c1 - 2, -2.6, 0.9], [X.c1 - 2.6, -4, 0.6]], [[X.c3, 0.6, 0.9], [X.c3 - 0.8, 2, 1], [X.c3 - 0.6, 3.2, 0.6]]], 0xff5fae, 0.13, 3);

      var L = [], lab = function (when, txt, p, part, cls) { var l = api.label(txt, V(p[0], p[1], p[2] || 0.6), { part: part, cls: cls }); L.push([when, l, txt]); };
      var cv = api.renderer.domElement.parentNode, tall = ((cv && cv.clientWidth) || window.innerWidth) < ((cv && cv.clientHeight) || 480) * 0.95; var snug = !tall && ((cv && cv.clientWidth) || window.innerWidth) < 760; if (cv) { cv.classList.toggle('tall', tall); cv.classList.toggle('snug', snug); }
      lab([0, 1, 8], 'Kompleks I', [X.c1, 1.75], c1, 'mol'); lab([0, 2], 'Kompleks II', [X.c2, 1.65], c2, 'mol'); lab([0, 4], 'Kompleks III', [X.c3, 2.1], c3, 'mol'); lab([0, 6], 'Kompleks IV', [X.c4, 2.1], c4, 'mol'); lab([0, 7], 'ATP sentaz', [X.v, 1.6], v, 'mol');
      lab([1], 'NADH → NAD⁺', [X.c1 - 1.2, -4]); lab([1], 'B2 (FMN)', [X.c1 - 2.6, -3], c1.children[2], 'good'); lab([1], 'Demir-kükürt', [X.c1 - 2.6, -1.8], c1, 'good'); lab([1, 4, 6], 'H⁺ dışarı', [X.c1 + 1.4, 2.5], prot.m); lab([4, 6], 'H⁺ dışarı', [X.c3 + 2, 3], prot.m);
      lab([2], 'FADH₂ → FAD', [X.c2, -3.1]); lab([2], 'B2 (FAD)', [X.c2 - 1.7, -2.2], c2.children[2], 'good'); lab([2], 'Demir-kükürt', [X.c2 + 1.9, -1.5], c2, 'good');
      lab([0, 3], 'CoQ10', [(X.c2 + X.c3) / 2, -0.1, 0.8], q10, 'good'); lab([3], 'Kompleks I ve II’den', [X.c2 - 1.6, 1.6], c1); lab([3], 'Kompleks III’e', [X.c3, 2.1], c3);
      lab([4], 'Hem', [X.c3 - 1.6, 0.4], c3, 'good'); lab([4], 'Demir-kükürt', [X.c3 + 1.9, 1], c3, 'good');
      lab([0, 5], 'Sitokrom c', [(X.c3 + X.c4) / 2, 2.7], cyc, 'good'); lab([5], 'Kompleks III', [X.c3, -2.9], c3); lab([5], 'Kompleks IV', [X.c4, -2], c4);
      lab([6], 'Bakır', [X.c4 - 1.6, 1.1], c4, 'good'); lab([6], 'O₂ + 4H⁺ → 2H₂O', [X.c4 + 0.4, -2.1], c4); lab([6], '⊣ CO, siyanür', [X.c4 + 2.1, -0.3], c4, 'warn');
      lab([7], 'Dönen halka', [X.v + 1.9, 0.6], rotor); lab([7], 'H⁺ geri akar', [X.v - 2.3, 2.4], back.m); lab([0, 7], 'ATP', [X.v - 2.7, -4.5], atp.m, 'good'); lab([7], 'ADP + fosfat + Mg', [X.v + 2.1, -4.4], headG);
      lab([8], 'UCP1: ısı', [tall ? 9 : 11.2, tall ? 3 : 1.8], ucp, 'warn'); lab([8], 'Süperoksit', [X.c1 - (tall ? -0.6 : snug ? 0.4 : 1.6), -4.4], ros.m, 'warn'); lab([8], 'Süperoksit', [X.c3 - 0.6, 3.6], ros.m, 'warn');
      lab([0], 'Zarlar arası boşluk', tall ? [-5, 6.5] : [-9.4, 3.6], null, 'small'); lab([0], 'Matriks', tall ? [-5, -6] : [-10, -4.6], null, 'small');
      api.part('Zar', [heads, tails]); api.part('Protonlar', [prot.m, back.m]);
      ucp.visible = false;

      var view = { 0: [0, -0.4, 23.5, 9], 1: [X.c1 - 0.3, -0.7, 6.8, 7.2], 2: [X.c2, -0.8, 5.6, 5.2], 3: [-3, 0.2, 7.6, 4.4], 4: [X.c3 + 0.3, 0.3, 5.6, 6.4], 5: [1.4, 0, 7.4, 6], 6: [X.c4 + 0.3, 0.3, 6, 6], 7: [X.v - 0.2, -1.2, 6.8, 8], 8: [1.6, -0.4, 23.5, 9] }, cur = 0;
      function frame(sec) { var w = view[cur], el = api.renderer.domElement.parentNode, asp = (el.clientWidth || 4) / (el.clientHeight || 3), k = Math.tan(22.5 * Math.PI / 180), d = Math.max(w[3] / 2 / k, w[2] * (tall && w[2] < 10 ? 1.3 : 1) / 2 / k / asp) + 1.2; api.moveCamera([w[0], w[1] + d * 0.1, d], [w[0], w[1], 0], sec); }
      var first = true;
      api.onFrame(function (t) {
        if (first) { first = false; frame(0); }
        elec.step(t, 0.35); prot.step(t, 0.28); back.step(t, 0.25); leak.step(t, 0.3); atp.step(t, 0.18); ros.step(t, 0.22);
        rotor.rotation.y = -t * 1.6;
        lobes.forEach(function (l, i) { l.scale.x = l.scale.z = 0.62 + 0.05 * Math.sin(t * 1.6 + i * Math.PI / 3 * 2); });
        qs.forEach(function (m, i) { var u = (t * 0.16 + i / 3) % 1; m.position.set((i === 1 ? X.c2 + 0.9 : X.c1 + 2) + u * (X.c3 - 1.3 - (i === 1 ? X.c2 + 0.9 : X.c1 + 2)), 0.15 * Math.sin(t * 2 + i), 1.15); });
        var u = 0.5 - 0.5 * Math.cos(t * 0.8); cyc.position.set(X.c3 + 0.7 + u * (X.c4 - X.c3 - 1.3), 1.85 + 0.1 * Math.sin(t * 2), 0.3);
      });
      function setState(id) {
        cur = id === 'all' ? 0 : +id.slice(1);
        L.forEach(function (x) { x[1].show(x[0].indexOf(cur) >= 0); if (tall || snug) x[1].setText((cur === 0 || cur === 8) ? x[2].replace('Kompleks ', '').replace('ATP sentaz', 'V').replace('Sitokrom c', 'Sit c') : x[2]); });
        ucp.visible = leak.m.visible = ros.m.visible = cur === 8;
        frame(1.1);
      }
      setState('all');
      return { setState: setState, home: function () { frame(0.8); } };
    }
  };
})();
