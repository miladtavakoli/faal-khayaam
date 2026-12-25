{
const $ = id => document.getElementById(id), cv = $('story'), cx = cv.getContext('2d');
const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const plain = s => s.replace(/[\u064b-\u0652\u0670]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا').replace(/ۀ/g, 'ه').replace(/[\u200c\s]+/g, ' ')
  .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();
const P = window.POEMS.map(([n, lines, mean]) => ({ n, lines, mean, key: plain(lines.join(' ')) }));
const byN = n => P.find(p => p.n === n);
const KEY = 'khayyam-fal-1', still = matchMedia('(prefers-reduced-motion:reduce)');
let S = { cur: null, art: 'arch', who: '', mean: true, date: true, match: true, size: 's', past: [], seen: [] }, frame = 0, dl = null;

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
  x.scale(200 / 1080, 200 / 1080); x.translate(0, -(LOOK[k].crop || 840)); ART[k](x);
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
  const p = S.cur && byN(S.cur), L = LOOK[S.art], { ink, accent, tilt = 0, small, fit = 900 } = L, V = 'Vazirmatn, Tahoma, sans-serif';
  // Type sizes in canvas pixels at the finest setting; S.size scales them up.
  const k = { s: 1, m: 1.12, l: 1.24 }[S.size] || 1;
  const B = small ? { title: 29, sub: 23, poem: 43, gap: 92, after: 92, mean: 25, lead: 43, wide: 540, by: 22, wish: 84 }
    : { title: 56, sub: 26, poem: 50, gap: 104, after: 100, mean: 28, lead: 47, wide: 620, by: 24, wish: 104 };
  const T = Object.fromEntries(Object.entries(B).map(([n, v]) => [n, v * k])); T.wide = Math.min(T.wide, fit);
  const right = L.side === 'right', x = right ? 950 : 540, head = L.head || 310, mid = L.mid || 800;
  cx.globalAlpha = 1; cx.drawImage(scene(S.art), 0, 0);
  cx.direction = 'rtl'; cx.textAlign = right ? 'right' : 'center'; cx.textBaseline = 'alphabetic';
  const put = (s, y, font, col, at = 0) => { cx.globalAlpha = Math.max(0, Math.min(1, (t - at) / .22)); cx.font = font; cx.fillStyle = col; cx.fillText(s, x, y); };
  const body = px => `500 ${px}px ${V}`, verse = px => `${px}px Gulzar, ${V}`, who = S.who.trim();
  put('فال خیام', head, small ? `700 ${T.title}px ${V}` : `${T.title}px Lalezar, ${V}`, ink);
  if (!p) {
    put('نیت کن', mid, verse(T.wish), ink);
    put('رباعی‌ات این‌جا می‌نشیند', mid + T.wish * 1.4, body(T.mean), ink);
    cx.globalAlpha = 1; return;
  }
  const sub = [who && 'به نامِ ' + who, S.date && today()].filter(Boolean).join('  •  ');
  if (sub) put(sub, head + T.sub * 1.9, body(T.sub), accent);
  cx.font = verse(T.poem);
  const size = Math.min(T.poem, T.poem * fit / Math.max(...p.lines.map(l => cx.measureText(l).width)));
  cx.font = body(T.mean);
  const says = S.mean ? balance(p.mean, T.wide) : [], tall = 3 * T.gap + T.after + says.length * T.lead;
  const top = Math.max(mid - tall / 2 + T.poem * .5, head + T.sub * 1.9 + T.gap * 1.25);
  p.lines.forEach((l, i) => { // a tipsy scene sways its lines
    const y = top + i * T.gap;
    cx.save(); cx.translate(x, y); cx.rotate(i % 2 ? tilt : -tilt); cx.translate(-x, -y); put(l, y, verse(size), ink, .1 + i * .15); cx.restore();
  });
  let y = top + 3 * T.gap + T.after;
  for (const l of says) { put(l, y, body(T.mean), ink, .74); y += T.lead; }
  put('خیام، رباعی ' + fa(p.n), y + T.by * .4, body(T.by), accent, .78);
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
  $('size-' + S.size).checked = true;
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
document.querySelectorAll('[name=size]').forEach(r => r.onchange = () => { S.size = r.value; refresh(); });
$('who').oninput = e => { S.who = e.target.value; refresh(); };
for (const k of ['mean', 'date', 'match']) $(k).onchange = e => { S[k] = e.target.checked; refresh(); };
$('q').oninput = search;

function start(d) {
  let saved = d && d.art ? d : null;
  if (!saved) try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (saved) S = { ...S, ...saved };
  if (!ART[S.art]) S.art = 'arch';
  if (!['s', 'm', 'l'].includes(S.size)) S.size = 's';
  if (!byN(S.cur)) S.cur = null;
  S.past = S.past.filter(byN); search(); sync(); paint();
  const tile = $('art-' + S.art).parentElement, rail = tile.parentElement; // bring the chosen look into its rail's view
  rail.scrollLeft += tile.getBoundingClientRect().right - rail.getBoundingClientRect().right + 6;
  Promise.all(['70px Gulzar', '84px Lalezar', '500 39px Vazirmatn'].map(f => document.fonts.load(f, 'فال خیام'))).catch(() => {}).then(() => paint());
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(start) : start(hot?.data);
window.claude?.use?.('downloads').then(d => dl = d).catch(() => {});
}
