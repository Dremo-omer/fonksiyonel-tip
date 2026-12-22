{
const MODS = (window.FM_MODULES || []).slice().sort((a, b) => a.no - b.no);
const SC = window.FM_SCENES || {};
const app = document.getElementById('app');
const KEY = 'fma.v1';
let S = { done: {}, quiz: {}, notes: {}, last: '', name: '', fs: 17 };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const escRaw = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// [[...]] marks English words: shown as normal text (lang="en"), read by an English voice in the narration.
const untag = s => String(s == null ? '' : s).replace(/\[\[([^\[\]]+?)\]\]/g, '$1');
const esc = s => escRaw(untag(s));
const md = s => escRaw(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\(\[\[([^\[\]]+?)\]\]\)/g, '<span class="en-p">(<span lang="en">$1</span>)</span>') // "(English term)" can be hidden
  .replace(/\[\[([^\[\]]+?)\]\]/g, '<span lang="en">$1</span>');
const paras = s => String(s || '').split(/\n\s*\n/).map(p => '<p>' + md(p).replace(/\n/g, '<br>') + '</p>').join('');
const arr = x => Array.isArray(x) ? x : [];
// Step titles must never reveal their order: drop leading '1.', '2)', 'Adım 3:' etc.
const unnum = t => String(t == null ? '' : t).replace(/^\s*(?:\d+\s*[.)\-:]|adım\s*\d+\s*[.):\-]?)\s*/i, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
S.pk = S.pk || {}; S.pd = S.pd || {};

/* Quiz widget: multiple choice ({q, options, answer, explain}) or ordering ({type:'order', q, items, explain}). */
function qHTML(q, qi, label) {
  const head = '<p class="qq">' + (label || '') + md(q.q) + '</p>';
  if (q.type === 'order') {
    let ord = shuffle(q.items.map((_, i) => i));
    if (ord.every((v, i) => v === i) && ord.length > 1) ord = ord.slice(1).concat(ord[0]);
    return '<div class="q qo" data-q="' + qi + '">' + head +
      '<p class="cap">Doğru sıraya getirin (ilk yapılacak en üstte): ↑ ↓ ile taşıyın, sonra “Kontrol et”.</p>' +
      '<ol class="ord">' + ord.map(i => '<li data-i="' + i + '"><span class="t">' + md(unnum(q.items[i])) + '</span><span class="mv">' +
        '<button type="button" data-up aria-label="Yukarı taşı">↑</button><button type="button" data-dn aria-label="Aşağı taşı">↓</button></span></li>').join('') +
      '</ol><button class="btn small" type="button" data-check>Kontrol et</button></div>';
  }
  return '<div class="q" data-q="' + qi + '">' + head + '<div class="opts">' +
    (q.options || []).map((o, oi) => '<button type="button" data-o="' + oi + '">' + md(o) + '</button>').join('') + '</div></div>';
}
function bindQ(qe, q, done) {
  if (q.type === 'order') {
    const ol = qe.querySelector('.ord');
    ol.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      const li = b.closest('li');
      if (b.hasAttribute('data-up') && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
      if (b.hasAttribute('data-dn') && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
      b.focus();
    });
    qe.querySelector('[data-check]').onclick = ev => {
      const lis = Array.from(ol.children); let right = 0;
      lis.forEach((li, pos) => { const ok = +li.dataset.i === pos; if (ok) right++; li.classList.add(ok ? 'ok' : 'no'); li.querySelectorAll('button').forEach(x => x.disabled = true); });
      ev.target.remove();
      const all = right === lis.length;
      qe.insertAdjacentHTML('beforeend', '<div class="ex"><b>' + (all ? 'Doğru sıra. ' : right + ' / ' + lis.length + ' doğru yerde. Doğru sıra:') + '</b>' +
        (all ? '' : '<ol>' + q.items.map(t => '<li>' + md(unnum(t)) + '</li>').join('') + '</ol>') + (q.explain ? '<p>' + md(q.explain) + '</p>' : '') + '</div>');
      done && done(all);
    };
    return;
  }
  qe.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    const oi = +b.dataset.o;
    qe.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (+x.dataset.o === q.answer) x.classList.add('ok'); });
    if (oi !== q.answer) b.classList.add('no');
    qe.insertAdjacentHTML('beforeend', '<p class="ex"><b>' + (oi === q.answer ? 'Doğru. ' : 'Doğru cevap: ' + md(q.options[q.answer]) + '. ') + '</b>' + md(q.explain || '') + '</p>');
    done && done(oi === q.answer);
  });
}

const LESSONS = [];
MODS.forEach(m => (m.lessons || []).forEach((l, i) => LESSONS.push({ m, l, i })));
const totalMin = LESSONS.reduce((a, x) => a + (x.l.minutes || 20), 0);
const doneCount = () => LESSONS.filter(x => S.done[x.l.id]).length;
const modDone = m => (m.lessons || []).filter(l => S.done[l.id]).length;
const findLesson = id => LESSONS.findIndex(x => x.l.id === id);

/* font size */
/* English content on/off: hides English-language reading/videos and "(English term)" asides in lessons. */
const applyEn = () => { document.body.classList.toggle('no-en', S.noEn === true); const b = document.getElementById('enTog'); if (b) { b.setAttribute('aria-pressed', String(S.noEn !== true)); b.textContent = S.noEn ? 'İngilizce: kapalı' : 'İngilizce: açık'; } };
const enOk = x => !(S.noEn && x && x.lang === 'en');
const applyFs = () => document.documentElement.style.setProperty('--fs', S.fs + 'px');
applyFs();
(() => { const g = document.querySelector('.fsz'); if (!g) return; const b = document.createElement('button'); b.className = 'tb en'; b.id = 'enTog'; b.type = 'button';
  b.title = 'İngilizce kaynakları ve metin içindeki İngilizce terim parantezlerini göster veya gizle';
  b.onclick = () => { S.noEn = !S.noEn; save(); applyEn(); route(true); }; g.appendChild(b); applyEn(); })();
document.getElementById('fsUp').onclick = () => { S.fs = Math.min(22, S.fs + 1); applyFs(); save(); };
document.getElementById('fsDown').onclick = () => { S.fs = Math.max(14, S.fs - 1); applyFs(); save(); };

/* 3D panels */
let stages = [];
const killStages = () => { stages.forEach(s => s.dispose && s.dispose()); stages = []; };
function panel(id, state, caption, opts) {
  const d = SC[id];
  if (!d) return caption ? '<p class="cap">' + md(caption) + '</p>' : '';
  const sts = d.states || [];
  const cur = sts.find(s => s.id === state) || sts[0] || {};
  return '<div class="sp" data-scene="' + esc(id) + '" data-state="' + esc(cur.id || '') + '">' +
    '<div class="cv"></div><div class="bar">' +
    '<div class="ttl"><span>' + esc(d.title || '') + '</span><button type="button" data-reset>Görünümü sıfırla</button></div>' +
    (d.player ? '<div class="pl"><button type="button" data-step="-1" aria-label="Önceki adım">‹ Önceki</button><b class="pn-t" aria-live="polite">' + stepName(d, cur) + '</b><button type="button" class="nx" data-step="1">Sonraki ›</button></div>' : '') +
    (sts.length > 1 ? '<div class="sts' + (d.player ? ' nums' : '') + '" role="group" aria-label="' + (d.player ? 'Adımlar' : 'Model durumu') + '">' + sts.map(s =>
      '<button type="button" data-st="' + esc(s.id) + '" aria-pressed="' + (s.id === cur.id) + '">' + esc(s.label) + '</button>').join('') + '</div>' : '') +
    '<div class="info">' + infoHTML(cur) + '</div>' +
    (d.player ? '<p class="leg"><i style="background:#8b999f"></i>karbon <i style="background:#e23b30"></i>oksijen <i style="background:#3f74f2"></i>azot <i style="background:#f2c530"></i>kükürt <i style="background:#f2832a"></i>fosfor <i class="r"></i>değişen atom <i style="background:#43b97c"></i>vitamin/mineral <i style="background:#e8a23c"></i>hız kısıtlayıcı enzim <i style="background:#8c7bea"></i>diğer enzim</p>' : '') +
    '<div class="tg" role="group" aria-label="Parçaları göster veya gizle" hidden></div>' +
    '<p class="hint">Bir etikete dokunun: o parçaya yaklaşır ve vurgular. Tek parmak veya sol tıkla döndürün; iki parmakla sıkıştırarak ya da tekerlekle yakınlaştırın; iki parmakla sürükleyerek veya sağ tıkla sürükleyerek kaydırın.</p>' +
    '</div></div>' + (caption ? '<p class="cap">' + md(caption) + '</p>' : '');
}
// Steps of a biochemistry pathway: name above, details as labelled rows.
const stepName = (d, s) => { const i = d.states.indexOf(s); return i > 0 ? 'Adım ' + i + ' / ' + (d.states.length - 1) + ': ' + esc(s.name || '') : 'Genel bakış'; };
const infoHTML = s => '<p>' + md(s && s.info || '') + '</p>' + (s && s.rows ? '<dl>' + s.rows.map(r => '<div' + (r[0] === 'Klinikte' ? ' class="kl"' : '') + '><dt>' + esc(r[0]) + '</dt><dd>' + md(r[1]) + '</dd></div>').join('') + '</dl>' : '');
let lazyIO = null;
function mountStages() {
  if (lazyIO) lazyIO.disconnect();
  // Biochemistry panels start only when they come near the screen, so a lesson never opens several 3D views at once.
  lazyIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { lazyIO.unobserve(e.target); mountStage(e.target); } }), { rootMargin: '300px' }) : null;
  app.querySelectorAll('[data-scene]').forEach(el => { if (lazyIO && SC[el.dataset.scene] && SC[el.dataset.scene].player) lazyIO.observe(el); else mountStage(el); });
}
function mountStage(el) {
    const id = el.dataset.scene, d = SC[id];
    const st = new window.FM_Stage(el.querySelector('.cv'), id);
    stages.push(st);
    if (st.ok && el.dataset.state && d.states && d.states[0] && el.dataset.state !== d.states[0].id) st.setState(el.dataset.state);
    const go = sid => {
      st.setState(sid); el.dataset.state = sid;
      el.querySelectorAll('[data-st]').forEach(x => x.setAttribute('aria-pressed', x.dataset.st === sid));
      const s = d.states.find(x => x.id === sid);
      el.querySelector('.info').innerHTML = infoHTML(s);
      if (d.player) { el.querySelector('.pn-t').innerHTML = stepName(d, s); ends(); }
    };
    const ends = () => el.querySelectorAll('[data-step]').forEach(b => { const j = d.states.findIndex(x => x.id === el.dataset.state) + +b.dataset.step; b.disabled = j < 0 || j >= d.states.length; });
    el.querySelectorAll('[data-st]').forEach(b => b.onclick = () => go(b.dataset.st));
    el.querySelectorAll('[data-step]').forEach(b => b.onclick = () => go(d.states[d.states.findIndex(x => x.id === el.dataset.state) + +b.dataset.step].id));
    if (d.player) ends();
    const r = el.querySelector('[data-reset]'); if (r) r.onclick = () => st.resetView && st.resetView();
    const tg = el.querySelector('.tg');
    if (st.ok && tg) st.onParts = list => {
      tg.hidden = !list.length;
      tg.innerHTML = list.length ? '<span>Göster / gizle:</span>' + list.map(p =>
        '<button type="button" data-part="' + esc(p.name) + '" aria-pressed="' + p.on + '">' + esc(p.name) + '</button>').join('') : '';
      tg.querySelectorAll('[data-part]').forEach(b => b.onclick = () => {
        const on = b.getAttribute('aria-pressed') !== 'true';
        st.setPart(b.dataset.part, on); b.setAttribute('aria-pressed', on);
      });
    };
}

/* 3D biochemistry (scenes/bio/*.js): shown inside the matching lessons and together on #biyokimya. */
const PATHS = window.FM_PATHS || [];
const bioAt = (l, n, last) => PATHS.filter(p => { const at = p.lessons && p.lessons[l.id]; return at === n || (last && at > n); }).map(p =>
  '<div class="blk-scene bio"><h3>3B biyokimya: ' + esc(p.title) + '</h3>' + panel(p.id, 'all', 'Adım adım ilerlemek için “Sonraki” düğmesini kullanın.') + '</div>').join('');
function bioView(id) {
  const p = PATHS.find(x => x.id === id) || PATHS[0], ls = LESSONS.filter(x => p.lessons && p.lessons[x.l.id] != null);
  const sup = arr(window.FM_SUPPS).filter(s => arr(s.path).indexOf(p.id) >= 0);
  return '<section class="band dark"><div class="in"><h1>3B biyokimya</h1><p style="color:#cfe7e6">Vücudun ana kimyasal yolları, gerçek molekül yapılarıyla ve adım adım. Her adımda hangi enzimin çalıştığını, hangi vitamin ve mineralin gerektiğini, neyin engellediğini ve klinikteki karşılığını görürsünüz.</p>' +
    '<div class="bpick" role="group" aria-label="Yol seçin">' + PATHS.map(x => '<a href="#biyokimya-' + esc(x.id) + '"' + (x === p ? ' aria-current="true"' : '') + '><b>' + esc(x.title) + '</b><small>' + esc(x.sub || '') + '</small></a>').join('') + '</div>' +
    '<div class="biobig" id="biobig">' + panel(p.id, 'all', '') + '</div></div></section>' +
    '<section class="band"><div class="in two"><div><h2>Bu yolda adım adım</h2><ol class="steps">' + p.steps.map(s => '<li><div><b>' + esc(s.n) + '</b>' + (arr(s.co).length ? 'Yardımcılar: ' + esc(s.co.join(', ')) : '') + '</div></li>').join('') + '</ol></div>' +
    '<div>' + (ls.length ? '<h2>İlgili dersler</h2><ul class="lessons">' + ls.map(x => '<li><a href="#' + esc(x.l.id) + '"><span class="tick">' + x.m.no + '</span><span><b>' + esc(x.l.title) + '</b></span><span aria-hidden="true">›</span></a></li>').join('') + '</ul>' : '') +
    (sup.length ? '<h2 style="margin-top:28px">Bu yolla ilgili takviyeler</h2><p>' + sup.map(s => '<a class="pill" href="#takviye-' + esc(s.id) + '">' + esc(s.n) + '</a>').join(' ') + '</p>' : '') + '</div></div></section>';
}

/* Takviye rehberi (content/supps.js): searchable reference; reasoning is taught in Modül 14. */
const SUPPS = arr(window.FM_SUPPS);
const EV = { g: ['Güçlü', 'eg'], o: ['Orta', 'eo'], z: ['Zayıf', 'ez'], t: ['Tartışmalı', 'ez'], y: ['Yararsız', 'ey'] };
const evTag = k => '<span class="ev ' + EV[k][1] + '">' + EV[k][0] + '</span>';
function supCard(s, open) {
  const row = (t, v, c) => v && v.length ? '<div' + (c ? ' class="' + c + '"' : '') + '><dt>' + t + '</dt><dd>' + (Array.isArray(v) ? '<ul>' + v.map(x => '<li>' + md(x) + '</li>').join('') + '</ul>' : md(v)) + '</dd></div>' : '';
  return '<details class="sup" id="sup-' + esc(s.id) + '" data-c="' + esc(s.cat) + '" data-e="' + s.use.map(u => u[1]).join('') + '" data-s="' + esc((s.n + ' ' + (s.aka || '') + ' ' + s.use.map(u => u[0]).join(' ') + ' ' + arr(s.inter).join(' ')).toLocaleLowerCase('tr')) + '"' + (open ? ' open' : '') + '>' +
    '<summary><b>' + esc(s.n) + '</b><small>' + md(s.one) + '</small></summary><dl>' +
    '<div><dt>Nerede işe yarar?</dt><dd><ul class="evl">' + s.use.map(u => '<li>' + evTag(u[1]) + ' ' + md(u[0]) + '</li>').join('') + '</ul></dd></div>' +
    row('Biçim', s.form) + row('Çalışılan doz', s.dose) + row('Nasıl alınır', s.how) + row('Üst sınır', s.ul) + row('Kime verilmez / dikkat', s.avoid, 'kl') + row('Etkileşim', s.inter, 'kl') + row('İzlem', s.mon) + '</dl>' +
    (s.pearl ? '<p class="rp"><b>Hap bilgi:</b> ' + md(s.pearl) + '</p>' : '') +
    (arr(s.path).length ? '<p class="rl"><b>3B biyokimya:</b> ' + s.path.map(id => { const p = PATHS.find(x => x.id === id); return p ? '<a href="#biyokimya-' + id + '">' + esc(p.title) + '</a>' : ''; }).filter(Boolean).join(' · ') + '</p>' : '') + '</details>';
}
function supView(id) {
  const cats = SUPPS.map(s => s.cat).filter((c, i, a) => a.indexOf(c) === i);
  return '<section class="band dark"><div class="in"><h1>Takviye rehberi</h1><p style="color:#cfe7e6">' + SUPPS.length + ' takviye için tek bakışta: kanıtı olan kullanım, biçim, doz, alım zamanı, etkileşim ve izlem. Dozlar erişkin içindir ve literatürde çalışılan aralıklardır; hastaya göre doğrulanır. Karar sırası için <a href="#m14" style="color:inherit">Modül 14</a>’e bakın.</p></div></section>' +
    '<section class="band"><div class="in prose supw"><div class="filters"><label class="f grow">Ara <input type="search" id="sq" placeholder="Takviye, yakınma veya ilaç: örneğin varfarin, uyku, migren"></label>' +
    '<label class="f">Tür <select id="sc"><option value="">Hepsi</option>' + cats.map(c => '<option>' + esc(c) + '</option>').join('') + '</select></label>' +
    '<label class="f">Kanıt <select id="se"><option value="">Hepsi</option><option value="g">Güçlü kanıtlı kullanımı olanlar</option><option value="go">Güçlü veya orta</option></select></label></div>' +
    '<p class="cap" id="sn" aria-live="polite"></p>' + SUPPS.map(s => supCard(s, s.id === id)).join('') + '</div></section>';
}
function bindSup(id) {
  const q = document.getElementById('sq'), c = document.getElementById('sc'), e = document.getElementById('se');
  const f = () => { const v = q.value.toLocaleLowerCase('tr').trim(); let n = 0; app.querySelectorAll('.sup').forEach(d => { const ok = (!v || d.dataset.s.includes(v)) && (!c.value || d.dataset.c === c.value) && (!e.value || [...e.value].some(x => d.dataset.e.includes(x))); d.hidden = !ok; n += ok; }); document.getElementById('sn').textContent = n ? n + ' takviye gösteriliyor.' : 'Eşleşen takviye yok. Başka bir kelime deneyin.'; };
  q.oninput = c.onchange = e.onchange = f; f();
  const t = id && document.getElementById('sup-' + id); if (t) t.scrollIntoView();
}

/* blocks */
/* every readable element carries data-k, matching the keys in js/segments.js and the audio timings */
function block(b, n) {
  const k = 'b' + n, K = ' data-k="' + k + '"';
  switch (b.type) {
    case 'h': return '<h3' + K + '>' + md(b.text) + '</h3>';
    case 'p': return '<p' + K + '>' + md(b.text) + '</p>';
    case 'list': return '<ul>' + (b.items || []).map((i, j) => '<li data-k="' + k + '-' + j + '">' + md(i) + '</li>').join('') + '</ul>';
    case 'steps': return '<ol class="steps">' + (b.items || []).map((i, j) => '<li data-k="' + k + '-' + j + '"><div><b>' + md(i.title) + '</b>' + md(i.text) + '</div></li>').join('') + '</ol>';
    case 'callout': {
      const t = { info: 'Bilgi', tip: 'Uygulama ipucu', warn: 'Dikkat', evidence: 'Kanıt düzeyi' }[b.tone] || 'Not';
      return '<div' + K + ' class="co ' + esc(b.tone || 'info') + '"><b class="t">' + esc(t) + (b.title ? ': ' + md(b.title) : '') + '</b>' + paras(b.text) + '</div>';
    }
    case 'table': return '<div' + K + ' class="tw"><table><thead><tr>' + (b.head || []).map(h => '<th>' + md(h) + '</th>').join('') + '</tr></thead><tbody>' +
      (b.rows || []).map(r => '<tr>' + r.map(c => '<td>' + md(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    case 'bars': return '<div' + K + ' class="bars">' + (b.title ? '<b>' + md(b.title) + '</b>' : '') + (b.items || []).map(i =>
      '<div class="r"><span>' + md(i.label) + '</span><div class="tr"><i style="width:' + Math.max(0, Math.min(100, +i.value || 0)) + '%"></i></div>' +
      (i.note ? '<small>' + md(i.note) + '</small>' : '') + '</div>').join('') + '</div>';
    case 'scene': return '<div class="blk-scene">' + panel(b.scene, b.state, b.caption) + '</div>';
    case 'case': return '<div' + K + ' class="case"><b>' + md(b.title || 'Örnek') + '</b>' + paras(b.text) + '</div>';
    case 'reflect': return '<div' + K + ' class="reflect"><b>Kendinize sorun</b>' + paras(b.text) + '</div>';
    case 'priority': return '<div class="prio"><b' + K + '>Öncelik sırası' + (b.title ? ': ' + md(b.title) : '') + '</b><ol class="steps">' +
      (b.items || []).map((it, j) => '<li data-k="' + k + '-' + j + '"><div><b>' + md(unnum(it.title)) + '</b>' + md(it.why || '') + '</div></li>').join('') + '</ol></div>';
    case 'term': return '<p' + K + '><strong>' + md(b.term) + ':</strong> ' + md(b.def) + '</p>';
    default: return b.text ? '<p>' + md(b.text) + '</p>' : '';
  }
}

/* views */
function home() {
  const dc = doneCount(), pct = LESSONS.length ? Math.round(dc / LESSONS.length * 100) : 0;
  const next = LESSONS.find(x => !S.done[x.l.id]);
  const resume = S.last && S.last !== '' ? S.last : (next ? next.l.id : '');
  return '<section class="band dark"><div class="in hero"><div>' +
    '<h1>Fonksiyonel tıbbı adım adım öğrenin</h1>' +
    '<p class="lead">Hastalığın belirtisine değil, kökenine bakan sistem yaklaşımını; hücreden bağırsağa, hormonlardan yaşam tarzına kadar ' + MODS.length + ' modülde, 3B modellerle ve kendinizi sınayarak öğrenin.</p>' +
    '<div class="stats"><div class="stat"><b>' + MODS.length + '</b><span>modül</span></div><div class="stat"><b>' + LESSONS.length + '</b><span>ders</span></div>' +
    (PROFILES.length ? '<div class="stat"><b>' + PROFILES.length + '</b><span>hasta profili</span></div>' : '') +
    '<div class="stat"><b>' + Math.round(totalMin / 60) + ' sa</b><span>çalışma süresi</span></div><div class="stat"><b>%' + pct + '</b><span>tamamlandı</span></div></div>' +
    '<div class="row">' + (resume ? '<a class="btn" href="#' + esc(resume) + '">' + (dc ? 'Kaldığım yerden devam et' : 'İlk derse başla') + '</a>' : '') +
    '<a class="btn ghost" href="#moduller">Tüm modüller</a></div></div>' +
    panel('tree', 'whole', '') + '</div></section>' +
    '<section class="band" id="moduller"><div class="in"><h2>Müfredat</h2><p>Modüller birbirinin üzerine kurulur; sırayla ilerlemeniz önerilir. Her ders bir 3B model, ayrıntılı anlatım, özet ve kısa test içerir.</p>' +
    '<div class="path">' + MODS.map(m => {
      const n = (m.lessons || []).length, d = modDone(m), p = n ? Math.round(d / n * 100) : 0;
      return '<a class="mod" href="#' + esc(m.id) + '"><span class="no' + (p === 100 ? ' full' : '') + '">' + m.no + '</span>' +
        '<div><h3>' + esc(m.title) + '</h3><p>' + esc(m.subtitle || '') + '</p></div>' +
        '<div class="pc"><span>' + d + ' / ' + n + ' ders</span><span class="meter"><i style="width:' + p + '%"></i></span></div></a>';
    }).join('') + '</div></div></section>' +
    '<section class="band" style="background:var(--aqua)"><div class="in two"><div><h2>Nasıl çalışmalı?</h2>' +
    '<ul class="plan">' + [
      ['Haftada 1 modül', 'Günde 30–45 dakika ile bir modül yaklaşık bir haftada biter; program 3 ayda tamamlanır.'],
      ['Önce model', 'Her derse 3B modeli döndürerek başlayın; durum düğmeleriyle sağlıklı ve bozulmuş hali karşılaştırın.'],
      ['Sonra okuma', 'Metni okuyun, “Kendinize sorun” kutularını not defterinize yanıtlayın.'],
      ['Test ve tekrar', 'Ders sonu testini çözün; hafta sonu “Tekrar” bölümünde karışık sorularla bilginizi tazeleyin.'],
      ['Hasta profilleri', 'Her modülde farklı yaş, cinsiyet ve ilaç profilinde 8 hasta: önce kendi öncelik sıranızı kurun, sonra uzman yaklaşımıyla karşılaştırın.'],
      ['Hap bilgiler', 'Günde 10 kart: “Biliyordum” dediklerinizi seyrek, “Tekrar göster” dediklerinizi sık görürsünüz.'],
      ['3B biyokimya', 'Krebs döngüsünden steroid hormonlara 11 yolu “3B biyokimya” sayfasında molekül molekül, adım adım izleyin.'],
      ['Takviye rehberi', 'Doz, biçim, etkileşim ve kanıt için “Takviyeler” sayfasında arayın; karar mantığı Modül 14’te.'],
      ['Vaka', 'Her modülün kapsamlı vakasını kendi cevabınızı yazdıktan sonra örnek cevapla karşılaştırın.']
    ].map(r => '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>').join('') + '</ul></div>' +
    '<div><h2>Bu kurs ne değildir?</h2><div class="notice"><p>Fonksiyonel tıp; iyi kanıtlanmış yaşam tarzı tıbbı ile kanıtı zayıf veya tartışmalı uygulamaları bir arada barındırır. Bu programda her konunun <b>kanıt düzeyi</b> açıkça belirtilir; böylece neyin bilimsel olarak sağlam, neyin pazarlama olduğunu ayırt etmeyi de öğrenirsiniz.</p>' +
    '<p>Kurs; tanı koymak, tedavi önermek ya da ilaçların yerini almak için değildir. Kırmızı bayrak belirtilerde her zaman hekime başvurulur.</p></div>' +
    (dc === LESSONS.length && LESSONS.length ? '<p style="margin-top:16px"><a class="btn" href="#belge">Tamamlama belgemi göster</a></p>' : '') +
    '</div></div></section>';
}

function modView(m) {
  const n = (m.lessons || []).length, d = modDone(m);
  return '<section class="band dark"><div class="in mhead"><div>' +
    '<div class="crumbs"><a href="#">Ana sayfa</a><span>/</span><span>Modül ' + m.no + '</span></div>' +
    '<h1>' + esc(m.title) + '</h1><p class="lead" style="color:#cfe7e6">' + esc(m.subtitle || '') + '</p>' +
    '<p style="color:#a9cfcd">' + d + ' / ' + n + ' ders tamamlandı · yaklaşık ' + (m.lessons || []).reduce((a, l) => a + (l.minutes || 20), 0) + ' dakika</p>' +
    '<a class="btn" href="#' + esc(((m.lessons || []).find(l => !S.done[l.id]) || (m.lessons || [])[0] || {}).id || m.id) + '">' + (d ? 'Devam et' : 'Modüle başla') + '</a></div>' +
    panel(m.scene || 'body', null, '') + '</div></section>' +
    '<section class="band"><div class="in two"><div><h2>Dersler</h2><ul class="lessons">' + (m.lessons || []).map((l, i) =>
      '<li><a href="#' + esc(l.id) + '"><span class="tick' + (S.done[l.id] ? ' ok' : '') + '">' + (S.done[l.id] ? '✓' : i + 1) + '</span>' +
      '<span><b>' + esc(l.title) + '</b><br><small>' + (l.minutes || 20) + ' dk' + (S.quiz[l.id] != null ? ' · test %' + S.quiz[l.id] : '') + '</small></span><span aria-hidden="true">›</span></a></li>').join('') +
    (m.caseStudy ? '<li><a href="#' + esc(m.id) + '-vaka"><span class="tick">V</span><span><b>Vaka çalışması: ' + esc(m.caseStudy.title) + '</b><br><small>Kurgusal vaka, sorular ve örnek cevaplar</small></span><span aria-hidden="true">›</span></a></li>' : '') +
    '</ul>' + (PROFILES.some(p => p.m === m) ? '<h2 style="margin-top:32px">Hasta profilleri</h2><ul class="lessons">' + PROFILES.filter(p => p.m === m).map(p => profLi(p)).join('') + '</ul>' : '') +
    (refsBlock(m) ? '<h2 style="margin-top:32px">Gerçek vakalar ve kaynaklar</h2><div class="prose mrefs">' + refsBlock(m) + '</div>' : '') +
    '</div><div><h2>Bu modülün sonunda</h2><ul class="obj">' + (m.objectives || []).map(o => '<li>' + md(o) + '</li>').join('') + '</ul>' +
    (m.glossary && m.glossary.length ? '<h3 style="margin-top:28px">Modül sözlüğü</h3><div class="gl" style="grid-template-columns:minmax(0,1fr)">' + m.glossary.map(g => '<div><b>' + esc(g.term) + '</b>' + md(g.def) + '</div>').join('') + '</div>' : '') +
    '</div></div></section>';
}

/* Real material that exists online: published case reports, reading and videos (content/refs/mNN.js).
   Every link was opened and checked when it was added. */
const REFS = window.FM_REFS || {};
const refOf = m => REFS[m.id] || {};
const ext = (url, txt) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + txt + ' ↗</a>';
const langTag = l => l ? '<span class="lang">' + (l === 'tr' ? 'Türkçe' : l === 'en' ? 'İngilizce' : esc(l)) + '</span>' : '';
function refCase(c, open) {
  return '<details class="rcase"' + (open ? ' open' : '') + ' id="' + esc(c.id || '') + '"><summary><span class="rk">Gerçek vaka</span><b>' + md(c.title) + '</b>' +
    '<small>' + esc([c.who, c.system].filter(Boolean).join(' · ')) + '</small></summary>' +
    '<div class="rbody">' + paras(c.summary) +
    (c.lesson ? '<p class="rl"><b>Bu vakadan çıkan ders:</b> ' + md(c.lesson) + '</p>' : '') +
    (c.pearl ? '<p class="rp"><b>Hap bilgi:</b> ' + md(c.pearl) + '</p>' : '') +
    '<p class="cite">' + esc(c.cite || '') + '<br>' + ext(c.url, c.free ? 'Makalenin tamamını oku (ücretsiz)' : 'Makaleye git') + '</p></div></details>';
}
function refRead(r) {
  return '<li class="rread"><span class="kind">' + esc(r.kind || 'Kaynak') + '</span> ' + langTag(r.lang) +
    '<b>' + ext(r.url, esc(r.title)) + '</b><small>' + esc([r.by, r.year].filter(Boolean).join(', ')) + '</small>' + (r.why ? '<p>' + md(r.why) + '</p>' : '') + '</li>';
}
function refVid(v) {
  return '<li class="rvid"><span class="kind">Video</span> ' + langTag(v.lang) +
    '<b>' + ext(v.url, esc(v.title)) + '</b><small>' + esc(v.channel || '') + '</small>' + (v.why ? '<p>' + md(v.why) + '</p>' : '') + '</li>';
}
function refsBlock(m, only) {
  const R = refOf(m), cs = arr(R.cases), rd = arr(R.read).filter(enOk), vd = arr(R.videos).filter(enOk);
  if (!cs.length && !rd.length && !vd.length) return '';
  return (cs.length && (!only || only === 'v') ? '<h3>Gerçek vakalar (yayımlanmış vaka raporları)</h3>' + cs.map(c => refCase(c)).join('') : '') +
    (rd.length && (!only || only === 'o') ? '<h3>Okuma kaynakları</h3><ul class="rlist">' + rd.map(refRead).join('') + '</ul>' : '') +
    (vd.length && (!only || only === 'i') ? '<h3>Videolar</h3><ul class="rlist">' + vd.map(refVid).join('') + '</ul>' : '');
}
function lessonRefs(m, l) {
  const R = refOf(m), has = x => arr(x.lessons).indexOf(l.id) >= 0;
  const cs = arr(R.cases).filter(has), rd = arr(R.read).filter(has).filter(enOk), vd = arr(R.videos).filter(has).filter(enOk);
  if (!cs.length && !rd.length && !vd.length) return '';
  return '<div class="lrefs"><h3>Bu dersle ilgili gerçek vakalar ve kaynaklar</h3>' + cs.map(c => refCase(c)).join('') +
    (rd.length || vd.length ? '<ul class="rlist">' + rd.map(refRead).join('') + vd.map(refVid).join('') + '</ul>' : '') + '</div>';
}
function refsView() {
  const f = S.rf || { m: '', t: '' };
  const mods = MODS.filter(m => { const R = refOf(m); return arr(R.cases).length + arr(R.read).length + arr(R.videos).length; });
  const n = k => mods.reduce((a, m) => a + arr(refOf(m)[k]).filter(enOk).length, 0);
  return '<section class="band dark"><div class="in"><h1>Gerçek vakalar ve kaynaklar</h1>' +
    '<p style="color:#cfe7e6">Tıp literatüründe yayımlanmış ' + n('cases') + ' gerçek vaka, ' + n('read') + ' okuma kaynağı ve ' + n('videos') + ' video. Vaka özetleri Türkçe ve kendi sözlerimizle yazıldı; orijinal makaleler çoğunlukla İngilizcedir. Bağlantılar yeni sekmede açılır.</p>' +
    '<p style="color:#a9cfcd;font-size:.92rem">' + (S.noEn ? 'Şu an yalnızca Türkçe okuma kaynakları ve videolar gösteriliyor. İngilizceleri görmek için üstteki “İngilizce: kapalı” düğmesine dokunun.' : 'İngilizce videolarda YouTube’un Ayarlar → Altyazılar → Otomatik çevir → Türkçe seçeneğiyle Türkçe altyazı açabilirsiniz. Yalnızca Türkçe içerik için üstteki “İngilizce: açık” düğmesine dokunun.') + '</p></div></section>' +
    '<section class="band"><div class="in prose"><div class="filters">' +
    '<label>Tür <select id="rft"><option value="">Hepsi</option><option value="v"' + (f.t === 'v' ? ' selected' : '') + '>Gerçek vakalar</option><option value="o"' + (f.t === 'o' ? ' selected' : '') + '>Okuma kaynakları</option><option value="i"' + (f.t === 'i' ? ' selected' : '') + '>Videolar</option></select></label>' +
    '<label>Modül <select id="rfm"><option value="">Tüm modüller</option>' + mods.map(m => '<option value="' + esc(m.id) + '"' + (f.m === m.id ? ' selected' : '') + '>Modül ' + m.no + ': ' + esc(m.title) + '</option>').join('') + '</select></label></div>' +
    (mods.length ? mods.filter(m => !f.m || f.m === m.id).map(m => { const b = refsBlock(m, f.t); return b ? '<h2><a href="#' + esc(m.id) + '">Modül ' + m.no + ': ' + esc(m.title) + '</a></h2>' + b : ''; }).join('')
      : '<p>Kaynaklar yükleniyor veya henüz eklenmedi.</p>') + '</div></section>';
}
function bindRefs() {
  const go = () => { S.rf = { t: document.getElementById('rft').value, m: document.getElementById('rfm').value }; save(); route(true); };
  document.getElementById('rft').onchange = go; document.getElementById('rfm').onchange = go;
}

/* Kartlar (flashcards): cards of a lesson unlock once that lesson is marked complete. Spaced repetition
   (Leitner boxes): "Bildim" moves a card up a box and shows it again after 1, 3, 7, 16, 35 days;
   "Zorlandım" keeps the box and shows it tomorrow; "Bilmedim" sends it back to the start of this session. */
const CARDS = window.FM_CARDS || {};
S.fc = S.fc || {};
const GAPS = [1, 3, 7, 16, 35], DAY = 864e5;
const lessonCards = l => arr(CARDS[l.id]).map((c, i) => Object.assign({ id: l.id + '#' + i, l }, c));
function unlockedCards(mid) {
  return LESSONS.filter(x => S.done[x.l.id] && (!mid || x.m.id === mid)).flatMap(x => lessonCards(x.l).map(c => Object.assign(c, { m: x.m })));
}
const isDue = c => { const r = S.fc[c.id]; return !r || r.due <= Date.now(); };
let fcs = null; // current session {queue, i, shown, done, all}
function cardsView() {
  const all = unlockedCards(''), total = LESSONS.reduce((a, x) => a + lessonCards(x.l).length, 0);
  const head = '<section class="band dark"><div class="in"><h1>Kartlar</h1><p style="color:#cfe7e6">Tamamladığınız derslerin kartlarıyla kısa tekrarlar yapın. Bir kartı bildikçe daha seyrek, zorlandıkça daha sık karşınıza çıkar. Her dersin kartları o ders tamamlandığında açılır.</p></div></section>';
  if (!all.length) {
    const first = LESSONS.find(x => !S.done[x.l.id]) || LESSONS[0];
    return head + '<section class="band"><div class="in"><div class="locked"><b>🔒 Kartlar henüz kilitli</b>' +
      '<p>Kartlar, bir dersi tamamladığınızda o dersin kartlarıyla açılır. Bir dersi bitirip sonundaki “Tamamlandı olarak işaretle” düğmesine dokunun.</p>' +
      (first ? '<a class="btn" href="#' + esc(first.l.id) + '">İlk tamamlanmamış derse git</a>' : '') + '</div>' +
      '<p class="cap">Kursta toplam ' + total + ' kart var.</p></div></section>';
  }
  const f = S.fcm || '';
  const mods = MODS.map(m => { const n = (m.lessons || []).length, d = (m.lessons || []).filter(l => S.done[l.id]).length, c = unlockedCards(m.id); return { m, n, d, c, due: c.filter(isDue).length }; });
  const cur = mods.filter(x => !f || x.m.id === f).flatMap(x => x.c), due = cur.filter(isDue);
  return head + '<section class="band"><div class="in">' +
    '<div class="fcmods" role="group" aria-label="Modül seçin"><button type="button" data-fm="" aria-pressed="' + !f + '">Tüm açık kartlar <small>' + all.filter(isDue).length + ' bekleyen</small></button>' +
    mods.map(x => x.c.length
      ? '<button type="button" data-fm="' + esc(x.m.id) + '" aria-pressed="' + (f === x.m.id) + '">Modül ' + x.m.no + ' <small>' + x.c.length + ' kart · ' + x.due + ' bekleyen' + (x.d === x.n ? ' · ✓ tamamlandı' : ' · ' + x.d + '/' + x.n + ' ders') + '</small></button>'
      : '<button type="button" disabled title="Bu modülde henüz tamamlanmış ders yok">🔒 Modül ' + x.m.no + ' <small>' + x.d + '/' + x.n + ' ders</small></button>').join('') + '</div>' +
    '<div id="fcbox"></div>' +
    '<p class="cap" style="margin-top:14px">' + cur.length + ' açık kart, bugün tekrar zamanı gelen ' + due.length + '. Kursta toplam ' + total + ' kart var.</p></div></section>';
}
function bindCards() {
  app.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => { S.fcm = b.dataset.fm; save(); fcs = null; route(true); });
  const box = document.getElementById('fcbox'); if (!box) return;
  const cur = unlockedCards(S.fcm || '');
  const start = anyway => { const q = shuffle(anyway ? cur : cur.filter(isDue)); fcs = { queue: q, i: 0, done: 0, n: q.length }; draw(); };
  function draw() {
    if (!fcs || fcs.i >= fcs.queue.length) {
      const left = cur.filter(isDue).length;
      box.innerHTML = '<div class="fcdone">' + (fcs && fcs.n ? '<b>Tebrikler, bu tur bitti.</b><p>' + fcs.n + ' kart çalıştınız.</p>' : left ? '' : '<b>Bugünlük tekrar edilecek kart kalmadı.</b><p>Kartlar, hatırlama aralığı dolunca yeniden gelir.</p>') +
        (left ? '<button class="btn" type="button" id="fcGo">' + left + ' bekleyen kartı çalış</button> ' : '') +
        '<button class="btn ghost" type="button" id="fcAll">Tüm açık kartlarla çalış (' + cur.length + ')</button></div>';
      const g = document.getElementById('fcGo'); if (g) g.onclick = () => start(false);
      document.getElementById('fcAll').onclick = () => start(true);
      return;
    }
    const c = fcs.queue[fcs.i];
    box.innerHTML = '<div class="fcard" aria-live="polite"><div class="fmeta">Modül ' + c.m.no + ' · ' + esc(c.l.title) + '<span>' + (fcs.i + 1) + ' / ' + fcs.queue.length + '</span></div>' +
      '<p class="fq">' + md(c.q) + '</p><div class="fa" hidden><p>' + md(c.a) + '</p></div>' +
      '<button class="btn" type="button" id="fcShow">Cevabı göster</button>' +
      '<div class="fgrade" hidden><button type="button" data-g="0" class="g0">Bilmedim</button><button type="button" data-g="1" class="g1">Zorlandım</button><button type="button" data-g="2" class="g2">Bildim</button></div>' +
      '<a class="cap" href="#' + esc(c.l.id) + '">Derse dön ›</a></div>';
    document.getElementById('fcShow').onclick = () => { box.querySelector('.fa').hidden = false; box.querySelector('.fgrade').hidden = false; document.getElementById('fcShow').hidden = true; box.querySelector('[data-g="2"]').focus(); };
    box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = +b.dataset.g, r = S.fc[c.id] || { b: 0 };
      if (g === 0) { r.b = 0; r.due = Date.now(); fcs.queue.push(c); }
      else if (g === 1) { r.due = Date.now() + DAY; }
      else { r.b = Math.min(GAPS.length - 1, (r.b || 0) + (S.fc[c.id] ? 1 : 0)); r.due = Date.now() + GAPS[r.b] * DAY; }
      S.fc[c.id] = r; save(); fcs.i++; draw();
    });
  }
  if (fcs) draw(); else { box.innerHTML = ''; fcs = null; draw(); }
}

function lessonView(idx) {
  const { m, l, i } = LESSONS[idx];
  const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
  const has3d = !!(l.scene && SC[l.scene]);
  const qz = (l.quiz || []);
  return '<section class="band dark" style="padding-block:clamp(20px,3vw,36px)"><div class="in">' +
    '<div class="crumbs"><a href="#">Ana sayfa</a><span>/</span><a href="#' + esc(m.id) + '">Modül ' + m.no + ': ' + esc(m.title) + '</a><span>/</span><span>Ders ' + (i + 1) + ' / ' + m.lessons.length + '</span></div>' +
    '<h1 data-k="title" style="font-size:clamp(28px,3.6vw,44px)">' + esc(l.title) + '</h1>' +
    '<div class="row" style="color:#a9cfcd"><span>' + (l.minutes || 20) + ' dakika</span>' +
    (Reader.has(l.id) || 'speechSynthesis' in window ? '<button class="btn small" id="tts" type="button">Dersi sesli dinle' + (Reader.has(l.id) ? ' (' + Math.round(FM_AUDIO[l.id].d / 60) + ' dk)' : '') + '</button>' : '') +
    (S.done[l.id] ? '<span style="color:#7ee2c1">✓ Tamamlandı</span>' : '') + '</div>' +
    '<p class="hl-tip">İpucu: Metinde bir bölümü seçin, çıkan renklerden birine dokunarak vurgulayın. Vurgularınız “Notlarım” sayfasında da toplanır.</p></div></section>' +
    '<section class="band"><div class="in lesson' + (has3d ? ' has3d' : '') + '">' +
    (has3d ? '<aside>' + panel(l.scene, l.sceneState, l.sceneCaption) + '</aside>' : '') +
    '<article class="prose" id="lessonText">' + (l.blocks || []).map((b, n, a) => block(b, n) + bioAt(l, n, n === a.length - 1)).join('') +
    (arr(l.pearls).length ? '<div class="kp pearls"><b data-k="pr">Hap bilgiler</b><ul>' + l.pearls.map((k, j) => '<li data-k="pr-' + j + '">' + md(k) + '</li>').join('') + '</ul></div>'
      : l.keyPoints && l.keyPoints.length ? '<div class="kp"><b data-k="kp">Akılda kalacaklar</b><ul>' + l.keyPoints.map((k, j) => '<li data-k="kp-' + j + '">' + md(k) + '</li>').join('') + '</ul></div>' : '') +
    lessonRefs(m, l) +
    (qz.length ? '<div class="quiz" id="quiz"><h3>Kendinizi sınayın</h3><p>Seçenekli sorularda bir seçeneğe dokunun; sıralama sorularında maddeleri doğru sıraya getirip kontrol edin.</p>' +
      qz.map((q, qi) => qHTML(q, qi, (qi + 1) + '. ')).join('') +
      '<p class="score" id="score" aria-live="polite"></p></div>' : '') +
    '<h3>Notlarım</h3><label for="note" class="cap" style="display:block;margin-bottom:6px">Bu ders için notlarınız bu cihazda otomatik kaydedilir.</label>' +
    '<textarea id="note" placeholder="Önemli bulduğunuz noktalar, sorularınız…">' + esc(S.notes[l.id] || '') + '</textarea>' +
    '<div class="done-box">' + (S.done[l.id] ? '<b>Bu dersi tamamladınız.</b><button class="btn ghost small" id="undone" type="button">İşareti kaldır</button>'
      : '<b>Dersi bitirdiniz mi?</b><button class="btn" id="markDone" type="button">Tamamlandı olarak işaretle</button>') + '</div>' +
    '<div class="pn">' + (prev ? '<a class="btn ghost small" href="#' + esc(prev.l.id) + '">‹ Önceki ders</a>' : '<span></span>') +
    (i === m.lessons.length - 1 && m.caseStudy ? '<a class="btn small" href="#' + esc(m.id) + '-vaka">Modül vakasına geç ›</a>' :
      next ? '<a class="btn small" href="#' + esc(next.l.id) + '">Sonraki ders ›</a>' : '<a class="btn small" href="#">Ana sayfa</a>') + '</div>' +
    '</article></div></section>';
}

function bindLesson(idx) {
  const { l } = LESSONS[idx];
  const qz = l.quiz || [];
  const ans = {};
  app.querySelectorAll('#quiz .q').forEach(qe => {
    const qi = +qe.dataset.q, q = qz[qi];
    bindQ(qe, q, ok => {
      ans[qi] = ok;
      const n = Object.keys(ans).length;
      if (n === qz.length) {
        const c = Object.values(ans).filter(Boolean).length, p = Math.round(c / qz.length * 100);
        S.quiz[l.id] = p; save();
        document.getElementById('score').textContent = 'Sonuç: ' + c + ' / ' + qz.length + ' (%' + p + ')' + (p >= 60 ? ' — tebrikler, dersi tamamlandı olarak işaretleyebilirsiniz.' : ' — metne bir kez daha göz atıp tekrar deneyebilirsiniz.');
      }
    });
  });
  const note = document.getElementById('note');
  note.oninput = () => { S.notes[l.id] = note.value; if (!note.value) delete S.notes[l.id]; save(); };
  const md1 = document.getElementById('markDone'); if (md1) md1.onclick = () => { S.done[l.id] = Date.now(); save(); route(true); };
  const ud = document.getElementById('undone'); if (ud) ud.onclick = () => { delete S.done[l.id]; save(); route(true); };
  const tts = document.getElementById('tts');
  if (tts) tts.onclick = () => Reader.open(l);
  HL.mount(l.id, document.getElementById('lessonText'));
}

/* Highlighter: select lesson text and pick a colour. Saved per lesson as character offsets inside the
   data-k blocks (plus the text itself, so a later wording change can still find it or drop it). */
S.hl = S.hl || {};
const HL = (() => {
  const COLORS = [['y', 'Sarı'], ['g', 'Yeşil'], ['p', 'Pembe']];
  let pid = null, root = null, bar = null, timer = 0;
  const texts = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), a = []; let n; while ((n = w.nextNode())) a.push(n); return a; };
  const offIn = (el, node, off) => { const r = document.createRange(); r.setStart(el, 0); r.setEnd(node, off); return r.toString().length; };
  function paint(el, a, b, c, id) {
    let pos = 0;
    for (const n of texts(el)) {
      const len = n.nodeValue.length, s = Math.max(a, pos), e = Math.min(b, pos + len);
      if (e > s) {
        let x = n;
        if (s > pos) x = x.splitText(s - pos);
        if (e - s < x.nodeValue.length) x.splitText(e - s);
        const m = document.createElement('mark'); m.className = 'hl hl-' + c; m.dataset.h = id;
        x.parentNode.insertBefore(m, x); m.appendChild(x);
      }
      pos += len;
    }
  }
  function unpaint(id) {
    root.querySelectorAll('mark[data-h="' + id + '"]').forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); });
  }
  function apply() {
    const list = S.hl[pid] || [];
    S.hl[pid] = list.filter(h => {
      const el = root.querySelector('[data-k="' + h.k + '"]'); if (!el) return false;
      const tx = el.textContent;
      if (tx.slice(h.a, h.b) !== h.t) { const i = tx.indexOf(h.t); if (i < 0) return false; h.a = i; h.b = i + h.t.length; }
      paint(el, h.a, h.b, h.c, h.id); return true;
    });
    if (!S.hl[pid].length) delete S.hl[pid];
  }
  function hide() { if (bar) bar.hidden = true; }
  function place(rect) {
    bar.hidden = false;
    const bw = bar.offsetWidth, bh = bar.offsetHeight;
    let top = rect.bottom + 10; if (top + bh > innerHeight - 8) top = Math.max(8, rect.top - bh - 10);
    bar.style.top = top + 'px';
    bar.style.left = Math.max(8, Math.min(innerWidth - bw - 8, rect.left + rect.width / 2 - bw / 2)) + 'px';
  }
  function selection() {
    const sel = getSelection(); if (!sel.rangeCount || sel.isCollapsed) return null;
    const r = sel.getRangeAt(0); if (!root.contains(r.commonAncestorContainer)) return null;
    const out = [];
    root.querySelectorAll('[data-k]').forEach(el => {
      if (!sel.containsNode(el, true)) return;
      const a = el.contains(r.startContainer) ? offIn(el, r.startContainer, r.startOffset) : 0;
      const b = el.contains(r.endContainer) ? offIn(el, r.endContainer, r.endOffset) : el.textContent.length;
      const t = el.textContent.slice(a, b);
      if (b > a && t.trim()) out.push({ k: el.dataset.k, a, b, t });
    });
    return out.length ? { parts: out, rect: r.getBoundingClientRect() } : null;
  }
  function showFor() {
    if (!root || !document.body.contains(root)) return hide();
    const s = selection(); if (!s) return hide();
    bar.innerHTML = '<span>Vurgula:</span>' + COLORS.map(c => '<button type="button" class="hl-' + c[0] + '" data-c="' + c[0] + '" aria-label="' + c[1] + ' ile vurgula"></button>').join('');
    bar.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const s2 = selection(); if (!s2) return hide();
      const list = S.hl[pid] = S.hl[pid] || [];
      const g = Date.now().toString(36);
      s2.parts.forEach((p, i) => {
        const h = Object.assign({ id: g + '-' + i, g, c: b.dataset.c, at: Date.now() }, p);
        list.push(h); paint(root.querySelector('[data-k="' + p.k + '"]'), h.a, h.b, h.c, h.id);
      });
      save(); getSelection().removeAllRanges(); hide();
    });
    place(s.rect);
  }
  function showRemove(m) {
    const id = m.dataset.h, one = (S.hl[pid] || []).find(h => h.id === id), g = one && one.g;
    const ids = (S.hl[pid] || []).filter(h => h.id === id || (g && h.g === g)).map(h => h.id); // one selection = one highlight
    bar.innerHTML = '<button type="button" class="hl-del">Vurguyu sil</button>';
    bar.querySelector('.hl-del').onclick = () => {
      ids.forEach(unpaint); S.hl[pid] = (S.hl[pid] || []).filter(h => ids.indexOf(h.id) < 0); if (!S.hl[pid].length) delete S.hl[pid]; save(); hide();
    };
    place(m.getBoundingClientRect());
  }
  document.addEventListener('selectionchange', () => { clearTimeout(timer); timer = setTimeout(showFor, 250); });
  addEventListener('scroll', hide, { passive: true });
  return {
    mount(id, el) {
      pid = id; root = el;
      if (!bar) {
        bar = document.createElement('div'); bar.className = 'hlbar'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Vurgulayıcı');
        bar.addEventListener('mousedown', e => e.preventDefault()); // keep the selection while a colour is picked
        document.body.appendChild(bar);
      }
      apply();
      root.addEventListener('click', e => { const m = e.target.closest('mark.hl'); if (m && getSelection().isCollapsed) { e.stopPropagation(); showRemove(m); } }, true);
    },
    unmount() { pid = null; root = null; hide(); }
  };
})();


/* Sesli okuma. Kayıtlı ses varsa (audio/<ders>.mp3, Microsoft Emel sinirsel sesi) onu çalar ve
   audio/timings.js'teki zamanlara göre okunan paragrafı vurgular. Kayıt yoksa cihazın kendi
   Türkçe sesine (speechSynthesis) düşer. Paragraflar js/segments.js ile aynı data-k anahtarlarını taşır. */
const Reader = (() => {
  const sy = window.speechSynthesis;
  // A recording is used only if it was made from exactly the current lesson text.
  const recCache = {};
  const rec = id => {
    if (id in recCache) return recCache[id];
    const t = (window.FM_AUDIO || {})[id], x = LESSONS.find(y => y.l.id === id);
    return recCache[id] = t && x && window.FM_SEGS && window.FM_SEGHASH && t.h === FM_SEGHASH(FM_SEGS(x.l)) ? t : null;
  };
  const RATES = [[0.8, 'Yavaş'], [0.9, 'Biraz yavaş'], [1, 'Normal'], [1.15, 'Hızlı'], [1.3, 'Çok hızlı']];
  let L = null, segs = [], at = 0, playing = false, token = 0, bar = null, au = null, tm = null, onText = null;
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const el = k => document.querySelector('#app [data-k="' + k + '"]');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastK = null;
  function mark(k, scroll) {
    if (k === lastK) return; lastK = k;
    document.querySelectorAll('#app .reading').forEach(e => e.classList.remove('reading'));
    const e = k && el(k);
    if (e) { e.classList.add('reading'); if (scroll) e.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); }
  }
  const $ = id => bar && bar.querySelector('#' + id);
  function ui() {
    if (!bar) return;
    $('rPlay').textContent = playing ? 'Duraklat' : 'Oynat';
    if (au) {
      const d = au.duration || (tm && tm.d) || 0;
      $('rPos').textContent = fmt(au.currentTime) + ' / ' + fmt(d);
      if (!$('rSeek').matches(':active')) $('rSeek').value = d ? Math.round(au.currentTime / d * 1000) : 0;
    } else $('rPos').textContent = (Math.min(at, segs.length - 1) + 1) + ' / ' + segs.length;
  }

  /* --- kayıtlı ses --- */
  const idxAt = t => { let i = 0; while (i + 1 < tm.t.length && tm.t[i + 1][1] <= t + 0.05) i++; return i; };
  // Seeking needs HTTP Range support. If the host lacks it, load the lesson MP3 once as a blob,
  // which is always seekable, then jump.
  let blobUrl = null, blobbing = null;
  const canSeek = t => { const s = au.seekable; for (let i = 0; i < s.length; i++) if (s.start(i) <= t && t <= s.end(i) && s.end(i) > 1) return true; return false; };
  function toBlob() {
    if (blobbing) return blobbing;
    const a = au, src = a.src;
    if (bar) $('rPos').textContent = 'Ses hazırlanıyor…';
    return blobbing = fetch(src).then(r => r.blob()).then(b => new Promise(res => {
      if (a !== au) return res();
      blobUrl = URL.createObjectURL(b);
      a.addEventListener('loadedmetadata', res, { once: true });
      a.src = blobUrl;
    }));
  }
  function goTime(t) {
    if (blobUrl || canSeek(t)) { au.currentTime = t; ui(); return; }
    const a = au;
    toBlob().then(() => { if (a !== au) return; au.currentTime = t; if (playing) au.play().catch(() => {}); ui(); }, () => {});
  }
  function seekTo(i) { i = Math.max(0, Math.min(tm.t.length - 1, i)); goTime(tm.t[i][1] + 0.01); mark(tm.t[i][0], true); if (!playing) play(); ui(); }
  function play() { const p = au.play(); playing = true; if (p && p.catch) p.catch(() => { playing = false; ui(); }); ui(); }

  /* --- cihaz sesi (yedek) --- */
  const voices = () => (sy ? sy.getVoices() : []).filter(v => /^tr/i.test(v.lang));
  const score = v => (/natural|doğal|online|neural|premium|enhanced/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0) + (v.localService ? 0 : 1);
  const best = () => { const vs = voices(); return vs.find(v => v.name === S.voice) || vs.slice().sort((a, b) => score(b) - score(a))[0]; };
  function speak() {
    const my = ++token; sy.cancel();
    const s = segs[at];
    if (!s) { playing = false; at = 0; mark(null); ui(); if (bar) $('rPos').textContent = 'Ders bitti'; return; }
    mark(s.k, true);
    const parts = s.text.match(/[^.!?;:]+[.!?;:]*/g) || [s.text];
    const v = best(), t0 = Date.now();
    const ven = (sy.getVoices() || []).find(x => /^en[-_]US/i.test(x.lang)) || (sy.getVoices() || []).find(x => /^en/i.test(x.lang));
    const bits = [];
    parts.forEach(p => p.split(/(\[\[[^\[\]]+?\]\])/).forEach(x => { const en = /^\[\[/.test(x), t = x.replace(/^\[\[|\]\]$/g, '').trim(); if (t) bits.push({ t, en }); }));
    bits.forEach((b, n) => {
      const u = new SpeechSynthesisUtterance(b.t);
      if (b.en) { u.lang = 'en-US'; if (ven) u.voice = ven; } else { u.lang = 'tr-TR'; if (v) u.voice = v; }
      u.rate = (S.rate || 1) * 0.95;
      if (n === bits.length - 1) u.onend = () => {
        if (my !== token || !playing) return;
        if (s.text.length > 80 && Date.now() - t0 < 300) { playing = false; ui(); $('rPos').textContent = 'Ses çalınamadı'; return; }
        at++; speak();
      };
      u.onerror = ev => { if (my === token && !/interrupted|canceled/.test(ev.error)) { playing = false; ui(); } };
      sy.speak(u);
    });
    ui();
  }

  function open(lesson) {
    L = lesson; tm = rec(L.id);
    segs = window.FM_SEGS ? window.FM_SEGS(L) : [];
    if (!tm && (!sy || !segs.length)) return;
    if (bar) close();
    bar = document.createElement('div'); bar.className = 'reader'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Sesli okuma');
    bar.innerHTML = '<div class="rrow"><button type="button" id="rPrev" aria-label="Önceki paragraf">‹ Geri</button>' +
      '<button type="button" id="rPlay" class="main">Oynat</button><button type="button" id="rNext" aria-label="Sonraki paragraf">İleri ›</button>' +
      '<span id="rPos"></span><button type="button" id="rClose" aria-label="Sesli okumayı kapat">Kapat</button></div>' +
      (tm ? '<input type="range" id="rSeek" min="0" max="1000" value="0" aria-label="Konum">' : '') +
      '<div class="rrow">' + (tm ? '<span class="rv">Ses: Emel (doğal Türkçe ses)</span>' : '<label for="rVoice">Ses</label><select id="rVoice"></select>') +
      '<label for="rRate">Hız</label><select id="rRate">' + RATES.map(r => '<option value="' + r[0] + '"' + ((S.rate || 1) == r[0] ? ' selected' : '') + '>' + r[1] + '</option>').join('') + '</select></div>' +
      (tm ? '' : '<p id="rNo" hidden></p>') +
      '<p class="rtip">İpucu: Herhangi bir paragrafa dokunarak okumayı oradan başlatabilirsiniz.</p>';
    document.body.appendChild(bar); document.body.classList.add('has-reader');
    $('rClose').onclick = close;
    $('rRate').onchange = e => { S.rate = +e.target.value; save(); if (au) au.playbackRate = S.rate; else if (playing) speak(); };

    if (tm) {
      au = new Audio('audio/' + L.id + '.mp3'); au.preload = 'auto'; au.playbackRate = S.rate || 1;
      try { au.preservesPitch = true; } catch (e) {}
      const resume = (S.pos || {})[L.id];
      if (resume && resume < tm.d - 5) au.addEventListener("loadedmetadata", () => goTime(resume), { once: true });
      au.ontimeupdate = () => {
        const i = idxAt(au.currentTime); mark(tm.t[i][0], playing); ui();
        S.pos = S.pos || {}; if (Math.abs((S.pos[L.id] || 0) - au.currentTime) > 5) { S.pos[L.id] = Math.floor(au.currentTime); save(); }
      };
      au.onended = () => { playing = false; mark(null); delete (S.pos || {})[L.id]; save(); ui(); $('rPos').textContent = 'Ders bitti'; };
      au.onerror = () => { $('rPos').textContent = 'Ses yüklenemedi'; playing = false; $('rPlay').textContent = 'Oynat'; };
      au.onloadedmetadata = ui;
      $('rPlay').onclick = () => { if (playing) { au.pause(); playing = false; ui(); } else play(); };
      $('rPrev').onclick = () => { const i = idxAt(au.currentTime); seekTo(au.currentTime - tm.t[i][1] > 2 ? i : i - 1); };
      $('rNext').onclick = () => seekTo(idxAt(au.currentTime) + 1);
      $('rSeek').onchange = e => { const d = au.duration || tm.d; goTime(e.target.value / 1000 * d); };
      play();
    } else {
      const fill = () => {
        if (!bar || !$('rVoice')) return;
        const vs = voices(), b = best();
        $('rVoice').innerHTML = vs.length ? vs.map(v => '<option value="' + esc(v.name) + '"' + (b && v.name === b.name ? ' selected' : '') + '>' + esc(v.name.replace(/^Microsoft\s+/i, '')) + '</option>').join('') : '<option>Türkçe ses bulunamadı</option>';
        const no = $('rNo'); no.hidden = vs.some(v => score(v) >= 3);
        no.textContent = (vs.length ? 'Daha doğal bir ses için: ' : 'Cihazınızda Türkçe ses yok. ') + 'bilgisayarda Microsoft Edge tarayıcısını kullanın; Android’de Google Türkçe ses paketini, iPhone’da Ayarlar › Erişilebilirlik › Seslendirme bölümünden Türkçe “Geliştirilmiş” sesi indirin.';
      };
      sy.onvoiceschanged = fill; fill();
      $('rVoice').onchange = e => { S.voice = e.target.value; save(); if (playing) speak(); };
      $('rPlay').onclick = () => { if (playing) { playing = false; token++; sy.cancel(); ui(); } else { playing = true; speak(); } };
      $('rPrev').onclick = () => { at = Math.max(0, at - 1); playing = true; speak(); };
      $('rNext').onclick = () => { at = Math.min(segs.length - 1, at + 1); playing = true; speak(); };
      playing = true; speak();
    }
    onText = ev => {
      if (!bar || ev.target.closest('a,button,textarea,input,select,summary,.sp,.quiz')) return;
      const e = ev.target.closest('[data-k]'); if (!e) return;
      if (tm) { const i = tm.t.findIndex(x => x[0] === e.dataset.k); if (i >= 0) seekTo(i); }
      else { const i = segs.findIndex(x => x.k === e.dataset.k); if (i >= 0) { at = i; playing = true; speak(); } }
    };
    app.addEventListener('click', onText);
  }
  function close() {
    token++; playing = false; if (sy) sy.cancel();
    if (au) { const a = au; au = null; a.ontimeupdate = a.onended = a.onerror = a.onloadedmetadata = null; a.pause(); a.removeAttribute("src"); a.load(); }
    if (blobUrl) URL.revokeObjectURL(blobUrl); blobUrl = null; blobbing = null;
    if (onText) app.removeEventListener('click', onText); onText = null;
    mark(null); lastK = null;
    if (bar) bar.remove(); bar = null;
    document.body.classList.remove('has-reader');
  }
  return { open, close, has: id => !!rec(id) };
})();

function caseView(m) {
  const c = m.caseStudy;
  return '<section class="band dark"><div class="in"><div class="crumbs"><a href="#">Ana sayfa</a><span>/</span><a href="#' + esc(m.id) + '">Modül ' + m.no + '</a><span>/</span><span>Vaka çalışması</span></div>' +
    '<h1 style="font-size:clamp(28px,3.6vw,44px)">' + esc(c.title) + '</h1><p style="color:#cfe7e6">' + esc(c.patient || '') + '</p></div></section>' +
    '<section class="band"><div class="in prose">' + paras(c.story) +
    '<div class="co info"><b class="t">Nasıl çalışılır</b><p>Her soruya önce kendi cevabınızı yazın, sonra “Örnek cevabı göster” düğmesine basın. Bu, gerçek bir klinik düşünme alıştırmasıdır.</p></div>' +
    (c.questions || []).map((q, i) => '<div class="q"><p class="qq">' + (i + 1) + '. ' + md(q.q) + '</p>' +
      '<label class="cap" for="cn' + i + '">Sizin cevabınız</label><textarea id="cn' + i + '" data-k="' + esc(m.id) + '-vaka-' + i + '">' + esc(S.notes[m.id + '-vaka-' + i] || '') + '</textarea>' +
      '<details style="margin-top:10px"><summary class="btn ghost small">Örnek cevabı göster</summary><div class="ex">' + paras(q.answer) + '</div></details></div>').join('') +
    '<div class="pn"><a class="btn ghost small" href="#' + esc(m.id) + '">‹ Modüle dön</a>' +
    (MODS[MODS.indexOf(m) + 1] ? '<a class="btn small" href="#' + esc(MODS[MODS.indexOf(m) + 1].id) + '">Sonraki modül ›</a>' : '<a class="btn small" href="#">Ana sayfa</a>') + '</div></div></section>';
}

let rv = null;
function reviewView() {
  if (!rv) {
    const pool = [];
    const src = LESSONS.filter(x => S.done[x.l.id]);
    (src.length ? src : LESSONS).forEach(x => (x.l.quiz || []).forEach(q => pool.push({ q, x })));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    rv = { list: pool.slice(0, 10), at: 0, ok: 0, from: src.length ? 'tamamladığınız derslerden' : 'tüm derslerden' };
  }
  const head = '<section class="band dark"><div class="in"><h1>Tekrar</h1><p style="color:#cfe7e6">' + esc(rv.from) + ' karışık 10 soru. Düzenli tekrar, bilginin kalıcı olmasının en etkili yoludur.</p></div></section>';
  if (!rv.list.length) return head + '<section class="band"><div class="in"><p>Henüz soru yok.</p></div></section>';
  if (rv.at >= rv.list.length) return head + '<section class="band"><div class="in prose"><h2>Sonuç: ' + rv.ok + ' / ' + rv.list.length + '</h2><p>Yanlış yaptığınız konuların derslerine dönüp “Hap bilgiler” kutusunu yeniden okuyun.</p><button class="btn" id="again" type="button">Yeni 10 soru</button></div></section>';
  const { q, x } = rv.list[rv.at];
  return head + '<section class="band"><div class="in prose"><p class="cap">Soru ' + (rv.at + 1) + ' / ' + rv.list.length + ' · Modül ' + x.m.no + ': ' + esc(x.l.title) + '</p>' +
    qHTML(q, 0, '') +
    '<div class="pn"><a class="btn ghost small" href="#' + esc(x.l.id) + '">Derse git</a><button class="btn small" id="rnext" type="button" hidden>Sonraki soru ›</button></div></div></section>';
}
function bindReview() {
  const ag = document.getElementById('again'); if (ag) ag.onclick = () => { rv = null; route(true); };
  const qe = app.querySelector('.q'); if (!qe || !rv) return;
  const { q } = rv.list[rv.at];
  bindQ(qe, q, ok => {
    if (ok) rv.ok++;
    const n = document.getElementById('rnext'); n.hidden = false; n.focus();
    n.onclick = () => { rv.at++; route(true); };
  });
}

/* ---------- Hasta profilleri ---------- */
const PROFILES = [];
MODS.forEach(m => arr(m.profiles).forEach(p => p && p.id && PROFILES.push(Object.assign({ m }, p))));
const findProf = id => PROFILES.findIndex(p => p.id === id);
const lvl = n => '<span class="lvl" title="Zorluk ' + (n || 1) + '/3">' + [1, 2, 3].map(i => '<i class="' + (i <= (n || 1) ? 'on' : '') + '"></i>').join('') + '</span>';
function profLi(p) {
  return '<li><a href="#' + esc(p.id) + '"><span class="tick' + (S.pd[p.id] ? ' ok' : '') + '">' + (S.pd[p.id] ? '✓' : 'H') + '</span>' +
    '<span><b>' + esc(p.title) + '</b><br><small>' + esc(p.who || '') + '</small></span>' + lvl(p.level) + '</a></li>';
}
function casesView() {
  const systems = Array.from(new Set(PROFILES.map(p => p.system).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'tr'));
  const sel = (id, label, opts) => '<label class="f"><span>' + label + '</span><select id="' + id + '"><option value="">Tümü</option>' + opts.map(o => '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>').join('') + '</select></label>';
  return '<section class="band dark"><div class="in"><h1>Hasta profilleri</h1><p class="lead" style="color:#cfe7e6">' + PROFILES.length +
    ' kurgusal ama gerçekçi klinik profil: farklı yaşlar, cinsiyetler, ilaçlar, meslekler ve yaşam koşulları. Her birinde önce kendi öncelik sıranızı kurun, sonra uzman yaklaşımıyla karşılaştırın.</p></div></section>' +
    '<section class="band"><div class="in"><div class="filters">' +
    '<label class="f grow"><span>Ara</span><input type="search" id="cq" placeholder="ör. metformin, gebe, 70, vardiya"></label>' +
    sel('cs', 'Sistem', systems.map(x => [x, x])) + sel('cg', 'Cinsiyet', [['kadın', 'Kadın'], ['erkek', 'Erkek']]) +
    sel('cl', 'Zorluk', [['1', 'Temel'], ['2', 'Orta'], ['3', 'Karmaşık']]) + sel('cm', 'Modül', MODS.filter(m => PROFILES.some(p => p.m === m)).map(m => [m.id, m.no + '. ' + m.title])) +
    '</div><p class="cap" id="ccount"></p><div class="cards" id="cards">' + PROFILES.map(p =>
      '<a class="card" href="#' + esc(p.id) + '" data-s="' + esc([p.title, p.who, p.complaint, (p.tags || []).join(' '), p.system].join(' ').toLocaleLowerCase('tr')) +
      '" data-sys="' + esc(p.system || '') + '" data-lvl="' + (p.level || 1) + '" data-mod="' + esc(p.m.id) + '" data-sex="' + esc(/kadın/i.test((p.tags || []).join(' ') + ' ' + p.who) ? 'kadın' : /erkek/i.test((p.tags || []).join(' ') + ' ' + p.who) ? 'erkek' : '') + '">' +
      '<span class="top">' + (S.pd[p.id] ? '<span class="done">✓ Çalışıldı</span>' : '<span>Modül ' + p.m.no + '</span>') + lvl(p.level) + '</span>' +
      '<b>' + esc(p.title) + '</b><span class="who">' + esc(p.who || '') + '</span>' +
      '<span class="tags">' + (p.tags || []).slice(0, 5).map(t => '<em>' + esc(t) + '</em>').join('') + '</span></a>').join('') + '</div></div></section>';
}
function bindCases() {
  const ids = ['cq', 'cs', 'cg', 'cl', 'cm'], el = i => document.getElementById(i);
  S.cf = S.cf || {};
  ids.forEach(i => { if (S.cf[i]) el(i).value = S.cf[i]; });
  const run = () => {
    const q = el('cq').value.toLocaleLowerCase('tr').trim(); let n = 0;
    ids.forEach(i => S.cf[i] = el(i).value); save();
    app.querySelectorAll('#cards .card').forEach(c => {
      const ok = (!q || c.dataset.s.includes(q)) && (!el('cs').value || c.dataset.sys === el('cs').value) && (!el('cg').value || c.dataset.sex === el('cg').value) &&
        (!el('cl').value || c.dataset.lvl === el('cl').value) && (!el('cm').value || c.dataset.mod === el('cm').value);
      c.hidden = !ok; if (ok) n++;
    });
    el('ccount').textContent = n + ' profil gösteriliyor';
  };
  ids.forEach(i => el(i).addEventListener('input', run)); run();
}
function profView(idx) {
  const p = PROFILES[idx], prev = PROFILES[idx - 1], next = PROFILES[idx + 1];
  const shown = !!S.pd[p.id];
  const list = a => '<ul>' + (a || []).map(x => '<li>' + md(x) + '</li>').join('') + '</ul>';
  const q = { type: 'order', q: 'Bu hastada yaklaşımınızı öncelik sırasına koyun.', items: (p.priorities || []).map(x => x.title) };
  return '<section class="band dark"><div class="in"><div class="crumbs"><a href="#vakalar">Hasta profilleri</a><span>/</span><a href="#' + esc(p.m.id) + '">Modül ' + p.m.no + '</a><span>/</span><span>' + esc(p.system || '') + '</span></div>' +
    '<h1 style="font-size:clamp(26px,3.4vw,42px)">' + esc(p.title) + '</h1><p class="lead" style="color:#cfe7e6">' + esc(p.who || '') + '</p>' +
    '<div class="row tags dk">' + (p.tags || []).map(t => '<em>' + esc(t) + '</em>').join('') + lvl(p.level) + '</div></div></section>' +
    '<section class="band"><div class="in prose">' +
    '<h3>Ana yakınma</h3><p>' + md(p.complaint) + '</p><h3>Öykü</h3>' + paras(p.history) +
    '<h3>Bulgular</h3>' + list(p.findings) +
    '<h3>Önce siz düşünün</h3><label class="cap" for="pn">Ayırıcı tanınız, dışlamanız gerekenler ve planınız (bu cihazda saklanır):</label>' +
    '<textarea id="pn" data-k="' + esc(p.id) + '">' + esc(S.notes[p.id] || '') + '</textarea>' +
    (q.items.length > 1 ? '<div class="quiz" id="pq">' + qHTML(q, 0, '') + '</div>' : '') +
    '<p><button class="btn ghost small" id="reveal" type="button"' + (shown ? ' hidden' : '') + '>Uzman yaklaşımını göster</button></p>' +
    '<div id="ans"' + (shown ? '' : ' hidden') + '>' +
    ((p.redFlags || []).length ? '<div class="co warn"><b class="t">Önce dışla</b>' + list(p.redFlags) + '</div>' : '') +
    (p.atm ? '<h3>Öncüller, tetikleyiciler, sürdürücüler</h3><div class="atm"><div><b>Öncüller</b>' + list(p.atm.a) + '</div><div><b>Tetikleyiciler</b>' + list(p.atm.t) + '</div><div><b>Sürdürücüler</b>' + list(p.atm.m) + '</div></div>' : '') +
    '<div class="prio"><b>Öncelik sırası</b><ol class="steps">' + (p.priorities || []).map(x => '<li><div><b>' + md(unnum(x.title)) + '</b>' + md(x.why || '') + '</div></li>').join('') + '</ol></div>' +
    (p.pearl ? '<div class="kp pearls"><b>Hap bilgi</b><p>' + md(p.pearl) + '</p></div>' : '') +
    (p.pitfall ? '<div class="co tip"><b class="t">Sık yapılan hata</b><p>' + md(p.pitfall) + '</p></div>' : '') + '</div>' +
    '<div class="pn">' + (prev ? '<a class="btn ghost small" href="#' + esc(prev.id) + '">‹ Önceki profil</a>' : '<a class="btn ghost small" href="#vakalar">‹ Tüm profiller</a>') +
    (next ? '<a class="btn small" href="#' + esc(next.id) + '">Sonraki profil ›</a>' : '<a class="btn small" href="#vakalar">Tüm profiller</a>') + '</div></div></section>';
}
function bindProf(idx) {
  const p = PROFILES[idx];
  const show = () => { document.getElementById('ans').hidden = false; const r = document.getElementById('reveal'); if (r) r.hidden = true; if (!S.pd[p.id]) { S.pd[p.id] = Date.now(); save(); } };
  const t = document.getElementById('pn'); t.oninput = () => { S.notes[p.id] = t.value; if (!t.value) delete S.notes[p.id]; save(); };
  document.getElementById('reveal').onclick = show;
  const qe = app.querySelector('#pq .q');
  if (qe) bindQ(qe, { type: 'order', items: (p.priorities || []).map(x => x.title) }, show);
}

/* ---------- Hap bilgiler (pearl deck) ---------- */
const PEARLS = [];
LESSONS.forEach(x => arr(x.l.pearls).forEach((t, j) => PEARLS.push({ id: x.l.id + '#' + j, t, m: x.m, src: x.l.title, href: x.l.id })));
PROFILES.forEach(p => p.pearl && PEARLS.push({ id: p.id, t: p.pearl, m: p.m, src: p.title, href: p.id }));
let deck = null;
function pearlsView() {
  const f = S.pf || '', mode = S.pmode || 'card';
  const pool = PEARLS.filter(x => !f || x.m.id === f);
  const known = pool.filter(x => (S.pk[x.id] || 0) >= 2).length;
  const head = '<section class="band dark"><div class="in"><h1>Hap bilgiler</h1><p class="lead" style="color:#cfe7e6">' + PEARLS.length +
    ' kısa, akılda kalacak klinik bilgi. Kart modunda “Biliyordum” dediklerinizi daha seyrek, “Tekrar göster” dediklerinizi daha sık görürsünüz.</p></div></section>';
  const controls = '<div class="filters"><label class="f"><span>Modül</span><select id="pf"><option value="">Tüm modüller</option>' +
    MODS.map(m => '<option value="' + esc(m.id) + '"' + (f === m.id ? ' selected' : '') + '>' + m.no + '. ' + esc(m.title) + '</option>').join('') + '</select></label>' +
    '<div class="seg" role="group" aria-label="Görünüm"><button type="button" data-mode="card" aria-pressed="' + (mode === 'card') + '">Kartlar</button><button type="button" data-mode="list" aria-pressed="' + (mode === 'list') + '">Liste</button></div>' +
    '<p class="cap">' + known + ' / ' + pool.length + ' öğrenildi</p></div>';
  if (!pool.length) return head + '<section class="band"><div class="in">' + controls + '<p>Bu modülde henüz hap bilgi yok.</p></div></section>';
  if (mode === 'list') return head + '<section class="band"><div class="in">' + controls + '<ol class="plist">' + pool.map(x =>
    '<li><p>' + md(x.t) + '</p><a class="cap" href="#' + esc(x.href) + '">Modül ' + x.m.no + ' · ' + esc(x.src) + '</a></li>').join('') + '</ol></div></section>';
  if (!deck || deck.f !== f) {
    const w = x => (S.pk[x.id] || 0);
    deck = { f, list: shuffle(pool).sort((a, b) => w(a) - w(b)), at: 0 };
  }
  const x = deck.list[deck.at % deck.list.length];
  return head + '<section class="band"><div class="in">' + controls +
    '<div class="pcard"><p class="cap">Kart ' + (deck.at % deck.list.length + 1) + ' / ' + deck.list.length + '</p><p class="pt">' + md(x.t) + '</p>' +
    '<a class="cap" href="#' + esc(x.href) + '">Kaynak: Modül ' + x.m.no + ' · ' + esc(x.src) + '</a>' +
    '<div class="row"><button class="btn ghost" type="button" id="pagain">Tekrar göster</button><button class="btn" type="button" id="pknow">Biliyordum</button></div></div></div></section>';
}
function bindPearls() {
  const pf = document.getElementById('pf'); pf.onchange = () => { S.pf = pf.value; save(); deck = null; route(true); };
  app.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { S.pmode = b.dataset.mode; save(); route(true); });
  const step = d => { const x = deck.list[deck.at % deck.list.length]; S.pk[x.id] = Math.max(0, (S.pk[x.id] || 0) + d); save();
    if (d < 0) deck.list.splice(Math.min(deck.list.length, deck.at + 4), 0, x); deck.at++; route(true); };
  const k = document.getElementById('pknow'); if (k) k.onclick = () => step(1);
  const a = document.getElementById('pagain'); if (a) a.onclick = () => step(-1);
}

function glossView() {
  const all = [];
  MODS.forEach(m => (m.glossary || []).forEach(g => all.push({ ...g, m })));
  all.sort((a, b) => a.term.localeCompare(b.term, 'tr'));
  return '<section class="band dark"><div class="in"><h1>Sözlük</h1><p style="color:#cfe7e6">' + all.length + ' terim, tüm modüllerden.</p></div></section>' +
    '<section class="band"><div class="in"><label for="gq" class="cap">Terim ara</label><input type="search" id="gq" placeholder="Örneğin: mitokondri, kortizol, zonulin">' +
    '<div class="gl" id="gl">' + all.map(g => '<div data-s="' + esc((g.term + ' ' + g.def).toLocaleLowerCase('tr')) + '"><b>' + esc(g.term) + '</b>' + md(g.def) +
      '<br><small><a href="#' + esc(g.m.id) + '">Modül ' + g.m.no + '</a></small></div>').join('') + '</div></div></section>';
}
function hlList() {
  const ids = Object.keys(S.hl || {}).filter(k => (S.hl[k] || []).length && findLesson(k) >= 0);
  if (!ids.length) return '';
  return '<h2>Vurgularım</h2>' + ids.map(k => { const x = LESSONS[findLesson(k)];
    return '<div class="case"><b><a href="#' + esc(k) + '">Modül ' + x.m.no + ' · ' + esc(x.l.title) + '</a></b><ul class="hlist">' +
      S.hl[k].map(h => '<li><mark class="hl hl-' + esc(h.c) + '">' + esc(h.t) + '</mark></li>').join('') + '</ul></div>'; }).join('');
}
function notesView() {
  const ids = Object.keys(S.notes).filter(k => S.notes[k]);
  const title = k => { const i = findLesson(k); if (i >= 0) return 'Modül ' + LESSONS[i].m.no + ' · ' + LESSONS[i].l.title; const pi = findProf(k); if (pi >= 0) return 'Modül ' + PROFILES[pi].m.no + ' · Hasta profili: ' + PROFILES[pi].title; const mm = MODS.find(m => k.startsWith(m.id + '-vaka')); return mm ? 'Modül ' + mm.no + ' · Vaka cevabı' : k; };
  const link = k => findLesson(k) >= 0 || findProf(k) >= 0 ? k : k.replace(/-\d+$/, '');
  return '<section class="band dark"><div class="in"><h1>Notlarım</h1><p style="color:#cfe7e6">Derslerde ve vakalarda yazdığınız her şey burada toplanır (yalnızca bu cihazda saklanır).</p></div></section>' +
    '<section class="band"><div class="in prose">' + (ids.length ? ids.map(k => '<div class="case"><b><a href="#' + esc(link(k)) + '">' + esc(title(k)) + '</a></b>' + paras(S.notes[k]) + '</div>').join('') +
      '<button class="btn ghost small" id="copyNotes" type="button">Tüm notları kopyala</button> <span id="cpd" class="cap"></span>'
      : '<p>Henüz not yok. Her dersin altındaki “Notlarım” alanına yazdıklarınız burada görünür.</p>') + hlList() + '</div></section>';
}
function certView() {
  const all = doneCount() === LESSONS.length && LESSONS.length;
  return '<section class="band"><div class="in">' + (all ?
    '<div class="cert"><p>Tamamlama belgesi</p><h1>' + esc(S.name || 'Adınız') + '</h1><p>“Fonksiyonel Tıp Akademisi” öz çalışma programının ' + MODS.length + ' modülünü ve ' + LESSONS.length + ' dersini tamamlamıştır.</p>' +
    '<p class="cap">Bu belge resmi bir sertifika değildir; kişisel başarınızı kutlamak içindir.</p></div>' +
    '<div style="max-width:420px;margin:20px auto"><label for="cname" class="cap">Belgede görünecek ad</label><input type="text" id="cname" value="' + esc(S.name) + '"></div>'
    : '<p>Belge, tüm dersler tamamlandığında açılır. Şu an: ' + doneCount() + ' / ' + LESSONS.length + '.</p>') + '</div></section>';
}

/* router */
let lastHash = null;
function route(force) {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!force && h === lastHash) return;
  const same = h === lastHash; lastHash = h;
  Reader.close();
  HL.unmount();
  killStages();
  let html, bind = null;
  const nav2 = k => { const a = document.querySelector('nav.main a[href="#' + k + '"]'); if (a) a.setAttribute('aria-current', 'page'); };
  const li = findLesson(h), mod = MODS.find(m => m.id === h), cm = MODS.find(m => h === m.id + '-vaka' && m.caseStudy);
  document.querySelectorAll('nav.main a').forEach(a => a.removeAttribute('aria-current'));
  const nav = document.querySelector('nav.main a[href="#' + h + '"]'); if (nav) nav.setAttribute('aria-current', 'page');
  if (li >= 0) { html = lessonView(li); bind = () => bindLesson(li); S.last = h; save(); }
  else if (mod) html = modView(mod);
  else if (cm) { html = caseView(cm); bind = () => app.querySelectorAll('textarea[data-k]').forEach(t => t.oninput = () => { S.notes[t.dataset.k] = t.value; if (!t.value) delete S.notes[t.dataset.k]; save(); }); }
  else if (findProf(h) >= 0) { const pi = findProf(h); html = profView(pi); bind = () => bindProf(pi); }
  else if (h === 'vakalar') { html = casesView(); bind = bindCases; }
  else if (h === 'hap') { html = pearlsView(); bind = bindPearls; }
  else if (h === 'biyokimya' || h.startsWith('biyokimya-')) { html = bioView(h.slice(10)); nav2('biyokimya'); }
  else if (h === 'takviyeler' || h.startsWith('takviye-')) { const sid = h.startsWith('takviye-') ? h.slice(8) : ''; html = supView(sid); bind = () => bindSup(sid); nav2('takviyeler'); }
  else if (h === 'kaynaklar') { html = refsView(); bind = bindRefs; }
  else if (h === 'kartlar') { if (!same) fcs = null; html = cardsView(); bind = bindCards; }
  else if (h === 'tekrar') { if (!same) rv = null; html = reviewView(); bind = bindReview; }
  else if (h === 'sozluk') { html = glossView(); bind = () => { const q = document.getElementById('gq'); q.oninput = () => { const v = q.value.toLocaleLowerCase('tr').trim(); app.querySelectorAll('#gl > div').forEach(d => d.hidden = v && !d.dataset.s.includes(v)); }; }; }
  else if (h === 'notlar') { html = notesView(); bind = () => { const b = document.getElementById('copyNotes'); if (b) b.onclick = () => {
      const t = Object.keys(S.notes).map(k => k + '\n' + S.notes[k]).concat(Object.keys(S.hl || {}).map(k => k + ' (vurgular)\n' + S.hl[k].map(h => '• ' + h.t).join('\n'))).join('\n\n');
      navigator.clipboard.writeText(t).then(() => document.getElementById('cpd').textContent = 'Kopyalandı.', () => document.getElementById('cpd').textContent = 'Kopyalanamadı.'); }; }; }
  else if (h === 'belge') { html = certView(); bind = () => { const n = document.getElementById('cname'); if (n) n.oninput = () => { S.name = n.value; save(); app.querySelector('.cert h1').textContent = n.value || 'Adınız'; }; }; }
  else html = home();
  app.innerHTML = html;
  if (bind) bind();
  mountStages();
  if (h === 'moduller') { const t = document.getElementById('moduller'); if (t) t.scrollIntoView(); }
  else if (h.startsWith('biyokimya-')) document.getElementById('biobig').scrollIntoView();
  else if (!same && !h.startsWith('takviye-')) window.scrollTo(0, 0);
}
addEventListener('hashchange', () => route());
if (!MODS.length) app.innerHTML = '<section class="band"><div class="in"><p>Ders içerikleri yüklenemedi. Sayfayı yenileyin.</p></div></section>';
else route(true);

addEventListener('claude:export', e => e.detail.setRows && e.detail.setRows('#app', LESSONS.map(x => ({
  'Modül': x.m.no + '. ' + x.m.title, 'Ders': x.l.title, 'Süre (dk)': String(x.l.minutes || 20), 'Durum': S.done[x.l.id] ? 'Tamamlandı' : 'Bekliyor'
}))));
}
