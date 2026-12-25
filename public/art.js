// Story backgrounds. Each paints a full 1080x1920 scene; text sits above y=1290.
const ART = {};
{
const TAU = Math.PI * 2;
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const grad = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };

function star8(c, x, y, r, fill) { // the eight-pointed tile star
  c.fillStyle = fill; c.beginPath();
  for (let i = 0; i < 16; i++) { const a = i * TAU / 16, q = i % 2 ? r * .765 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); }
  c.fill();
}
function jugPath(c, w, h) { // origin: centre of the foot
  c.beginPath(); c.moveTo(-w * .2, 0);
  c.bezierCurveTo(-w * .32, -h * .1, -w * .52, -h * .28, -w * .5, -h * .46);
  c.bezierCurveTo(-w * .48, -h * .66, -w * .17, -h * .68, -w * .15, -h * .8);
  c.lineTo(-w * .15, -h * .92); c.quadraticCurveTo(-w * .24, -h * .95, -w * .22, -h);
  c.lineTo(w * .22, -h); c.quadraticCurveTo(w * .24, -h * .95, w * .15, -h * .92);
  c.lineTo(w * .15, -h * .8);
  c.bezierCurveTo(w * .17, -h * .68, w * .48, -h * .66, w * .5, -h * .46);
  c.bezierCurveTo(w * .52, -h * .28, w * .32, -h * .1, w * .2, 0); c.closePath();
}
function jug(c, x, y, w, h, body, shade, light, band, dots, handle) {
  c.save(); c.translate(x, y);
  if (handle) { c.strokeStyle = shade; c.lineWidth = w * .075; c.lineCap = 'round'; c.beginPath(); c.moveTo(w * .15, -h * .88);
    c.bezierCurveTo(w * .52, -h * .98, w * .62, -h * .7, w * .42, -h * .58); c.stroke(); }
  jugPath(c, w, h); c.fillStyle = body; c.fill(); c.save(); c.clip();
  if (band) {
    c.fillStyle = band; c.fillRect(-w, -h * .56, w * 2, h * .2);
    for (let i = -4; i <= 4; i++) star8(c, i * w * .155, -h * .46, h * .07 * Math.cos(i * .24), dots);
    c.fillRect(-w, -h * .6, w * 2, h * .012); c.fillRect(-w, -h * .33, w * 2, h * .012); c.fillRect(-w, -h * .86, w * 2, h * .02);
  }
  c.globalAlpha = .45; c.fillStyle = shade; c.beginPath(); c.moveTo(w * .08, 0);
  c.bezierCurveTo(w * .34, -h * .2, w * .34, -h * .58, w * .06, -h * .72); c.lineTo(w * .06, -h * 1.1); c.lineTo(w, -h * 1.1); c.lineTo(w, 0); c.fill();
  c.globalAlpha = .8; c.strokeStyle = light; c.lineWidth = w * .03; c.lineCap = 'round'; c.beginPath();
  c.moveTo(-w * .41, -h * .36); c.bezierCurveTo(-w * .45, -h * .52, -w * .33, -h * .6, -w * .24, -h * .66); c.stroke();
  c.restore();
  c.fillStyle = shade; c.beginPath(); c.ellipse(0, -h, w * .22, h * .022, 0, 0, TAU); c.fill();
  c.restore();
}
const cast = (c, x, y, w, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x + w * .22, y, w * .55, w * .06, 0, 0, TAU); c.fill(); };

ART.jug = c => {
  c.fillStyle = grad(c, 0, 1920, '#086a73', '#0a7f88'); c.fillRect(0, 0, 1080, 1920);
  // far shelf, close to the wall colour
  c.fillStyle = '#075e67'; c.fillRect(0, 1530, 1080, 22);
  [[90, 150, 190], [262, 120, 235], [430, 170, 170], [640, 130, 225], [812, 165, 180], [985, 125, 240]].forEach(([x, w, h], i) =>
    jug(c, x, 1530, w, h, i % 2 ? '#1b99a1' : '#2aa8ae', '#0a747d', '#7fd3d3'));
  // bench
  c.fillStyle = '#7b3a1f'; c.fillRect(0, 1790, 1080, 130); c.fillStyle = '#a9552c'; c.fillRect(0, 1770, 1080, 34);
  [[165, 250], [560, 440], [915, 270]].forEach(([x, w]) => cast(c, x, 1788, w, '#64290f'));
  jug(c, 165, 1788, 250, 330, '#c96a3a', '#7a3415', '#f2b48c', null, null, true);
  jug(c, 915, 1788, 270, 300, '#f3f4ea', '#8fb1b3', '#ffffff', '#1c4fa0', '#f3f4ea');
  jug(c, 545, 1794, 430, 500, '#173f8c', '#0a2057', '#7fb0f0', '#f3f4ea', '#0d8d96', true);
  // the one spilled drop of wine
  c.fillStyle = '#c2183c'; c.beginPath(); c.ellipse(745, 1802, 58, 9, 0, 0, TAU); c.fill();
};
ART.night = c => {
  c.fillStyle = grad(c, 0, 1650, '#0c1c45', '#27519a'); c.fillRect(0, 0, 1080, 1920);
  const r = rnd(41); c.lineCap = 'round';
  for (let i = 0; i < 95; i++) { // stars turning about the pole, as the astronomer saw them
    const R = 120 + i * 16, a = r() * TAU, l = .12 + r() * .3;
    c.globalAlpha = .1 + r() * .16; c.strokeStyle = '#cfe0ff'; c.lineWidth = 2 + r() * 2;
    for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(540, 1330, R, a + k * 2.1, a + k * 2.1 + l); c.stroke(); }
  }
  c.globalAlpha = 1;
  c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(215, 1395, 78, -1.1, 1.1, true); c.arc(265, 1395, 71, 1.783, -1.783); c.fill();
  const hill = (col, p) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, p[0]); c.bezierCurveTo(...p.slice(1)); c.lineTo(1080, 1920); c.lineTo(0, 1920); c.fill(); };
  hill('#2b579b', [1610, 250, 1480, 420, 1700, 1080, 1520]);
  hill('#1d4180', [1700, 300, 1560, 700, 1760, 1080, 1620]);
  // turquoise dome on its drum
  c.fillStyle = '#d9b98a'; c.fillRect(470, 1660, 420, 200); c.fillStyle = '#a88557'; c.fillRect(720, 1660, 170, 200);
  c.fillStyle = '#e6cda3'; c.fillRect(530, 1590, 300, 72); c.fillStyle = '#b2905f'; c.fillRect(710, 1590, 120, 72);
  for (let i = 0; i < 7; i++) star8(c, 552 + i * 43, 1626, 15, '#0d7f88');
  const dome = () => { c.beginPath(); c.moveTo(540, 1592); c.bezierCurveTo(490, 1480, 600, 1420, 680, 1350); c.bezierCurveTo(760, 1420, 870, 1480, 820, 1592); c.closePath(); };
  dome(); c.fillStyle = '#19a5ab'; c.fill(); c.save(); c.clip(); c.fillStyle = '#0b7079'; c.beginPath(); c.moveTo(690, 1340); c.bezierCurveTo(780, 1450, 760, 1540, 740, 1600); c.lineTo(900, 1600); c.lineTo(900, 1340); c.fill();
  c.strokeStyle = '#8fe3df'; c.lineWidth = 9; c.beginPath(); c.moveTo(552, 1560); c.bezierCurveTo(530, 1490, 590, 1440, 640, 1400); c.stroke(); c.restore();
  c.strokeStyle = '#ffe9a8'; c.lineWidth = 6; c.beginPath(); c.moveTo(680, 1352); c.lineTo(680, 1312); c.stroke();
  const arch = (x, w, h, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - w, 1860); c.lineTo(x - w, 1860 - h * .6); c.quadraticCurveTo(x - w, 1860 - h * .85, x, 1860 - h); c.quadraticCurveTo(x + w, 1860 - h * .85, x + w, 1860 - h * .6); c.lineTo(x + w, 1860); c.fill(); };
  arch(680, 74, 176, '#0d7f88'); arch(680, 54, 146, '#ffd23f'); arch(530, 32, 110, '#7a5a34'); arch(832, 32, 110, '#6b4d2b');
  hill('#0c2454', [1800, 300, 1860, 640, 1800, 1080, 1850]);
  // cypresses
  [[395, 330], [960, 390], [1035, 280], [70, 300]].forEach(([x, h]) => { c.fillStyle = '#0a1c42'; c.beginPath(); c.moveTo(x, 1880 - h); c.bezierCurveTo(x + h * .2, 1880 - h * .5, x + h * .16, 1880, x, 1880); c.bezierCurveTo(x - h * .16, 1880, x - h * .2, 1880 - h * .5, x, 1880 - h); c.fill(); });
};
ART.tulip = c => {
  c.fillStyle = grad(c, 0, 1920, '#8f0f29', '#b51f3a'); c.fillRect(0, 0, 1080, 1920);
  c.fillStyle = '#c22c45'; c.beginPath(); c.arc(790, 1560, 250, 0, TAU); c.fill();
  c.fillStyle = '#7a0b22'; c.beginPath(); c.moveTo(0, 1650); c.bezierCurveTo(300, 1550, 620, 1720, 1080, 1600); c.lineTo(1080, 1920); c.lineTo(0, 1920); c.fill();
  const tulip = (x, y, s, lean, p) => {
    c.save(); c.translate(x, y); c.rotate(lean); c.scale(s, s);
    c.strokeStyle = p[3]; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(14, 200, 0, 700); c.stroke();
    const leaf = (d, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 560); c.bezierCurveTo(d * 40, 380, d * 150, 260, d * 135, 130); c.bezierCurveTo(d * 60, 230, d * 5, 330, 0, 560); c.fill(); };
    leaf(-1, p[3]); leaf(1, p[4]);
    const petal = (path, col) => { c.fillStyle = col; c.beginPath(); path(); c.fill(); };
    petal(() => { c.moveTo(0, 10); c.bezierCurveTo(-70, -60, -50, -170, 0, -215); c.bezierCurveTo(50, -170, 70, -60, 0, 10); }, p[2]);
    petal(() => { c.moveTo(0, 14); c.bezierCurveTo(-120, 0, -125, -110, -92, -205); c.bezierCurveTo(-40, -150, 8, -90, 0, 14); }, p[0]);
    petal(() => { c.moveTo(0, 14); c.bezierCurveTo(120, 0, 125, -110, 92, -205); c.bezierCurveTo(40, -150, -8, -90, 0, 14); }, p[1]);
    c.strokeStyle = p[5]; c.lineWidth = 7; c.beginPath(); c.moveTo(-88, -160); c.bezierCurveTo(-108, -100, -96, -50, -62, -20); c.stroke();
    c.restore();
  };
  const far = ['#d84a5c', '#c63a50', '#a92540', '#5c1426', '#4d0e1f', '#ef7f88'];
  for (let i = 0; i < 11; i++) tulip(30 + i * 104, 1640 + (i * 37 % 60), .38, (i % 3 - 1) * .07, far);
  const pink = ['#ff9fae', '#ef7f94', '#d25c77', '#1f6b45', '#165236', '#ffd3da'];
  const gold = ['#ffd23f', '#f2b01e', '#d18a10', '#1f6b45', '#165236', '#fff0b0'];
  const red = ['#ff5a45', '#e63c30', '#b8231f', '#1f6b45', '#165236', '#ffa595'];
  tulip(330, 1640, .75, -.05, pink); tulip(765, 1610, .78, .05, pink);
  tulip(120, 1700, .95, -.08, red); tulip(965, 1690, .98, .08, red); tulip(545, 1600, 1.15, .01, gold);
};

ART.dark = c => { // the candle and the moth
  c.fillStyle = '#0e0b0a'; c.fillRect(0, 0, 1080, 1920);
  const g = c.createRadialGradient(540, 1470, 20, 540, 1470, 640); g.addColorStop(0, '#8a4312'); g.addColorStop(.45, '#3a1c0c'); g.addColorStop(1, '#0e0b0a');
  c.fillStyle = g; c.fillRect(0, 830, 1080, 1090);
  c.fillStyle = '#1d110a'; c.fillRect(0, 1780, 1080, 140); c.fillStyle = '#5a2d12'; c.beginPath(); c.ellipse(540, 1800, 420, 34, 0, 0, TAU); c.fill();
  c.fillStyle = '#b57a26'; c.beginPath(); c.ellipse(540, 1792, 190, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#e8b454'; c.beginPath(); c.ellipse(540, 1778, 176, 26, 0, 0, TAU); c.fill();
  c.fillStyle = '#f3dfb8'; c.beginPath(); c.moveTo(478, 1572); c.quadraticCurveTo(540, 1604, 602, 1566); c.lineTo(602, 1776); c.quadraticCurveTo(540, 1796, 478, 1776); c.fill();
  c.fillStyle = '#c99c62'; c.beginPath(); c.moveTo(560, 1588); c.lineTo(602, 1566); c.lineTo(602, 1776); c.quadraticCurveTo(582, 1786, 560, 1787); c.fill();
  c.fillStyle = '#fff3d6'; c.beginPath(); c.moveTo(478, 1572); c.lineTo(508, 1584); c.lineTo(508, 1662); c.quadraticCurveTo(493, 1690, 478, 1662); c.fill();
  c.strokeStyle = '#2a1408'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(540, 1586); c.lineTo(543, 1546); c.stroke();
  const flame = (k, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(552, 1560 - 215 * k); c.bezierCurveTo(552 + 75 * k, 1560 - 110 * k, 540 + 62 * k, 1562, 540, 1562); c.bezierCurveTo(540 - 68 * k, 1562, 540 - 52 * k, 1560 - 100 * k, 552, 1560 - 215 * k); c.fill(); };
  flame(1, '#ff9d1e'); flame(.72, '#ffd23f'); flame(.4, '#fff6d8');
  c.save(); c.translate(790, 1440); c.rotate(-.5);
  [[1, '#d9a066'], [-1, '#a86c3a']].forEach(([d, col]) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(d * 40, -90, d * 125, -80, d * 98, -8); c.bezierCurveTo(d * 92, 20, d * 40, 24, 0, 0); c.moveTo(0, 6); c.bezierCurveTo(d * 60, 14, d * 84, 62, d * 40, 74); c.bezierCurveTo(d * 16, 70, d * 4, 40, 0, 6); c.fill(); c.fillStyle = '#2a1408'; c.beginPath(); c.arc(d * 72, -36, 10, 0, TAU); c.fill(); });
  c.fillStyle = '#2a1408'; c.beginPath(); c.ellipse(0, 12, 8, 42, 0, 0, TAU); c.fill(); c.restore();
};
ART.plain = c => { // one cup on white
  c.fillStyle = '#fff'; c.fillRect(0, 0, 1080, 1920);
  c.fillStyle = '#a3152f'; c.beginPath(); c.moveTo(400, 1440); c.bezierCurveTo(405, 1590, 470, 1630, 520, 1640); c.lineTo(520, 1690); c.quadraticCurveTo(515, 1712, 462, 1720); c.lineTo(618, 1720); c.quadraticCurveTo(565, 1712, 560, 1690); c.lineTo(560, 1640); c.bezierCurveTo(610, 1630, 675, 1590, 680, 1440); c.closePath(); c.fill();
};
ART.bold = c => { // tile rosettes
  c.fillStyle = '#1a2fd0'; c.fillRect(0, 0, 1080, 1920);
  const spin = (x, y, r, a, col) => { c.save(); c.translate(x, y); c.rotate(a); star8(c, 0, 0, r, col); c.restore(); }, q = TAU / 16;
  const rose = (x, y, r) => {
    spin(x, y, r, 0, '#ff5436'); spin(x, y, r * .88, 0, '#1a2fd0'); spin(x, y, r * .84, 0, '#ffd23f');
    for (let i = 0; i < 16; i++) { c.save(); c.translate(x, y); c.rotate(i * q); c.fillStyle = i % 2 ? '#ff5436' : '#0c1a86'; c.beginPath(); c.moveTo(0, -r * .28); c.quadraticCurveTo(r * .13, -r * .46, 0, -r * .66); c.quadraticCurveTo(-r * .13, -r * .46, 0, -r * .28); c.fill(); c.restore(); }
    spin(x, y, r * .36, q, '#fff'); spin(x, y, r * .28, 0, '#ff5436'); spin(x, y, r * .15, q, '#ffd23f');
  };
  rose(0, 0, 215); rose(1080, 0, 215); rose(540, 1790, 480); rose(20, 1420, 118); rose(1060, 1420, 118);
};
ART.love = c => { // rose and nightingales
  c.fillStyle = grad(c, 0, 1920, '#ffdcdc', '#ffb0bb'); c.fillRect(0, 0, 1080, 1920);
  c.fillStyle = '#ffc9cb'; c.beginPath(); c.arc(540, 1600, 300, 0, TAU); c.fill();
  c.strokeStyle = '#6b2b33'; c.lineCap = 'round'; c.lineWidth = 22; c.beginPath(); c.moveTo(-20, 1800); c.bezierCurveTo(260, 1690, 420, 1770, 560, 1740); c.bezierCurveTo(760, 1690, 900, 1780, 1100, 1700); c.stroke();
  const leaf = (x, y, r, a, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * .5, -r * .42, r, 0); c.quadraticCurveTo(r * .5, r * .42, 0, 0); c.fill(); c.restore(); };
  [[250, 1745, 120, .7], [420, 1755, 110, 1.3], [690, 1720, 120, .5], [860, 1735, 110, 1.6], [120, 1760, 130, -.9], [960, 1730, 130, -1.2], [540, 1750, 110, 1.9]].forEach(([x, y, r, a], i) => leaf(x, y, r, a, i % 2 ? '#1f6b45' : '#2f8557'));
  const rose = (x, y, r, p) => {
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .3; c.fillStyle = i % 2 ? p[0] : p[1]; c.beginPath(); c.arc(x + r * .5 * Math.cos(a), y + r * .5 * Math.sin(a), r * .56, 0, TAU); c.fill(); }
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5; c.fillStyle = i % 2 ? p[2] : p[0]; c.beginPath(); c.arc(x + r * .26 * Math.cos(a), y + r * .26 * Math.sin(a), r * .36, 0, TAU); c.fill(); }
    c.strokeStyle = p[3]; c.lineWidth = r * .08; c.beginPath(); for (let t = 0; t < 11; t += .3) c.lineTo(x + r * .036 * t * Math.cos(t), y + r * .036 * t * Math.sin(t)); c.stroke();
  };
  const red = ['#c8173f', '#a80f33', '#e2365a', '#7a0823'], pink = ['#f0708c', '#dd5575', '#ff97ab', '#b53457'];
  const bird = (x, y, d, p) => {
    c.save(); c.translate(x, y); c.scale(d, 1);
    c.fillStyle = p[1]; c.beginPath(); c.moveTo(-70, 10); c.bezierCurveTo(-150, 40, -190, 110, -215, 190); c.bezierCurveTo(-150, 160, -90, 110, -30, 60); c.fill();
    c.fillStyle = p[0]; c.beginPath(); c.moveTo(150, -118); c.lineTo(108, -100); c.bezierCurveTo(112, 0, 60, 84, -30, 72); c.bezierCurveTo(-100, 60, -110, 0, -60, -36); c.bezierCurveTo(-10, -66, 6, -90, 22, -124); c.bezierCurveTo(40, -170, 100, -168, 110, -128); c.fill();
    c.fillStyle = p[2]; c.beginPath(); c.moveTo(106, -84); c.bezierCurveTo(108, 0, 60, 74, -10, 72); c.bezierCurveTo(50, 30, 58, -40, 106, -84); c.fill();
    c.fillStyle = p[1]; c.beginPath(); c.moveTo(10, -40); c.bezierCurveTo(30, 30, -50, 50, -130, 62); c.bezierCurveTo(-90, 0, -50, -50, 10, -40); c.fill();
    c.fillStyle = '#ffb52e'; c.beginPath(); c.moveTo(108, -134); c.lineTo(152, -118); c.lineTo(106, -106); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(76, -130, 11, 0, TAU); c.fill(); c.fillStyle = '#2a0a14'; c.beginPath(); c.arc(78, -130, 6, 0, TAU); c.fill();
    c.strokeStyle = '#6b2b33'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 70); c.lineTo(6, 108); c.moveTo(28, 62); c.lineTo(36, 104); c.stroke(); c.restore();
  };
  bird(345, 1642, 1, ['#8c2440', '#5a0a24', '#ffb84d']); bird(735, 1616, -1, ['#17808a', '#0b545c', '#ffe3c2']);
  rose(80, 1770, 135, red); rose(1010, 1720, 140, red); rose(545, 1810, 120, pink); rose(270, 1860, 95, pink); rose(800, 1840, 105, red);
};
ART.drunk = c => { // the tilted flask
  c.fillStyle = grad(c, 0, 1700, '#33092c', '#76163f'); c.fillRect(0, 0, 1080, 1920);
  c.fillStyle = '#8f1f49'; c.beginPath(); c.arc(860, 1440, 150, 0, TAU); c.fill();
  c.save(); c.translate(90, 1370); c.rotate(1.92); c.fillStyle = '#ff9a3c'; c.beginPath();
  c.moveTo(-70, 0); c.bezierCurveTo(-190, -40, -175, -230, -34, -270); c.lineTo(-26, -440); c.quadraticCurveTo(-48, -458, -46, -478); c.lineTo(46, -478); c.quadraticCurveTo(48, -458, 26, -440); c.lineTo(34, -270); c.bezierCurveTo(175, -230, 190, -40, 70, 0); c.closePath(); c.fill(); c.save(); c.clip();
  c.fillStyle = '#d96a1c'; c.fillRect(22, -500, 200, 520); c.fillStyle = '#5a0f38'; c.fillRect(-200, -170, 400, 60); for (let i = -3; i <= 3; i++) star8(c, i * 50, -140, 20, '#ffd9a0');
  c.strokeStyle = '#ffd9a0'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-126, -70); c.bezierCurveTo(-140, -140, -110, -210, -60, -236); c.stroke(); c.restore(); c.restore();
  c.strokeStyle = '#e8214f'; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(538, 1540); c.bezierCurveTo(620, 1548, 668, 1600, 676, 1690); c.stroke();
  c.save(); c.translate(690, 1690); c.rotate(-.1); c.fillStyle = '#ffd9a0'; c.beginPath(); c.moveTo(-130, -50); c.bezierCurveTo(-125, 70, -60, 105, -22, 112); c.lineTo(-22, 190); c.lineTo(22, 190); c.lineTo(22, 112); c.bezierCurveTo(60, 105, 125, 70, 130, -50); c.fill();
  c.fillStyle = '#e0a860'; c.beginPath(); c.moveTo(40, -50); c.bezierCurveTo(60, 40, 40, 90, 0, 112); c.bezierCurveTo(70, 105, 125, 70, 130, -50); c.fill();
  c.fillStyle = '#a80f33'; c.beginPath(); c.ellipse(0, -50, 130, 24, 0, 0, TAU); c.fill(); c.restore();
  const wave = (y, h, ph, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 1920); for (let x = 0; x <= 1080; x += 12) c.lineTo(x, y + h * Math.sin(x / 135 + ph)); c.lineTo(1080, 1920); c.fill(); };
  wave(1775, 24, 0, '#e8214f'); wave(1820, 22, 1.7, '#c2183c'); wave(1868, 18, 3.4, '#8f0f2c');
  [[590, 1660, 11], [765, 1590, 14], [812, 1626, 9], [470, 1660, 9]].forEach(([x, y, r]) => { c.fillStyle = '#e8214f'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); });
};
ART.happy = c => { // daf, sun and petals
  c.fillStyle = '#ffc928'; c.fillRect(0, 0, 1080, 1920);
  c.save(); c.beginPath(); c.rect(0, 1270, 1080, 650); c.clip(); c.fillStyle = '#ffb000'; for (let i = 0; i < 24; i += 2) { c.beginPath(); c.moveTo(540, 1700); c.arc(540, 1700, 900, i * TAU / 24, (i + 1) * TAU / 24); c.fill(); } c.restore(); c.fillStyle = grad(c, 1268, 1520, '#ffc928', 'rgba(255,201,40,0)'); c.fillRect(0, 1268, 1080, 252);
  const r = rnd(77), cols = ['#e8324f', '#0d8d96', '#fff', '#ff7a1a'];
  for (let i = 0; i < 46; i++) { const x = r() * 1080, y = i < 12 ? r() * 215 : 1290 + r() * 560; c.save(); c.translate(x, y); c.rotate(r() * TAU); c.fillStyle = cols[i % 4]; c.beginPath(); c.ellipse(0, 0, 20, 9, 0, 0, TAU); c.fill(); c.restore(); }
  c.fillStyle = '#e09400'; c.beginPath(); c.arc(566, 1712, 312, 0, TAU); c.fill();
  c.fillStyle = '#8a3a12'; c.beginPath(); c.arc(540, 1690, 312, 0, TAU); c.fill(); c.fillStyle = '#b9571f'; c.beginPath(); c.arc(534, 1684, 298, 0, TAU); c.fill();
  c.fillStyle = '#fff3d9'; c.beginPath(); c.arc(540, 1690, 272, 0, TAU); c.fill();
  star8(c, 540, 1690, 200, '#e8324f'); star8(c, 540, 1690, 164, '#fff3d9'); star8(c, 540, 1690, 140, '#0d8d96'); star8(c, 540, 1690, 70, '#ffc928');
  c.strokeStyle = '#f7e6b0'; c.lineWidth = 7; for (let i = 0; i < 28; i++) { const a = i * TAU / 28; c.beginPath(); c.arc(540 + 292 * Math.cos(a), 1690 + 292 * Math.sin(a), 13, 0, TAU); c.stroke(); }
  const pom = (x, y, s, lean) => { c.save(); c.translate(x, y); c.rotate(lean); c.scale(s, s); c.fillStyle = '#c8173f'; c.beginPath(); c.moveTo(-34, -108); c.lineTo(-46, -168); c.lineTo(-16, -142); c.lineTo(0, -176); c.lineTo(16, -142); c.lineTo(46, -168); c.lineTo(34, -108); c.bezierCurveTo(150, -90, 150, 110, 0, 118); c.bezierCurveTo(-150, 110, -150, -90, -34, -108); c.fill();
    c.fillStyle = '#970f30'; c.beginPath(); c.moveTo(34, -108); c.bezierCurveTo(150, -90, 150, 110, 0, 118); c.bezierCurveTo(90, 60, 80, -60, 34, -108); c.fill();
    c.strokeStyle = '#ff8b9c'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(-84, 6); c.quadraticCurveTo(-84, -50, -46, -76); c.stroke(); c.restore(); };
  pom(135, 1770, 1.15, -.15); pom(955, 1780, 1.1, .18); pom(860, 1860, .7, -.1);
};
ART.sad = c => { // rain on the window, a wilted flower
  c.fillStyle = grad(c, 0, 1800, '#1f2c3b', '#4c6176'); c.fillRect(0, 0, 1080, 1920);
  const r = rnd(9); c.lineCap = 'round'; c.strokeStyle = '#c3d6e8';
  for (let i = 0; i < 150; i++) { const x = r() * 1200, y = r() * 1700, l = 40 + r() * 70; c.globalAlpha = .07 + r() * .13; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x - l * .16, y + l); c.stroke(); }
  c.globalAlpha = 1; c.fillStyle = '#5d7388'; c.beginPath(); c.moveTo(0, 1700); c.bezierCurveTo(300, 1600, 560, 1720, 1080, 1620); c.lineTo(1080, 1920); c.lineTo(0, 1920); c.fill();
  c.fillStyle = '#17212d'; c.fillRect(0, 1812, 1080, 108); c.fillStyle = '#2b3a4a'; c.fillRect(0, 1796, 1080, 26);
  c.fillStyle = '#121a24'; c.beginPath(); c.ellipse(540, 1812, 250, 15, 0, 0, TAU); c.fill();
  c.strokeStyle = '#3f6a58'; c.lineWidth = 13; c.beginPath(); c.moveTo(440, 1540); c.bezierCurveTo(450, 1330, 640, 1290, 690, 1440); c.stroke();
  c.fillStyle = '#3f6a58'; c.beginPath(); c.moveTo(462, 1430); c.bezierCurveTo(400, 1400, 340, 1440, 330, 1530); c.bezierCurveTo(390, 1520, 440, 1490, 462, 1430); c.fill();
  c.save(); c.translate(694, 1450); c.rotate(-.15); [[-34, .35, '#8f3350'], [34, -.35, '#a8405e'], [0, 0, '#c4577a']].forEach(([x, a, col]) => { c.save(); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, -10); c.bezierCurveTo(62, 10, 52, 110, 0, 142); c.bezierCurveTo(-52, 110, -62, 10, 0, -10); c.fill(); c.restore(); }); c.restore();
  jug(c, 440, 1804, 230, 290, '#7f97ac', '#3b4f63', '#c8d9e8');
  c.strokeStyle = '#26384a'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(400, 1615); c.lineTo(422, 1652); c.lineTo(402, 1682); c.lineTo(430, 1722); c.stroke();
  [[640, 1790, .2], [740, 1784, -.3], [842, 1792, .1]].forEach(([x, y, a], i) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = i % 2 ? '#8f3350' : '#c4577a'; c.beginPath(); c.ellipse(0, 0, 40, 14, 0, 0, TAU); c.fill(); c.restore(); });
};

// Minimal scenes: one flat ground, one small mark.
const flat = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, 1080, 1920); };
const pen = (c, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };
ART.line = c => { // a jug in one stroke
  flat(c, '#f4f5f5'); pen(c, '#1b1f22', 4); c.beginPath(); c.moveTo(300, 1610); c.lineTo(500, 1610);
  c.bezierCurveTo(440, 1575, 420, 1490, 480, 1450); c.bezierCurveTo(508, 1430, 514, 1410, 512, 1376); c.lineTo(498, 1350); c.lineTo(582, 1350); c.lineTo(568, 1376);
  c.bezierCurveTo(566, 1410, 572, 1430, 600, 1450); c.bezierCurveTo(660, 1490, 640, 1575, 580, 1610); c.lineTo(780, 1610);
  c.moveTo(569, 1388); c.bezierCurveTo(660, 1350, 700, 1440, 627, 1478); c.stroke();
};
ART.horizon = c => { // sun on the edge of the plain
  flat(c, '#dbe7ea'); c.fillStyle = '#e4502e'; c.beginPath(); c.arc(540, 1540, 78, Math.PI, 0); c.fill();
  pen(c, '#1d3a42', 3); c.beginPath(); c.moveTo(240, 1541); c.lineTo(840, 1541); c.stroke();
};
ART.moon = c => { // thin moon
  flat(c, '#14181c'); c.fillStyle = '#f0e6c8'; c.beginPath(); c.arc(540, 1480, 62, -1.1, 1.1, true); c.arc(570, 1480, 62.7, 2.066, -2.066); c.fill();
};
ART.sprig = c => { // the green that grows from the clay
  flat(c, '#e2ebdd'); pen(c, '#2c5a3c', 4); c.beginPath(); c.moveTo(540, 1620); c.bezierCurveTo(532, 1540, 552, 1460, 540, 1370); c.stroke();
  [[1580, 1], [1530, -1], [1480, 1], [1435, -1]].forEach(([y, d], i) => { const r = 74 - i * 9; c.fillStyle = '#2c5a3c'; c.beginPath(); c.moveTo(541, y); c.quadraticCurveTo(541 + d * r * .3, y - r * .75, 541 + d * r, y - r * .7); c.quadraticCurveTo(541 + d * r * .8, y - r * .05, 541, y); c.fill(); });
};
ART.mono = c => { flat(c, '#8c1230'); star8(c, 540, 1480, 34, '#ffd9dc'); star8(c, 540, 1480, 15, '#8c1230'); };
}
// Lettering for each scene. small: set in fine type. moods: quatrains whose own mood matches it.
const LOOK = {
  jug: { name: 'کوزه‌گری', ink: '#fff', accent: '#ffd23f' },
  night: { name: 'شب', ink: '#fff', accent: '#ffd23f' },
  tulip: { name: 'لاله‌زار', ink: '#fff', accent: '#ffd23f' },
  dark: { name: 'تاریک', ink: '#fbeed6', accent: '#ffb347' },
  plain: { name: 'ساده', ink: '#16110f', accent: '#a3152f' },
  bold: { name: 'جذاب', ink: '#fff', accent: '#ffd23f' },
  love: { name: 'عاشقانه', ink: '#4d0820', accent: '#a30f38', moods: [1, 5, 15, 22, 27, 35, 39, 43, 44, 51, 83, 87, 89, 109, 113, 120, 127, 131, 147, 152, 154, 162, 169, 173, 175] },
  drunk: { name: 'مست', ink: '#fff', accent: '#ffb84d', tilt: .022, moods: [2, 3, 6, 28, 41, 42, 45, 46, 47, 52, 66, 73, 76, 81, 88, 90, 96, 99, 105, 108, 110, 116, 118, 123, 124, 126, 132, 153, 156, 158, 161, 168, 173, 178] },
  happy: { name: 'شاد', ink: '#3a1400', accent: '#9c0f35', moods: [10, 13, 18, 19, 23, 25, 37, 39, 44, 47, 61, 77, 79, 86, 92, 100, 102, 106, 116, 121, 136, 138, 148, 154, 169, 170, 175, 178] },
  sad: { name: 'غم', ink: '#fff', accent: '#ffc9a3', moods: [12, 38, 49, 56, 57, 58, 60, 62, 63, 64, 67, 84, 85, 95, 97, 101, 104, 114, 119, 125, 134, 135, 137, 145, 149, 150, 163, 167] },
  line: { name: 'خط', ink: '#1b1f22', accent: '#5b6368', small: true },
  horizon: { name: 'افق', ink: '#16323a', accent: '#a83214', small: true },
  moon: { name: 'هلال', ink: '#f3efe4', accent: '#d9c48c', small: true },
  sprig: { name: 'جوانه', ink: '#1c3a27', accent: '#3b6a4a', small: true },
  mono: { name: 'تک‌رنگ', ink: '#fff', accent: '#ffc2c8', small: true }
};
