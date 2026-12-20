/* Splits a lesson into spoken segments. Shared by the app (to highlight what is being read)
   and by tools/make_audio (to record it), so both always agree on order and keys.
   Each segment: { k: key of the element on the page, text: what is spoken }. */
(function (root) {
  var TONE = { info: 'Bilgi', tip: 'Uygulama ipucu', warn: 'Dikkat', evidence: 'Kanıt düzeyi' };
  function clean(s) {
    return String(s == null ? '' : s).replace(/\*\*/g, '').replace(/\s*→\s*/g, ', ').replace(/\s*[–—]\s*/g, ', ')
      .replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').trim();
  }
  function end(s) { s = clean(s); return s && !/[.!?:;]$/.test(s) ? s + '.' : s; }
  function segs(l) {
    var out = [];
    function add(k, t) { t = clean(t); if (t) out.push({ k: k, text: t }); }
    add('title', end(l.title));
    (l.blocks || []).forEach(function (b, i) {
      var k = 'b' + i;
      switch (b.type) {
        case 'h': case 'p': add(k, end(b.text)); break;
        case 'list': (b.items || []).forEach(function (it, j) { add(k + '-' + j, end(it)); }); break;
        case 'steps': (b.items || []).forEach(function (it, j) { add(k + '-' + j, 'Adım ' + (j + 1) + ': ' + end(it.title) + ' ' + end(it.text)); }); break;
        case 'callout': add(k, (TONE[b.tone] || 'Not') + (b.title ? ': ' + end(b.title) : '.') + ' ' + String(b.text || '').split(/\n\s*\n/).map(end).join(' ')); break;
        case 'case': add(k, 'Örnek: ' + end(b.title || '') + ' ' + String(b.text || '').split(/\n\s*\n/).map(end).join(' ')); break;
        case 'reflect': add(k, 'Kendinize sorun. ' + String(b.text || '').split(/\n\s*\n/).map(end).join(' ')); break;
        case 'term': add(k, end(b.term + ': ' + b.def)); break;
        case 'priority':
          add(k, 'Öncelik sırası' + (b.title ? ': ' + end(b.title) : '.'));
          (b.items || []).forEach(function (it, j) { add(k + '-' + j, (j + 1) + '. ' + end(String(it.title || '').replace(/^\s*(?:\d+\s*[.)\-:]|adım\s*\d+\s*[.):\-]?)\s*/i, '')) + ' ' + end(it.why || '')); });
          break;
        case 'table':
          add(k, 'Tablo. ' + (b.rows || []).map(function (r) {
            return r.map(function (c, ci) { return (b.head && b.head[ci] && ci ? clean(b.head[ci]) + ': ' : '') + clean(c); }).join(', ') + '.';
          }).join(' '));
          break;
        case 'bars': if (b.title) add(k, 'Grafik: ' + end(b.title) + ' ' + (b.items || []).map(function (x) { return end(x.label + (x.note ? ', ' + x.note : '')); }).join(' ')); break;
        default: break;
      }
    });
    if (Array.isArray(l.pearls) && l.pearls.length) {
      add('pr', 'Hap bilgiler.');
      l.pearls.forEach(function (p, j) { add('pr-' + j, end(p)); });
    } else if (l.keyPoints && l.keyPoints.length) {
      add('kp', 'Akılda kalacaklar.');
      l.keyPoints.forEach(function (p, j) { add('kp-' + j, end(p)); });
    }
    return out;
  }
  // Content hash of a lesson's spoken segments: a recording is used only when it matches the current text.
  function seghash(list) {
    var h = 0x811c9dc5, str = list.map(function (x) { return x.k + '|' + x.text; }).join('\n');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  root.FM_SEGHASH = seghash;
  root.FM_SEGS = segs;
  if (typeof module !== 'undefined') module.exports = segs;
})(typeof window !== 'undefined' ? window : globalThis);
