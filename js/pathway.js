/* Turns a pathway description (scenes/bio/*.js) into a 3D scene: real molecules (js/molecules.js) joined by
   reactions, walked through one step at a time.

   FM_PATHWAY('krebs', {
     title, sub, intro, scale,                 // scale: scene units per angstrom
     lessons: { 'm05-l2': 14 },                // show it in this lesson, after block 14 (keeps block numbers)
     nodes: { key: [molecule, label, x, y] },
     steps: [{ f, t,                           // from / to node
       also: [[f,t]],                          // other arrows of the same step
       n: 'step title', e: 'enzyme', lim: 1,   // lim: rate-limiting enzyme (amber)
       co: ['B1 (TPP)'],                       // helpers: vitamins, minerals
       inn: [], out: ['CO₂'],                  // small molecules going in / out
       inh: ['drug'],                          // blockers
       x: 'what happens', k: 'clinical meaning' }]
   });
   Changed atoms come from FM_MOLDIFF["from>to"] (tools/make_moldiff.py). */
(function () {
  var SC = window.FM_SCENES = window.FM_SCENES || {};
  window.FM_PATHS = window.FM_PATHS || [];
  var COL = { C: 0x8b999f, O: 0xe23b30, N: 0x3f74f2, S: 0xf2c530, P: 0xf2832a, H: 0xf3f6f7, I: 0x9c4fd6, '*': 0x2fae95 };
  var RAD = { C: 0.36, O: 0.36, N: 0.36, S: 0.46, P: 0.46, H: 0.22, I: 0.56, '*': 0.95 };


  // Scene colours are picked as screen colours; convert them so they are not washed out by the sRGB output.
  window.FM_TRUECOL = function (api) {
    var c = function (h) { return new api.THREE.Color(h).convertSRGBToLinear(); };
    return Object.assign({}, api, { mat: function (h, o) { return api.mat(c(h), o); }, phys: function (h, o) { return api.phys(c(h), o); } });
  };

  // One mesh per molecule: ball-and-stick with vertex colours.
  function molGeometry(THREE, mol, s, low) {
    var pos = [], nor = [], col = [], idx = [], v = new THREE.Vector3(), c = new THREE.Color();
    function add(g, m, hex) {
      var p = g.attributes.position, n = g.attributes.normal, base = pos.length / 3, nm = new THREE.Matrix3().getNormalMatrix(m);
      c.set(hex).convertSRGBToLinear();
      for (var i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(m); pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z);
        col.push(c.r, c.g, c.b);
      }
      for (var j = 0; j < g.index.count; j++) idx.push(base + g.index.getX(j));
    }
    var ball = new THREE.SphereGeometry(1, low ? 12 : 20, low ? 8 : 14), rod = new THREE.CylinderGeometry(1, 1, 1, low ? 6 : 10, 1, true);
    var P = mol.a.map(function (a) { return new THREE.Vector3(a[1], a[2], a[3]).multiplyScalar(s); });
    var Y = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), M = new THREE.Matrix4();
    mol.a.forEach(function (a, i) { var r = (RAD[a[0]] || 0.36) * s; M.makeScale(r, r, r).setPosition(P[i]); add(ball, M, COL[a[0]] || 0xffffff); });
    mol.b.forEach(function (b) {
      var A = P[b[0]], B = P[b[1]], d = B.clone().sub(A), len = d.length(); if (len < 1e-6) return;
      d.normalize(); q.setFromUnitVectors(Y, d);
      var side = new THREE.Vector3(0, 0, 1).cross(d); if (side.lengthSq() < 0.01) side.set(1, 0, 0); side.normalize();
      var n = b[2] === 2 ? 2 : b[2] === 3 ? 3 : 1, r = (n > 1 ? 0.075 : 0.12) * s;
      for (var k = 0; k < n; k++) for (var h = 0; h < 2; h++) {
        var mid = A.clone().addScaledVector(d, len * (h ? 0.75 : 0.25)).addScaledVector(side, (k - (n - 1) / 2) * 0.24 * s);
        M.compose(mid, q, new THREE.Vector3(r, len / 2, r));
        add(rod, M, COL[mol.a[b[h]][0]] || 0xffffff);
      }
    });
    ball.dispose(); rod.dispose();
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeBoundingBox();
    return g;
  }

  function build(api, D) {
    var THREE = api.THREE, root = api.root, s = D.scale || 0.26, MOLS = window.FM_MOLS || {}, DIFF = window.FM_MOLDIFF || {};
    var V = function (x, y, z) { return new THREE.Vector3(x, y, z || 0); };
    var nodes = {}, edges = {}, stepFx = [], cur = -1;
    // On a phone the panel is taller than wide: the pathway then runs from top to bottom.
    var cv = api.renderer.domElement.parentNode, cw = (cv && cv.clientWidth) || window.innerWidth, chh = (cv && cv.clientHeight) || 480;
    var tall = cw < chh * 0.95, snug = !tall && cw < 760, GAP = tall ? 1.15 : snug ? 0.74 : 0.62, OFF = tall ? 2.5 : 1.9, PX = tall ? 6 : snug ? 6.3 : 7.4;
    if (cv) { cv.classList.toggle('tall', tall); cv.classList.toggle('snug', snug); }
    var allLab = [], spread = tall ? (D.tall || 1.3) : 1;
    var at = function (d) { return tall ? [-d[3] * spread, -d[2] * 1.2] : [d[2], d[3]]; };

    Object.keys(D.nodes).forEach(function (k, i) {
      var d0 = D.nodes[k], d = [d0[0], d0[1]].concat(at(d0)), mol = MOLS[d[0]];
      if (!mol) { console.error('molecule missing', d[0]); mol = { a: [['C', 0, 0, 0]], b: [] }; }
      var geo = molGeometry(THREE, mol, s, api.low), bb = geo.boundingBox;
      var mat = api.phys(0xffffff, { vertexColors: true, roughness: 0.42, clearcoat: 0.25, envMapIntensity: 0.7, transparent: true });
      var mesh = new THREE.Mesh(geo, mat); mesh.position.set(d[2], d[3], 0); api.shadow(mesh, true, true); root.add(mesh);
      var hw = Math.max(bb.max.x, -bb.min.x), hh = Math.max(bb.max.y, -bb.min.y);
      var n = nodes[k] = { k: k, mol: mol, mesh: mesh, mat: mat, p: V(d[2], d[3]), hw: hw, hh: hh, ph: i * 1.7 };
      n.lab = { p: V(d[2], d[3] - hh - 0.32), t: d[1], s: 0 }; allLab.push(n.lab);
      n.label = api.label(d[1], V(d[2], d[3] - hh - 0.32), { part: mesh, cls: 'mol' });
    });

    // distance from a node's centre to the edge of its (elliptic) outline in direction d
    function gap(n, d) { var a = n.hw + 0.28, b = n.hh + 0.28; return 1 / Math.sqrt(d.x * d.x / (a * a) + d.y * d.y / (b * b)); }
    function edge(f, t) {
      var id = f + '>' + t; if (edges[id]) return edges[id];
      var A = nodes[f], B = nodes[t], d = B.p.clone().sub(A.p).normalize();
      var a = A.p.clone().addScaledVector(d, gap(A, d)), b = B.p.clone().addScaledVector(d, -gap(B, d) - 0.12);
      if (b.clone().sub(a).dot(d) < 0.5) { var m0 = a.clone().add(b).multiplyScalar(0.5); a = m0.clone().addScaledVector(d, -0.3); b = m0.clone().addScaledVector(d, 0.3); }
      var mat = api.mat(0x6fa3ab, { roughness: 0.6, transparent: true }), g = new THREE.Group(), len = a.distanceTo(b);
      var rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 10), mat), tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 18), mat);
      var q = new THREE.Quaternion().setFromUnitVectors(V(0, 1), d);
      rod.position.copy(a).add(b).multiplyScalar(0.5); rod.quaternion.copy(q); tip.position.copy(b); tip.quaternion.copy(q);
      g.add(rod, tip); root.add(g);
      var dot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), api.mat(0xffd79a, { roughness: 0.4, transparent: true })); root.add(dot);
      return (edges[id] = { a: a, b: b, d: d, mid: a.clone().add(b).multiplyScalar(0.5), mat: mat, dot: dot, g: g, on: true, ph: Object.keys(edges).length * 0.37 });
    }

    D.steps.forEach(function (st, i) {
      var E = edge(st.f, st.t), g = new THREE.Group(), labs = [], spots = [], es = [E].concat((st.also || []).map(function (x) { return edge(x[0], x[1]); }));
      root.add(g);
      // enzyme: a see-through lump around the reaction arrow
      var eg = api.wobble(new THREE.SphereGeometry(0.8, api.low ? 28 : 48, api.low ? 20 : 32), 0.09, 2.6, i + 1);
      var em = api.phys(st.lim ? 0xe8a23c : 0x8c7bea, { transparent: true, opacity: 0.36, roughness: 0.5, depthWrite: false, envMapIntensity: 0.5 });
      var en = new THREE.Mesh(eg, em); en.position.copy(E.mid); en.renderOrder = 2; g.add(en);
      var flat = Math.abs(E.d.x) >= Math.abs(E.d.y), side = st.side || 1;
      labs.push(api.label(st.e.replace(/ *\(.*/, ''), E.mid.clone().add(V(0, tall ? (flat ? 0.5 : -0.25) : 0.46, 0.8)), { part: en, cls: 'enz' }));
      // helpers on one side; products and blockers on the other
      var up = (st.co || []).map(function (x) { return ['co', x]; }).concat((st.inn || []).map(function (x) { return ['inn', x]; }));
      var dn = (st.out || []).map(function (x) { return ['out', x]; }).concat((st.inh || []).map(function (x) { return ['inh', x]; }));
      function place(list, dir) { list.forEach(function (it, j) { one(it[1], j, list.length, dir, it[0]); }); }
      // labels go to the side where the arrow's end molecule is not
      function left(dir) { return flat ? Math.abs(E.d.y) > 0.4 * Math.abs(E.d.x) && E.d.x * E.d.y * dir > 0 : dir < 0; }
      function one(x, j, n, dir, kind) {
        var geo = kind === 'inh' ? new THREE.OctahedronGeometry(0.24) : new THREE.SphereGeometry(kind === 'co' ? 0.2 : 0.14, 20, 14);
        var m = new THREE.Mesh(geo, api.mat({ co: 0x43b97c, inn: 0x9fc9ee, out: 0xe6eef0, inh: 0xe2483d }[kind], { roughness: 0.4 }));
        var p = flat ? V(E.mid.x, E.mid.y + dir * ((tall ? (dir > 0 ? 1.8 : 2.3) : snug ? 1.5 : 1.25) + j * GAP)) : V(E.mid.x + dir * OFF, E.mid.y + ((n - 1) / 2 - j) * GAP);
        m.position.copy(p); g.add(m);
        if ((tall || snug) && x.length > 14) x = x.replace(/ *\(.*\)/, '');
        var txt = kind === 'out' ? '→ ' + x : kind === 'inh' ? '⊣ ' + x : kind === 'inn' ? x + ' →' : x;
        spots.push({ p: p.clone(), t: txt, s: left(dir) ? -1 : 1 });
        labs.push(api.label(txt, p.clone(), { part: m, cls: ({ co: 'good', inh: 'warn' }[kind] || 'small') + (left(dir) ? ' lf' : ' rt') }));
      }
      place(up, side); place(dn, -side);
      // atoms that change: orange shells on the product (added) and pale ones on the substrate (leaves)
      var halo = [];
      function shells(n, list, hex) {
        if (!list || !list.length) return;
        var im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), api.mat(hex, { transparent: true, opacity: 0.42, depthWrite: false, roughness: 0.8 }), list.length), M = new THREE.Matrix4();
        list.forEach(function (ai, q) { var a = n.mol.a[ai], r = ((RAD[a[0]] || 0.36) + 0.24) * s; M.makeScale(r, r, r).setPosition(a[1] * s, a[2] * s, a[3] * s); im.setMatrixAt(q, M); });
        im.visible = false; im.renderOrder = 3; n.mesh.add(im); halo.push(im);
      }
      var df = DIFF[st.f + '>' + st.t] || DIFF[D.nodes[st.f][0] + '>' + D.nodes[st.t][0]];
      if (df) { shells(nodes[st.t], df[1], 0xff9f45); shells(nodes[st.f], df[0], 0xf7e3a1); }
      // bounding box of the step, for the camera
      var box = new THREE.Box3(), ns = {};
      [[st.f, st.t]].concat(st.also || []).forEach(function (x) { ns[x[0]] = ns[x[1]] = 1; });
      Object.keys(ns).forEach(function (k) { var n = nodes[k]; box.expandByPoint(V(n.p.x - n.hw - 0.3, n.p.y - n.hh - 0.7)); box.expandByPoint(V(n.p.x + n.hw + 0.3, n.p.y + n.hh + 0.3)); });
      g.children.forEach(function (m) { if (m !== en) { box.expandByPoint(m.position.clone().add(V(0.4, 1))); box.expandByPoint(m.position.clone().sub(V(0.4, tall ? 0.9 : 0.5))); } });
      Object.keys(ns).forEach(function (k) { spots.push(nodes[k].lab); });
      spots.push({ p: E.mid.clone(), t: tall ? 'xxxxxxxxxxxxxxxxxx' : st.e.replace(/ *\(.*/, ''), s: 0 });
      stepFx.push({ g: g, spots: spots, labs: labs, halo: halo, es: es, ns: ns, box: box, en: en });
    });

    var all = new THREE.Box3();
    Object.keys(nodes).forEach(function (k) { var n = nodes[k]; all.expandByPoint(V(n.p.x - n.hw - 0.4, n.p.y - n.hh - 0.8)); all.expandByPoint(V(n.p.x + n.hw + 0.4, n.p.y + n.hh + 1.1)); });
    function frame(box0, sec, spots) {
      var box = box0;
      var el = api.renderer.domElement.parentNode, asp = (el.clientWidth || 4) / (el.clientHeight || 3);
      var z, c, tan = Math.tan(22.5 * Math.PI / 180), dist, H = el.clientHeight || 480;
      // labels keep their size on screen, so make room for them at the distance that results
      for (var q = 0; q < 4; q++) {
        if (dist) { var u = 2 * dist * tan / H; box = box0.clone(); spots.forEach(function (o) { var w = (o.t.length * PX + 18) * u, l = o.s ? (o.s > 0 ? 0 : -w - 14 * u) : -w / 2; box.expandByPoint(V(o.p.x + l, o.p.y)); box.expandByPoint(V(o.p.x + l + w + (o.s > 0 ? 14 * u : 0), o.p.y)); }); }
        z = box.getSize(V()); c = box.getCenter(V());
        dist = Math.max(z.y / 2 / tan, z.x / 2 / tan / asp) * 1.06 + 0.8;
      }
      api.moveCamera([c.x, c.y + dist * 0.05, c.z + dist], [c.x, c.y, c.z], sec);
    }

    function setState(id, sec) {
      cur = id === 'all' ? -1 : +String(id).slice(1) - 1;
      var fx = stepFx[cur];
      Object.keys(nodes).forEach(function (k) {
        var n = nodes[k], on = !fx || !!fx.ns[k];
        api.tween(n.mat, 'opacity', on ? 1 : 0.05, 0.6); n.mesh.castShadow = on && !api.low; n.mat.depthWrite = on; n.label.show(on);
      });
      Object.keys(edges).forEach(function (k) {
        var e = edges[k], on = !fx || fx.es.indexOf(e) >= 0; e.on = on;
        api.tween(e.mat, 'opacity', on ? 1 : 0.06, 0.6); e.mat.color.set(fx && on ? 0xffa64d : 0x7fb4bc).convertSRGBToLinear(); e.dot.visible = on;
      });
      stepFx.forEach(function (f, i) {
        var on = i === cur; f.g.visible = on;
        f.labs.forEach(function (l) { l.show(on); }); f.halo.forEach(function (h) { h.visible = on; });
      });
      frame(fx ? fx.box : all, sec == null ? 1.1 : sec, fx ? fx.spots : allLab);
    }

    api.onFrame(function (t) {
      Object.keys(nodes).forEach(function (k) { var n = nodes[k]; n.mesh.rotation.y = Math.sin(t * 0.5 + n.ph) * 0.45; n.mesh.rotation.x = Math.sin(t * 0.37 + n.ph) * 0.12; });
      Object.keys(edges).forEach(function (k) { var e = edges[k]; if (e.on) e.dot.position.copy(e.a).lerp(e.b, api.reduced ? 0.5 : (t * 0.45 + e.ph) % 1); });
      if (stepFx[cur]) stepFx[cur].en.rotation.y = t * 0.25;
    });
    setState('all', 0);
    // the panel has no size until it is laid out: frame again once it does
    var ready = false; api.onFrame(function () { if (!ready) { ready = true; frame(stepFx[cur] ? stepFx[cur].box : all, 0, stepFx[cur] ? stepFx[cur].spots : allLab); } });
    return { setState: setState, home: function () { frame(stepFx[cur] ? stepFx[cur].box : all, 0.8, stepFx[cur] ? stepFx[cur].spots : allLab); } };
  }

  window.FM_PATHWAY = function (id, D) {
    D.id = id; window.FM_PATHS.push(D);
    SC[id] = {
      title: D.title, player: true, autoRotate: false, panLimit: 40, bloom: { strength: 0.1 }, rim: { strength: 0.12 },
      bg: ['#123f4a', '#061d26'], camera: { pos: [0, 0, 24], target: [0, 0, 0] },
      states: [{ id: 'all', label: 'Genel bakış', info: D.intro }].concat(D.steps.map(function (st, i) {
        var rows = [['Enzim', st.e + (st.lim ? ' · **hız kısıtlayıcı basamak**' : '')]];
        if (st.co) rows.push(['Yardımcılar', st.co.join(', ')]);
        if (st.inn) rows.push(['Girer', st.inn.join(', ')]);
        if (st.out) rows.push(['Çıkar', st.out.join(', ')]);
        if (st.inh) rows.push(['Engelleyen', st.inh.join(', ')]);
        if (st.k) rows.push(['Klinikte', st.k]);
        return { id: 's' + (i + 1), label: String(i + 1), name: st.n, info: st.x, rows: rows };
      })),
      build: function (api) { return build(window.FM_TRUECOL(api), D); }
    };
  };
})();
