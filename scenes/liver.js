/* Karaciğer biyotransformasyon hattı: toksin -> Faz I -> Faz II -> Faz III (safra / böbrek) */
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

  FM_SCENES.liver = {
    title: 'Karaciğer: biyotransformasyon hattı',
    states: [
      { id: 'balanced', label: 'Dengeli detoks',
        info: 'Faz I ve Faz II aynı hızda çalışıyor: yağda çözünen toksinler önce reaktif ara ürünlere, ardından suda çözünen bileşiklere dönüşüp safra ve idrarla atılıyor. İki fazın uyumu, zararlı ara ürünlerin birikmesini önler.' },
      { id: 'overload', label: 'Aşırı yük',
        info: 'Faz I hızlandı (ör. alkol, sigara, bazı ilaçlar) ama Faz II için gereken besin desteği yetersiz; turuncu reaktif ara ürünler iki istasyon arasında birikiyor. Bu birikim oksidatif strese yol açabilir; bu yüzden amaç Faz I’i değil, iki fazın dengesini desteklemektir.' }
    ],
    camera: { pos: [-0.2, 2.4, 18.5], target: [-0.2, -0.7, 0] },
    bloom: { strength: 0.35, radius: 0.45, threshold: 0.9 },
    build: function (api) {
      var THREE = api.THREE, root = api.root;
      var V = function (x, y, z) { return new THREE.Vector3(x, y, z); };
      var tex = glowTex(THREE);
      function halo(color, size, op) {
        var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: color, transparent: true, opacity: op, depthWrite: false }));
        s.scale.set(size, size, 1); return s;
      }
      var S = { k: 0 };
      var X0 = -4.5, X1 = 5.0;
      function X(s) { return X0 + (s / 0.8) * (X1 - X0); }
      var xI = X(0.3), xII = X(0.6);

      /* ---- Procedural liver (fallback if the real mesh cannot load) ---- */
      var procLiver = new THREE.Group(); root.add(procLiver);
      var dm = new THREE.Object3D(), i, v = new THREE.Vector3();
      var lg = new THREE.SphereGeometry(1, 56, 36), lp = lg.attributes.position, v = new THREE.Vector3();
      for (i = 0; i < lp.count; i++) {
        v.fromBufferAttribute(lp, i);
        var t = (v.x + 1) / 2;
        v.y *= (1.0 - 0.6 * t); if (v.y < 0) v.y *= 0.55;
        v.z *= (1.0 - 0.35 * t);
        v.y += 0.035 * Math.sin(v.x * 6 + v.z * 4);
        lp.setXYZ(i, v.x, v.y, v.z);
      }
      lg.computeVertexNormals();
      var liverMat = api.mat(0xa9483f, { roughness: 0.38, metalness: 0.08 });
      var liver = new THREE.Mesh(lg, liverMat);
      liver.scale.set(2.15, 1.7, 1.55); liver.position.set(-6.45, 0.25, 0); liver.rotation.z = -0.1;
      procLiver.add(liver); procLiver.visible = false;
      var gall = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), api.mat(0x7fae5a, { roughness: 0.3 }));
      gall.scale.set(0.28, 0.48, 0.28); gall.position.set(-5.6, -0.75, 1.0); gall.rotation.z = 0.6; procLiver.add(gall);
      // lobül dokusu: yüzeyde küçük altıgen işaretler
      var hexG = new THREE.CircleGeometry(0.16, 6), hexM = api.mat(0xc8675c, { roughness: 0.5 });
      var hexI = new THREE.InstancedMesh(hexG, hexM, 26);
      for (i = 0; i < 26; i++) {
        var a = hash(i + 3) * Math.PI * 0.9 - 0.2, b = hash(i + 40) * 1.2 - 0.6;
        var nx = Math.cos(a) * Math.cos(b), ny = Math.sin(b) * 0.8 + 0.25, nz = Math.sin(a) * Math.cos(b);
        dm.position.set(-6.45 + nx * 1.55, 0.35 + ny * 0.95, Math.abs(nz) * 1.35 + 0.08);
        dm.lookAt(-6.45 + nx * 4, 0.35 + ny * 3, nz * 4 + 4);
        dm.updateMatrix(); hexI.setMatrixAt(i, dm.matrix);
      }
      procLiver.add(hexI);

      /* ---- Real liver (BodyParts3D): translucent parenchyma with portal vein, hepatic veins/artery, bile ducts, gallbladder ---- */
      var KL = 20, LIV_A = V(-0.0105, 0.339, 0.024), LIV = V(-6.45, 0.35, 0);
      var realLiver = new THREE.Group(); realLiver.scale.setScalar(KL);
      realLiver.position.copy(LIV).sub(LIV_A.clone().multiplyScalar(KL)); root.add(realLiver);
      var parMat = api.tissue(0x7a2420, { roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.15, sheen: 0.25, sheenColor: new THREE.Color(0xc0605a), transparent: true, opacity: 0.6, depthWrite: false, envMapIntensity: 0.45, side: THREE.FrontSide });
      var vesMats = {
        portal_vein: api.tissue(0x5b3fa8, { roughness: 0.35, sheen: 0.05, envMapIntensity: 0.3 }),
        hepatic_veins: api.tissue(0x2848a8, { roughness: 0.35, sheen: 0.05, envMapIntensity: 0.3 }),
        hepatic_artery: api.tissue(0xd0202a, { roughness: 0.35, sheen: 0.05, envMapIntensity: 0.3 }),
        bile_ducts: api.tissue(0x58a83a, { roughness: 0.35, sheen: 0.05, envMapIntensity: 0.3 }),
        gallbladder: api.tissue(0x3e8a34, { roughness: 0.25, clearcoat: 1, sheen: 0.2, envMapIntensity: 0.5 })
      };
      var realKidneyG = new THREE.Group(); realKidneyG.scale.setScalar(20);
      realKidneyG.position.copy(V(7.75, 2.75, 0)).sub(V(-0.062, 0.2485, -0.0125).multiplyScalar(20)); root.add(realKidneyG);
      var base = assetBase(), liverReady = false;
      Promise.all([api.loadGLB(base + 'liver.glb'), api.loadGLB(base + 'kidneys.glb')]).then(function (r) {
        var lv = nodeMesh(r[0], 'liver'); if (!lv) throw new Error('liver mesh missing');
        lv.material = parMat; lv.renderOrder = 3; realLiver.add(lv);
        var ves = {};
        Object.keys(vesMats).forEach(function (n) { var m = nodeMesh(r[0], n); if (m) { m.material = vesMats[n]; m.castShadow = true; realLiver.add(m); ves[n] = m; } });
        var kd = nodeMesh(r[1], 'kidney_R');
        if (kd) { kd.material = api.tissue(0x7a2424, { roughness: 0.38, clearcoat: 0.6, sheen: 0.2, envMapIntensity: 0.4 }); kd.castShadow = true; realKidneyG.add(kd); kidney.visible = false; api.part('Böbrek', [kd]); }
        api.part('Karaciğer dokusu', [lv]);
        if (ves.portal_vein) api.part('Kapı toplardamarı', [ves.portal_vein]);
        api.part('Safra kesesi', [ves.gallbladder, ves.bile_ducts].filter(Boolean));
        liverReady = true;
      }).catch(function (err) {
        console.warn('liver: anatomy GLB failed, procedural fallback', err);
        procLiver.visible = true; realLiver.visible = false;
      });

      /* ---- Liver lobule inset (micro-anatomy): portal triads at the corners, central vein in the middle ---- */
      var lob = new THREE.Group(); lob.position.set(-6.3, -3.55, 0.9); lob.rotation.x = -1.05; lob.scale.setScalar(1.15); root.add(lob);
      var LR = 1.35, LN = api.low ? 4 : 6;
      var lobPlate = new THREE.Mesh(new THREE.CylinderGeometry(LR, LR, 0.18, 6, 1), api.tissue(0x8a302a, { roughness: 0.45, sheen: 0.3, sheenColor: new THREE.Color(0xd07a6a), transparent: true, opacity: 0.55, depthWrite: false }));
      lobPlate.rotation.y = Math.PI / 6; lob.add(lobPlate);
      var rimLob = new THREE.Mesh(new THREE.TorusGeometry(LR * 0.93, 0.03, 6, 6), api.mat(0xf0c0a0, { roughness: 0.5 })); rimLob.rotation.x = Math.PI / 2; rimLob.rotation.z = Math.PI / 6; rimLob.position.y = 0.1; lob.add(rimLob);
      // no pale default sheen on the vessel colours, or the blue/red/green triads wash out to white
      var vOpt = { roughness: 0.35, sheen: 0, envMapIntensity: 0.35 };
      var cv = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.32, 20), api.tissue(0x2848a8, vOpt)); lob.add(cv);
      var triMats = [api.tissue(0x5b3fa8, vOpt), api.tissue(0xd0202a, vOpt), api.tissue(0x58a83a, vOpt)];
      var corners = [];
      for (i = 0; i < 6; i++) {
        var ca = i / 6 * Math.PI * 2, cxz = V(Math.cos(ca) * LR * 0.93, 0, Math.sin(ca) * LR * 0.93); corners.push(cxz);
        [0, 1, 2].forEach(function (j) {
          var tv = new THREE.Mesh(new THREE.CylinderGeometry(j ? 0.05 : 0.085, j ? 0.05 : 0.085, 0.34, 12), triMats[j]);
          var oa = ca + (j - 1) * 0.9; tv.position.set(cxz.x + Math.cos(oa) * 0.12, 0, cxz.z + Math.sin(oa) * 0.12); lob.add(tv);
        });
      }
      // hepatocyte cords: rows of cells radiating from the central vein toward the corners
      var cellsPer = 7, nCells = 6 * LN * cellsPer;
      var cellI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.09, 0.1), api.tissue(0xc8786a, { roughness: 0.5, sheen: 0.3 }), nCells);
      var nn = 0;
      for (i = 0; i < 6; i++) for (var cI = 0; cI < LN; cI++) {
        var ang2 = (i + (cI + 0.5) / LN) / 6 * Math.PI * 2;
        for (var e = 0; e < cellsPer; e++) {
          var rr = 0.26 + e * 0.135;
          dm.position.set(Math.cos(ang2) * rr, 0.1, Math.sin(ang2) * rr); dm.rotation.set(0, -ang2, 0); dm.scale.setScalar(1 - e * 0.03);
          dm.updateMatrix(); cellI.setMatrixAt(nn++, dm.matrix);
        }
      }
      lob.add(cellI);
      // blood moving through the sinusoids: corners -> central vein
      var NS = api.low ? 24 : 48;
      var sinI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshStandardMaterial({ color: 0xff5a4a, emissive: 0x801010, emissiveIntensity: 0.4, roughness: 0.4 }), NS);
      lob.add(sinI);
      var lobHalo = halo(0xffb199, 3.6, 0.12); lobHalo.position.copy(lob.position); root.add(lobHalo);
      var lead = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-6.6, -1.0, 1.2), V(-6.5, -1.9, 1.2), V(-6.35, -2.75, 1.0)]), 16, 0.015, 6, false), new THREE.MeshBasicMaterial({ color: 0xffd9c9, transparent: true, opacity: 0.5 }));
      root.add(lead);
      var liverHalo = halo(0xffb199, 5.2, 0.18); liverHalo.position.set(-6.4, 0.3, -0.5); root.add(liverHalo);

      /* ---- Cam kanal ve dallar ---- */
      var glass = new THREE.MeshStandardMaterial({ color: 0xcfeef2, transparent: true, opacity: 0.07, roughness: 0.1, metalness: 0, depthWrite: false, side: THREE.DoubleSide });
      var ch = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, X1 - X0, 36, 1, true), glass);
      ch.rotation.z = Math.PI / 2; ch.position.x = (X0 + X1) / 2; root.add(ch);
      var kidCurve = new THREE.CatmullRomCurve3([V(X1, 0, 0), V(5.9, 0.35, 0), V(6.7, 1.3, 0), V(7.25, 2.05, 0)]);
      var bowCurve = new THREE.CatmullRomCurve3([V(X1, 0, 0), V(5.9, -0.35, 0), V(6.7, -1.3, 0), V(7.25, -2.05, 0)]);
      var kidTube = new THREE.Mesh(new THREE.TubeGeometry(kidCurve, 40, 0.42, 16, false), glass); root.add(kidTube);
      var bowTube = new THREE.Mesh(new THREE.TubeGeometry(bowCurve, 40, 0.42, 16, false), glass); root.add(bowTube);

      // böbrek (fasulye)
      var kg = new THREE.SphereGeometry(1, 40, 28), kp = kg.attributes.position;
      for (i = 0; i < kp.count; i++) {
        v.fromBufferAttribute(kp, i);
        if (v.x < 0) v.x *= 1 - 0.45 * Math.exp(-v.y * v.y * 4) * (-v.x);
        kp.setXYZ(i, v.x, v.y, v.z);
      }
      kg.computeVertexNormals();
      var kidney = new THREE.Mesh(kg, api.mat(0xbf5b54, { roughness: 0.4 }));
      kidney.scale.set(0.62, 0.95, 0.5); kidney.position.set(7.75, 2.75, 0); kidney.rotation.z = 0.35; root.add(kidney);
      // bağırsak kıvrımı
      var bowPts = [V(7.25, -2.05, 0), V(8.0, -2.45, 0.2), V(8.5, -3.0, 0), V(7.7, -3.35, -0.2), V(6.9, -3.6, 0), V(7.4, -4.05, 0.25), V(8.4, -4.15, 0), V(9.0, -3.7, -0.2)];
      var bowel = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bowPts), 90, 0.3, 14, false), api.tissue(0xb0584a, { roughness: 0.4, sheen: 0.3, sheenColor: new THREE.Color(0xd08070), envMapIntensity: 0.45 }));
      root.add(bowel);

      /* ---- Faz I istasyonu ---- */
      var f1 = new THREE.Group(); f1.position.x = xI; root.add(f1);
      var f1Mat = api.phys(0xc87a18, { roughness: 0.3, metalness: 0.3, clearcoat: 0.8, emissive: 0x6a3a00, emissiveIntensity: 0.3, envMapIntensity: 0.6 });
      var ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.17, 20, 72), f1Mat); ring1.rotation.y = Math.PI / 2; f1.add(ring1);
      var spokes1 = new THREE.Group(); f1.add(spokes1);
      for (i = 0; i < 3; i++) {
        var sp = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.9, 8), f1Mat);
        sp.rotation.x = i * Math.PI / 3; spokes1.add(sp);
      }
      var heme = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 2), api.mat(0xc0392b, { emissive: 0x6b0000, emissiveIntensity: 0.4 }));
      f1.add(heme);
      var h1 = halo(0xffb347, 3.2, 0.35); f1.add(h1);

      /* ---- Faz II istasyonu ---- */
      var f2 = new THREE.Group(); f2.position.x = xII; root.add(f2);
      var f2Mat = api.phys(0x16806f, { roughness: 0.3, metalness: 0.3, clearcoat: 0.8, emissive: 0x0b3b36, emissiveIntensity: 0.4, envMapIntensity: 0.6 });
      var ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.19, 20, 72), f2Mat); ring2.rotation.y = Math.PI / 2; f2.add(ring2);
      var TAGC = [0xf2b84b, 0xf3e27a, 0x6cc68a];
      var tags2 = new THREE.Group(); f2.add(tags2);
      for (i = 0; i < 6; i++) {
        var tg = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), api.mat(TAGC[i % 3], { roughness: 0.3, emissive: TAGC[i % 3], emissiveIntensity: 0.15 }));
        var an = i / 6 * Math.PI * 2; tg.position.set(0, Math.cos(an) * 1.08, Math.sin(an) * 1.08); tags2.add(tg);
      }
      var h2 = halo(0x63d2c6, 3.4, 0.3); f2.add(h2);

      // darboğaz ışıması
      var jam = halo(0xff3b30, 4.2, 0); jam.position.set(lerp(xI, xII, 0.72), 0, 0.2); root.add(jam);

      /* ---- Partiküller ---- */
      // One InstancedMesh per stage of the pipeline (toxin / reactive intermediate / conjugate), so each label
      // can highlight just its own particles; a particle sits in exactly one of them, the other two get a zero matrix.
      var N = 110, pGeo = new THREE.IcosahedronGeometry(0.13, 1), Z0 = new THREE.Matrix4().makeScale(0, 0, 0);
      // saturated, lower env reflection: the three stages must read as purple / orange / cyan through the glass
      var pTox = new THREE.InstancedMesh(pGeo, new THREE.MeshStandardMaterial({ color: 0x6a3cc0, emissive: 0x1c0a40, roughness: 0.35, metalness: 0.1, envMapIntensity: 0.35 }), N);
      var pInt = new THREE.InstancedMesh(pGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.1, emissive: 0x5a1e00, emissiveIntensity: 0.6, envMapIntensity: 0.35 }), N);
      var pCon = new THREE.InstancedMesh(pGeo, new THREE.MeshStandardMaterial({ color: 0x12a8c0, emissive: 0x04303a, roughness: 0.35, metalness: 0.1, envMapIntensity: 0.35 }), N);
      var pMeshes = [pTox, pInt, pCon, pCon];
      var tagM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }), N);
      root.add(pTox); root.add(pInt); root.add(pCon); root.add(tagM);
      var ph = [], ang = [], rad = [], br = [];
      for (i = 0; i < N; i++) { ph.push((i / N + hash(i) * 0.012) % 1); ang.push(hash(i + 7) * 6.283); rad.push(0.05 + hash(i + 19) * 0.34); br.push(hash(i + 31) < 0.5 ? 0 : 1); }
      var C_TOX = new THREE.Color(0x7d6b91), C_INT = new THREE.Color(0xff8a3d), C_CON = new THREE.Color(0x35b7c9), C_HOT = new THREE.Color(0xff4d2e);
      var tagCol = TAGC.map(function (h) { return new THREE.Color(h); });
      var col = new THREE.Color(), pos = new THREE.Vector3();
      // instance colours must exist before the first render, otherwise the shader is built without them (all white)
      for (i = 0; i < N; i++) { pInt.setColorAt(i, C_INT); tagM.setColorAt(i, tagCol[i % 3]); pTox.setMatrixAt(i, Z0); pInt.setMatrixAt(i, Z0); pCon.setMatrixAt(i, Z0); }
      var B = [0, 0.3, 0.6, 0.8, 1], O = [0, 0.1, 0.86, 0.94, 1], SB = [0, 0.3, 0.6, 0.8, 1], br_ = [0, 0, 0, 0, 0];
      var clock = 0, spin = 0;

      function place(s, i, spread, out) {
        if (s < 0.8) {
          out.set(X(s), Math.sin(ang[i]) * rad[i] * spread, Math.cos(ang[i]) * rad[i] * spread);
        } else {
          var f = (s - 0.8) / 0.2;
          (br[i] ? kidCurve : bowCurve).getPoint(Math.min(1, f), out);
          out.y += Math.sin(ang[i]) * rad[i] * 0.6; out.z += Math.cos(ang[i]) * rad[i] * 0.6;
        }
      }

      var parCol0 = new THREE.Color(0x7a2420), parCol1 = new THREE.Color(0xa8743a);
      api.onFrame(function (t, dt) {
        var k = S.k;
        // overload: liver tissue looks congested/fatty and blood flow in the lobule turns sluggish
        parMat.color.copy(parCol0).lerp(parCol1, k * 0.55);
        parMat.emissive.setHex(0x300000).multiplyScalar(k * (0.6 + 0.4 * Math.sin(t * 3)));
        for (var q = 0; q < NS; q++) {
          var uq = (hash(q + 77) + t * lerp(0.22, 0.09, k)) % 1, cq = corners[q % 6], sideq = (hash(q + 5) - 0.5) * 0.5;
          var ax = cq.x * (1 - uq), az = cq.z * (1 - uq), px = -cq.z, pz = cq.x, pl = Math.sqrt(px * px + pz * pz) || 1;
          dm.position.set(ax + px / pl * sideq * (1 - uq) * 0.6, 0.14, az + pz / pl * sideq * (1 - uq) * 0.6);
          dm.rotation.set(0, 0, 0); dm.scale.setScalar(uq > 0.92 ? (1 - uq) / 0.08 : 1); dm.updateMatrix(); sinI.setMatrixAt(q, dm.matrix);
        }
        sinI.instanceMatrix.needsUpdate = true;
        clock += dt * 0.065;
        spin += dt * lerp(1.2, 4.5, k);
        spokes1.rotation.x = spin; heme.rotation.y = spin * 0.6;
        tags2.rotation.x = clock * 9;
        f1Mat.emissiveIntensity = 0.35 + k * (0.5 + 0.25 * Math.sin(t * 10));
        h1.material.opacity = 0.3 + k * 0.3;
        f2Mat.emissive.setHex(0x0b3b36).lerp(C_HOT, k * (0.25 + 0.2 * Math.sin(t * 4)));
        jam.material.opacity = k * (0.42 + 0.12 * Math.sin(t * 3.3));
        for (var j = 0; j < 5; j++) br_[j] = lerp(B[j], O[j], k);
        for (var i = 0; i < N; i++) {
          var u = (ph[i] + clock) % 1, seg = 0;
          while (seg < 3 && u >= br_[seg + 1]) seg++;
          var f = (u - br_[seg]) / Math.max(1e-4, br_[seg + 1] - br_[seg]);
          var spread = 1;
          if (seg === 1) { f = Math.pow(f, lerp(1, 0.22, k)); spread = 1 + k * 1.7 * f * f; }
          var s = SB[seg] + f * (SB[seg + 1] - SB[seg]);
          place(s, i, spread, pos);
          var sc = 1;
          if (s < 0.03) sc = s / 0.03;
          if (s > 0.95) sc = (1 - s) / 0.05;
          if (seg === 1) { col.copy(C_INT).lerp(C_HOT, k * f * 0.6); sc *= 1 + 0.28 * Math.sin(t * 14 + i * 1.7); pInt.setColorAt(i, col); }
          dm.position.copy(pos); dm.rotation.set(i, t * 2 + i, 0); dm.scale.setScalar(Math.max(0, sc));
          dm.updateMatrix();
          for (var pm_ = 0; pm_ < 3; pm_++) if (pMeshes[pm_] !== pMeshes[seg]) pMeshes[pm_].setMatrixAt(i, Z0);
          pMeshes[seg].setMatrixAt(i, dm.matrix);
          // Faz II etiketi
          var ts = seg >= 2 ? Math.max(0, sc) : 0;
          var ta = t * 2.5 + i;
          dm.position.set(pos.x + Math.cos(ta) * 0.17, pos.y + Math.sin(ta) * 0.17, pos.z + 0.06);
          dm.scale.setScalar(ts); dm.updateMatrix(); tagM.setMatrixAt(i, dm.matrix);
        }
        pTox.instanceMatrix.needsUpdate = pInt.instanceMatrix.needsUpdate = pCon.instanceMatrix.needsUpdate = true;
        tagM.instanceMatrix.needsUpdate = true;
        if (pInt.instanceColor) pInt.instanceColor.needsUpdate = true;
        liverHalo.material.opacity = 0.16 + 0.04 * Math.sin(t * 1.2);
      });

      /* ---- Parçalar (göster/gizle) ve etiketler ---- */
      // procedural fallbacks first; the real GLB meshes are appended to the same names after load
      api.part('Karaciğer dokusu', [liver, hexI]);
      api.part('Lobül kesiti', [lob, lobHalo, lead]);
      api.part('Safra kesesi', [gall], { toggle: false });
      api.part('Kapı toplardamarı', [], { toggle: false });
      api.part('Böbrek', [kidney], { toggle: false });
      api.label('Karaciğer', [-6.4, 2.45, 0.4], { cls: 'big', part: 'Karaciğer dokusu' });
      api.label('Safra kesesi', [-7.9, -1.4, 1.6], { part: 'Safra kesesi' });
      api.label('Kapı toplardamarı', [-4.3, -0.9, 1.6], { part: 'Kapı toplardamarı' });
      api.label('Lobül: kan köşelerden merkez vene akar', [-6.3, -4.9, 1.2], { part: [lob] });
      api.label('Yağda çözünen toksin', [-3.3, 0.95, 0], { part: [pTox] });
      var lF1 = api.label('Faz I · CYP450', [xI, 1.55, 0], { part: [ring1, spokes1, heme] });
      api.label('Reaktif ara ürün', [(xI + xII) / 2, -1.0, 0], { part: [pInt] });
      api.label('Faz II · Konjugasyon', [xII, 1.7, 0], { cls: 'good', part: [ring2, tags2] });
      api.label('Glukuronidasyon · Sülfasyon · Glutatyon', [xII, -1.6, 0], { part: [tags2] });
      api.label('Faz III · Böbrek → idrar', [7.75, 3.95, 0], { part: ['Böbrek', kidTube] });
      api.label('Faz III · Safra → dışkı', [8.3, -4.7, 0], { part: [bowel, bowTube] });
      var lJam = api.label('Darboğaz: ara ürünler birikiyor', [lerp(xI, xII, 0.7), 2.3, 0], { cls: 'warn', part: [pInt] });
      lJam.show(false);

      return {
        setState: function (id) {
          var over = id === 'overload';
          api.tween(S, 'k', over ? 1 : 0, 1.6);
          lJam.show(over);
          lF1.setText(over ? 'Faz I · CYP450 (hızlandı)' : 'Faz I · CYP450');
          if (over) api.moveCamera([1.0, 2.8, 10.5], [1.0, 0, 0], 1.4);
          else api.moveCamera([-0.2, 2.4, 18.5], [-0.2, -0.7, 0], 1.4);
        }
      };
    }
  };
})();
