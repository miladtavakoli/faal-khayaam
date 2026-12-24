{
const $ = id => document.getElementById(id), cv = $('story'), cx = cv.getContext('2d');
const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const plain = s => s.replace(/[\u064b-\u0652\u0670]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا').replace(/ۀ/g, 'ه').replace(/[\u200c\s]+/g, ' ')
  .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();
const P = window.POEMS.map(([n, lines, mean]) => ({ n, lines, mean, key: plain(lines.join(' ')) }));
const byN = n => P.find(p => p.n === n);
const KEY = 'khayyam-fal-1', still = matchMedia('(prefers-reduced-motion:reduce)');
let S = { cur: null, art: 'jug', who: '', mean: true, date: true, match: true, past: [], seen: [] }, frame = 0, dl = null;

const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const today = () => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
const say = t => $('status').textContent = t;

// The current scene is painted once, then reused under the text.
const buf = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 }); let painted = '';
function scene(name) {
  if (painted !== name) { ART[name](buf.getContext('2d')); painted = name; }
  return buf;
}
$('arts').append(...Object.keys(LOOK).map(k => {
  const l = document.createElement('label'), r = document.createElement('input'), t = document.createElement('canvas'), x = t.getContext('2d');
  Object.assign(r, { type: 'radio', name: 'art', id: 'art-' + k, value: k }); t.width = t.height = 200; t.setAttribute('aria-hidden', 'true');
  x.scale(200 / 1080, 200 / 1080); x.translate(0, -840); ART[k](x);
  l.append(r, t, LOOK[k].name); return l;
}));
function wrap(text, max) {
  const out = []; let l = '';
  for (const w of text.split(' ')) { const t = l ? l + ' ' + w : w; if (l && cx.measureText(t).width > max) { out.push(l); l = w; } else l = t; }
  return out.concat(l);
}
// t runs 0..1; each piece of text fades in over its own slice.
function paint(t = 1) {
  const p = S.cur && byN(S.cur);
  cx.globalAlpha = 1; cx.drawImage(scene(S.art), 0, 0);
  cx.direction = 'rtl'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
  const put = (s, y, font, col, at = 0) => { cx.globalAlpha = Math.max(0, Math.min(1, (t - at) / .22)); cx.font = font; cx.fillStyle = col; cx.fillText(s, 540, y); }, { ink, accent, tilt = 0 } = LOOK[S.art];
  const V = 'Vazirmatn, Tahoma, sans-serif', who = S.who.trim();
  put('فال خیام', 330, '84px Lalezar, ' + V, ink);
  if (!p) {
    put('نیت کن', 720, '150px Gulzar, ' + V, ink);
    put('رباعی‌ات این‌جا می‌نشیند', 930, '500 42px ' + V, ink);
    cx.globalAlpha = 1; return;
  }
  const sub = [who && 'به نامِ ' + who, S.date && today()].filter(Boolean).join('  •  ');
  if (sub) put(sub, 396, '500 36px ' + V, accent);
  let size = 70; cx.font = size + 'px Gulzar';
  const widest = Math.max(...p.lines.map(l => cx.measureText(l).width));
  size = Math.min(76, size * 900 / widest);
  const gap = S.mean ? 142 : 168, top = S.mean ? 540 : 590;
  p.lines.forEach((l, i) => { // a tipsy scene sways its lines
    cx.save(); cx.translate(540, top + i * gap); cx.rotate(i % 2 ? tilt : -tilt); cx.translate(-540, -top - i * gap);
    put(l, top + i * gap, size + 'px Gulzar, ' + V, ink, .1 + i * .15); cx.restore();
  });
  let y = top + 3 * gap + 128;
  if (S.mean) {
    cx.font = '500 39px ' + V;
    for (const l of wrap(p.mean, 820)) { put(l, y, '500 39px ' + V, ink, .74); y += 62; }
    y += 4;
  }
  put('خیام، رباعی ' + fa(p.n), y, '500 32px ' + V, accent, .78);
  cx.globalAlpha = 1;
}
function reveal() {
  cancelAnimationFrame(frame);
  if (still.matches) return paint();
  const t0 = performance.now(), step = now => { const t = Math.min(1, (now - t0) / 2200); paint(t); if (t < 1) frame = requestAnimationFrame(step); };
  frame = requestAnimationFrame(step);
}
const refresh = () => { cancelAnimationFrame(frame); paint(); sync(); store(); };

function row(p) {
  const b = document.createElement('button'); b.type = 'button';
  b.textContent = fa(p.n) + '. ' + p.lines[0]; b.onclick = () => show(p.n); return b;
}
function note(t) { const e = document.createElement('p'); e.textContent = t; return e; }
function search() {
  const q = plain($('q').value), hit = P.filter(p => !q || (/^\d+$/.test(q) ? String(p.n) === q : p.key.includes(q)));
  $('found').replaceChildren(...(hit.length ? hit.map(row) : [note('رباعی‌ای با این عبارت پیدا نشد. واژهٔ کوتاه‌تری بنویس.')]));
}
function sync() {
  const p = S.cur && byN(S.cur);
  document.documentElement.dataset.art = S.art;
  $('art-' + S.art).checked = true; $('mean').checked = S.mean; $('date').checked = S.date; $('match').checked = S.match; $('matchbox').hidden = !LOOK[S.art].moods;
  if ($('who').value !== S.who) $('who').value = S.who;
  $('draw').textContent = p ? 'یک فال دیگر بگیر' : 'نیت کردم، فالم را بگیر';
  $('save').disabled = $('copy').disabled = !p;
  $('src').href = 'https://ganjoor.net/khayyam/robaee' + (p ? '/sh' + p.n : '');
  $('old').replaceChildren(...(S.past.length ? S.past.map(n => row(byN(n))) : [note('هنوز فالی نگرفته‌ای.')]));
}
function show(n) {
  const p = byN(n); S.cur = n; S.past = [n, ...S.past.filter(x => x !== n)].slice(0, 20);
  sync(); store(); say(''); $('spoken').textContent = p.lines.join('، ') + '. تعبیر: ' + p.mean; reveal();
  const r = cv.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight / 2) cv.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
}
$('draw').onclick = () => { // no repeats until every quatrain has come up
  const moods = S.match && LOOK[S.art].moods, pool = moods ? moods.map(byN) : P;
  let left = pool.filter(p => !S.seen.includes(p.n));
  if (!left.length) { S.seen = S.seen.filter(n => !pool.some(p => p.n === n)); left = pool.filter(p => p.n !== S.cur); }
  const n = left[crypto.getRandomValues(new Uint32Array(1))[0] % left.length].n;
  S.seen.push(n); show(n);
};
$('save').onclick = async () => {
  cancelAnimationFrame(frame); paint();
  const name = `fal-khayyam-${S.cur}.png`;
  try {
    const data = await new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('blob')), 'image/png'));
    if (dl) await dl.save({ filename: name, data });
    else if (window.claude) return say('ذخیره در این نما باز نیست. از پیش‌نمایش اسکرین‌شات بگیر.');
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); }
    say('تصویر آماده شد. حالا در استوری اینستاگرام بارگذاری‌اش کن.');
  } catch { say('تصویر ذخیره نشد. دوباره دکمهٔ ذخیره را بزن.'); }
};
$('copy').onclick = async () => {
  const p = byN(S.cur);
  try { await navigator.clipboard.writeText([...p.lines, '', ...(S.mean ? ['تعبیر: ' + p.mean, ''] : []), 'خیام، رباعی ' + fa(p.n), 'https://ganjoor.net/khayyam/robaee/sh' + p.n].join('\n')); say('متن فال کپی شد.'); }
  catch { say('مرورگر اجازهٔ کپی نداد.'); }
};
document.querySelectorAll('[name=art]').forEach(r => r.onchange = () => { S.art = r.value; refresh(); });
$('who').oninput = e => { S.who = e.target.value; refresh(); };
for (const k of ['mean', 'date', 'match']) $(k).onchange = e => { S[k] = e.target.checked; refresh(); };
$('q').oninput = search;

function start(d) {
  let saved = d && d.art ? d : null;
  if (!saved) try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (saved) S = { ...S, ...saved };
  if (!ART[S.art]) S.art = 'jug';
  if (!byN(S.cur)) S.cur = null;
  S.past = S.past.filter(byN); search(); sync(); paint();
  Promise.all(['70px Gulzar', '84px Lalezar', '500 39px Vazirmatn'].map(f => document.fonts.load(f, 'فال خیام'))).catch(() => {}).then(() => paint());
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(start) : start(hot?.data);
window.claude?.use?.('downloads').then(d => dl = d).catch(() => {});
}
