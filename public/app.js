{
const $ = id => document.getElementById(id), cv = $('story'), cx = cv.getContext('2d');
const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const plain = s => s.replace(/[\u064b-\u0652\u0670]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا').replace(/ۀ/g, 'ه').replace(/[\u200c\s]+/g, ' ')
  .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();
const P = window.POEMS.map(([n, lines, mean]) => ({ n, lines, mean, key: plain(lines.join(' ')) }));
const byN = n => P.find(p => p.n === n);
const KEY = 'khayyam-fal-1', still = matchMedia('(prefers-reduced-motion:reduce)');
let S = { cur: null, art: 'jug', who: '', mean: true, date: true, match: true, fine: false, past: [], seen: [] }, frame = 0, dl = null;

const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const today = () => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
const say = t => $('status').textContent = t;

// The current scene is painted once, then reused under the text.
const buf = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 }); let painted = '';
function scene(name) {
  if (painted !== name) { ART[name](buf.getContext('2d')); painted = name; }
  return buf;
}
const tiles = small => Object.keys(LOOK).filter(k => !LOOK[k].small === !small).map(k => {
  const l = document.createElement('label'), r = document.createElement('input'), t = document.createElement('canvas'), x = t.getContext('2d');
  Object.assign(r, { type: 'radio', name: 'art', id: 'art-' + k, value: k }); t.width = t.height = 200; t.setAttribute('aria-hidden', 'true');
  const [w, left, up] = small ? [520, 280, 1220] : [1080, 0, 840]; // minimal marks need a closer crop
  x.scale(200 / w, 200 / w); x.translate(-left, -up); ART[k](x);
  l.append(r, t, LOOK[k].name); return l;
});
$('arts').append(...tiles(false)); $('arts-min').append(...tiles(true));
function wrap(text, max) {
  const out = []; let l = '';
  for (const w of text.split(' ')) { const t = l ? l + ' ' + w : w; if (l && cx.measureText(t).width > max) { out.push(l); l = w; } else l = t; }
  return out.concat(l);
}
// Narrow the measure while the line count holds, so no single word is left on the last line.
function balance(text, max) {
  const n = wrap(text, max).length; let w = max;
  while (n > 1 && w > max * .55 && wrap(text, w - 10).length === n) w -= 10;
  return wrap(text, w);
}
// t runs 0..1; each piece of text fades in over its own slice.
function paint(t = 1) {
  const p = S.cur && byN(S.cur), { ink, accent, tilt = 0, small } = LOOK[S.art], V = 'Vazirmatn, Tahoma, sans-serif';
  // Type sizes in canvas pixels: full, reduced on request, and the fine type of the minimal scenes.
  const T = small ? { title: 46, sub: 28, subY: 384, poem: 50, gap: 108, top: 640, after: 112, mean: 30, lead: 50, wide: 660, by: 25, wish: 88 }
    : S.fine ? { title: 64, sub: 31, subY: 386, poem: 56, gap: 116, top: 600, after: 114, mean: 32, lead: 53, wide: 700, by: 27, wish: 112 }
    : { title: 84, sub: 36, subY: 396, poem: 76, gap: 142, top: 540, after: 128, mean: 39, lead: 62, wide: 820, by: 32, wish: 150 };
  cx.globalAlpha = 1; cx.drawImage(scene(S.art), 0, 0);
  cx.direction = 'rtl'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
  const put = (s, y, font, col, at = 0) => { cx.globalAlpha = Math.max(0, Math.min(1, (t - at) / .22)); cx.font = font; cx.fillStyle = col; cx.fillText(s, 540, y); };
  const body = px => `500 ${px}px ${V}`, verse = px => `${px}px Gulzar, ${V}`, who = S.who.trim();
  put('فال خیام', 330, `${T.title}px Lalezar, ${V}`, ink);
  if (!p) {
    put('نیت کن', 720, verse(T.wish), ink);
    put('رباعی‌ات این‌جا می‌نشیند', 730 + T.wish * 1.33, body(T.mean + 3), ink);
    cx.globalAlpha = 1; return;
  }
  const sub = [who && 'به نامِ ' + who, S.date && today()].filter(Boolean).join('  •  ');
  if (sub) put(sub, T.subY, body(T.sub), accent);
  cx.font = verse(T.poem);
  const size = Math.min(T.poem, T.poem * 900 / Math.max(...p.lines.map(l => cx.measureText(l).width)));
  const gap = S.mean ? T.gap : T.gap * 1.18, top = S.mean ? T.top : T.top + 50;
  p.lines.forEach((l, i) => { // a tipsy scene sways its lines
    cx.save(); cx.translate(540, top + i * gap); cx.rotate(i % 2 ? tilt : -tilt); cx.translate(-540, -top - i * gap);
    put(l, top + i * gap, verse(size), ink, .1 + i * .15); cx.restore();
  });
  let y = top + 3 * gap + T.after;
  if (S.mean) {
    cx.font = body(T.mean);
    for (const l of balance(p.mean, T.wide)) { put(l, y, body(T.mean), ink, .74); y += T.lead; }
    y += 4;
  }
  put('خیام، رباعی ' + fa(p.n), y, body(T.by), accent, .78);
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
  $('fine').checked = S.fine; $('finebox').hidden = !!LOOK[S.art].small;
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
for (const k of ['mean', 'date', 'match', 'fine']) $(k).onchange = e => { S[k] = e.target.checked; refresh(); };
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
