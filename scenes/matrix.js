/* Scene: matrix — Functional Medicine Matrix as a 3D infographic: a smooth stylised person on a glass pedestal,
   seven jewel-like glass orbs (each holding a 3D icon) orbiting around them, glowing connections with travelling
   pulses, and a base ring of lifestyle factors feeding light into the centre. */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  var NODES = [
    { id: "assimilation", name: "Özümseme", color: 0x5fbf8a, icon: "gut", info: "Sindirim, emilim ve mikrobiyom: besinleri vücuda nasıl aldığımız. Bağırsaktaki bir sorun enerji, bağışıklık ve iletişim düğümlerini de etkiler." },
    { id: "defense", name: "Savunma ve Onarım", color: 0xe8735a, icon: "shield", info: "Bağışıklık sistemi, iltihap (inflamasyon) ve enfeksiyonlar. Süregen iltihap, matristeki neredeyse tüm düğümlere yayılan ortak bir yangındır." },
    { id: "energy", name: "Enerji", color: 0xf2b632, icon: "bolt", info: "Mitokondrilerde enerji (ATP) üretimi ve oksidatif stres. Enerji düşerse hücrelerin onarım, detoks ve iletişim kapasitesi de düşer." },
    { id: "biotransformation", name: "Biyotransformasyon ve Atılım", color: 0x9b7fd1, icon: "drop", info: "Karaciğer, böbrek ve bağırsak üzerinden toksinlerin ve hormonların dönüştürülüp atılması. Bu yük artarsa enerji ve savunma düğümleri zorlanır." },
    { id: "transport", name: "Taşıma", color: 0xd9455f, icon: "heart", info: "Kalp-damar ve lenf sistemi: oksijen, besin ve hormonların taşınması. Damar sağlığı bütün düğümlere ulaşımı belirler." },
    { id: "communication", name: "İletişim", color: 0x4aa3df, icon: "neuron", info: "Hormonlar, nörotransmitterler ve bağışıklık habercileri. Tiroid, kortizol, insülin ve cinsiyet hormonları bu düğümde birbirini etkiler." },
    { id: "structural", name: "Yapısal Bütünlük", color: 0xa9b6c4, icon: "bone", info: "Hücre zarlarından kaslara ve iskelete kadar vücudun yapısı. Hücre zarının sağlığı, hormon ve besin sinyallerinin doğru alınmasını sağlar." }
  ];
  var LIFE = [
    { name: "Uyku", color: 0x7d8cf0, icon: "moon" }, { name: "Hareket", color: 0x4fbf9f, icon: "dumbbell" },
    { name: "Beslenme", color: 0x8bc34a, icon: "apple" }, { name: "Stres", color: 0xe07a5f, icon: "spring" },
    { name: "İlişkiler", color: 0xf2a7c3, icon: "rings" }
  ];

  function merge(T, list) {
    var pos = [], nor = [], idx = [], off = 0;
    list.forEach(function (g) {
      if (g.index === null && !g.attributes.normal) g.computeVertexNormals();
      var p = g.attributes.position.array, n = g.attributes.normal.array, cnt = g.attributes.position.count;
      for (var i = 0; i < p.length; i++) { pos.push(p[i]); nor.push(n[i]); }
      if (g.index) { var ix = g.index.array; for (i = 0; i < ix.length; i++) idx.push(ix[i] + off); }
      else for (i = 0; i < cnt; i++) idx.push(i + off);
      off += cnt; g.dispose();
    });
    var m = new T.BufferGeometry();
    m.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    m.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    m.setIndex(idx); m.computeBoundingSphere(); return m;
  }
  function taperTube(T, pts, seg, rad, r0, r1) {
    var curve = new T.CatmullRomCurve3(pts);
    var g = new T.TubeGeometry(curve, seg, 1, rad, false), p = g.attributes.position, P = new T.Vector3();
    for (var i = 0; i <= seg; i++) {
      var u = i / seg, r = r0 + (r1 - r0) * u; curve.getPointAt(u, P);
      // gentle muscle swell in the middle of the limb
      r *= 1 + 0.12 * Math.sin(u * Math.PI);
      for (var j = 0; j <= rad; j++) { var k = i * (rad + 1) + j; p.setXYZ(k, P.x + (p.getX(k) - P.x) * r, P.y + (p.getY(k) - P.y) * r, P.z + (p.getZ(k) - P.z) * r); }
    }
    return g;
  }
  function glowTex(T) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c);
  }

  // ---------- small 3D icons ----------
  function extrude(T, shape, depth, bevel) {
    var g = new T.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 18 });
    g.center(); return g;
  }
  function icon(T, kind) {
    var g, S, list;
    switch (kind) {
      case "gut": return new T.TorusKnotGeometry(0.14, 0.042, 110, 12, 2, 5);
      case "shield":
        S = new T.Shape(); S.moveTo(0, 0.22); S.quadraticCurveTo(0.1, 0.17, 0.19, 0.18); S.quadraticCurveTo(0.2, -0.08, 0, -0.24);
        S.quadraticCurveTo(-0.2, -0.08, -0.19, 0.18); S.quadraticCurveTo(-0.1, 0.17, 0, 0.22);
        return extrude(T, S, 0.05, 0.03);
      case "bolt":
        S = new T.Shape(); [[0.05, 0.25], [-0.13, -0.02], [-0.01, -0.02], [-0.06, -0.25], [0.14, 0.05], [0.02, 0.05], [0.05, 0.25]].forEach(function (p, i) { if (i) S.lineTo(p[0], p[1]); else S.moveTo(p[0], p[1]); });
        return extrude(T, S, 0.05, 0.02);
      case "drop":
        var prof = []; for (var i = 0; i <= 32; i++) { var tt0 = Math.PI * (1 - i / 32); prof.push(new T.Vector2(0.15 * Math.sin(tt0) * Math.pow(Math.sin(tt0 / 2), 1.2) + 0.0001, 0.19 * Math.cos(tt0))); }
        g = new T.LatheGeometry(prof, 32); g.center();
        var ring = new T.TorusGeometry(0.2, 0.014, 8, 48); ring.rotateX(1.2);
        return merge(T, [g.toNonIndexed(), ring.toNonIndexed()]);
      case "heart":
        S = new T.Shape(); S.moveTo(0, -0.2); S.bezierCurveTo(-0.08, -0.12, -0.24, -0.02, -0.2, 0.1); S.bezierCurveTo(-0.16, 0.22, -0.03, 0.2, 0, 0.1);
        S.bezierCurveTo(0.03, 0.2, 0.16, 0.22, 0.2, 0.1); S.bezierCurveTo(0.24, -0.02, 0.08, -0.12, 0, -0.2);
        return extrude(T, S, 0.07, 0.035);
      case "neuron":
        list = [new T.SphereGeometry(0.075, 18, 14).toNonIndexed()];
        for (i = 0; i < 6; i++) {
          var th = i / 6 * 6.283, ph = (i % 2 ? 0.5 : -0.4);
          var d = new T.Vector3(Math.cos(th) * Math.cos(ph), Math.sin(ph), Math.sin(th) * Math.cos(ph));
          var tip = d.clone().multiplyScalar(0.21);
          list.push(taperTube(T, [d.clone().multiplyScalar(0.05), d.clone().multiplyScalar(0.13).add(new T.Vector3(0, 0.02, 0)), tip], 8, 6, 0.028, 0.008).toNonIndexed());
          var bulb = new T.SphereGeometry(0.022, 8, 6); bulb.translate(tip.x, tip.y, tip.z); list.push(bulb.toNonIndexed());
        }
        return merge(T, list);
      case "bone":
        var shaft = new T.CylinderGeometry(0.035, 0.035, 0.3, 14); list = [shaft.toNonIndexed()];
        [[-0.04, 0.16], [0.04, 0.16], [-0.04, -0.16], [0.04, -0.16]].forEach(function (p) { var s = new T.SphereGeometry(0.058, 14, 10); s.translate(p[0], p[1], 0); list.push(s.toNonIndexed()); });
        g = merge(T, list); g.rotateZ(0.7); return g;
      case "moon":
        S = new T.Shape();
        var R1 = 0.2, R2 = 0.17, c2 = new T.Vector2(0.1, 0.06), d2 = c2.length(), phi = Math.atan2(c2.y, c2.x);
        var aa = (R1 * R1 - R2 * R2 + d2 * d2) / (2 * d2), al = Math.acos(aa / R1), N = 28, pts = [];
        for (i = 0; i <= N; i++) { var t = phi + al + (Math.PI * 2 - 2 * al) * i / N; pts.push(new T.Vector2(Math.cos(t) * R1, Math.sin(t) * R1)); }
        var g1 = Math.atan2(pts[N].y - c2.y, pts[N].x - c2.x), g2 = Math.atan2(pts[0].y - c2.y, pts[0].x - c2.x);
        var sweep = g2 - g1; while (sweep > 0) sweep -= Math.PI * 2; // clockwise round the side facing the centre
        if (Math.abs(sweep) > Math.PI * 1.2 || Math.abs(sweep) < 0.1) sweep += Math.PI * 2;
        for (i = 1; i < N; i++) { var gg = g1 + sweep * i / N; pts.push(new T.Vector2(c2.x + Math.cos(gg) * R2, c2.y + Math.sin(gg) * R2)); }
        S.setFromPoints(pts);
        return extrude(T, S, 0.05, 0.02);
      case "dumbbell":
        list = [new T.CylinderGeometry(0.022, 0.022, 0.36, 12).toNonIndexed()];
        [-0.15, -0.11, 0.11, 0.15].forEach(function (y, k) { var w = new T.CylinderGeometry(k % 3 ? 0.07 : 0.09, k % 3 ? 0.07 : 0.09, 0.035, 22); w.translate(0, y, 0); list.push(w.toNonIndexed()); });
        g = merge(T, list); g.rotateZ(Math.PI / 2); return g;
      case "apple":
        var ap = [[0.0, -0.15], [0.09, -0.16], [0.16, -0.08], [0.17, 0.04], [0.12, 0.13], [0.04, 0.12], [0.0, 0.08]].map(function (p) { return new T.Vector2(p[0], p[1]); });
        g = new T.LatheGeometry(new T.SplineCurve(ap).getPoints(24), 28).toNonIndexed();
        var stem = new T.CylinderGeometry(0.01, 0.014, 0.08, 6); stem.translate(0.01, 0.15, 0);
        var lf = new T.SphereGeometry(0.05, 10, 6); lf.scale(1, 0.25, 0.5); lf.rotateZ(0.5); lf.translate(0.06, 0.17, 0);
        return merge(T, [g, stem.toNonIndexed(), lf.toNonIndexed()]);
      case "spring":
        var sp = []; for (i = 0; i <= 80; i++) { var tt = i / 80 * Math.PI * 2 * 4.5; sp.push(new T.Vector3(Math.cos(tt) * 0.11, -0.16 + i / 80 * 0.32, Math.sin(tt) * 0.11)); }
        return new T.TubeGeometry(new T.CatmullRomCurve3(sp), 160, 0.022, 8, false);
      case "rings":
        var r1 = new T.TorusGeometry(0.11, 0.03, 12, 40); r1.translate(-0.07, 0, 0);
        var r2 = new T.TorusGeometry(0.11, 0.03, 12, 40); r2.rotateX(Math.PI / 2); r2.translate(0.07, 0, 0);
        return merge(T, [r1.toNonIndexed(), r2.toNonIndexed()]);
    }
    return new T.SphereGeometry(0.15, 16, 12);
  }

  FM_SCENES.matrix = {
    title: "Fonksiyonel Tıp Matrisi",
    states: [{ id: "overview", label: "Genel bakış", info: "Ortada kişi ve hikayesi, çevresinde yedi temel fizyolojik süreç, tabanda ise yaşam tarzı faktörleri yer alır. Tüm düğümler birbirine bağlıdır: birindeki dengesizlik diğerlerine yayılır." }]
      .concat(NODES.map(function (n) { return { id: n.id, label: n.name, info: n.info }; })),
    camera: { pos: [0, 4.4, 12.6], target: [0, 0.25, 0] },
    bloom: { strength: 0.55, radius: 0.45, threshold: 0.88 },
    bg: ['#1b4658', '#050f17'],

    build: function (api) {
      var T = api.THREE, root = api.root, low = api.low, R = 3.45, Y = 0.75, BASE_Y = -1.75;
      var V3 = function (x, y, z) { return new T.Vector3(x, y, z); };
      var glow = glowTex(T), time = { value: 0 };

      /* ======================= PERSON ======================= */
      var person = new T.Group(); person.position.y = -1.62; person.scale.setScalar(1.22); root.add(person);
      var parts = [];
      var head = new T.SphereGeometry(0.235, 40, 30); head.scale(0.9, 1.1, 0.98); head.translate(0, 2.27, 0.01); parts.push(head);
      var neck = new T.CylinderGeometry(0.075, 0.09, 0.22, 20); neck.translate(0, 1.98, 0); parts.push(neck);
      var tp = [[0.001, 0.94], [0.2, 0.96], [0.255, 1.08], [0.235, 1.26], [0.215, 1.38], [0.26, 1.6], [0.31, 1.78], [0.27, 1.88], [0.13, 1.95], [0.001, 1.97]].map(function (p) { return new T.Vector2(p[0], p[1]); });
      var torso = new T.LatheGeometry(new T.SplineCurve(tp).getPoints(40), 40); torso.scale(1, 1, 0.62); parts.push(torso);
      [-1, 1].forEach(function (s) {
        var sh = new T.SphereGeometry(0.105, 20, 16); sh.translate(s * 0.3, 1.82, 0); parts.push(sh);
        parts.push(taperTube(T, [V3(s * 0.31, 1.83, 0), V3(s * 0.4, 1.4, 0.02), V3(s * 0.43, 1.1, 0.09), V3(s * 0.45, 0.9, 0.12)], 40, 14, 0.085, 0.045));
        var hand = new T.SphereGeometry(0.06, 16, 12); hand.scale(0.75, 1.35, 0.55); hand.translate(s * 0.455, 0.82, 0.13); parts.push(hand);
        parts.push(taperTube(T, [V3(s * 0.13, 1.02, 0), V3(s * 0.15, 0.55, 0.03), V3(s * 0.15, 0.08, -0.01)], 40, 16, 0.12, 0.055));
        var foot = new T.SphereGeometry(0.07, 16, 12); foot.scale(0.85, 0.55, 1.9); foot.translate(s * 0.15, 0.04, 0.07); parts.push(foot);
      });
      var hip = new T.SphereGeometry(0.25, 28, 20); hip.scale(1.02, 0.55, 0.68); hip.translate(0, 1.0, 0); parts.push(hip);
      var bodyGeo = merge(T, parts.map(function (g) { return g.index ? g.toNonIndexed() : g; }));
      var skin = api.phys(0x6c90a8, { roughness: 0.36, clearcoat: 0.8, clearcoatRoughness: 0.2, sheen: 0.35, sheenColor: new T.Color(0x9fdcff), sheenRoughness: 0.5, iridescence: 0.2, envMapIntensity: 0.7 });
      var body = new T.Mesh(bodyGeo, skin); person.add(body); api.shadow(body, true, false);
      // holographic fresnel rim on the same surface
      var rimMat = new T.ShaderMaterial({
        uniforms: { c: { value: new T.Color(0x8fe3ff) }, k: { value: 0.9 } },
        vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'uniform vec3 c; uniform float k; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6); gl_FragColor = vec4(c * f * k, 1.0); }',
        transparent: true, blending: T.AdditiveBlending, depthWrite: false
      });
      person.add(new T.Mesh(bodyGeo, rimMat));
      // heart light inside the chest
      var core = new T.Sprite(new T.SpriteMaterial({ map: glow, color: 0xffd9c2, transparent: true, opacity: 0.55, depthWrite: false, blending: T.AdditiveBlending }));
      core.scale.set(0.55, 0.55, 1); core.position.set(0, 1.62, 0.15); person.add(core);
      // pedestal
      var ped = new T.Mesh(new T.CylinderGeometry(0.85, 0.95, 0.16, 64), api.phys(0x15303e, { roughness: 0.3, metalness: 0.5, clearcoat: 0.7, envMapIntensity: 0.35 }));
      ped.position.y = -0.08; person.add(ped); api.shadow(ped, false, true);
      var pedRingMat = new T.MeshBasicMaterial({ color: 0xffe2cf, transparent: true, opacity: 0.8 });
      var pedRing = new T.Mesh(new T.TorusGeometry(0.88, 0.018, 8, 96), pedRingMat); pedRing.rotation.x = Math.PI / 2; pedRing.position.y = 0.005; person.add(pedRing);
      var aura = new T.Sprite(new T.SpriteMaterial({ map: glow, color: 0xbfe8ff, transparent: true, opacity: 0.22, depthWrite: false, blending: T.AdditiveBlending }));
      aura.scale.set(3.2, 3.6, 1); aura.position.y = 1.2; person.add(aura);
      var allLabels = [api.label("Kişi ve hikayesi", [0, -1.0, 1.25], { cls: "big", part: [body] })];

      /* ======================= NODE RING ======================= */
      var ring = new T.Group(); root.add(ring);
      var orbitMat = new T.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.35, depthWrite: false });
      var orbit = new T.Mesh(new T.TorusGeometry(R, 0.014, 6, 200), orbitMat); orbit.rotation.x = Math.PI / 2; orbit.position.y = Y; ring.add(orbit);
      var dotsN = 84, dots = new T.InstancedMesh(new T.SphereGeometry(0.022, 6, 4), new T.MeshBasicMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.5 }), dotsN);
      var dm = new T.Object3D();
      for (var i = 0; i < dotsN; i++) { var a = i / dotsN * 6.283; dm.position.set(Math.sin(a) * (R + 0.18), Y, Math.cos(a) * (R + 0.18)); dm.updateMatrix(); dots.setMatrixAt(i, dm.matrix); }
      ring.add(dots);
      var orbGeo = new T.SphereGeometry(0.5, low ? 32 : 56, low ? 24 : 40);
      var bezelGeo = new T.TorusGeometry(0.53, 0.032, 14, 96), prongGeo = new T.TorusGeometry(0.53, 0.014, 8, 96, Math.PI);
      var gold = api.phys(0xe3c27a, { metalness: 1, roughness: 0.22, clearcoat: 0.6 });
      NODES.forEach(function (n, k) {
        var a = (k + 0.5) / NODES.length * Math.PI * 2;
        n.angle = a; n.pos = V3(Math.sin(a) * R, Y, Math.cos(a) * R);
        n.g = new T.Group(); n.g.position.copy(n.pos); n.g.rotation.y = a; ring.add(n.g);
        var c = new T.Color(n.color);
        n.orbMat = low ? api.phys(c.clone().lerp(new T.Color(0xffffff), 0.6), { roughness: 0.08, transparent: true, opacity: 0.38, clearcoat: 1, depthWrite: false })
          : api.phys(c.clone().lerp(new T.Color(0xffffff), 0.6), { roughness: 0.04, transmission: 1, thickness: 0.35, ior: 1.15, clearcoat: 1, clearcoatRoughness: 0.05, attenuationColor: c, attenuationDistance: 2.2, specularIntensity: 1 });
        var orb = new T.Mesh(orbGeo, n.orbMat); n.g.add(orb);
        var bez = new T.Mesh(bezelGeo, gold); n.g.add(bez);
        var pr = new T.Mesh(prongGeo, gold); pr.rotation.y = Math.PI / 2; n.g.add(pr);
        n.meshes = [orb, bez, pr];
        n.iconMat = api.phys(n.color, { roughness: 0.3, clearcoat: 1, emissive: n.color, emissiveIntensity: 0.55 });
        n.icon = new T.Mesh(icon(T, n.icon), n.iconMat); n.icon.scale.setScalar(1.45); n.g.add(n.icon);
        n.haloMat = new T.SpriteMaterial({ map: glow, color: n.color, transparent: true, opacity: 0.35, depthWrite: false, blending: T.AdditiveBlending });
        n.halo = new T.Sprite(n.haloMat); n.halo.scale.set(2.2, 2.2, 1); n.g.add(n.halo);
        n.anchor = new T.Object3D(); n.anchor.position.set(0, 0.88, 0); n.g.add(n.anchor);
        n.meshes.push(n.icon);
        n.label = api.label(n.name, n.anchor, { part: n.meshes }); allLabels.push(n.label);
        n.sc = { s: 1 };
      });

      /* ---- connections ---- */
      var edges = [], edgeMeshes = [];
      function addEdge(a, b, pa, pb, color, lift, r) {
        var mid = pa.clone().add(pb).multiplyScalar(0.5); mid.y += lift;
        var curve = new T.QuadraticBezierCurve3(pa.clone(), mid, pb.clone());
        var m = new T.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.3, depthWrite: false, blending: T.AdditiveBlending });
        var em = new T.Mesh(new T.TubeGeometry(curve, 40, r, 6, false), m); ring.add(em); edgeMeshes.push(em);
        edges.push({ a: a, b: b, curve: curve, mat: m, on: 1, color: new T.Color(color) });
      }
      for (i = 0; i < NODES.length; i++)
        for (var j = i + 1; j < NODES.length; j++) {
          var steps = Math.min(j - i, NODES.length - (j - i));
          var cc = new T.Color(NODES[i].color).lerp(new T.Color(NODES[j].color), 0.5);
          addEdge(i, j, NODES[i].pos, NODES[j].pos, cc, steps === 1 ? 0.15 : steps === 2 ? 0.55 : 0.95, 0.013);
        }
      var centre = V3(0, Y + 0.25, 0);
      NODES.forEach(function (n, k) { addEdge(k, -1, n.pos, centre, n.color, 0.4, 0.02); });

      var PPE = low ? 2 : 4, NPu = edges.length * PPE;
      var puPos = new Float32Array(NPu * 3), puCol = new Float32Array(NPu * 3), puGeo = new T.BufferGeometry();
      puGeo.setAttribute('position', new T.BufferAttribute(puPos, 3)); puGeo.setAttribute('color', new T.BufferAttribute(puCol, 3));
      var pulses = new T.Points(puGeo, new T.PointsMaterial({ size: 0.26, map: glow, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
      pulses.frustumCulled = false; ring.add(pulses);
      var pulseData = [];
      for (var p = 0; p < NPu; p++) pulseData.push({ e: edges[Math.floor(p / PPE)], off: (p % PPE) / PPE + Math.random() * 0.2, speed: api.rand(0.18, 0.3), dir: p % 2 ? 1 : -1 });

      /* ======================= LIFESTYLE BASE ======================= */
      var base = new T.Group(); base.position.y = BASE_Y; root.add(base);
      var platter = new T.Mesh(new T.CylinderGeometry(5.5, 5.65, 0.18, 128), api.phys(0x0a1a26, { roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.35, metalness: 0.5, envMapIntensity: 0.25 }));
      platter.position.y = -0.12; base.add(platter); api.shadow(platter, false, true);
      [[5.45, 0.03], [4.35, 0.018], [1.25, 0.018]].forEach(function (rr) {
        var t = new T.Mesh(new T.TorusGeometry(rr[0], rr[1], 10, 180), gold); t.rotation.x = Math.PI / 2; t.position.y = -0.02; base.add(t);
      });
      var band = new T.Mesh(new T.RingGeometry(4.35, 5.45, 128, 1), new T.MeshBasicMaterial({ color: 0x9fe0d8, transparent: true, opacity: 0.06, depthWrite: false, side: T.DoubleSide }));
      band.rotation.x = -Math.PI / 2; band.position.y = -0.015; base.add(band);
      var lifeLabels = [], beams = [], lifeObjs = [];
      var stationGeo = new T.CylinderGeometry(0.42, 0.5, 0.18, 48);
      LIFE.forEach(function (L, k) {
        var a = k / LIFE.length * Math.PI * 2 + Math.PI / LIFE.length;
        var pos = V3(Math.sin(a) * 4.9, 0, Math.cos(a) * 4.9);
        var st = new T.Mesh(stationGeo, api.phys(0x18313f, { roughness: 0.35, metalness: 0.5, clearcoat: 0.6, envMapIntensity: 0.35 })); st.position.copy(pos).setY(0.07); base.add(st);
        var rm = new T.MeshBasicMaterial({ color: L.color, transparent: true, opacity: 0.9 });
        var sr = new T.Mesh(new T.TorusGeometry(0.46, 0.016, 8, 64), rm); sr.rotation.x = Math.PI / 2; sr.position.copy(pos).setY(0.17); base.add(sr);
        var im = api.phys(L.color, { roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.6, emissive: L.color, emissiveIntensity: 0.1 });
        var ic = new T.Mesh(icon(T, L.icon), im); ic.scale.setScalar(1.5); ic.position.copy(pos).setY(0.55); base.add(ic); api.shadow(ic, true, false);
        var sg = new T.Sprite(new T.SpriteMaterial({ map: glow, color: L.color, transparent: true, opacity: 0.3, depthWrite: false, blending: T.AdditiveBlending }));
        sg.material.opacity = 0.08; sg.scale.set(1.3, 1.3, 1); sg.position.copy(ic.position); base.add(sg);
        var ll = api.label(L.name, [pos.x * 1.0, BASE_Y + 1.05, pos.z * 1.0], { cls: "good", part: [st, sr, ic] });
        lifeLabels.push(ll); allLabels.push(ll); lifeObjs.push(st, sr, ic, sg);
        var curve = new T.CubicBezierCurve3(pos.clone().setY(0.2), V3(pos.x * 0.55, 0.15, pos.z * 0.55), V3(pos.x * 0.18, 0.3, pos.z * 0.18), V3(0, 0.45, 0));
        var bm = new T.MeshBasicMaterial({ color: L.color, transparent: true, opacity: 0.35, depthWrite: false, blending: T.AdditiveBlending });
        var beam = new T.Mesh(new T.TubeGeometry(curve, 48, 0.025, 6, false), bm); base.add(beam); lifeObjs.push(beam);
        beams.push({ curve: curve, mat: bm, color: new T.Color(L.color), icon: ic });
      });
      var SPB = low ? 4 : 8, NSe = LIFE.length * SPB;
      var sePos = new Float32Array(NSe * 3), seCol = new Float32Array(NSe * 3), seGeo = new T.BufferGeometry();
      seGeo.setAttribute('position', new T.BufferAttribute(sePos, 3)); seGeo.setAttribute('color', new T.BufferAttribute(seCol, 3));
      for (i = 0; i < NSe; i++) { var bc = beams[i % LIFE.length].color; seCol[i * 3] = bc.r; seCol[i * 3 + 1] = bc.g; seCol[i * 3 + 2] = bc.b; }
      var seeds = new T.Points(seGeo, new T.PointsMaterial({ size: 0.3, map: glow, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
      seeds.frustumCulled = false; base.add(seeds);

      /* show/hide: the web of connections and the lifestyle ring can hide the nodes behind them */
      api.part("Bağlantılar", edgeMeshes.concat([pulses]));
      api.part("Yaşam tarzı etkenleri", lifeObjs.concat([seeds]));

      /* ======================= ANIMATION ======================= */
      var spin = { on: !api.reduced, k: 0 }, v = new T.Vector3();
      api.onFrame(function (t, dt) {
        // hold the ring still while a label is focused, otherwise the zoomed node would drift out of frame
        var held = false;
        for (var q = 0; q < allLabels.length; q++) if (allLabels[q].el.classList.contains("on")) { held = true; break; }
        if (spin.on && !held) ring.rotation.y += dt * 0.1;
        person.rotation.y = Math.sin(t * 0.35) * 0.35;
        aura.material.opacity = 0.08 + Math.sin(t * 1.6) * 0.03;
        core.material.opacity = 0.3 + Math.sin(t * 3.2) * 0.1;
        rimMat.uniforms.k.value = 0.5 + Math.sin(t * 1.3) * 0.1;
        for (var p = 0; p < NPu; p++) {
          var d = pulseData[p], e = d.e, u = (d.off + t * d.speed) % 1;
          if (d.dir < 0) u = 1 - u;
          e.curve.getPoint(u, v);
          puPos[p * 3] = v.x; puPos[p * 3 + 1] = v.y; puPos[p * 3 + 2] = v.z;
          var f = e.on * Math.sin(u * Math.PI);
          puCol[p * 3] = e.color.r * f; puCol[p * 3 + 1] = e.color.g * f; puCol[p * 3 + 2] = e.color.b * f;
        }
        puGeo.attributes.position.needsUpdate = true; puGeo.attributes.color.needsUpdate = true;
        for (var s = 0; s < NSe; s++) {
          var b = beams[s % LIFE.length], u2 = (Math.floor(s / LIFE.length) / SPB + t * 0.16) % 1;
          b.curve.getPoint(u2, v); sePos[s * 3] = v.x; sePos[s * 3 + 1] = v.y; sePos[s * 3 + 2] = v.z;
        }
        seGeo.attributes.position.needsUpdate = true;
        beams.forEach(function (b, k) { b.icon.rotation.y = t * 0.6 + k; b.icon.position.y = 0.55 + Math.sin(t * 1.4 + k) * 0.05; });
        NODES.forEach(function (n, k) {
          n.icon.rotation.y = t * 0.7 + k; n.icon.rotation.x = Math.sin(t * 0.5 + k) * 0.25;
          n.g.position.y = n.pos.y + Math.sin(t * 1.1 + k * 0.9) * 0.06;
          n.g.scale.setScalar(n.sc.s);
          n.halo.scale.setScalar(2.2 * (1 + Math.sin(t * 2 + k) * 0.05));
        });
      });

      var first = true;
      function setState(id) {
        var idx = -1;
        NODES.forEach(function (n, k) { if (n.id === id) idx = k; });
        var over = idx < 0, d = first ? 0 : 0.8;
        spin.on = over && !api.reduced;
        NODES.forEach(function (n, k) {
          var sel = k === idx;
          api.tween(n.sc, "s", over ? 1 : sel ? 1.3 : 0.78, d);
          api.tween(n.iconMat, "emissiveIntensity", over ? 0.55 : sel ? 1.2 : 0.15, d);
          api.tween(n.haloMat, "opacity", over ? 0.35 : sel ? 0.7 : 0.08, d);
          n.label.el.classList.toggle("big", sel);
          n.label.show(over || sel);
        });
        edges.forEach(function (e) {
          var lit = e.a === idx || e.b === idx;
          api.tween(e.mat, "opacity", over ? 0.3 : (lit ? 0.85 : 0.04), d);
          api.tween(e, "on", over ? 1 : (lit ? 1.6 : 0), d);
        });
        beams.forEach(function (b) { api.tween(b.mat, "opacity", over ? 0.35 : 0.12, d); });
        lifeLabels.forEach(function (l) { l.show(over); });
        if (first) { first = false; return; }
        if (over) api.moveCamera([0, 4.4, 12.6], [0, 0.25, 0], 1.3);
        else {
          // rotate the ring so the chosen node faces the camera (+z), shortest way round
          var target = -NODES[idx].angle - 0.32, cur = ring.rotation.y;
          var dd = ((target - cur) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
          api.tween(ring.rotation, "y", cur + dd, 1.2);
          api.moveCamera([0.9, 2.4, 9.4], [-0.45, 0.5, 1.6], 1.3);
        }
      }
      setState("overview");
      return { setState: setState };
    }
  };
})();
