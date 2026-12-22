'use strict';
/* Alle Bilder sind handgeschriebenes SVG. */
const Art = (() => {
  const K = '#2b1822';
  const p = (d, fill = 'none', w = 4, x = '') => `<path d="${d}" fill="${fill}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const s = (d, col, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const n = (d, fill, op = 1) => `<path d="${d}" fill="${fill}" opacity="${op}"/>`;
  const r = (x, y, w, h, fill, rx = 4, sw = 4, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${K}" stroke-width="${sw}" ${e}/>`;
  const c = (x, y, R, fill, sw = 4, e = '') => `<circle cx="${x}" cy="${y}" r="${R}" fill="${fill}" stroke="${K}" stroke-width="${sw}" ${e}/>`;
  const el = (x, y, a, b, fill, sw = 4, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${K}" stroke-width="${sw}" ${e}/>`;
  const g = (t, body, e = '') => `<g transform="${t}" ${e}>${body}</g>`;
  const tx = (x, y, t, size, fill = K, e = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="Ranchers,Impact,'Arial Black',sans-serif" ${e}>${t}</text>`;
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rep = (k, fn) => Array.from({ length: k }, (_, i) => fn(i)).join('');
  const gear = (x, y, R, t, fill, cls = '') => {
    let d = ''; for (let i = 0; i < t; i++) { const a = i / t * 6.283, b = 6.283 / t; const P = (q, z) => `${(x + Math.cos(q) * z).toFixed(1)},${(y + Math.sin(q) * z).toFixed(1)}`; d += `${i ? 'L' : 'M'}${P(a, R)} L${P(a + b * .28, R * 1.2)} L${P(a + b * .55, R * 1.2)} L${P(a + b * .8, R)} `; }
    return `<g class="${cls}">${p(d + 'Z', fill)}${c(x, y, R * .55, 'none', 3)}${c(x, y, R * .2, K, 0)}</g>`;
  };
  const crate = (x, y, w, h, f = '#a8693a') => r(x, y, w, h, f) + s(`M${x + 6} ${y + h * .33}h${w - 12}M${x + 6} ${y + h * .66}h${w - 12}`, '#6b3d28', 3) + s(`M${x + 8} ${y + 8}L${x + w - 8} ${y + h - 8}`, '#6b3d28', 6) + n(`M${x + 4} ${y + 4}h${w - 8}v7h-${w - 8}z`, '#d99a5a', .6);
  const barrel = (x, y, w, h, f = '#7a4a3a') => p(`M${x} ${y}Q${x - w * .12} ${y + h / 2} ${x} ${y + h}H${x + w}Q${x + w * 1.12} ${y + h / 2} ${x + w} ${y}Z`, f) + s(`M${x - 3} ${y + h * .25}H${x + w + 3}M${x - 4} ${y + h * .72}H${x + w + 4}`, '#c9a36a', 6) + el(x + w / 2, y, w / 2, w * .13, '#54302c');
  const pipe = (d, col = '#8a6a55', w = 18) => s(d, K, w + 8) + s(d, col, w) + s(d, '#ffffff', w * .2, `opacity=".25" transform="translate(-${w * .22},-${w * .22})"`);
  const lamp = (x, y, len = 60, col = '#ffd978', R = 150) => s(`M${x} ${y}v${len}`, K, 4) + `<circle cx="${x}" cy="${y + len + 26}" r="${R}" fill="url(#gl)"/>` + p(`M${x - 34} ${y + len + 22}Q${x} ${y + len - 24} ${x + 34} ${y + len + 22}Z`, '#b5472c') + c(x, y + len + 26, 12, col, 3);
  const paper = (x, y, a = 0, w = 40, t = '') => g(`translate(${x},${y}) rotate(${a})`, p(`M0 0l${w} -3l3 ${w * 1.25}l-${w + 2} 4Z`, '#f3e6c4', 3) + rep(4, i => s(`M7 ${10 + i * 9}h${w * .4 + (i * 7) % 12}`, '#9a7f74', 2.5)) + t);
  const cloud = (x, y, k, f = '#fff', o = .5) => g(`translate(${x},${y}) scale(${k})`, n('M0 40Q-40 40-36 14Q-30-12 6-6Q20-44 62-30Q92-50 118-18Q164-20 156 16Q150 42 110 40Z', f, o));

  // Schrotthaufen: gestaffelt, unten dicht, oben locker
  function heap(seed, x0, x1, base, h, tone = ['#8a4f3a', '#a96a3f', '#5f6f70', '#c08a4a', '#6d3f46', '#4d7b78', '#94826a'], op = 1) {
    const R = rnd(seed), w = x1 - x0; let o = p(`M${x0} ${base}Q${x0 + w * .15} ${base - h * .5} ${x0 + w * .35} ${base - h * .8}Q${x0 + w * .5} ${base - h * 1.02} ${x0 + w * .66} ${base - h * .74}Q${x0 + w * .85} ${base - h * .4} ${x1} ${base}Z`, tone[4], 4);
    const N = Math.round(w * h / 1500); const it = [];
    for (let i = 0; i < N; i++) { const u = R(), top = Math.sin(u * 3.14) ** .8 * h; it.push([x0 + u * w, base - R() ** .7 * top, R(), R(), R()]); }
    it.sort((a, b) => a[1] - b[1]);
    for (const [x, y, a, b, q] of it) {
      const f = tone[Math.floor(a * tone.length)], z = 14 + b * 26, k = Math.floor(q * 9);
      const sh = [() => r(-z, -z * .7, z * 2, z * 1.4, f, 3, 3) + s(`M${-z + 5} ${-z * .2}h${z * 1.4}`, K, 2), () => c(0, 0, z, '#3b2d33', 3) + c(0, 0, z * .5, f, 3), () => pipe(`M${-z * 1.4} 0H${z * 1.4}`, f, 9), () => r(-z * .6, -z, z * 1.2, z * 2, f, 8, 3) + c(z * .3, 0, 3, K, 0), () => gear(0, 0, z * .7, 9, f), () => p(`M${-z} ${z * .5}L${-z * .7} ${-z * .6}H${z * .7}L${z} ${z * .5}Z`, f, 3), () => c(0, 0, z * .8, '#e7d4a4', 3) + s(`M0 0V${-z * .5}M0 0H${z * .35}`, K, 3), () => s(`M${-z} 0q${z * .5} ${-z} ${z} 0t${z} 0`, K, 7) + s(`M${-z} 0q${z * .5} ${-z} ${z} 0t${z} 0`, f, 3), () => p(`M${-z} -4Q0 ${-z} ${z} -4L${z * .8} ${z * .5}H${-z * .8}Z`, f, 3)][k]();
      o += g(`translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${(b * 90 - 45).toFixed(0)})`, sh);
    }
    return `<g opacity="${op}">${o}</g>`;
  }
  // schiefes Haus mit Fenstern
  function house(x, y, w, h, f, lean = 0, roof = '#6b3440', lit = [1, 0, 1, 1]) {
    let o = p(`M${x} ${y}L${x + lean} ${y - h}H${x + w + lean}L${x + w} ${y}Z`, f) + n(`M${x + w * .72} ${y}L${x + w * .72 + lean} ${y - h}H${x + w + lean}L${x + w} ${y}Z`, K, .22);
    o += p(`M${x + lean - 18} ${y - h + 6}L${x + lean + w * .4} ${y - h - w * .42}L${x + lean + w + 20} ${y - h + 4}Z`, roof) + rep(3, i => s(`M${x + lean + 10 + i * w * .25} ${y - h - 6 - i * 7}l${w * .2} -2`, '#00000055', 3));
    let i = 0; for (let yy = y - h + 24; yy < y - 70; yy += 74) for (let xx = 18; xx < w - 34; xx += 58) { const L = lit[i++ % lit.length], u = x + xx + lean * (y - yy) / h; o += r(u, yy, 30, 40, L ? '#ffd46b' : '#3f4a5c', 3) + s(`M${u + 15} ${yy}v40M${u} ${yy + 20}h30`, K, 3) + r(u - 5, yy + 40, 40, 7, '#a8693a', 2, 3); }
    for (let k = 0; k < 5; k++) o += s(`M${x + 12 + k * w / 5} ${y - 12 - (k * 37) % (h * .8)}h${16 + k * 3}`, '#00000040', 3);
    return o;
  }
  const planks = (y, h, a, b, k = 7) => { let o = `<rect x="-10" y="${y}" width="1300" height="${h}" fill="${a}"/>`; for (let i = 1; i <= k; i++) { const yy = y + h * (i / k) ** 1.5; o += s(`M-10 ${yy}H1290`, b, 3 + i * .4); for (let j = 0; j < 5; j++) { const xx = (j * 293 + i * 131) % 1280; o += s(`M${xx} ${yy}v${-h / k * .9}`, b, 3) + c(xx + 9, yy - 8, 2, b, 0); } } return o + s(`M-10 ${y}H1290`, K, 6); };
  const defs = `<defs><filter id="wob" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .5" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .05  0 0 0 0 .1  0 0 0 1.5 -.62"/></filter>
  <radialGradient id="gl"><stop offset="0" stop-color="#ffd978" stop-opacity=".62"/><stop offset=".4" stop-color="#ffb84e" stop-opacity=".2"/><stop offset="1" stop-color="#ffb84e" stop-opacity="0"/></radialGradient>
  <radialGradient id="gt"><stop offset="0" stop-color="#a8fff0" stop-opacity=".6"/><stop offset="1" stop-color="#4fd8c8" stop-opacity="0"/></radialGradient></defs>`;
  const grad = (id, ...st) => `<defs><linearGradient id="${id}" x2="0" y2="1">${st.map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`).join('')}</linearGradient></defs>`;
  const sky = (id, ...st) => grad(id, ...st) + `<rect x="-20" y="-20" width="1320" height="760" fill="url(#${id})"/>`;
  const wrap = b => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">${defs}<g filter="url(#wob)" transform="translate(-13,-8) scale(1.02)">${b}</g><rect width="1280" height="720" filter="url(#grain)" opacity=".26"/></svg>`;

  /* ---------------- Szenen ---------------- */
  const lighthouse = (x, y, k) => g(`translate(${x},${y}) scale(${k})`, p('M-40 0L-24-230H24L40 0Z', '#efe0c0') + p('M-36-50L-33-100H33L36-50Z', '#c4512d') + p('M-29-150L-26-200H26L29-150Z', '#c4512d') + r(-34, -244, 68, 14, '#5a3a3a') + r(-20, -286, 40, 42, '#ffe28a') + s('M0-286v42', K, 4) + p('M-28-286Q0-330 28-286Z', '#5a3a3a') + r(-10, -40, 20, 40, '#5a3a3a', 8));
  const scene = {
    werkstatt() {
      let o = sky('w', [0, '#6d3a2c'], [.6, '#a5623a'], [1, '#6d3a2c']);
      o += p('M-20-20H1300V84Q640 20-20 84Z', '#4b2a2c', 6) + rep(24, i => c(30 + i * 54, 58 - Math.sin(i / 23 * 3.14) * 22, 4, '#c08a4a', 2));
      o += rep(9, i => s(`M${-10 + i * 160} 90V500`, '#5a3028', 4)) + rep(40, i => s(`M${(i * 97) % 1270} ${100 + (i * 53) % 380}h${14 + i % 5 * 8}`, '#00000022', 3));
      // Fenster mit Aussicht
      for (const x of [170, 330, 490]) o += r(x, 112, 140, 176, '#5fb0ab', 16, 6) + `<clipPath id="w${x}"><rect x="${x}" y="112" width="140" height="176" rx="16"/></clipPath><g clip-path="url(#w${x})">` + n(`M${x} 112h140v90h-140z`, '#f6c97a') + n(`M${x} 170h140v60h-140z`, '#ee9a62', .7) + cloud(x + 10, 140, .5, '#fff3cf', .7) + heap(x + 7, x - 60, x + 190, 296, 90) + `</g>` + r(x, 112, 140, 176, 'none', 16, 6) + s(`M${x + 14} 268l60 -140`, '#ffffff', 9, 'opacity=".25"') + r(x - 8, 286, 156, 13, '#8f5a34');
      // Tür
      o += r(28, 150, 122, 372, '#2f7f7c', 10, 6) + s('M89 152V520', K, 5) + r(42, 176, 36, 130, '#f6c97a', 8) + r(100, 176, 36, 130, '#f6c97a', 8) + c(80, 360, 6, '#f0b13c', 3) + c(98, 360, 6, '#f0b13c', 3) + tx(46, 140, 'AUSSTIEG', 24, '#f0b13c');
      o += planks(500, 230, '#7d4b30', '#4d2b22');
      o += n('M170 540L480 540L640 720H120Z', '#ffd98a', .16);
      // Werkbank
      o += r(330, 412, 290, 24, '#b87a45', 4, 5) + r(346, 436, 26, 120, '#7a4a30') + r(578, 436, 26, 120, '#7a4a30') + r(384, 440, 180, 46, '#93592f') + c(474, 463, 7, '#f0b13c', 3) + crate(400, 500, 80, 58) + barrel(500, 494, 54, 62, '#4d7b78');
      // Regal
      o += r(636, 326, 116, 13, '#93592f') + s('M650 339v26M738 339v26', K, 5);
      // Wortwerk-Gehäuse
      o += n('M740 570h500l30 40H700z', K, .35);
      o += p('M774 560V210Q774 150 836 146H1130Q1200 150 1202 214V560Z', '#a86f35', 6) + n('M1120 150Q1196 152 1198 214V556H1120Z', K, .22) + p('M790 548V226Q790 166 842 164H1120', 'none', 3, 'opacity=".5"');
      o += r(812, 190, 200, 76, '#2f5d5c', 14, 6) + tx(830, 238, 'WORTWERK', 35, '#ffe28a');
      o += p('M1030 160Q1010 60 940 44L964 0Q1090 30 1096 158Z', '#d59a3f', 6) + el(950, 24, 15, 32, '#5b2f22', 5, 'transform="rotate(26 950 24)"');
      o += rep(4, i => r(818 + i * 62, 296, 50, 66, '#3b2128', 9, 5) + c(843 + i * 62, 374, 5, '#5e4a4a', 3));
      o += r(806, 404, 260, 60, '#5b3426', 8, 5) + rep(20, i => c(824 + (i % 10) * 25, 421 + Math.floor(i / 10) * 24, 9, '#f3e6c4', 3));
      o += r(1090, 300, 88, 120, '#3b2128', 40, 5) + rep(5, i => s(`M1104 ${328 + i * 17}h60`, '#c08a4a', 5));
      o += pipe('M1202 260h40q24 0 24 40v210', '#4d7b78') + pipe('M774 470h-22v90', '#8a5a4a', 14) + r(820, 486, 230, 36, '#e9d7a8', 4) + r(808, 478, 254, 14, '#5b3426');
      o += gear(1150, 200, 30, 11, '#c9853c') + gear(1106, 226, 19, 9, '#8d9a94');
      o += lamp(620, 34, 52) + lamp(250, 44, 26);
      return o;
    },
    markt() {
      let o = sky('m', [0, '#2f8f96'], [.42, '#8fc7a8'], [.62, '#f7cf86'], [1, '#e08a55']);
      o += `<circle cx="1010" cy="250" r="230" fill="url(#gl)"/>` + c(1010, 250, 44, '#fff0b8', 0) + cloud(120, 70, 1.3, '#fdf0cf') + cloud(620, 50, 1.7, '#fdf0cf', .4) + cloud(930, 120, 1, '#fdf0cf');
      o += heap(11, 200, 760, 470, 330, ['#7fa394', '#8fae98', '#6f968e', '#a3b495', '#6d9089'], .8) + heap(23, 760, 1330, 470, 230, ['#c9a274', '#b9966f', '#a98a6d', '#d8b07c', '#a0866c'], .85);
      // Sternwarte auf dem Haufen
      o += p('M312 200V130Q352 66 398 130V200Z', '#5d5f8a') + s('M356 96l60-46', K, 18) + s('M356 96l60-46', '#d59a3f', 10) + r(300, 196, 112, 18, '#a8693a');
      o += house(540, 480, 200, 250, '#a5523a', -14, '#5a2f42') + house(720, 480, 150, 190, '#c98f4c', 12, '#4d6b68') + house(-60, 480, 180, 300, '#5f7f78', 18, '#73402f');
      // Treppe
      o += rep(9, i => r(236 + i * 9, 470 - i * 30, 112 - i * 5, 17, i % 2 ? '#b87a45' : '#a2683a', 3)) + s('M238 440L322 190M350 460L376 200', K, 9) + s('M238 440L322 190M350 460L376 200', '#8a5a4a', 4) + g('translate(196,392) rotate(-7)', p('M0 0H104L120 17L104 34H0Z', '#f3e6c4') + tx(9, 26, 'STERNWARTE', 20)) + s('M212 426v70', K, 9);
      // Straßenbahn = Werkstatt
      o += p('M-20 268H138Q176 272 176 312V520H-20Z', '#c4512d', 6) + p('M-20 268H146Q172 278 175 306H-20Z', '#8f3524', 4) + r(14, 322, 58, 74, '#ffd46b', 10) + r(88, 318, 66, 196, '#7a4a3a', 8) + r(98, 330, 46, 78, '#ffd46b', 6) + s('M-20 430H86', '#f0b13c', 10) + c(20, 518, 25, '#3b2d33') + c(20, 518, 9, '#94826a') + tx(8, 300, 'Linie 0', 26, '#ffe9b0');
      // Kneipentür
      o += p('M582 486V340Q636 288 690 340V486Z', '#5a2f28', 6) + r(612, 352, 48, 56, '#ffd46b', 22) + c(676, 420, 6, '#f0b13c', 3) + s('M636 352v56M612 380h48', K, 3) + s('M636 296v-28', K, 6) + g('translate(548,206) rotate(-3)', r(0, 0, 178, 58, '#2f5d5c', 14, 5) + tx(16, 28, 'ZUM', 19, '#ffe28a') + tx(16, 50, 'SIEDEPUNKT', 27, '#ffe28a')) + `<circle cx="636" cy="370" r="120" fill="url(#gl)"/>`;
      // Hafenbogen
      o += p('M1130 500V260Q1210 180 1300 250V500H1262V320Q1212 262 1172 320V500Z', '#7a5a4c', 6) + n('M1172 498V320Q1212 262 1262 320V498Z', '#a9d6c8') + lighthouse(1220, 440, .36) + n('M1172 438h90v60h-90z', '#5fa39c') + g('translate(1140,226) rotate(4)', r(0, 0, 122, 38, '#f3e6c4', 6) + tx(16, 29, 'HAFEN', 28, '#a33a1e'));
      // Boden
      o += grad('mb', [0, '#b06f45'], [1, '#6e3f34']) + p('M-20 486Q300 470 640 482T1300 480V740H-20Z', 'url(#mb)', 6);
      const R = rnd(77); o += rep(60, () => { const y = 500 + R() * 220, x = R() * 1280; return el(x, y, 14 + R() * 22, 5 + R() * 7, R() > .5 ? '#c98a58' : '#8f5a42', 2); });
      // Siggis Stand
      o += r(906, 262, 12, 240, '#6b3d28') + r(1110, 262, 12, 240, '#6b3d28') + rep(7, i => p(`M${890 + i * 36} 236h36l${i < 3 ? -4 : 4} 46q-18 20-36 0z`, i % 2 ? '#f3e6c4' : '#d2497b')) + p('M884 238L916 190H1116L1146 238Z', '#d2497b') + tx(938, 228, 'SIGGIS ZUSPRUCH', 26, '#fff3c8') + r(890, 436, 250, 30, '#c98f4c', 5) + r(902, 466, 226, 70, '#8a4f3a') + tx(926, 512, 'DAUMEN HOCH!', 27, '#ffe28a');
      o += s('M176 290Q400 360 548 230M726 220Q820 300 900 210', K, 3) + rep(6, i => p(`M${230 + i * 52} ${308 + Math.sin(i / 5 * 3) * 14 - i * 5}l22 0l-11 24z`, ['#d2497b', '#f0b13c', '#2f8f8c'][i % 3], 3));
      return o;
    },
    kneipe() {
      let o = sky('k', [0, '#3d1f2b'], [.6, '#7c3533'], [1, '#4b2428']);
      o += rep(17, i => s(`M${i * 80 - 6} 0V480`, '#2f1720', 5)) + r(-20, 330, 1320, 14, '#4f2a28');
      o += rep(4, i => p(`M${120 + i * 340}-20h40V90l-20 26l-20-26z`, '#54302c', 5));
      // Flaschenregal
      for (const y of [178, 268]) { o += r(110, y, 400, 13, '#93592f'); for (let i = 0; i < 11; i++) { const x = 126 + i * 35, h = 38 + (i * 13) % 26; o += p(`M${x} ${y}V${y - h}q8-6 8-20h8q0 14 8 20V${y}Z`, ['#4d8f78', '#c4512d', '#d59a3f', '#5d7fa8', '#93456a'][(i + (y > 200)) % 5], 3) + s(`M${x + 5} ${y - 8}V${y - h + 6}`, '#fff', 3, 'opacity=".4"'); } }
      // Trinksprüche
      o += g('translate(566,150) rotate(-3)', r(0, 0, 104, 160, '#93592f', 4) + rep(6, i => paper(10 + (i % 2) * 46, 12 + Math.floor(i / 2) * 48, i % 2 ? 4 : -4, 30)));
      // Quiztafel
      o += r(716, 116, 240, 212, '#93592f', 8, 6) + r(730, 130, 212, 184, '#2d4a44', 4) + tx(752, 164, 'KNEIPENQUIZ', 32, '#f3e6c4') + s('M750 176h170', '#f3e6c4', 3);
      // Ofen + Huhn
      o += r(20, 250, 74, 230, '#3b2d33', 8) + r(30, 340, 54, 50, '#ff9a3c', 8) + pipe('M56 250V-10', '#54464a', 22) + `<circle cx="56" cy="366" r="130" fill="url(#gl)"/>`;
      // Tür
      o += p('M1146 500V210Q1206 160 1262 210V500Z', '#5a2f28', 6) + r(1176, 230, 56, 80, '#9fd0b8', 26) + s('M1204 230v80M1176 272h56', K, 4) + c(1164, 380, 7, '#f0b13c', 3) + tx(1168, 190, 'RAUS', 28, '#f0b13c');
      o += planks(486, 240, '#6b3a2c', '#3b1e20');
      o += lamp(330, -10, 86, '#ffd978', 220) + lamp(840, -10, 40, '#ffd978', 170) + lamp(1040, -10, 110, '#ffd978', 220);
      return o;
    },
    hafen() {
      let o = sky('h', [0, '#3f8f93'], [.45, '#a7d3bd'], [.62, '#f3dca8'], [1, '#4d8f8c']);
      o += cloud(80, 60, 1.6, '#f6fbe9') + cloud(560, 40, 1.2, '#f6fbe9') + cloud(860, 100, 1.8, '#f6fbe9', .35);
      o += n('M-20 380Q160 250 330 340T640 330T980 350T1300 300V460H-20Z', '#7fb3a6') + n('M-20 410Q200 330 420 390T860 380T1300 380V470H-20Z', '#64998f');
      o += n('M1010 400L1070 330H1170L1240 400Z', '#4c6f6b') + `<circle cx="1118" cy="190" r="110" fill="url(#gl)"/>` + lighthouse(1118, 340, .55);
      // Fluss voller Schriftstücke
      o += grad('hf', [0, '#7cc0b0'], [1, '#2c6b70']) + `<rect x="-20" y="398" width="1330" height="340" fill="url(#hf)"/>` + s('M-20 398H1300', '#e9f7e0', 3);
      const R = rnd(5); for (let i = 0; i < 70; i++) { const y = 408 + (i / 70) ** 1.3 * 190, k = .3 + (y - 400) / 260, x = R() * 1300; o += g(`translate(${x.toFixed(0)},${y.toFixed(0)}) scale(${k.toFixed(2)},${(k * .45).toFixed(2)}) rotate(${(R() * 60 - 30).toFixed(0)})`, R() > .4 ? p('M0 0l46-4l5 58l-49 4Z', ['#f6ebca', '#efe0b8', '#fff8e2'][i % 3], 4) + s('M9 14h28M9 26h22M9 38h28', '#8d7a70', 5) : tx(0, 40, 'ABCDEFGHKMNRSTWZ?&amp;'.replace('&amp;', '§')[Math.floor(R() * 18)], 58, '#fff3cf', `stroke="${K}" stroke-width="3"`)); }
      o += rep(16, i => s(`M${(i * 211) % 1260} ${420 + i * 13}q26-8 52 0t52 0`, '#d7f2df', 3, 'opacity=".55"'));
      // Steg
      o += rep(6, i => r(60 + i * 160, 520, 24, 150, '#5b3a30')) + p('M-20 520H900L980 740H-20Z', '#a2683f', 6) + rep(9, i => s(`M-20 ${538 + i * i * 2.6}H${908 + i * i}`, '#6b3f2c', 4)) + rep(12, i => c(30 + i * 78, 531, 3, K, 0));
      // Hütte + Schild
      o += house(-40, 520, 190, 210, '#b5613a', 8, '#4d6b68', [1, 0]) + r(172, 330, 13, 192, '#6b3d28') + g('translate(136,316) rotate(-4)', p('M20 0H122V38H20L0 19Z', '#f3e6c4') + tx(32, 28, 'MARKT', 25, '#a33a1e'));
      // Netze
      o += r(286, 340, 12, 190, '#6b3d28') + r(470, 340, 12, 190, '#6b3d28') + s('M280 352H490', K, 8) + rep(9, i => s(`M${298 + i * 21} 354Q${292 + i * 22} 430 ${310 + i * 18} ${470 - (i % 3) * 10}`, '#e6d3a0', 3)) + rep(5, i => s(`M298 ${372 + i * 20}Q384 ${390 + i * 22} 470 ${372 + i * 20}`, '#e6d3a0', 3)) + tx(330, 420, 'Ä', 40, '#fff3cf', `stroke="${K}" stroke-width="2"`) + tx(400, 440, 'und', 30, '#fff3cf', `stroke="${K}" stroke-width="2"`);
      o += barrel(208, 446, 54, 78, '#4d7b78');
      return o;
    },
    sternwarte() {
      let o = sky('s', [0, '#171a40'], [.6, '#3a3570'], [1, '#6a4778']);
      const R = rnd(31); o += rep(150, () => { const a = R(); return `<circle cx="${(R() * 1280).toFixed(0)}" cy="${(R() * 420).toFixed(0)}" r="${(1 + a * 2.4).toFixed(1)}" fill="${a > .8 ? '#ffd978' : '#f3f0ff'}" opacity="${(.4 + a * .6).toFixed(2)}"/>`; });
      // Kuppelrippen
      o += rep(7, i => s(`M640-120Q${40 + i * 200} 60 ${-60 + i * 233} 500`, K, 22) + s(`M640-120Q${40 + i * 200} 60 ${-60 + i * 233} 500`, '#8a5a4a', 13)) + s('M-20 236Q640 130 1300 236', K, 20) + s('M-20 236Q640 130 1300 236', '#a8693a', 11);
      o += r(-20, 418, 1330, 90, '#4a3358', 0, 6) + rep(14, i => r(10 + i * 94, 434, 70, 56, i % 3 ? '#5c4069' : '#6d4c78', 6));
      // Buchregal
      o += r(1000, 210, 260, 290, '#6b3d3a', 6, 6); for (let y = 0; y < 3; y++) { o += r(1012, 226 + y * 90, 236, 74, '#33202c', 3, 4); for (let i = 0; i < 9; i++) { const h = 44 + (i * 17 + y * 11) % 24; o += r(1018 + i * 25, 298 + y * 90 - h, 21, h, ['#c4512d', '#2f8f8c', '#d59a3f', '#7a5fa8', '#e6d3a0'][(i * 3 + y) % 5], 2, 3); } }
      o += planks(500, 230, '#584066', '#33233f');
      // Teleskop
      o += s('M150 560L210 400L270 560M210 400V560', K, 18) + s('M150 560L210 400L270 560M210 400V560', '#93592f', 9) + g('translate(210,390) rotate(-32)', r(-120, -30, 170, 60, '#c9853c', 8, 6) + r(50, -40, 150, 80, '#d59a3f', 8, 6) + r(196, -46, 22, 92, '#8f5a34', 5) + r(-152, -17, 36, 34, '#5a3a3a', 5) + n('M-114-22h300v12h-300z', '#fff', .3)) + gear(210, 400, 24, 10, '#8d9a94');
      // Kartentisch-Leuchten
      o += `<circle cx="660" cy="280" r="330" fill="url(#gt)" opacity=".5"/>` + r(424, 84, 472, 330, '#6b3d3a', 22, 7) + r(442, 102, 436, 294, '#131a3a', 12, 5) + rep(8, i => s(`M${442 + i * 54} 104V394`, '#3e5a86', 1.5)) + rep(5, i => s(`M444 ${150 + i * 50}H876`, '#3e5a86', 1.5)) + tx(560, 76, 'KARTE DER BEDEUTUNGEN', 30, '#ffe28a');
      const st = [['König', 540, 150], ['Königin', 540, 225], ['Mann', 640, 160], ['Frau', 640, 235], ['Suppe', 790, 340], ['Eintopf', 760, 370], ['Rom', 480, 340], ['Italien', 560, 350], ['Wehmut', 800, 140], ['Heimweh', 770, 170]];
      o += st.map(([t, x, y]) => c(x, y, 5, '#ffe28a', 0) + `<circle cx="${x}" cy="${y}" r="17" fill="url(#gl)"/>` + `<text x="${x + 9}" y="${y + 5}" font-size="16" fill="#dfe9ff" font-family="Grandstander,Trebuchet MS">${t}</text>`).join('') + s('M640 166V226M540 156V216M560 344L492 340', '#7fd6cc', 2.5, 'stroke-dasharray="5 5"');
      // Abgang
      o += p('M20 520V350Q70 296 120 350V520Z', '#2a1a33', 6) + rep(4, i => s(`M${34 + i * 5} ${500 - i * 26}H${108 - i * 5}`, '#8a6a7a', 5)) + tx(40, 330, 'RUNTER', 23, '#ffe28a');
      return o;
    },
    innen() {
      let o = sky('i', [0, '#0d2a33'], [.6, '#1f4e52'], [1, '#12262f']);
      const R = rnd(8); o += rep(90, () => tx((R() * 1300).toFixed(0), (R() * 520).toFixed(0), 'abcdefghiklmnorstuwzäöü.,?'[Math.floor(R() * 26)], (14 + R() * 46).toFixed(0), '#5fc0b4', `opacity="${(.06 + R() * .2).toFixed(2)}"`));
      o += gear(130, 130, 120, 16, '#2c5a5a') + gear(1180, 90, 150, 18, '#28504f') + gear(980, -10, 90, 14, '#366a66') + gear(330, 20, 70, 12, '#366a66');
      // Schichten: hintereinander gestaffelte Rahmen
      o += rep(6, i => { const k = 6 - i, w = 150 + k * 58, h = 90 + k * 46; return `<rect x="${650 - w / 2}" y="${270 - h / 2}" width="${w}" height="${h}" rx="18" fill="none" stroke="${K}" stroke-width="13"/><rect x="${650 - w / 2}" y="${270 - h / 2}" width="${w}" height="${h}" rx="18" fill="none" stroke="${['#c9853c', '#d59a3f', '#a86f35'][i % 3]}" stroke-width="6"/>`; }) + `<circle cx="650" cy="270" r="130" fill="url(#gt)"/>`;
      // Wortband
      const band = 'M-20 430Q300 380 640 424T1300 404';
      o += s(band, K, 64) + s(band, '#f3e6c4', 54) + `<path id="bd" d="M-20 441Q300 391 640 435T1300 415" fill="none"/><text font-size="33" fill="${K}" font-family="Ranchers,Impact"><textPath href="#bd">Der Pokal passt nicht in den Koffer, weil er zu groß ist. Der Pokal passt nicht in den Koffer, weil er</textPath></text>`;
      o += p('M-20 520Q640 470 1300 520V740H-20Z', '#5b4038', 6) + rep(16, i => s(`M${640 + (i - 7.5) * 60} 500L${640 + (i - 7.5) * 130} 730`, '#3b2a2a', 4)) + rep(18, i => c(40 + i * 72, 540 - Math.sin(i / 17 * 3.14) * 28, 5, '#c9853c', 2));
      o += p('M30 520V340Q84 290 138 340V520Z', '#ffd98a', 6) + tx(44, 322, 'LUKE', 30, '#ffe28a') + `<circle cx="84" cy="430" r="160" fill="url(#gl)"/>`;
      return o;
    },
    turm() {
      let o = sky('t', [0, '#33305e'], [.4, '#a4557a'], [.62, '#f2a56b'], [1, '#2c5a6b']);
      o += cloud(60, 90, 2, '#ffcfa0', .35) + cloud(560, 60, 1.6, '#ffcfa0', .3) + cloud(300, 210, 1.4, '#ffe2b0', .35) + c(330, 400, 56, '#ffe9b0', 0) + `<circle cx="330" cy="400" r="260" fill="url(#gl)"/>`;
      o += grad('ts', [0, '#d98a73'], [1, '#27566b']) + `<rect x="-20" y="410" width="1330" height="330" fill="url(#ts)"/>` + rep(22, i => s(`M${(i * 173) % 900} ${420 + i * 8}q20-7 40 0t40 0`, '#ffdca8', 3, 'opacity=".6"'));
      o += rep(9, i => g(`translate(${40 + i * 84},${440 + (i * 37) % 60}) scale(.6,.35) rotate(${i * 23 - 60})`, p('M0 0l46-4l5 58l-49 4Z', '#f6ebca') + s('M9 14h28M9 26h22', '#8d7a70', 5)));
      o += p('M-20 560Q200 500 420 512T800 470T1300 440V740H-20Z', '#5f7a5a', 6) + p('M-20 620Q200 560 460 566T900 540T1300 530V740H-20Z', '#7b9460', 4) + rep(40, i => s(`M${(i * 83) % 1270} ${600 + (i * 47) % 110}l5-15l6 15`, '#4b6348', 3));
      // Turm nah
      o += p('M810 540L850-30H1130L1176 540Z', '#efe0c0', 6) + p('M826 350L838 190H1146L1158 350Z', '#c4512d', 5) + n('M1040-30H1130L1176 540H1050Z', K, .2) + rep(18, i => s(`M${850 + (i * 71) % 270} ${20 + (i * 97) % 480}h26`, '#00000026', 4)) + r(956, 226, 60, 78, '#ffd46b', 28, 5) + s('M986 226v78M956 268h60', K, 4);
      o += p('M930 540V410Q990 350 1050 410V540Z', '#4d6b68', 6) + c(1034, 474, 7, '#f0b13c', 3) + r(916, 536, 148, 16, '#94826a');
      o += s('M-20 540L190 520L210 640', K, 0) + rep(7, i => r(20 + i * 34, 580 - i * 4, 28, 86, '#8a5a3c', 4)) + r(-20, 556, 290, 14, '#a8693a');
      return o;
    }
  };

  /* ---------------- Figuren ---------------- */
  const limb = (d, col, w = 20) => s(d, K, w + 8) + s(d, col, w);
  const eyes = (x, y, o = {}) => { const R = o.r || 13, gap = o.gap || 27, sk = o.skin; return c(x, y, R, '#fffdf2', 3.5) + c(x + gap, y - 1, R * .9, '#fffdf2', 3.5) + c(x + 4, y + 1, R * .36, K, 0) + c(x + gap + 4, y, R * .36, K, 0) + `<g class="lid">${c(x, y, R, sk, 3.5)}${c(x + gap, y - 1, R * .9, sk, 3.5)}</g>`; };
  const mouth = (x, y, w, o = {}) => `<path class="mc" d="${o.d || `M${x - w} ${y - 2}Q${x} ${y + 8} ${x + w} ${y - 6}`}" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><g class="mo" style="transform-origin:${x}px ${y}px">${el(x, y, w * .8, 10, '#6d1f2c', 3.5)}${n(`M${x - w * .5} ${y - 7}h${w}v4h-${w}z`, '#fffdf2')}</g>`;
  function body(o) {
    const sh = o.sh || 172, hp = o.hp || 84, w = o.w || 30, A = o.arm, sk = o.skin;
    const leg = (x, cl) => `<g class="${cl}" style="transform-origin:${x}px ${-hp}px">${limb(`M${x} ${-hp}L${x} -22`, o.pants, o.lw || 22)}${p(`M${x - 15} -26H${x + 12}Q${x + 14} -12 ${x + 30} -8V0H${x - 15}Z`, o.boot)}</g>`;
    const arm = (x, cl, hx) => `<g class="${cl}" style="transform-origin:${x}px ${-sh + 8}px">${limb(`M${x} ${-sh + 10}Q${x + hx * .7} ${-sh + 44} ${x + hx} ${-sh + 78}`, A, o.aw || 17)}${c(x + hx, -sh + 86, 11, sk)}</g>`;
    return `<g class="all">${el(0, 0, w * 1.6, 9, '#00000055', 0)}${o.back || ''}${arm(-w + 6, 'ab', -14)}${o.skirt ? '' : leg(-w * .45, 'll') + leg(w * .45, 'lr')}${o.torso}${`<g class="hd" style="transform-origin:0 ${-sh}px">${o.head}</g>`}${o.front || ''}${arm(w - 8, 'af', o.ah || 16)}${o.top || ''}</g>`;
  }
  const araSvg = (cls = '') => `<g class="ara ${cls}">` + p('M-10 22L-34 52L-18 50L-12 58L4 26Z', '#2f8f8c', 3) + p('M-22 4Q-26-28 0-34Q26-32 24-2Q22 28 0 32Q-18 28-22 4Z', '#d8593a', 3.5) + p('M-18 0Q-30 14-16 30Q0 24-2 4Z', '#a83c2a', 3) + s('M-12 10l6 4M-13 18l6 3', K, 2) + p('M12-20Q34-24 36-6Q30-2 26-8Q18-4 12-8Z', '#f0b13c', 3) + `<g class="beak">${p('M14-7Q24-2 27 3Q18 8 12 0Z', '#c9853c', 3)}</g>` + c(6, -17, 9, '#fffdf2', 3) + c(8, -17, 3.4, K, 0) + c(-10, -8, 2, K, 0) + c(-2, 22, 2, K, 0) + s('M-2-34q-8-14-2-20M3-34q0-12 8-16', K, 3.5) + s('M-4 32v9M6 31v9', K, 4) + `</g>`;
  const char = {
    F(fl = {}) {
      const sk = '#eaa77d';
      return body({
        skin: sk, arm: '#e6d3a0', pants: '#2f7f86', boot: '#f0b13c', w: 28, ah: 18,
        torso: p('M-30-176Q0-188 28-176L36-84Q0-70-38-84Z', '#e6d3a0') + s('M-32-158Q0-148 31-158M-33-142Q0-132 33-142', '#c4512d', 6) + p('M-22-140H20L36-84Q0-70-38-84Z', '#2f7f86') + s('M-20-138L-24-178M18-138L22-178', '#2f7f86', 9) + p('M-12-118h24v20h-24z', '#26686e', 3) + s('M4-116l4-16M-3-116v-12', '#c9853c', 4),
        head: p('M-22-262Q-64-268-58-232Q-54-206-26-204Z', '#5a2745') + c(-44, -270, 21, '#5a2745') + s('M-66-286L-22-258', '#f0b13c', 6) + p('M-34-232Q-34-270 4-270Q42-268 40-230Q38-190 8-184Q-28-184-34-232Z', sk) + p('M-38-226Q-46-286 8-284Q50-282 42-242Q20-262-8-250Q-22-246-26-222Z', '#5a2745') + s('M-36-256Q4-274 42-254', '#6b3d28', 10) + c(-2, -266, 14, '#9fe0d8') + c(27, -264, 13, '#9fe0d8') + s('M-7-270l6-5M23-269l5-4', '#fff', 3) + eyes(4, -230, { skin: sk }) + s('M-10-248Q2-254 14-247M26-248Q34-253 42-247', K, 4.5) + p('M22-222Q44-214 40-207Q32-203 22-208', '#e0936a', 3.5) + n('M-14-212h3v3h-3zM-6-208h3v3h-3zM-12-203h3v3h-3z', '#b8623f') + mouth(14, -196, 12),
        front: p('M-32-184Q0-166 30-184L34-170Q2-150-36-168Z', '#e0a32e') + p('M-30-172L-44-132L-28-128L-18-164Z', '#e0a32e'),
        top: fl.ara && !fl.araWeg ? g('translate(-46,-224) scale(.76)', araSvg()) : ''
      });
    },
    H() {
      const sk = '#e59a86';
      return body({
        skin: sk, arm: '#8d3a4c', pants: '#4a2f3a', boot: '#3b2d33', w: 48, aw: 27, lw: 26, sh: 178, ah: 20,
        torso: p('M-50-182Q0-204 50-182L64-80Q0-58-64-80Z', '#8d3a4c') + p('M-34-156H34L44-62Q0-46-44-62Z', '#f3e6c4') + s('M-20-120q10 14 0 28M10-104q14 4 24-6', '#c98a6a', 5),
        head: p('M-40-214Q-46-270 4-270Q50-268 46-214Q42-176 4-176Q-36-176-40-214Z', sk) + p('M-46-222Q-60-282 0-296Q66-290 50-230Q36-262 0-258Q-30-256-36-216Z', '#c9853c') + c(-6, -300, 24, '#c9853c') + p('M-40-268Q0-290 46-264L44-250Q0-274-38-252Z', '#2f8f8c') + eyes(-6, -222, { skin: sk, r: 12, gap: 32 }) + s('M-22-242L4-238M20-238L42-244', K, 6) + p('M10-214Q26-212 24-200Q14-194 6-202', '#d57f6c', 3.5) + c(-20, -198, 8, '#d9705f', 0, 'opacity=".5"') + c(36, -200, 7, '#d9705f', 0, 'opacity=".5"') + mouth(12, -188, 15)
      });
    },
    P() {
      const sk = '#e9c09c';
      return body({
        skin: sk, arm: '#5d4a86', pants: '#3f3558', boot: '#2b2430', w: 23, sh: 196, hp: 96, aw: 14, lw: 16, ah: 12,
        torso: p('M-24-200Q0-210 24-200L34-70L14-84L0-66L-14-84L-36-70Z', '#5d4a86') + p('M-10-202L0-120L12-202Z', '#f3e6c4', 3) + p('M-8-196l-12-8v16zM-6-196l14-8v16z', '#c4512d', 3) + s('M8-150q16 8 14 26', '#f0b13c', 3),
        head: p('M-24-240Q-26-280 4-282Q36-280 34-240Q34-200 6-196Q-20-198-24-240Z', sk) + p('M-24-226Q-34-168 8-150Q46-172 34-224Q22-206 4-210Q-14-210-24-226Z', '#d9d4c8') + p('M-32-276H42V-266H-32Z', '#33283f') + p('M-20-276L-26-346H40L32-276Z', '#33283f') + s('M-20-288H33', '#c4512d', 8) + eyes(0, -248, { skin: sk, r: 10, gap: 24 }) + c(24, -249, 15, 'none', 4) + s('M38-244Q46-200 30-170', '#f0b13c', 2.5) + s('M-12-264L10-268M18-270L36-262', '#d9d4c8', 6) + p('M14-240Q40-232 34-222Q24-218 14-226', '#dca781', 3.5) + mouth(14, -204, 9)
      });
    },
    K() {
      const sk = '#c98a5e';
      return g('scale(.72)', body({
        skin: sk, arm: '#5fa04e', pants: '#8a5a3c', boot: '#c4512d', w: 26, sh: 160, hp: 70, ah: 14,
        torso: p('M-28-164Q0-176 28-164L32-72Q0-60-34-72Z', '#5fa04e') + tx(-14, -100, '7', 40, '#ffe28a'),
        head: p('M-42-206Q-42-256 4-256Q50-254 48-206Q44-162 6-160Q-36-162-42-206Z', sk) + p('M-48-214Q-52-274 6-276Q58-272 52-226Q80-222 84-208Q40-222-48-214Z', '#c4512d') + c(4, -277, 6, '#f0b13c', 3) + eyes(-2, -204, { skin: sk, r: 15, gap: 34 }) + p('M20-194q12 2 9 9q-8 4-12-2', '#b87a50', 3.5) + n('M34-184h3v3h-3zM40-190h3v3h-3zM-18-184h3v3h-3z', '#8a5433') + mouth(16, -174, 13)
      }));
    },
    G() {
      const sk = '#d99c78';
      return body({
        skin: sk, arm: '#e8b92f', pants: '#4d5f68', boot: '#3b4a50', w: 36, sh: 158, hp: 66, aw: 22, ah: 18,
        torso: p('M-36-166Q0-182 36-166L54-44Q0-28-56-44Z', '#e8b92f') + s('M0-166V-40', '#a87d1c', 4) + c(8, -130, 5, '#6b3d28', 3) + c(9, -100, 5, '#6b3d28', 3) + c(10, -70, 5, '#6b3d28', 3),
        head: p('M-48-164Q-60-262 4-264Q62-258 46-166Q0-146-48-164Z', '#e8b92f') + p('M-30-204Q-30-244 6-244Q42-242 40-202Q36-166 6-164Q-26-166-30-204Z', sk) + p('M-32-212Q-20-240 8-236Q34-238 42-212Q24-226 4-224Q-18-226-32-212Z', '#e3ded2', 3) + eyes(-2, -204, { skin: sk, r: 9, gap: 25 }) + s('M-16-216q10-6 18-1M18-218q9-5 18 0', '#e3ded2', 6) + p('M12-198Q36-196 34-184Q22-176 10-186', '#c9805d', 3.5) + s('M-20-190l-8 4M-20-182l-7 6', K, 2.5) + mouth(12, -172, 10) + s('M22-172l26 6', K, 7) + p('M44-180h18v18q-9 8-18 0z', '#6b3d28', 3.5)
      });
    },
    V() {
      const sk = '#8f5c46';
      return body({
        skin: sk, arm: '#3d4f9a', skirt: 1, w: 26, sh: 184, aw: 16, ah: 20, pants: '#333', boot: '#333',
        torso: p('M-28-190Q0-202 28-190L58-4Q0 10-58-4Z', '#3d4f9a') + p('M-28-190Q0-150 28-190L20-120Q0-100-18-120Z', '#ffe28a') + [[-30, -60], [22, -40], [4, -80], [-10, -26], [36, -14], [-40, -18]].map(([x, y]) => p(`M${x} ${y - 9}l3 6l6 1l-5 4l1 7l-5-3l-6 3l1-7l-5-4l7-1z`, '#ffe28a', 1.5)).join(''),
        head: p('M-40-226Q-70-250-50-290Q-30-326 10-318Q60-320 58-272Q60-244 40-226Z', '#d9d4e8') + p('M-28-238Q-28-280 6-280Q40-278 38-238Q36-198 8-194Q-24-198-28-238Z', sk) + p('M-32-244Q-34-288 8-288Q46-286 42-246Q26-270 4-268Q-20-268-32-244Z', '#d9d4e8') + eyes(0, -242, { skin: sk, r: 11 }) + c(0, -242, 18, 'none', 5) + c(28, -243, 17, 'none', 5) + r(17, -284, 18, 30, '#d59a3f', 3) + p('M16-232q18 4 14 13q-10 4-15-4', '#7a4b38', 3.5) + mouth(13, -210, 11) + c(-30, -222, 6, '#f0b13c', 3)
      });
    },
    S() {
      const sk = '#f0b890';
      return body({
        skin: sk, arm: '#d2497b', pants: '#f3e6c4', boot: '#8a3a5a', w: 32, sh: 180, hp: 84, ah: 22,
        torso: p('M-34-186Q0-198 34-186L46-74Q0-56-46-74Z', '#d2497b') + p('M-12-190L4-110L18-190Z', '#ffe28a', 3) + s('M-22-184L-6-120M26-184L10-120', '#8a2a50', 6) + [[-28, -130], [30, -120], [-32, -96]].map(([x, y]) => p(`M${x - 7} ${y}h5l3-9q6 0 4 9h6v10h-18z`, '#f0b13c', 2)).join(''),
        head: p('M-30-226Q-32-268 6-270Q46-268 42-226Q44-190 8-180Q-26-186-30-226Z', sk) + p('M-36-236Q-46-284 4-296Q30-314 60-290Q42-292 46-262Q30-274 0-264Q-24-258-28-222Z', '#33222b') + eyes(-2, -232, { skin: sk, r: 11 }) + s('M-16-250Q-4-262 8-252M22-254Q32-264 44-252', K, 5) + p('M14-226Q34-220 30-210Q20-206 12-214', '#dc9b74', 3.5) + s('M-4-202Q12-212 16-202Q24-212 40-206', '#33222b', 6) + `<g>${p('M-8-198Q16-176 38-202Q14-190-8-198Z', '#fffdf2', 3.5)}</g><g class="mo" style="transform-origin:14px -192px">${el(14, -191, 14, 9, '#6d1f2c', 3.5)}</g>`
      });
    },
    J() {
      const sk = '#eaa77d';
      return body({
        skin: sk, arm: '#33596b', pants: '#4a3a3a', boot: '#2e2a30', w: 38, sh: 190, hp: 92, aw: 23, lw: 24, ah: 14,
        torso: p('M-42-196Q0-212 42-196L46-80Q0-64-46-80Z', '#33596b') + s('M-38-170L-28-158L-18-170L-8-158L2-170L12-158L22-170L32-158L40-170', '#e6d3a0', 5) + p('M-24-202Q0-186 26-202L24-188Q0-172-22-188Z', '#274552'),
        head: p('M-34-246Q-34-286 6-286Q46-284 42-244Q40-198 8-196Q-30-200-34-246Z', sk) + p('M-36-238Q-46-182 8-166Q56-184 42-238Q30-216 6-220Q-18-218-36-238Z', '#5a2745') + p('M-38-252Q-40-306 8-306Q50-302 46-254Q4-268-38-252Z', '#a5423a') + s('M-34-262Q6-278 44-260', '#7a2d2c', 5) + eyes(2, -246, { skin: sk, r: 11 }) + s('M-10-262L12-260M24-262L40-262', '#5a2745', 6) + p('M18-240Q42-232 38-224Q28-220 18-226', '#e0936a', 3.5) + mouth(14, -208, 11)
      });
    },
    E() { return g('translate(0,0)', `<g class="hd" style="transform-origin:0 -100px"></g>`); },
    W() { return ''; }
  };
  const face = `<g class="fl">` + p('M-120-150Q-140-20-104 70Q-60 130 0 132Q64 130 106 70Q140-20 120-150Q0-190-120-150Z', '#f3e6c4', 6) + rep(9, i => s(`M${-96 + (i % 3) * 5} ${-128 + i * 27}h${34 + (i * 19) % 26}M${50 + (i % 4) * 6} ${-128 + i * 27}h${26 + (i * 13) % 26}`, '#cdb890', 5)) + c(-46, -40, 38, '#2f5d5c', 6) + c(46, -40, 38, '#2f5d5c', 6) + `<g class="spin q">${gear(-46, -40, 20, 9, '#ffd978')}</g><g class="spin q r">${gear(46, -40, 20, 9, '#ffd978')}</g>` + s('M-88-92Q-46-112-10-90M10-90Q46-112 88-92', K, 9) + `<path class="mc" d="M-44 58Q0 78 44 54" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><g class="mo" style="transform-origin:0 60px">${el(0, 60, 40, 24, '#5b2f22', 6)}${rep(5, i => r(-26 + i * 11, 40, 9, 12, '#fffdf2', 2, 2))}</g></g>`;
  const booth = (hollow) => r(-52, -250, 104, 250, '#5d7fa8', 10, 6) + r(-38, -204, 76, 106, '#ffe9b0', 8, 5) + tx(-34, -216, 'ELISA', 29, '#ffe9b0') + r(-38, -86, 76, 60, '#48658a', 6) + (hollow ? r(-26, -76, 52, 38, K, 4) + s('M-14-58q8-14 16 0t14 0', '#f0b13c', 3) : [[-26, -76], [26, -76], [-26, -38], [26, -38]].map(([x, y]) => c(x, y, 4, '#e6d3a0', 2)).join('')) + rep(4, i => s(`M-22 ${-184 + i * 10}h44`, '#8a6a55', 5)) + c(-18, -128, 9, K, 0) + c(18, -128, 9, K, 0) + `<path class="mc" d="M-12-110h24" stroke="${K}" stroke-width="5"/><g class="mo" style="transform-origin:0 -110px">${el(0, -110, 13, 7, K, 0)}</g>`;
  char.E = fl => booth(fl && fl.elisaLeer);
  const PV = { F: '-92 -312 172 194', A: '-52 -62 110 124', H: '-100 -330 200 226', P: '-92 -350 176 198', K: '-66 -206 136 153', G: '-86 -280 172 194', V: '-92 -330 186 210', S: '-88 -314 180 203', E: '-70 -262 140 158', J: '-90 -312 184 207', W: '-160 -200 320 361' };
  function portrait(w, fl) { const b = w === 'A' ? araSvg() : w === 'W' ? face : char[w](w === 'F' ? {} : fl); return `<svg viewBox="${PV[w]}" width="156" height="176">${b}</svg>`; }

  /* ---------------- Gegenstände (64×64) ---------------- */
  const S6 = (d, col, w = 5) => s(d, K, w + 5) + s(d, col, w);
  const item = {
    kurbel: S6('M12 50V24H44V12', '#c9d0cc', 7) + c(12, 50, 7, '#8a5a4a', 3) + r(37, 5, 15, 13, '#c4512d', 5, 3),
    oel: p('M14 58V34Q14 26 24 26H36Q46 26 46 34V58Z', '#c4512d', 3.5) + p('M30 26L56 6L38 26Z', '#d59a3f', 3.5) + tx(18, 51, 'ÖL', 20, '#ffe9b0'),
    schrauber: g('rotate(45 32 32)', r(24, -2, 16, 30, '#f0b13c', 6, 3.5) + r(29, 28, 6, 30, '#c9d0cc', 1, 3) + p('M26 58h12l-2 6h-8z', '#c9d0cc', 2)),
    suppendose: el(32, 14, 18, 6, '#c9d0cc', 3) + p('M14 14V52Q32 62 50 52V14Q32 24 14 14Z', '#c9d0cc', 3.5) + p('M14 24Q32 34 50 24V44Q32 54 14 44Z', '#c4512d', 3) + tx(20, 44, 'ABC', 17, '#ffe9b0'),
    tokens: rep(5, i => g(`translate(${8 + (i % 3) * 17},${14 + Math.floor(i / 3) * 21}) rotate(${i * 9 - 16})`, r(0, 0, 21, 15, ['#f3e6c4', '#f0b13c', '#9fe0d8'][i % 3], 4, 3) + tx(4, 12, ['er', 'sch', 'fi', 'un', 'ung'][i], 11))),
    fragewalze: g('rotate(-20 32 32)', r(8, 20, 48, 26, '#5d7fa8', 8, 3.5) + el(56, 33, 5, 13, '#3f5a7a', 3) + tx(16, 41, '???', 23, '#ffe9b0')),
    antwortwalze: g('rotate(-20 32 32)', r(8, 20, 48, 26, '#c4512d', 8, 3.5) + el(56, 33, 5, 13, '#8f3524', 3) + tx(18, 41, '!!!', 23, '#ffe9b0')),
    kreide: g('rotate(-38 32 32)', r(8, 25, 48, 15, '#fffdf2', 5, 3.5) + s('M14 30h26', '#d9d4c8', 3)),
    lupe: S6('M40 40L56 56', '#8a5a3c', 9) + c(26, 26, 19, '#bfeee8', 5) + s('M16 24q2-10 11-11', '#fff', 4),
    suppe: p('M6 30H58Q56 56 32 56Q8 56 6 30Z', '#2f8f8c', 3.5) + el(32, 30, 26, 7, '#e08a3c', 3.5) + s('M22 18q-6-6 0-12M34 18q-6-6 0-12M45 18q-6-6 0-12', '#f3e6c4', 3.5),
    regler: c(32, 32, 24, '#c9853c', 4) + c(32, 32, 16, '#f3e6c4', 3) + s('M32 32L42 22', '#c4512d', 5) + s('M20 38a14 14 0 1 1 24 0', K, 2.5) + tx(27, 45, 'T', 13),
    gewichte: p('M10 56L15 30H34L39 56Z', '#5f6f70', 3.5) + c(24.5, 25, 6, 'none', 4) + p('M34 58L38 38H54L58 58Z', '#c9853c', 3.5) + c(46, 33, 5, 'none', 4) + tx(17, 52, '.73', 14, '#fff'),
    karte: p('M6 14L23 8L41 14L58 8V50L41 56L23 50L6 56Z', '#26305f', 3.5) + s('M23 8V50M41 14V56', K, 2.5) + [[14, 26], [31, 20], [48, 28], [33, 42], [15, 42]].map(([x, y]) => c(x, y, 3, '#ffe28a', 0)).join('') + s('M14 26L31 20L48 28', '#7fd6cc', 2),
    kompass: c(32, 34, 23, '#d2497b', 4) + c(32, 34, 16, '#fffdf2', 3) + p('M25 42V31L31 20Q37 21 34 30H42V42Z', '#f0b13c', 3) + c(32, 8, 5, 'none', 4),
    brief: p('M8 16H56V50H8Z', '#fff6de', 3.5) + p('M8 16L32 36L56 16', 'none', 3.5) + c(32, 38, 7, '#c4512d', 3),
    antwort: g('rotate(-5 32 32)', p('M14 6H50V58H14Z', '#fff6de', 3.5) + s('M21 17h22M21 25h18M21 33h22', '#8d7a70', 3) + s('M21 45h13', '#c4512d', 3))
  };

  /* ---------------- bewegliche Szenenteile ---------------- */
  const part = {
    araKaputt: g('translate(790,262) rotate(-24)', araSvg()) + s('M764 298h60', K, 9) + s('M764 298h60', '#d59a3f', 4),
    grammo: (k) => crate(182, 452, 116, 84) + r(196, 420, 88, 34, '#8a4a34', 5) + el(240, 420, 38, 8, '#3b2d33') + p('M262 414Q280 366 252 352Q232 318 204 330Q196 364 236 376Q258 384 250 414Z', '#d59a3f') + el(214, 350, 14, 24, '#7a4a28', 4, 'transform="rotate(-28 214 350)"') + (k ? '' : g('translate(280,410) scale(.62)', item.kurbel)),
    wolf: (k) => r(398, 384, 52, 30, '#5f6f70', 4) + p('M396 330H452L444 388H404Z', '#94a39d') + p('M384 292H464L450 332H398Z', '#b7c4bc') + p('M448 346h34v30h-34z', '#94a39d') + c(484, 361, 17, '#5f6f70') + rep(5, i => c(484 + Math.cos(i * 1.257) * 9, 361 + Math.sin(i * 1.257) * 9, 2.6, K, 0)) + tx(404, 366, 'WW', 22) + (k ? g('translate(352,326) scale(.8)', item.kurbel) : ''),
    radio: g('translate(650,254)', r(0, 0, 90, 70, '#8a4a34', 14, 5) + c(28, 38, 18, '#e6d3a0', 4) + rep(3, i => s(`M${17} ${31 + i * 7}h22`, '#8a6a55', 3)) + r(54, 16, 26, 14, '#3f4a5c', 3, 3) + c(60, 50, 6, '#d59a3f', 3) + c(76, 50, 6, '#d59a3f', 3) + s('M70 0L96-34', K, 4)),
    foto: g('translate(664,150) rotate(-4)', r(0, 0, 76, 88, '#c9853c', 3, 5) + r(9, 9, 58, 64, '#a9d6c8', 2, 3) + c(27, 36, 9, '#eaa77d', 3) + c(49, 32, 10, '#eaa77d', 3) + p('M16 72q0-26 11-26t11 26z', '#2f7f86', 3) + p('M38 72q0-30 11-30t11 30z', '#33596b', 3) + p('M30 66l8-12l8 12z', '#fffdf2', 2)),
    zaehler: g('translate(1212,330)', r(0, 0, 56, 74, '#c9d0cc', 8) + r(8, 10, 40, 18, '#33202c', 3, 3) + tx(12, 26, '0,24', 16, '#ffe28a') + c(28, 50, 13, '#fffdf2', 3) + s('M28 50l7-7', '#c4512d', 3)),
    knaeuel: rep(9, i => p(`M${650 + (i % 5) * 26 + (i > 4 ? 14 : 0)} ${590 - (i > 4 ? 20 : 0)}q-14-6-8-18q12-12 22-2q12 10 2 20q-8 6-16 0z`, i % 2 ? '#f3e6c4' : '#e6d5ac', 3)),
    steck: (i, id) => g(`translate(${822 + i * 62},${306}) scale(.68)`, item[id]),
    werkLicht: `<g class="glow"><circle cx="912" cy="228" r="150" fill="url(#gl2)"/><circle cx="1134" cy="360" r="110" fill="url(#gl2)"/></g><g class="spin">${gear(1150, 200, 30, 11, '#c9853c')}</g><g class="spin r">${gear(1106, 226, 19, 9, '#8d9a94')}</g>`,
    theke: p('M96 392H560L576 412H84Z', '#c98f4c', 5) + r(100, 412, 460, 160, '#7a3f30', 4, 6) + rep(5, i => r(116 + i * 89, 430, 72, 122, '#8f4c36', 6)) + n('M100 412h460v14h-460z', K, .3),
    topf: p('M148 340H244L236 396H156Z', '#5f6f70', 5) + el(196, 340, 48, 10, '#e08a3c') + s('M140 352h-10M252 352h10', K, 8) + `<g class="fl">${s('M176 318q-10-14 0-28M198 322q-10-16 0-32M220 318q-10-14 0-28', '#f3e6c4', 5, 'opacity=".6"')}</g>`,
    spruch: (ok) => r(420, 304, 100, 90, '#2f7f7c', 12, 5) + r(434, 318, 72, 26, '#f3e6c4', 3, 3) + tx(438, 338, 'SPRUCH-O', 16) + c(470, 368, 13, ok ? '#f0b13c' : '#a0522d', 4) + s(ok ? 'M470 368l7-7' : 'M470 368l11 3', K, 4) + r(448, 382, 44, 7, K, 2, 0) + p('M424 304q46-30 92 0z', '#d59a3f'),
    tisch: el(960, 520, 120, 24, '#a2683a', 6) + r(948, 534, 24, 86, '#6b3d28') + p('M912 624h96l-16-14h-64z', '#6b3d28') + p('M906 516V480h30v36q-15 8-30 0z', '#d59a3f', 4) + el(921, 480, 15, 5, '#fffdf2', 3),
    tafel: (k) => ['Richtig', 'Falsch', '„Weiß nicht“'].map((t, i) => tx(750, 212 + i * 36, t, 25, '#f3e6c4') + tx(890, 212 + i * 36, k ? ['+1', '−1', '0'][i] : ['+1', '0', '0'][i], 28, i === 1 && k ? '#ffb08a' : '#ffe28a')).join(''),
    pimKram: crate(826, 470, 84, 66, '#8a5a3c') + r(836, 416, 62, 56, '#d59a3f', 8) + r(846, 424, 42, 18, '#33202c', 3, 3),
    theke2: r(890, 436, 250, 30, '#c98f4c', 5) + r(902, 466, 226, 74, '#8a4f3a') + tx(922, 514, 'DAUMEN HOCH!', 27, '#ffe28a'),
    orgel: r(1040, 336, 86, 104, '#8a3a5a', 8, 5) + rep(4, i => r(1048 + i * 19, 304 - i % 2 * 12, 14, 40 + i % 2 * 12, '#d59a3f', 5, 3)) + p('M1066 420V392L1082 362Q1096 364 1088 388H1108V420Z', '#f0b13c', 4),
    boot: `<g class="fl">` + p('M930 560Q950 622 1010 626H1190Q1236 616 1250 548Q1090 580 930 560Z', '#8a4a34', 6) + s('M944 582Q1090 604 1240 572', '#f0b13c', 6) + r(1080, 420, 10, 146, '#6b3d28') + p('M1092 428Q1170 460 1180 540H1092Z', '#e6d3a0', 5) + rep(3, i => s(`M1100 ${462 + i * 24}h${40 + i * 12}`, '#b8a47c', 3)) + `</g>`,
    kiste: (l) => crate(566, 468, 128, 72, '#8a5a3c') + (l ? '' : g('translate(572,418) scale(.95)', item.gewichte) + g('translate(626,420) scale(.9)', item.gewichte)) + tx(588, 516, 'LOTE', 25, '#ffe28a'),
    schein: (on) => [230, 650, 1040].map((x, i) => (on ? `<g class="glow">${n(`M${x} 96L${x - 120} 430H${x + 130}Z`, ['#ffe28a', '#9fe0d8', '#ff9fc0'][i], .28)}</g>` : '') + s(`M${x} 0v70`, K, 8) + g(`translate(${x},84) rotate(${on ? 0 : [40, -52, 70][i]})`, p('M-22-22H22L34 26H-34Z', '#a86f35', 5) + el(0, 26, 34, 9, on ? '#fff3c8' : '#4b3a3a', 4))).join(''),
    gesicht: g('translate(1000,276) scale(.92)', `<g id="wface">${face}</g>`),
    lichtTurm: `<g class="beam" style="transform-origin:990px -20px">${n('M990-20L-300 150L-300 420Z', '#fff0b8', .4)}</g>`,
    koffer: r(1080, 508, 90, 60, '#8a4a34', 8, 5) + s('M1106 508v-14h38v14', K, 6) + s('M1098 510v56M1152 510v56', '#d59a3f', 5),
    laterne: g('translate(716,440)', r(-4, 0, 8, 100, '#6b3d28') + r(-15, -34, 30, 36, '#ffe28a', 5) + p('M-20-34Q0-56 20-34Z', '#5a3a3a'))
  };
  const gl2 = `<defs><radialGradient id="gl2"><stop offset="0" stop-color="#ffd978" stop-opacity=".6"/><stop offset="1" stop-color="#ffb84e" stop-opacity="0"/></radialGradient></defs>`;

  function title() {
    return `<svg class="art" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">${defs}<g filter="url(#wob)">` + sky('ti', [0, '#1f7a86'], [.45, '#7fc4ae'], [.68, '#f9cf80'], [1, '#e57f4c']) + `<circle cx="860" cy="330" r="360" fill="url(#gl)"/>` + c(860, 330, 92, '#fff0b8', 0) + cloud(80, 90, 2, '#fdf3d5') + cloud(980, 60, 1.7, '#fdf3d5') + cloud(520, 150, 1.2, '#fdf3d5')
      + heap(3, 420, 1400, 640, 300, ['#8db39f', '#7da795', '#a4bf9f', '#6d9a8c', '#7fa995']) + lighthouse(1180, 390, .8)
      + n('M-20 560Q300 520 620 560T1300 550V740H-20Z', '#3f8f8c') + rep(12, i => s(`M${i * 110} ${575 + (i % 4) * 9}q20-7 40 0t40 0`, '#d7f2df', 3)) + heap(19, 560, 1360, 760, 330) + heap(41, -160, 380, 760, 150)
      + `</g>` + g('translate(905,520) scale(1.32)', char.F({ ara: 1 })) + rep(7, i => g(`translate(${60 + i * 190},${600 + (i * 53) % 70}) scale(.8,.5) rotate(${i * 31 - 60})`, p('M0 0l46-4l5 58l-49 4Z', '#f6ebca') + s('M9 14h28M9 26h22M9 38h28', '#8d7a70', 4))) + `</svg>`;
  }
  return { wrap, scene, char, portrait, item, part: Object.assign(part, { gl2 }), title, K };
})();
