/* Tiroid: kelebek bez, foliküller, T4 -> T3 / rT3 dönüşümü */
(function () {
  window.FM_SCENES = window.FM_SCENES || {};

  function glowTex(THREE) {
    if (window.FM_GLOWTEX) return window.FM_GLOWTEX;
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    window.FM_GLOWTEX = new THREE.CanvasTexture(c);
    return window.FM_GLOWTEX;
  }
  function assetBase() { return (location.pathname.indexOf('/scenes/') >= 0 ? '../' : '') + 'assets/anatomy/'; }
  function nodeMesh(scene, name) {
    var o = scene.getObjectByName(name), f = null;
    if (!o) return null; if (o.isMesh) return o;
    o.traverse(function (c) { if (!f && c.isMesh) f = c; }); return f;
  }
  function hash(i) { var s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }

  FM_SCENES.thyroid = {
    title: 'Tiroid: T4’ten aktif T3’e',
    states: [
      { id: 'normal', label: 'Normal işlev',
        info: 'Bez çoğunlukla T4 (depo hormon) salgılar; dokulardaki deiyodinaz enzimi T4’ün büyük kısmını aktif T3’e çevirir. Hücreler T3 sayesinde enerji üretimini ve metabolizma hızını ayarlar.' },
      { id: 'low', label: 'Düşük işlev',
        info: 'Bez daha az T4 üretir ve dönüşüm, aktif T3 yerine daha çok “fren” işlevli rT3’e kayar (stres, açlık, inflamasyon bunu artırabilir). Bezin çevresindeki bağışıklık hücreleri, tiroid düşüklüğünün sık bir nedeni olan Hashimoto’yu hatırlatır.' }
    ],
    camera: { pos: [1.0, 1.0, 15.2], target: [1.0, -0.3, 0] },
    bloom: { strength: 0.35, radius: 0.45, threshold: 0.9 },
    build: function (api) {
      var THREE = api.THREE, root = api.root;
      var V = function (x, y, z) { return new THREE.Vector3(x, y, z); };
      var tex = glowTex(THREE);
      function halo(color, size, op) {
        var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: color, transparent: true, opacity: op, depthWrite: false }));
        s.scale.set(size, size, 1); return s;
      }
      var S = { k: 0 }, dm = new THREE.Object3D(), tmp = new THREE.Vector3(), i;

      /* ---- Real larynx + trachea + hyoid (BodyParts3D) ---- */
      var KN = 48, neck = new THREE.Group(); neck.scale.setScalar(KN);
      neck.position.set(0, 0.2, 0).sub(V(0, 0.618, -0.002).multiplyScalar(KN)); root.add(neck);
      var cartMat = api.phys(0xb4a088, { roughness: 0.5, clearcoat: 0.5, envMapIntensity: 0.35 });
      var trachMat = api.tissue(0xa06a5e, { roughness: 0.5, sheen: 0.15, sheenColor: new THREE.Color(0xc09080), envMapIntensity: 0.35 });
      var esoMat = api.tissue(0xa85a52, { roughness: 0.45, sheen: 0.2, transparent: true, opacity: 0.55, depthWrite: false, envMapIntensity: 0.4 });
      api.loadGLB(assetBase() + 'neck.glb').then(function (g) {
        var tc = nodeMesh(g, 'thyroid_cartilage'); if (!tc) throw new Error('neck mesh missing');
        var got = {};
        [['thyroid_cartilage', cartMat], ['hyoid', cartMat], ['trachea', trachMat], ['esophagus', esoMat]].forEach(function (e) {
          var m = nodeMesh(g, e[0]); if (m) { m.material = e[1]; m.castShadow = e[0] !== 'esophagus'; neck.add(m); got[e[0]] = m; }
        });
        api.part('Gırtlak', [got.thyroid_cartilage, got.hyoid]);
        api.part('Soluk borusu', [got.trachea, got.esophagus]);
      }).catch(function (err) {
        console.warn('thyroid: neck GLB failed, procedural fallback', err); procNeck.visible = true;
        api.part('Gırtlak', [shield, adam]); api.part('Soluk borusu', [trachea, rings]);
      });

      /* ---- Procedural larynx/trachea (fallback) ---- */
      var procNeck = new THREE.Group(); procNeck.visible = false; root.add(procNeck);
      var trMat = api.mat(0xf1dcd0, { roughness: 0.5 });
      var trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 6.2, 32, 1, true), api.mat(0xe8c2b6, { roughness: 0.6, side: THREE.DoubleSide }));
      trachea.position.y = -1.3; procNeck.add(trachea);
      var rings = new THREE.InstancedMesh(new THREE.TorusGeometry(0.66, 0.09, 10, 40), trMat, 12);
      for (i = 0; i < 12; i++) { dm.position.set(0, -4.1 + i * 0.45, 0); dm.rotation.set(Math.PI / 2, 0, 0); dm.scale.setScalar(1); dm.updateMatrix(); rings.setMatrixAt(i, dm.matrix); }
      procNeck.add(rings);
      // tiroid kıkırdağı (kalkan)
      var shield = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.75, 1.3, 24, 1, true, -Math.PI * 0.55, Math.PI * 1.1), api.mat(0xf3e3d6, { roughness: 0.45, side: THREE.DoubleSide }));
      shield.position.set(0, 2.25, 0.05); procNeck.add(shield);
      var adam = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), trMat); adam.position.set(0, 2.75, 0.85); adam.scale.set(1, 0.7, 0.8); procNeck.add(adam);

      /* ---- Kelebek şeklinde tiroid ---- */
      var glandMat = api.tissue(0x8e1f2c, { roughness: 0.42, clearcoat: 0.5, sheen: 0.1, sheenColor: new THREE.Color(0xe08080), emissive: 0x6b1d1a, emissiveIntensity: 0.15, envMapIntensity: 0.3 });
      var gland = new THREE.Group(); gland.position.set(0, 0.2, 0.55); root.add(gland);
      var lobeG = api.wobble(new THREE.SphereGeometry(1, 64, 48), 0.035, 3.2, 4);
      (function () { // pear-shaped lobes: narrow upper pole, full lower pole, curved around the trachea
        var p = lobeG.attributes.position;
        for (var q = 0; q < p.count; q++) {
          var y = p.getY(q), w = 1 - 0.35 * Math.max(0, y);
          p.setXYZ(q, p.getX(q) * w, y, p.getZ(q) * w - 0.25 * y * y);
        }
        lobeG.computeVertexNormals();
      })();
      var lobes = [];
      [-1, 1].forEach(function (s) {
        var lobe = new THREE.Mesh(lobeG, glandMat);
        lobe.scale.set(0.62, 1.25, 0.48); lobe.position.set(s * 0.85, 0.05, 0); lobe.rotation.z = s * 0.28; gland.add(lobe);
        lobe.updateMatrix(); lobes.push(lobe);
      });
      var isth = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.9, 8, 16), glandMat); isth.rotation.z = Math.PI / 2; isth.position.set(0, -0.4, 0.15); isth.scale.set(1, 1, 0.7); gland.add(isth);
      // foliküller
      var NF = 46;
      var folMat = api.phys(0xd08a2a, { roughness: 0.25, clearcoat: 1, emissive: 0x8a4a00, emissiveIntensity: 0.2, transparent: true, opacity: 0.9, envMapIntensity: 0.4 });
      var fol = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 12, 10), folMat, NF);
      for (i = 0; i < NF; i++) {
        var th = hash(i) * Math.PI * 0.9 + 0.05, yv = (hash(i + 9) - 0.5) * 1.7, rr = Math.sqrt(Math.max(0, 1 - yv * yv / 1.0));
        tmp.set(Math.cos(th) * rr, yv * 0.95, Math.sin(th) * rr).normalize().multiplyScalar(1.02).applyMatrix4(lobes[i % 2].matrix);
        dm.position.copy(tmp);
        dm.rotation.set(0, 0, 0); dm.scale.setScalar(0.35 + hash(i + 4) * 0.35); dm.updateMatrix(); fol.setMatrixAt(i, dm.matrix);
      }
      gland.add(fol);
      var glandGlow = halo(0xffb3a0, 4.2, 0.3); glandGlow.position.set(0, 0.2, 0.3); root.add(glandGlow);

      /* ---- Bağışıklık hücreleri (Hashimoto ipucu) ---- */
      var NIc = 9;
      var immG = new THREE.IcosahedronGeometry(0.22, 2), ip = immG.attributes.position, vv = new THREE.Vector3();
      for (i = 0; i < ip.count; i++) { vv.fromBufferAttribute(ip, i); vv.multiplyScalar(1 + 0.12 * Math.sin(vv.x * 40) * Math.sin(vv.y * 37)); ip.setXYZ(i, vv.x, vv.y, vv.z); }
      immG.computeVertexNormals();
      var imm = new THREE.InstancedMesh(immG, api.mat(0x8e7cc3, { roughness: 0.5, emissive: 0x3a2a70, emissiveIntensity: 0.3 }), NIc);
      root.add(imm);

      /* ---- Doku istasyonu: deiyodinaz ---- */
      var SX = 4.4;
      var cell = new THREE.Mesh(new THREE.SphereGeometry(0.85, 36, 24), new THREE.MeshStandardMaterial({ color: 0x5fa8a8, transparent: true, opacity: 0.35, roughness: 0.2, depthWrite: false }));
      cell.position.set(SX, 0, 0); root.add(cell);
      var enzMat = api.mat(0x2a9d8f, { roughness: 0.3, metalness: 0.2, emissive: 0x0d4d46, emissiveIntensity: 0.4 });
      var enz = new THREE.Mesh(new THREE.TorusKnotGeometry(0.32, 0.08, 64, 8), enzMat); enz.position.copy(cell.position); root.add(enz);
      // hedef hücre (T3 alıcı) ve rT3 çıkışı
      var tgt = new THREE.Group(); tgt.position.set(7.0, 1.5, 0); root.add(tgt);
      var tgtMat = new THREE.MeshStandardMaterial({ color: 0xc08070, transparent: true, opacity: 0.35, roughness: 0.3, depthWrite: false });
      tgt.add(new THREE.Mesh(new THREE.SphereGeometry(0.95, 32, 22), tgtMat));
      var nucMat = api.mat(0xe76f51, { emissive: 0xff8a5c, emissiveIntensity: 0.6 });
      tgt.add(new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 16), nucMat));
      var mitoMat = api.mat(0xf4a261, { emissive: 0xf4a261, emissiveIntensity: 0.4 });
      for (i = 0; i < 4; i++) { var mt = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.22, 4, 8), mitoMat); var aa = i * 1.57 + 0.4; mt.position.set(Math.cos(aa) * 0.6, Math.sin(aa) * 0.6, 0.2); mt.rotation.z = aa; tgt.add(mt); }
      var tgtGlow = halo(0xffc26b, 3.2, 0.45); tgt.add(tgtGlow);

      // dolaşım yolları
      var path1 = new THREE.CatmullRomCurve3([V(0.9, 0.2, 0.9), V(1.9, 0.9, 0.8), V(3.0, 0.5, 0.4), V(SX - 0.3, 0, 0)]);
      var pathT3 = new THREE.CatmullRomCurve3([V(SX + 0.3, 0.1, 0), V(5.4, 1.0, 0.2), V(6.3, 1.5, 0.1), V(7.0, 1.5, 0)]);
      var pathR = new THREE.CatmullRomCurve3([V(SX + 0.3, -0.1, 0), V(5.2, -1.0, 0.2), V(6.0, -1.8, 0.1), V(6.9, -2.3, 0)]);
      var vMat = new THREE.MeshStandardMaterial({ color: 0xd9606a, transparent: true, opacity: 0.18, roughness: 0.3, depthWrite: false });
      var tubes = [path1, pathT3, pathR].map(function (c) { var tb = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.22, 10, false), vMat); root.add(tb); return tb; });

      /* ---- Hormon molekülleri ---- */
      var NH = 36;
      var molM = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.15, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.15 }), NH);
      root.add(molM);
      var C_T4 = new THREE.Color(0xf2b84b), C_T3 = new THREE.Color(0x2ec4b6), C_R = new THREE.Color(0x9a8c98), col = new THREE.Color();
      var hv = [], hr = [];
      for (i = 0; i < NH; i++) { hv.push(hash(i + 100)); hr.push(hash(i + 200)); }
      var clock = 0;
      var gl0 = new THREE.Color(0x8e1f2c), gl1 = new THREE.Color(0x8a6a68), fo0 = new THREE.Color(0xd08a2a), fo1 = new THREE.Color(0x9a8a6a);

      /* ---- Follicle cutaway (magnified): thyrocytes around colloid that stores thyroglobulin/T4 ---- */
      var LZ = new THREE.Group(); LZ.position.set(-4.3, -2.0, 1.0); root.add(LZ);
      var lensMat = api.phys(0xcfeef2, { roughness: 0.05, transparent: true, opacity: 0.1, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide });
      LZ.add(new THREE.Mesh(new THREE.SphereGeometry(1.45, 48, 32), lensMat));
      var lensRim = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.035, 8, 80), api.mat(0xbfe7ee, { roughness: 0.3, metalness: 0.3 })); LZ.add(lensRim);
      var NFo = api.low ? 9 : 15, CPF = api.low ? 18 : 30, fc = [];
      for (i = 0; i < NFo; i++) {
        var ra = i === 0 ? 0 : 0.62 + (i > 6 ? 0.28 : 0), aa2 = i * 2.39996, fy = (hash(i + 50) - 0.5) * 0.9;
        fc.push({ p: V(Math.cos(aa2) * ra, fy * (i ? 1 : 0), Math.sin(aa2) * ra * 0.6 + (i > 6 ? -0.2 : 0)), r: 0.28 + hash(i + 60) * 0.1 });
      }
      var colMat = api.phys(0xd08a10, { roughness: 0.15, transmission: 0, clearcoat: 1, transparent: true, opacity: 0.85, emissive: 0x8a4a00, emissiveIntensity: 0.25 });
      var colloid = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 24, 16), colMat, NFo);
      var thyMat = api.tissue(0xa83c48, { roughness: 0.45, sheen: 0.2, sheenColor: new THREE.Color(0xd08080), envMapIntensity: 0.35 });
      var thyro = new THREE.InstancedMesh(api.wobble(new THREE.IcosahedronGeometry(1, 1), 0.08, 3, 1), thyMat, NFo * CPF);
      LZ.add(colloid); LZ.add(thyro);
      var NL = api.low ? 8 : 16;
      var lymph = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.075, 2), api.mat(0x8e7cc3, { roughness: 0.5, emissive: 0x3a2a70, emissiveIntensity: 0.3 }), NL);
      LZ.add(lymph);
      var fdir = new THREE.Vector3();
      function layoutFollicles(k) {
        var n = 0;
        for (var f = 0; f < NFo; f++) {
          var F = fc[f], cr = F.r * (1 - 0.35 * k * hash(f + 3)), cell = 0.055 + 0.025 * k;
          dm.position.copy(F.p); dm.rotation.set(0, 0, 0); dm.scale.setScalar(cr * 0.8); dm.updateMatrix(); colloid.setMatrixAt(f, dm.matrix);
          for (var c = 0; c < CPF; c++) {
            var yy = 1 - 2 * (c + 0.5) / CPF, rr2 = Math.sqrt(1 - yy * yy), th2 = c * 2.39996 + f;
            fdir.set(Math.cos(th2) * rr2, yy, Math.sin(th2) * rr2);
            dm.position.copy(F.p).addScaledVector(fdir, cr * 0.8 + cell * 0.6);
            var cut = fdir.z > 0.3 ? 0 : 1; // cut-away: front cap removed so the colloid is visible
            dm.lookAt(F.p); dm.scale.set(cell * cut, cell * cut, cell * cut * (1.1 + 0.6 * k)); dm.updateMatrix(); thyro.setMatrixAt(n++, dm.matrix);
          }
        }
        colloid.instanceMatrix.needsUpdate = true; thyro.instanceMatrix.needsUpdate = true;
      }
      layoutFollicles(0);
      var lastK = -1;
      var leadT = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-1.1, -0.6, 0.9), V(-2.2, -1.2, 1.1), V(-3.0, -1.6, 1.1)]), 20, 0.018, 6, false), new THREE.MeshBasicMaterial({ color: 0xffe2d0, transparent: true, opacity: 0.55 }));
      root.add(leadT);
      api.onFrame(function (t) {
        var k = S.k;
        if (Math.abs(k - lastK) > 0.01) { layoutFollicles(k); lastK = k; }
        LZ.rotation.y = Math.sin(t * 0.25) * 0.35;
        colMat.emissiveIntensity = lerp(0.25 + 0.1 * Math.sin(t * 2), 0.03, k);
        for (var q = 0; q < NL; q++) {
          var a3 = q * 2.1 + t * 0.3, r3 = 0.5 + (q % 4) * 0.2;
          dm.position.set(Math.cos(a3) * r3, Math.sin(q * 1.7 + t * 0.4) * 0.7, Math.sin(a3) * r3 * 0.6 + 0.4);
          dm.rotation.set(0, 0, 0); dm.scale.setScalar(clamp01(k * 1.5 - q * 0.03)); dm.updateMatrix(); lymph.setMatrixAt(q, dm.matrix);
        }
        lymph.instanceMatrix.needsUpdate = true;
      });

      api.onFrame(function (t, dt) {
        var k = S.k;
        clock += dt * 0.09;
        var visFrac = lerp(1, 0.42, k), rFrac = lerp(0.12, 0.6, k);
        for (var i = 0; i < NH; i++) {
          var u = (i / NH + clock) % 1, vis = clamp01((visFrac - hv[i]) * 12), isR = hr[i] < rFrac;
          if (u < 0.55) { path1.getPoint(u / 0.55, tmp); col.copy(C_T4); }
          else if (u < 0.62) { tmp.set(SX + Math.cos(t * 3 + i) * 0.2, Math.sin(t * 3 + i) * 0.2, 0.1); col.copy(C_T4).lerp(isR ? C_R : C_T3, (u - 0.55) / 0.07); }
          else { (isR ? pathR : pathT3).getPoint((u - 0.62) / 0.38, tmp); col.copy(isR ? C_R : C_T3); }
          var off = 0.12 * Math.sin(i * 2.1);
          dm.position.set(tmp.x, tmp.y + off, tmp.z + off);
          dm.rotation.set(t + i, t * 1.3, 0);
          var sc = vis * (u > 0.94 ? (1 - u) / 0.06 : 1) * (u < 0.04 ? u / 0.04 : 1);
          if (u >= 0.62 && !isR) sc *= 0.85; // T3 bir iyot eksik: biraz daha küçük
          dm.scale.setScalar(sc); dm.updateMatrix(); molM.setMatrixAt(i, dm.matrix); molM.setColorAt(i, col);
        }
        molM.instanceMatrix.needsUpdate = true; if (molM.instanceColor) molM.instanceColor.needsUpdate = true;
        glandMat.color.copy(gl0).lerp(gl1, k);
        glandMat.emissiveIntensity = lerp(0.15, 0.02, k);
        folMat.color.copy(fo0).lerp(fo1, k); folMat.emissiveIntensity = lerp(0.2 + 0.08 * Math.sin(t * 2), 0.03, k);
        glandGlow.material.opacity = lerp(0.3, 0.06, k);
        tgtGlow.material.opacity = lerp(0.45 + 0.1 * Math.sin(t * 2.5), 0.08, k);
        nucMat.emissiveIntensity = lerp(0.6, 0.1, k); mitoMat.emissiveIntensity = lerp(0.4, 0.05, k);
        enz.rotation.set(t * 0.6, t * 0.9, 0);
        for (i = 0; i < NIc; i++) {
          var a = i / NIc * Math.PI * 2 + t * 0.15, r = 1.9 + 0.25 * Math.sin(t + i);
          dm.position.set(Math.cos(a) * r * 0.85, 0.2 + Math.sin(a) * r * 0.9, 0.9 + 0.3 * Math.sin(i * 1.7));
          dm.rotation.set(t * 0.3 + i, i, 0);
          dm.scale.setScalar(clamp01(k * 1.4 - i * 0.04)); dm.updateMatrix(); imm.setMatrixAt(i, dm.matrix);
        }
        imm.instanceMatrix.needsUpdate = true;
      });

      api.part('Tiroid bezi', [gland, glandGlow], { toggle: false }); // the scene's subject: never hidden
      api.part('Folikül kesiti', [LZ, leadT]);
      api.part('Hormon yolu', tubes.concat([molM]));
      api.part('Doku ve hedef hücre', [cell, enz, tgt]);
      api.part('Bağışıklık hücreleri', [imm], { toggle: false });
      api.label('Tiroid bezi', [-1.6, 1.6, 0.6], { cls: 'big', part: [gland] });
      api.label('Gırtlak (tiroid kıkırdağı)', [-1.5, 2.9, 1.2], { part: 'Gırtlak' });
      api.label('Folikül kesiti: kolloidde T4 deposu', [-4.3, -3.75, 1.0], { part: [LZ] });
      api.label('Soluk borusu', [-0.2, -3.9, 0.7], { part: 'Soluk borusu' });
      api.label('Foliküller', [0.85, -1.3, 1.0], { part: [fol] });
      api.label('T4 (depo hormon)', [2.2, 1.35, 0.8], { part: [tubes[0]] });
      api.label('Deiyodinaz (dokuda)', [SX, -1.15, 0], { part: [cell, enz] });
      api.label('T3 (aktif)', [7.0, 2.75, 0], { cls: 'good', part: [tubes[1], tgt] });
      var lR = api.label('rT3 (fren)', [6.9, -2.8, 0], { part: [tubes[2]] });
      var lImm = api.label('Bağışıklık hücreleri (Hashimoto?)', [1.6, -2.3, 1.0], { cls: 'warn', part: [imm] });
      lImm.show(false);

      return {
        setState: function (id) {
          var low = id === 'low';
          api.tween(S, 'k', low ? 1 : 0, 1.6);
          lImm.show(low);
          lR.setText(low ? 'rT3 artıyor (fren)' : 'rT3 (fren)');
        }
      };
    }
  };
})();
