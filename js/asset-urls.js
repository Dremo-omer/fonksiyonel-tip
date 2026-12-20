/* Hosted 3D model files. The artifact host serves .glb only as uploaded assets (/_blob/<id>),
   so stage.js's loadGLB swaps a file name for its asset url here. Local previews keep using
   assets/anatomy/*.glb. Re-upload with upload_asset and update these ids if a model changes. */
(function () {
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:' || /github\.io$/.test(location.hostname)) return;
  window.FM_ASSET_URLS = {
    'brain.glb': '/_blob/9c4e25afc27d720c04f178352ea5df17',
    'gut.glb': '/_blob/c26d34e7bd85d0ff6ae19db6cf80d7c4',
    'heart.glb': '/_blob/dca026ab1e07933f978d1c6a7db533b1',
    'kidneys.glb': '/_blob/fb96f0dccfd6b4a9017340d60b9a9922',
    'liver.glb': '/_blob/6d7bd8dd5ce1a66ef0ecce3e9a618da9',
    'lungs.glb': '/_blob/e8882beeb7556a1af12911554db863e4',
    'neck.glb': '/_blob/39704588c54dd9be3dfd84f5257fe1b0',
    'skin.glb': '/_blob/b1492a4eef556ee49b7ae288f4bbf3f7'
  };
})();
