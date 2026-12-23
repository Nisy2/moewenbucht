/* Moewenbucht - Kapitel 3 bis 7: Garten, Schwimmbad, Ladenstrasse, Bauernhof, Freizeitpark */
(function () {
'use strict';
const C = window.CONTENT, { c, e, r, p, l, paint, INK } = C.h, N = 'stroke="none"';
const many = (a, f) => a.map(f).join('');
const at = (x, y, s, q) => `<g transform="translate(${x} ${y}) scale(${s})">${q}</g>`;

/* ---------- Neue Waren ---------- */
const star5 = (x, y, z, f) => at(x, y, z, p('M0 -10L3 -3L10 -3L5 2L7 9L0 5L-7 9L-5 2L-10 -3L-3 -3Z', f));
Object.assign(C.CHAINS, {
  pool: { gen: 'Badetasche', items: [
    ['Wassertropfen', p('M32 8C44 26 50 34 50 42C50 52 42 57 32 57S14 52 14 42C14 34 20 26 32 8Z', '#5cc4ee') + l('M22 42C22 47 25 50 29 51', '#ffffff', 3)],
    ['Badeente', p('M8 38C16 40 20 36 24 34H46C56 34 58 42 54 48C50 56 20 58 13 50C9 46 7 42 8 38Z', '#ffd23d') + c(42, 22, 13, '#ffd23d') + p('M53 20L62 24L53 29Z', '#ff8a3d') + c(45, 19, 2.4, '#3a2030', N) + l('M24 44C28 49 35 49 39 44')],
    ['Schwimmbrille', l('M8 30C2 20 14 14 20 24M56 30C62 20 50 14 44 24', '#ff5d73', 4) + e(20, 36, 14, 11, '#58c7dd') + e(44, 36, 14, 11, '#58c7dd') + l('M31 34H33M14 33L19 30M38 33L43 30', '#ffffff', 3)],
    ['Wasserball', c(32, 32, 24, '#ffffff') + p('M32 32L32 8C44 8 52 15 55 24Z', '#ff5d73') + p('M32 32L55 40C52 49 43 56 32 56Z', '#ffd23d') + p('M32 32L9 40C6 30 11 17 20 12Z', '#4fa9e0') + c(32, 32, 4, '#ffffff')],
    ['Flipflops', `<g transform="rotate(-10 22 34)">${e(22, 34, 11, 23, '#ff7d9c')}${l('M13 32C16 24 20 22 22 20C24 22 28 24 31 32', '#fff3c4', 4)}</g><g transform="rotate(10 44 36)">${e(44, 36, 11, 23, '#ff7d9c')}${l('M35 34C38 26 42 24 44 22C46 24 50 26 53 34', '#fff3c4', 4)}</g>`],
    ['Schwimmring', `<path d="M32 7a25 25 0 1 0 .1 0ZM32 21a11 11 0 1 1-.1 0Z" fill="#ff6b6b" fill-rule="evenodd"/>` + l('M20 14L26 23M50 20L41 26M51 43L42 38M21 51L27 42M9 31H20', '#ffffff', 7)],
    ['Luftmatratze', `<g transform="rotate(-18 32 32)">${r(6, 16, 52, 34, 9, '#4fc3dc')}${r(6, 16, 13, 34, 6, '#ffd23d')}${l('M29 18V48M39 18V48M49 18V48', '#ffffff', 3)}</g>`],
    ['Goldpokal', l('M18 16C4 14 8 34 22 33M46 16C60 14 56 34 42 33', '#e0982e', 5) + p('M16 8H48C48 28 44 38 32 40C20 38 16 28 16 8Z', '#ffc93d') + r(28, 39, 8, 9, 1, '#ffc93d') + r(18, 47, 28, 10, 3, '#a9623f') + star5(32, 22, 0.85, '#fff3c4')]
  ] },
  laden: { gen: 'Marktkiste', items: [
    ['Kirschen', l('M22 40C24 24 32 14 44 8C42 22 44 30 44 38', '#4c9f58', 3.5) + c(21, 45, 12, '#e4304f') + c(44, 43, 12, '#e4304f') + p('M44 8C52 4 60 8 60 14C52 18 46 14 44 8Z', '#6cc274')],
    ['Apfel', p('M32 20C40 12 56 16 55 34C54 48 44 58 36 56C33 55 31 55 28 56C20 58 10 48 9 34C8 16 24 12 32 20Z', '#ff5a4d') + l('M32 20C32 14 34 10 38 7', '#8a5230', 4) + p('M36 12C42 4 50 6 52 9C48 15 41 16 36 12Z', '#6cc274')],
    ['Banane', p('M14 10C16 36 30 48 54 46L56 52C30 62 6 44 8 12Z', '#ffd94a') + p('M8 12L14 10L13 5H8Z', '#8a5230') + l('M12 24C16 40 30 52 48 51', '#e0a92e', 2.5)],
    ['Weintrauben', l('M32 16V6', '#8a5230', 4) + many([[20, 22], [32, 22], [44, 22], [26, 32], [38, 32], [32, 42], [20, 32], [44, 32], [26, 42], [38, 42], [32, 52]], q => c(q[0], q[1], 7.5, '#9a5ad6')) + p('M32 14C38 4 50 6 52 12C46 18 38 18 32 14Z', '#6cc274')],
    ['Ananas', p('M32 24L18 14L28 14L24 3L32 10L40 3L36 14L46 14Z', '#58b368') + e(32, 41, 15, 19, '#ffbe3d') + l('M20 34L42 54M19 44L32 57M28 23L46 40M44 34L22 54M45 44L32 57M36 23L18 40', '#c9822e', 2)],
    ['Marmelade', r(14, 20, 36, 37, 7, '#e4405a') + r(12, 9, 40, 12, 4, '#fff0d0') + l('M20 10V20M28 10V20M36 10V20M44 10V20', '#ff8fa3', 3) + r(19, 30, 26, 18, 3, '#fff8e8') + c(32, 39, 6, '#e4405a')],
    ['Obstkorb', l('M14 36C14 4 50 4 50 36', '#a9623f', 5) + c(20, 28, 9, '#ff5a4d') + c(44, 28, 9, '#8fcf4c') + c(32, 24, 10, '#ffb03b') + p('M7 34H57L51 57H13Z', '#d99a5b') + l('M10 42H54M12 50H52M22 35L24 56M42 35L40 56', '#a9623f', 2.5)],
    ['Goldene Waage', l('M32 10V48M10 18H54', '#e0982e', 5) + c(32, 9, 5, '#ffc93d') + l('M12 18L5 34M12 18L20 34M52 18L44 34M52 18L59 34', '#e0982e', 2) + p('M3 34H22C21 43 4 43 3 34Z', '#ffc93d') + p('M42 34H61C60 43 43 43 42 34Z', '#ffc93d') + c(12, 30, 5, '#ff5a4d') + c(51, 30, 5, '#9a5ad6') + p('M18 57C20 48 44 48 46 57Z', '#ffc93d')]
  ] },
  hof: { gen: 'Hühnerstall', items: [
    ['Ei', p('M32 8C44 8 52 26 52 38C52 50 43 57 32 57S12 50 12 38C12 26 20 8 32 8Z', '#fff0dc')],
    ['Küken', l('M27 54V60M37 54V60', '#ff8a3d', 3.5) + c(32, 35, 21, '#ffdf4a') + p('M28 36L36 36L32 42Z', '#ff8a3d') + c(24, 30, 2.8, '#3a2030', N) + c(40, 30, 2.8, '#3a2030', N) + p('M12 36C5 36 5 44 14 46Z', '#ffc93d') + p('M52 36C59 36 59 44 50 46Z', '#ffc93d') + l('M32 14C30 9 34 8 34 5', '#ffc93d', 4)],
    ['Milch', p('M22 6H42V16C48 20 50 26 50 32V52C50 56 47 58 44 58H20C17 58 14 56 14 52V32C14 26 16 20 22 16Z', '#ffffff') + r(20, 4, 24, 8, 3, '#4fa9e0') + r(14, 34, 36, 13, 0, '#a9d8f5') + star5(32, 40, 0.5, '#ffffff')],
    ['Käse', p('M5 40L44 14C54 18 59 28 59 38V54H5Z', '#ffc93d') + l('M5 40H59', '#d9912e', 2.5) + c(20, 47, 4.5, '#e8a52e') + c(38, 46, 5.5, '#e8a52e') + c(44, 28, 4, '#e8a52e')],
    ['Honig', p('M14 22H50C57 30 57 50 48 57H16C7 50 7 30 14 22Z', '#ffab2e') + r(13, 12, 38, 11, 4, '#fff0d0') + r(17, 32, 30, 16, 4, '#fff8e8') + e(30, 40, 6, 4.5, '#ffd23d') + l('M28 36V44M32 36V44', '#3a2030', 2) + e(33, 35, 4, 2.6, '#d5f1f7')],
    ['Wolle', c(32, 34, 23, '#f58fb0') + l('M13 26C24 18 40 18 51 27M10 36C22 26 42 27 54 38M14 47C24 36 40 37 50 47M24 13C18 26 18 42 26 55M40 13C46 26 46 42 38 55', '#d9607f', 2.5) + l('M50 48C58 50 60 56 54 59', '#f58fb0', 4)],
    ['Huhn', l('M27 52V60M37 52V60', '#ff8a3d', 4) + p('M8 24C16 30 22 32 28 30C30 14 46 8 50 20C56 40 48 54 32 54C16 54 6 42 8 24Z', '#ffffff') + p('M36 13C34 4 40 6 41 9C43 3 48 5 47 10C51 7 54 11 50 16Z', '#e4304f') + p('M52 20L61 24L52 28Z', '#ff8a3d') + c(45, 21, 2.5, '#3a2030', N) + p('M20 36C28 34 36 36 38 42C32 48 22 46 20 36Z', '#e9dff0')],
    ['Goldenes Ei', p('M8 44C10 58 54 58 56 44Z', '#a9623f') + p('M32 6C43 6 50 22 50 33C50 45 42 50 32 50S14 45 14 33C14 22 21 6 32 6Z', '#ffc93d') + star5(32, 30, 1, '#fff3c4') + l('M6 44L20 49M58 44L44 49M16 54L48 50M18 48L46 55', '#d99a5b', 3.5)]
  ] }
});
Object.assign(C.GENS, {
  pool: l('M20 26C20 4 44 4 44 26', '#ff5d73', 5) + p('M8 24H56L52 57H12Z', '#4fc3dc') + l('M12 36q5 -5 10 0t10 0t10 0t10 0M13 46q5 -5 10 0t10 0t10 0t8 0', '#ffffff', 3) + c(46, 20, 7, '#ffd23d'),
  laden: c(18, 24, 9, '#ff5a4d') + c(32, 20, 10, '#ffb03b') + c(46, 24, 9, '#8fcf4c') + r(5, 28, 54, 28, 4, '#d3a06a') + l('M5 38H59M5 47H59M16 29V55M48 29V55', '#8a5230', 2.5),
  hof: p('M4 28L32 6L60 28Z', '#e4405a') + r(10, 27, 44, 30, 3, '#d99a5b') + p('M22 57V42C22 32 42 32 42 42V57Z', '#6d3526') + c(32, 46, 6, '#ffffff') + p('M37 45L42 47L37 49Z', '#ff8a3d') + l('M14 34H22M42 34H50', '#8a5230', 2.5)
});
Object.assign(C.PEOPLE, {
  ben: { n: 'Gärtner Ben', skin: '#c98a5f', hair: '#5a3524', shirt: '#4c9f58', bg: '#d5efc4', style: 'short', from: 25 },
  lina: { n: 'Lina', skin: '#f6cfae', hair: '#ffcf5a', shirt: '#e4405a', bg: '#bfeaf5', style: 'long', from: 40 },
  hinnerk: { n: 'Bauer Hinnerk', skin: '#eab58e', hair: '#a5673f', shirt: '#4a78b5', bg: '#ffe6a8', style: 'bald', from: 70 }
});
C.PEOPLE.thea.from = 15; C.PEOPLE.nele.from = 18; C.PEOPLE.jule.from = 1e9;

/* ---------- Bausteine fuer die Orte (Fusspunkt = 0,0) ---------- */
const B = {
  tree: f => r(-5, -30, 10, 30, 2, '#8a5230') + c(-17, -40, 18, '#4c9f58') + c(17, -42, 19, '#58b368') + c(0, -62, 22, '#6cc274') + (f ? many([[-18, -40], [12, -36], [2, -62], [22, -50], [-6, -46]], q => c(q[0], q[1], 4, f)) : ''),
  palm: () => l('M0 0C6 -30 -4 -50 4 -76', '#a96b3c', 7) + many([-100, -55, 0, 55, 100], a => `<g transform="translate(4 -76) rotate(${a})">${p('M0 0C-9 -12 -6 -30 0 -38C6 -30 9 -12 0 0Z', '#3f9f63')}</g>`),
  bush: w => many([-1, 0, 1], i => c(i * w * 0.3, -9 - (i ? 0 : 6), w * 0.24, i ? '#4c9f58' : '#6cc274')),
  bed: cols => p('M-34 0C-28 -14 28 -14 34 0Z', '#58b368') + many(cols, (f, i) => c(-24 + i * 48 / (cols.length - 1), -11 - i % 2 * 5, 6, f)),
  lamp: () => l('M0 0V-52', INK, 4) + c(0, -62, 20, '#ffe59a55', N) + r(-7, -70, 14, 18, 4, '#ffe59a'),
  bench: () => l('M-22 0V-14M22 0V-14', INK, 4) + r(-28, -18, 56, 6, 2, '#d99a5b') + r(-28, -34, 56, 9, 2, '#d99a5b'),
  house: (w, h, wall, roof, door, sign) => r(-w / 2, -h, w, h, 2, wall) + p(`M${-w / 2 - 8} ${-h}L0 ${-h - w * 0.5}L${w / 2 + 8} ${-h}Z`, roof) + r(-w * 0.13, -h * 0.5, w * 0.26, h * 0.5, 2, door) + r(-w * 0.41, -h * 0.72, w * 0.2, h * 0.3, 2, '#ffe59a') + r(w * 0.21, -h * 0.72, w * 0.2, h * 0.3, 2, '#ffe59a') + (sign || ''),
  shop: (col, wall, ic) => r(-42, -92, 84, 92, 3, wall) + r(-46, -100, 92, 10, 2, '#8a4a35') + r(-34, -44, 40, 34, 2, '#bfe9f5') + r(12, -46, 22, 46, 2, col) + many([0, 1, 2, 3, 4, 5], i => p(`M${-45 + i * 15} -62H${-30 + i * 15}V-50C${-30 + i * 15} -44 ${-45 + i * 15} -44 ${-45 + i * 15} -50Z`, i % 2 ? '#ffffff' : col)) + at(0, -77, 0.36, `<g transform="translate(-32 -32)">${ic}</g>`),
  stall: (col, goods) => l('M-32 0V-54M32 0V-54', '#8a5230', 4) + many(goods, (f, i) => c(-24 + i * 48 / (goods.length - 1), -28, 7, f)) + r(-36, -24, 72, 24, 3, '#d99a5b') + l('M-36 -12H36', '#a96b3c', 2) + many([0, 1, 2, 3, 4], i => p(`M${-40 + i * 16} -70H${-24 + i * 16}V-52C${-24 + i * 16} -45 ${-40 + i * 16} -45 ${-40 + i * 16} -52Z`, i % 2 ? '#ffffff' : col)),
  fountain: () => e(0, -8, 44, 15, '#dfe6ee') + e(0, -11, 36, 10, '#5cc4ee') + r(-5, -40, 10, 30, 2, '#dfe6ee') + e(0, -40, 19, 6, '#dfe6ee') + l('M0 -42C-4 -64 -18 -60 -20 -42M0 -42C4 -64 18 -60 20 -42M0 -42V-62', '#a5e3f7', 3),
  shade: f => l('M0 0V-62', INK, 3) + p('M-36 -50C-28 -78 28 -78 36 -50Z', f) + p('M-12 -50C-10 -72 10 -72 12 -50Z', '#ffffff'),
  lounge: f => l('M-22 0V-9M20 0V-9', INK, 3) + p('M-28 -9H28V-16H-8L-24 -34L-31 -30Z', '#ffffff') + p('M-10 -16H26V-21H-13Z', f),
  flags: (y, d) => l(`M0 ${y}Q100 ${y + d} 200 ${y + d * 0.4}T400 ${y}`, INK, 1.5) + many([20, 60, 100, 140, 180, 220, 260, 300, 340, 380], (x, i) => { const t = x / 400, yy = t < 0.5 ? y + d * 4 * t * (1 - t * 1.4) * 0.6 : y + d * 0.4 * (1 - (t - 0.5) * 2) * (0.6 + t * 0.2); return p(`M${x - 9} ${yy.toFixed(1)}H${x + 9}L${x} ${(yy + 19).toFixed(1)}Z`, ['#ff6b7d', '#ffd23d', '#4fc3dc', '#b48cff', '#7fd45c'][i % 5]); }),
  balloons: () => many([[-16, -76, '#ff6b7d'], [0, -92, '#ffd23d'], [17, -78, '#4fc3dc'], [-4, -64, '#b48cff']], q => l(`M0 0L${q[0]} ${q[1] + 12}`, INK, 1.3) + e(q[0], q[1], 11, 14, q[2])),
  sheep: () => l('M-10 0V-10M10 0V-10', INK, 4) + many([[-14, -18], [-4, -25], [8, -24], [15, -17], [0, -14]], q => c(q[0], q[1], 10, '#ffffff')) + e(-24, -22, 7, 9, '#5a4048') + c(-26, -23, 1.6, '#ffffff', N),
  cow: () => l('M-20 0V-16M-10 0V-16M12 0V-16M21 0V-16', INK, 5) + r(-28, -40, 56, 27, 11, '#ffffff') + e(-6, -31, 9, 7, '#5a4048') + e(16, -22, 7, 5, '#5a4048') + r(-46, -52, 24, 25, 8, '#ffffff') + e(-34, -31, 11, 6, '#ffb3bd') + c(-39, -43, 2, '#3a2030', N) + c(-29, -43, 2, '#3a2030', N) + l('M-46 -52L-50 -58M-22 -52L-18 -58', INK, 3),
  fireworks: a => many(a, q => { let s = ''; for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; s += `M${(q[0] + Math.cos(t) * 8).toFixed(1)} ${(q[1] + Math.sin(t) * 8).toFixed(1)}L${(q[0] + Math.cos(t) * q[2]).toFixed(1)} ${(q[1] + Math.sin(t) * q[2]).toFixed(1)}`; } return l(s, q[3], 3); })
};
const weed = l('M-22 0L-28 -16M-18 0L-16 -20M-6 0L-10 -15M0 0L2 -23M10 0L6 -14M14 0L20 -19M22 0L30 -13', '#7f9a4a', 4) + e(-8, 1, 12, 5, '#9c958c') + e(16, 2, 9, 4, '#8b857c');
const junk = e(-16, -6, 17, 10, '#9c958c') + e(13, -5, 20, 9, '#8b857c') + r(-26, -20, 54, 8, 1, '#a5744a', 'transform="rotate(-14)"') + r(-20, -24, 46, 8, 1, '#8a6a4f', 'transform="rotate(12)"');
const ruin = (w, h) => p(`M${-w / 2} 0V${-h * 0.8}L${-w * 0.2} ${-h}L${-w * 0.05} ${-h * 0.7}L${w * 0.2} ${-h * 0.95}L${w / 2} ${-h * 0.55}V0Z`, '#a59d96') + r(-w * 0.15, -h * 0.45, w * 0.3, h * 0.45, 1, '#5d5560') + l(`M${-w * 0.25} ${-h * 0.4}L${w * 0.25} ${-h * 0.12}M${w * 0.25} ${-h * 0.42}L${-w * 0.25} ${-h * 0.1}`, '#8a6a4f', 7);
const pit = (w, h) => e(0, -h / 2, w / 2, h / 2, '#a89f92') + e(0, -h / 2, w / 2 - 8, h / 2 - 6, '#7d8a76');
const I = C.CHAINS, ic = (k, n) => I[k].items[n - 1][1];

/* Jeder Ort: Hintergrund + 15 Dinge [x, y, Groesse, fertig, vorher]. y = 0 liegt auf dem Boden. */
const PLACES = [
  { sky: ['#6cc5e8', '#fff0cf'], ground: ['#a8d977', '#86c766'], far: p('M-300 270C-100 190 80 240 200 225S500 200 700 260V330H-300Z', '#6bb56a'), o: [
    [200, 1, 1, p('M-190 300H190V320L200 610H-200L-190 320Z', '#96d468', N) + l('M-120 330L-150 590M-40 330L-52 590M40 330L52 590M120 330L150 590', '#b5e583', 9), many([[-120, 400], [-30, 380], [90, 420], [-150, 520], [20, 500], [140, 560]], q => at(q[0], q[1], 1.1, weed))],
    [200, 2, 1, p('M-14 320H14C20 390 34 400 34 440C34 500 40 540 44 612H-44C-40 540 -34 500 -34 440C-34 400 -20 390 -14 320Z', '#f4dfae')],
    [82, 318, 1, B.house(84, 60, '#ffe0a8', '#c9503f', '#4c9f58'), ruin(80, 60)],
    [200, 268, 1, many([-170, -120, -70, 70, 120, 170], x => at(x, 0, 1, r(-24, -30, 48, 32, 10, '#4c9f58') + many([[-12, -20], [6, -12], [14, -24]], q => c(q[0], q[1], 3, '#ff8fb0')))), many([-150, 0, 150], x => at(x, 0, 1, weed))],
    [200, 336, 1, l('M-28 0V-58C-28 -92 28 -92 28 -58V0', '#ffffff', 7) + many([[-28, -20], [-29, -48], [-20, -74], [0, -84], [20, -74], [29, -48], [28, -20]], (q, i) => c(q[0], q[1], 9, i % 2 ? '#ff6b8a' : '#ffb0c4')), l('M-28 0V-40M28 0V-58L10 -66', '#8a6a4f', 7)],
    [36, 440, 1.15, B.tree('#ff5a4d'), l('M0 0V-44M0 -28L-18 -46M0 -34L16 -52', '#8a6a4f', 7)],
    [318, 322, 1, p('M-46 0V-50L0 -78L46 -50V0Z', '#c5eef5') + l('M-46 -50H46M-23 0V-64M0 0V-78M23 0V-64M-46 -25H46', '#ffffff', 3) + many([-34, -12, 12, 34], x => c(x, -8, 7, '#6cc274')), ruin(88, 62)],
    [322, 462, 1, e(0, -20, 62, 24, '#dfe6ee') + e(0, -21, 54, 19, '#4fc3dc') + e(-20, -16, 11, 4, '#58b368') + c(-20, -20, 4, '#ff9db0') + e(24, -26, 9, 3.5, '#58b368'), pit(120, 48)],
    [322, 468, 1, p('M-66 -12C-40 -52 40 -52 66 -12L58 -6C36 -38 -36 -38 -58 -6Z', '#d9503f') + l('M-44 -30V-52M-15 -42V-64M15 -42V-64M44 -30V-52M-52 -44C-30 -68 30 -68 52 -44', '#d9503f', 4)],
    [112, 436, 1, B.bench(), junk],
    [78, 552, 1, r(-58, -34, 116, 36, 5, '#8a5230') + many([0, 1, 2, 3, 4], i => at(-46 + i * 23, -10, 0.8, i % 2 ? c(0, -8, 10, '#8fcf4c') + c(0, -8, 5, '#c5e89a') : p('M-6 -10H6L0 8Z', '#ff8a3d') + l('M0 -10L-6 -22M0 -10V-24M0 -10L6 -22', '#58b368', 3))), at(0, 0, 1.3, weed)],
    [200, 452, 1, B.fountain(), pit(86, 30)],
    [330, 560, 1, l('M0 0V-54', '#8a5230', 6) + r(-16, -80, 32, 28, 2, '#ffd98a') + p('M-22 -78L0 -100L22 -78Z', '#e4405a') + c(0, -66, 6, '#5a3524') + p('M18 -96C24 -104 34 -102 36 -94C30 -90 22 -90 18 -96Z', '#4fa9e0'), at(0, 0, 1.2, weed)],
    [200, 598, 1, many([-1, 1], s => r(s * 56 - 9, -56, 18, 56, 3, '#c9826a') + c(s * 56, -62, 9, '#ffe0a8')) + l('M-46 -4V-36M-34 -4V-42M-22 -4V-46M22 -4V-46M34 -4V-42M46 -4V-36M-47 -14H-14M14 -14H47', '#4a5a78', 3.5), junk],
    [0, 0.5, 1, B.flags(262, 46) + many([[60, 380], [150, 392], [262, 384], [360, 380]], q => c(q[0], q[1], 14, '#ffe59a66', N) + c(q[0], q[1], 6, '#ffd23d'))]
  ] },
  { sky: ['#4fb8ea', '#e9fbff'], ground: ['#f7e8cc', '#ecd6ab'], far: p('M-300 262H700V320H-300Z', '#57b0c9') + many([10, 60, 130, 265, 330, 385], x => at(x, 300, 0.62, B.palm())), o: [
    [200, 1, 1, l([340, 390, 440, 490, 540, 590].map(y => `M-200 ${y}H200`).join('') + [-150, -100, -50, 0, 50, 100, 150].map(x => `M${x} 306L${x * 1.5} 610`).join(''), '#ffffff', 3), many([[-140, 350], [120, 380], [-60, 520], [150, 560]], q => at(q[0], q[1], 1, weed))],
    [200, 480, 1, e(0, -52, 118, 50, '#ffffff') + e(0, -52, 106, 41, '#3fb8e0') + l('M-60 -60q10 -8 20 0t20 0M10 -36q10 -8 20 0t20 0M-30 -26q8 -6 16 0t16 0M30 -72q8 -6 16 0t16 0', '#bff0fb', 3), pit(230, 98)],
    [72, 326, 1, many([['#ff7d8c', -44], ['#ffd23d', -15], ['#4fc3dc', 14]], q => r(q[1], -58, 28, 58, 2, q[0]) + p(`M${q[1] - 3} -58L${q[1] + 14} -76L${q[1] + 31} -58Z`, '#ffffff') + c(q[1] + 22, -28, 2, '#ffffff')), ruin(88, 60)],
    [326, 328, 1, B.house(84, 58, '#ffffff', '#2f9fc0', '#ffd23d', r(-26, -78, 52, 16, 4, '#e4405a') + '<text x="0" y="-66" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" stroke="none" font-family="system-ui,sans-serif">KASSE</text>'), ruin(84, 58)],
    [200, 392, 1, l('M-14 0V-104M14 0V-104M-14 -20H14M-14 -40H14M-14 -60H14M-14 -80H14', '#8fa3b5', 4) + r(-20, -108, 62, 7, 2, '#ff6b7d') + r(-20, -64, 50, 6, 2, '#ffd23d'), l('M-14 0V-40M14 0V-62L26 -74', '#8b857c', 5)],
    [340, 442, 1, l('M22 0V-104M44 0V-104M22 -30H44M22 -60H44M22 -90H44', '#8fa3b5', 4) + l('M32 -104C-20 -112 -10 -66 16 -58C40 -48 20 -14 -46 -12', '#ff8a3d', 17) + l('M32 -106C-16 -112 -6 -70 18 -60C40 -50 20 -18 -46 -15', '#ffc98a', 6), junk],
    [78, 580, 1, e(0, -22, 62, 24, '#ffd23d') + e(0, -22, 52, 17, '#5fd0ec') + at(16, -14, 0.5, `<g transform="translate(-32 -50)">${ic('pool', 2)}</g>`), pit(118, 44)],
    [26, 470, 1.1, B.palm() + at(0, 0, 0.8, B.bush(40)), weed],
    [290, 566, 1, at(-26, 0, 1, B.lounge('#ff7d8c')) + at(46, 0, 1, B.lounge('#ffd23d')), junk],
    [300, 548, 1, B.shade('#4fc3dc')],
    [374, 556, 1, l('M0 0V-76C0 -92 -20 -92 -20 -80', '#8fa3b5', 5) + r(-28, -82, 16, 6, 3, '#8fa3b5') + l('M-25 -72V-60M-20 -70V-54M-15 -72V-60', '#5cc4ee', 2.5), l('M0 0V-40L12 -52', '#8b857c', 5)],
    [66, 446, 1, l('M-16 0L-10 -50M16 0L10 -50M-13 -24H13', '#ffffff', 5) + r(-18, -60, 36, 11, 2, '#e4405a') + r(-14, -80, 28, 20, 3, '#ffffff') + p('M-22 -80L0 -96L22 -80Z', '#e4405a') + l('M0 -76V-64M-6 -70H6', '#e4405a', 4), junk],
    [172, 588, 1, B.stall('#ffb03b', ['#ffd23d', '#ff6b4d', '#ffd23d', '#ff6b4d']), junk],
    [200, 482, 1, many([[-60, -58], [-24, -34], [30, -66], [62, -40], [4, -50]], (q, i) => at(q[0], q[1], i % 2 ? 0.42 : 0.52, `<g transform="translate(-32 -40)">${ic('pool', 2)}</g>`))],
    [0, 0.5, 1, B.flags(296, 34) + at(20, 420, 1, B.balloons()) + at(384, 430, 1, B.balloons())]
  ] },
  { sky: ['#7a9be0', '#ffdcb0'], ground: ['#d9c3a8', '#c5a98a'], far: many([[-60, 90], [10, 60], [70, 100], [140, 70], [230, 95], [300, 64], [360, 104], [430, 80]], (q, i) => r(q[0], 300 - q[1], 66, q[1], 0, i % 2 ? '#c99a9f' : '#b58a9c') + p(`M${q[0] - 4} ${300 - q[1]}L${q[0] + 33} ${276 - q[1]}L${q[0] + 70} ${300 - q[1]}Z`, '#8f6a86')), o: [
    [200, 1, 1, many([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], i => many([0, 1, 2, 3, 4, 5, 6, 7], k => e(-190 + k * 54 + i % 2 * 27, 356 + i * 23, 23, 8, (i + k) % 3 ? '#e6d2b8' : '#dabf9f', N))), many([[-150, 390], [40, 370], [140, 480], [-90, 540]], q => at(q[0], q[1], 1.1, weed))],
    [50, 348, 0.98, B.shop('#e8a54a', '#fff0d0', ic('backen', 4)), ruin(80, 90)],
    [150, 348, 0.98, B.shop('#ff7d9c', '#ffe3ea', ic('garten', 5)), ruin(80, 82)],
    [70, 480, 1.05, B.stall('#e4405a', ['#ff5a4d', '#ffb03b', '#8fcf4c', '#9a5ad6', '#ffd94a']), junk],
    [250, 348, 0.98, B.shop('#4f8fd0', '#e3eefb', p('M8 14C18 8 26 10 32 16C38 10 46 8 56 14V52C46 46 38 48 32 54C26 48 18 46 8 52Z', '#ffffff') + l('M32 16V54', INK, 3)), ruin(80, 92)],
    [350, 348, 0.98, B.shop('#8a5ad0', '#efe3fb', c(18, 18, 9, '#c98a55') + c(46, 18, 9, '#c98a55') + c(32, 34, 21, '#d99a5b') + e(32, 41, 9, 7, '#ffe6c4') + c(25, 30, 2.5, '#3a2030', N) + c(39, 30, 2.5, '#3a2030', N)), ruin(80, 80)],
    [200, 402, 1, at(-172, 0, 1, B.lamp()) + at(0, 0, 1, B.lamp()) + at(172, 0, 1, B.lamp())],
    [334, 482, 1.05, B.stall('#4fa9e0', ['#8fd3e8', '#ffb8a3', '#8fd3e8', '#ffb8a3']), junk],
    [66, 586, 1.05, B.stall('#ffc93d', ['#ffc93d', '#fff0d0', '#ffc93d', '#fff0d0']), junk],
    [200, 256, 1, r(-22, -96, 44, 100, 2, '#f0c8a0') + p('M-28 -96L0 -138L28 -96Z', '#4f7f9f') + c(0, -72, 15, '#ffffff') + l('M0 -72V-82M0 -72L7 -68', '#3a2030', 2.5) + c(0, -142, 4, '#ffc93d'), ruin(44, 66)],
    [202, 508, 1.1, B.fountain(), pit(92, 32)],
    [200, 440, 1, at(-70, 0, 0.75, r(-14, -12, 28, 14, 3, '#c9826a') + B.tree()) + at(74, 0, 0.75, r(-14, -12, 28, 14, 3, '#c9826a') + B.tree()), at(-70, 0, 0.8, weed) + at(74, 0, 0.8, weed)],
    [200, 590, 1, c(-24, -16, 15, 'none', `stroke="${INK}" stroke-width="4"`) + c(24, -16, 15, 'none', `stroke="${INK}" stroke-width="4"`) + l('M-24 -16L-10 -40H16L24 -16M-10 -40L2 -16L16 -40M-24 -16H2M-14 -44H-4M16 -40L14 -50H24', '#e4405a', 4) + r(-38, -48, 20, 14, 3, '#d99a5b') + c(-32, -50, 5, '#ff9db0') + c(-24, -51, 5, '#ffd23d'), junk],
    [336, 588, 1, r(-20, -76, 40, 76, 6, '#4c9f8a') + e(0, -76, 25, 9, '#2f7f6d') + r(-14, -62, 28, 36, 2, '#fff0d0') + star5(0, -44, 0.9, '#e4405a') + c(0, -88, 5, '#ffc93d'), at(0, 0, 1.1, weed)],
    [0, 0.5, 1, B.flags(250, 36) + B.flags(300, 44)]
  ] },
  { sky: ['#6fc0ea', '#ffeab0'], ground: ['#e3cf7a', '#b5cc68'], far: p('M-300 280C-160 200 40 230 160 250C300 210 480 220 700 270V340H-300Z', '#9ccc64') + p('M-300 300C-100 260 200 290 700 262V340H-300Z', '#e8c65a'), o: [
    [200, 1, 1, p('M-200 470H40L70 610H-240Z', '#9a6240') + l('M-170 474L-196 606M-130 474L-146 606M-90 474L-96 606M-50 474L-46 606M-10 474L4 606M24 474L48 606', '#7a4a30', 5), many([[-150, 500], [-60, 540], [-120, 590], [0, 510]], q => at(q[0], q[1], 1.2, weed))],
    [84, 356, 1.05, p('M-52 0V-62L-36 -96H36L52 -62V0Z', '#d9402f') + p('M-60 -58L-40 -100H40L60 -58L50 -56L35 -90H-35L-50 -56Z', '#fff0d0') + r(-22, -48, 44, 48, 2, '#a52f24') + l('M-22 -48L22 0M22 -48L-22 0', '#fff0d0', 4) + c(0, -70, 9, '#fff0d0'), ruin(104, 88)],
    [326, 338, 1, p('M-24 0L-15 -84H15L24 0Z', '#fff4e0') + p('M-19 -84C-16 -106 16 -106 19 -84Z', '#8a4a35') + r(-8, -28, 16, 28, 3, '#8a4a35') + many([20, 110, 200, 290], a => `<g transform="translate(0 -84) rotate(${a})">${r(-3, -58, 6, 58, 1, '#a96b3c')}${r(3, -56, 13, 42, 1, '#ffffff')}</g>`) + c(0, -84, 5, '#ffc93d'), ruin(48, 82)],
    [212, 352, 1, at(0, 0, 1.15, `<g transform="translate(-32 -58)">${C.GENS.hof}</g>`), ruin(64, 48)],
    [200, 378, 1, l([-190, -160, -130, -100, -70, -40, -10, 20, 50, 80, 110, 140, 170, 200].map(x => `M${x} 0V-24`).join(''), '#ffffff', 6) + l('M-200 -8H210M-200 -17H210', '#ffffff', 4), l('M-180 0V-20M-120 0V-14L-100 -4M-20 0V-22M60 0L74 -18M150 0V-20', '#a59482', 6)],
    [318, 462, 1.1, r(-30, -40, 50, 22, 4, '#3f9f3c') + p('M-10 -40L-6 -66H20V-40Z', '#bfe9f5') + r(-12, -70, 38, 6, 2, '#3f9f3c') + l('M-24 -40V-56', INK, 4) + c(14, -18, 18, '#4a4048') + c(14, -18, 8, '#ffd23d') + c(-24, -11, 11, '#4a4048') + c(-24, -11, 5, '#ffd23d'), junk],
    [54, 462, 1, many([[-22, -16], [16, -16], [-3, -44]], q => c(q[0], q[1], 17, '#ffd05a') + l(`M${q[0] + 9} ${q[1]}A9 9 0 1 1 ${q[0]} ${q[1] - 9}A5 5 0 1 1 ${q[0] - 4} ${q[1] + 2}`, '#d9982e', 2)), weed],
    [176, 452, 1, B.cow(), at(0, 0, 0.9, weed)],
    [240, 520, 1, B.sheep() + at(48, 16, 0.85, B.sheep()), at(10, 0, 0.9, weed)],
    [84, 560, 1, many([-60, -30, 0, 30, 60], (x, i) => at(x, i % 2 * 12, 0.9, l('M0 0V-36', '#3f9350', 5) + many([0, 45, 90, 135, 180, 225, 270, 315], a => `<g transform="translate(0 -46) rotate(${a})">${e(0, -12, 5, 8, '#ffc93d')}</g>`) + c(0, -46, 9, '#8a5230')))],
    [336, 580, 1, e(0, -18, 56, 21, '#8a7a4a') + e(0, -19, 49, 17, '#4fc3dc') + at(-14, -12, 0.45, `<g transform="translate(-32 -50)">${ic('pool', 2)}</g>`) + at(18, -16, 0.38, `<g transform="translate(-32 -50)">${ic('pool', 2)}</g>`), pit(108, 42)],
    [128, 498, 1, l('M0 0V-60M-26 -46H26', '#8a5230', 5) + p('M-20 -52H20L14 -22H-14Z', '#4a78b5') + c(0, -66, 11, '#ffe0a8') + p('M-18 -72H18L8 -90H-6Z', '#d99a5b') + c(-4, -67, 1.6, '#3a2030', N) + c(4, -67, 1.6, '#3a2030', N)],
    [216, 596, 1, many([[-26, 0], [2, 4], [28, -2]], q => at(q[0], q[1], 1, e(-7, -10, 9, 11, '#ff9a3d') + e(7, -10, 9, 11, '#ff9a3d') + e(0, -10, 8, 12, '#ffab4d') + l('M0 -21V-28', '#4c9f58', 4))), at(0, 0, 1, weed)],
    [268, 358, 0.8, r(-20, -34, 40, 34, 4, '#b5a59a') + l('M-16 -34V-62M16 -34V-62', '#8a5230', 5) + p('M-28 -60L0 -80L28 -60Z', '#c9503f') + l('M0 -60V-40', INK, 2) + r(-6, -44, 12, 12, 2, '#d99a5b'), junk],
    [0, 0.5, 1, B.flags(286, 40) + at(384, 420, 1, B.balloons()) + many([[30, 400], [150, 396], [260, 402]], q => c(q[0], q[1], 13, '#ffe59a66', N) + c(q[0], q[1], 6, '#ffb03b'))]
  ] },
  { sky: ['#3d3a8c', '#ff9f8a'], ground: ['#c9a0b8', '#a87fa8'], far: p('M-300 290C-100 230 100 262 260 246S560 230 700 280V340H-300Z', '#5f4f94'), o: [
    [200, 588, 1, many([-1, 1], s => r(s * 78 - 11, -78, 22, 78, 3, '#ff7d8c') + p(`M${s * 78 - 16} -78L${s * 78} -104L${s * 78 + 16} -78Z`, '#ffd23d')) + p('M-70 -58C-40 -92 40 -92 70 -58V-78C40 -112 -40 -112 -70 -78Z', '#8a5ad0') + '<text x="0" y="-80" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" stroke="none" font-family="system-ui,sans-serif">LUNAPARK</text>', l('M-78 0V-50M78 0V-66L60 -78', '#8b857c', 12) + junk],
    [200, 1, 1, p('M-26 330H26L70 612H-70Z', '#f7dfc0') + p('M-200 440C-100 420 100 420 200 440V474C100 454 -100 454 -200 474Z', '#f7dfc0'), many([[-140, 400], [90, 500], [150, 390], [-60, 560]], q => at(q[0], q[1], 1.1, weed))],
    [78, 452, 1, e(0, -6, 50, 12, '#ffd23d') + l('M-32 -8V-54M0 -4V-54M32 -8V-54', '#ffffff', 4) + many([[-32, -30, '#ffffff'], [0, -24, '#ffb0c4'], [32, -30, '#a5d8f5']], q => at(q[0], q[1], 0.8, p('M-14 8C-14 -4 0 -4 6 -4L8 -16L18 -10L14 0L10 8Z', q[2]))) + p('M-56 -52L0 -92L56 -52Z', '#ff6b7d') + p('M-19 -52L0 -92L19 -52Z', '#ffffff') + c(0, -95, 5, '#ffd23d'), pit(100, 28) + junk],
    [306, 378, 1, l('M-32 0L0 -88L32 0', '#ffffff', 7) + c(0, -92, 70, 'none', 'stroke="#ffd23d" stroke-width="6"') + l('M-70 -92H70M0 -162V-22M-49 -141L49 -43M49 -141L-49 -43', '#ffe9a8', 3) + many([0, 1, 2, 3, 4, 5, 6, 7], i => { const a = i * Math.PI / 4; return at(+(Math.cos(a) * 70).toFixed(1), +(-92 + Math.sin(a) * 70).toFixed(1), 1, r(-10, -4, 20, 16, 5, ['#ff6b7d', '#4fc3dc', '#7fd45c', '#b48cff'][i % 4])); }) + c(0, -92, 8, '#ff6b7d'), l('M-32 0L-8 -66M32 0L14 -48', '#8b857c', 7) + junk],
    [48, 560, 1, B.stall('#ff5a6d', ['#fff3c4', '#ffe08a', '#fff3c4', '#ffe08a']), junk],
    [350, 548, 1, B.stall('#8a5ad0', ['#ff6b7d', '#ffd23d', '#4fc3dc', '#7fd45c']), junk],
    [104, 316, 1, l('M-90 0V-40M-60 0V-86M-28 0V-60M4 0V-24M36 0V-52M66 0V-30', '#ffffff', 4) + l('M-110 -20C-80 -60 -70 -96 -50 -86C-20 -70 -8 -10 14 -26C30 -40 34 -66 52 -44C62 -30 74 -26 90 -30', '#ff6b7d', 7) + at(-24, -62, 0.7, `<g transform="rotate(52)">${r(-18, -14, 36, 16, 5, '#4fc3dc')}${c(-6, -18, 6, '#ffe0c0')}${c(8, -18, 6, '#ffe0c0')}</g>`), l('M-90 0V-30M-28 0V-46L-14 -52M36 0V-30', '#8b857c', 5)],
    [206, 440, 1, l('M-34 0L0 -84L34 0', '#ffd23d', 6) + `<g transform="rotate(16 0 -84)">${l('M0 -84V-34', '#ffffff', 4)}${p('M-36 -38C-30 -10 30 -10 36 -38L26 -32H-26Z', '#c9503f')}</g>`, junk],
    [356, 462, 0.95, p('M-40 0V-66H40V0Z', '#6a5a94') + p('M-48 -66L-20 -104L0 -72L22 -110L48 -66Z', '#3d3260') + r(-11, -34, 22, 34, 8, '#2a2040') + r(-32, -54, 15, 18, 2, '#c5ff8a') + r(17, -54, 15, 18, 2, '#c5ff8a') + p('M-12 -76C-12 -96 12 -96 12 -76L6 -80L0 -75L-6 -80Z', '#ffffff') + c(-4, -86, 1.8, '#3a2030', N) + c(4, -86, 1.8, '#3a2030', N), ruin(80, 72)],
    [148, 536, 1, e(0, -12, 58, 20, '#5a5a78') + many([[-24, -16, '#ff6b7d'], [22, -18, '#4fc3dc'], [0, -4, '#ffd23d']], q => at(q[0], q[1], 1, e(0, 0, 16, 7, '#3a3048') + p('M-13 -2C-12 -14 10 -14 13 -2Z', q[2]) + l('M4 -10V-30', '#dfe6ee', 2))), pit(116, 40)],
    [20, 452, 1, B.balloons() + at(0, 0, 0.9, r(-8, -14, 16, 14, 3, '#ffd23d'))],
    [200, 334, 1, p('M-46 0V-34L0 -78L46 -34V0Z', '#ffffff') + p('M-46 0V-34L0 -78L-22 -34V0Z', '#e4405a') + p('M46 0V-34L0 -78L22 -34V0Z', '#e4405a') + p('M-10 0V-24C-10 -32 10 -32 10 -24V0Z', '#5a2a4a') + l('M0 -78V-94', INK, 3) + p('M0 -94L18 -88L0 -82Z', '#ffd23d'), ruin(88, 50)],
    [200, 486, 1, at(-182, 0, 1, B.lamp()) + at(-44, -12, 0.9, B.lamp()) + at(60, -12, 0.9, B.lamp()) + at(184, 0, 1, B.lamp())],
    [262, 540, 1, r(-40, -18, 80, 18, 3, '#d99a5b') + r(-38, -74, 76, 56, 2, '#5a3a94') + p('M-42 -76H-20C-20 -50 -30 -36 -42 -30Z', '#e4405a') + p('M42 -76H20C20 -50 30 -36 42 -30Z', '#e4405a') + at(0, -16, 0.7, r(-3, -34, 6, 34, 2, '#dfe6ee') + c(0, -38, 8, '#4a4048')) + star5(0, -62, 0.7, '#ffd23d'), junk],
    [0, 0.5, 1, B.flags(300, 30) + B.fireworks([[70, 120, 34, '#ffe08a'], [200, 170, 26, '#ff9db0'], [330, 130, 30, '#8fe0d8'], [140, 200, 18, '#c5a8ff']])]
  ] }
];
function place(k, done, fresh, vb) {
  const P = PLACES[k], id = 'sky' + (k + 3);
  const list = P.o.map((o, i) => ({ o, i })).sort((a, b) => a.o[1] - b.o[1]);
  // y < 1 heisst: ganz vorne (Fahnen, Feuerwerk); 1 und 2: Boden
  const front = list.filter(q => q.o[1] < 1), rest = list.filter(q => q.o[1] >= 1);
  const draw = q => { const [x, y, s, on, off] = q.o, svg = done > q.i ? on : off || ''; return `<g class="${q.i === fresh ? 'fresh' : ''}">${at(x, y < 5 ? 0 : y, s, svg)}</g>`; };
  return `<svg stroke-width="0" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${C.CHAPTERS[k + 2].n}">
<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky[0]}"/><stop offset="1" stop-color="${P.sky[1]}"/></linearGradient></defs>
<rect x="-300" y="-500" width="1000" height="501" fill="${P.sky[0]}ff"/><rect x="-300" width="1000" height="300" fill="url(#${id})"/>
${c(64, 80, 24, k === 4 || P.moon ? '#fff3cf' : '#ffe08a')}<g class="cloud">${e(236, 74, 34, 11, '#ffffffbb')}${e(252, 65, 20, 13, '#ffffffbb')}</g>
<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${P.far}</g>
${p('M-300 296H700V1400H-300Z', P.ground[0] + 'ff')}${p('M-300 430C-100 400 200 440 700 410V1400H-300Z', P.ground[1] + 'ff')}
<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${rest.map(draw).join('')}${front.map(draw).join('')}</g>
<rect x="-300" y="-500" width="1000" height="1900" fill="url(#warm)"/></svg>`;
}

/* ---------- Geschichten ---------- */
const J = 'jule', T = 'thea', F = 'fiete', M = 'mira', H = 'holm', L = 'nele', O = 'gast1', Q = 'gast2', BE = 'ben', LI = 'lina', HI = 'hinnerk';
C.CHAPTERS = [
  { n: 'Der Hafen', len: 15 }, { n: 'Hotel Seestern', len: 10, intro: C.INTRO2 },
  { n: 'Theas Garten', len: 15, intro: [[T, 'Hinter dem Hotel liegt mein alter Garten. Früher war er der schönste an der ganzen Küste.'], [BE, 'Moin, ich bin Ben, der Gärtner. Ich würde ja helfen, aber jede Nacht verschwinden meine Rosen!'], [M, 'Ein Rosendieb? Das wird die Titelseite!']] },
  { n: 'Das Schwimmbad', len: 15, intro: [[LI, 'Hilfe! Ich bin Lina, die Bademeisterin. Unser Schwimmbad ist ein Trümmerhaufen.'], [LI, 'Und jemand hat alle hundert Quietscheenten mitgenommen!'], [J, 'Erst Rosen, jetzt Enten. Hier wird es nie langweilig.']] },
  { n: 'Die Ladenstraße', len: 15, intro: [[Q, 'Jule, Liebes, unsere Ladenstraße stirbt aus. Kein einziges Geschäft ist mehr offen.'], [M, 'Aber stell dir vor: Jemand bezahlt heimlich die Schulden der Ladenbesitzer!'], [J, 'Ein geheimer Wohltäter? Den finden wir.']] },
  { n: 'Der Bauernhof', len: 15, intro: [[HI, 'Tach. Hinnerk mein Name. Mein Hof braucht Hilfe, und in der Scheune spukt es.'], [HI, 'Jeden Abend Musik und Gepolter! Meine Hühner legen vor Schreck keine Eier mehr.'], [J, 'Wir kommen sofort. Mit Taschenlampe.']] },
  { n: 'Der Lunapark', len: 15, intro: [[H, 'Der alte Lunapark! Seit vierzig Jahren geschlossen. Ich habe hier als Junge Zuckerwatte gegessen.'], [T, 'Und irgendwo hier hat der Gründer seinen größten Schatz versteckt. So sagt man jedenfalls.'], [J, 'Ein letztes großes Gerücht? Dann los!']] }
];
const STORY = [
  [['Unkraut jäten', [[BE, 'Endlich sieht man den Rasen wieder!'], [J, 'Und winzige Spuren. Sind das Hufe?']]],
   ['Kiesweg anlegen', [[M, 'Auf dem Kies hört man jeden Schritt. Perfekt für unseren Dieb!'], [BE, 'Schlau. Heute Nacht spitze ich die Ohren.']]],
   ['Gartenhaus bauen', [[T, 'In diesem Häuschen habe ich früher gelesen, bis es dunkel wurde.'], [J, 'Jetzt wird es unser Wachposten.']]],
   ['Hecken pflanzen', [[H, 'Hübsche Hecke. Wobei, da fehlt ja schon ein Stück!'], [BE, 'Angeknabbert! Der Dieb frisst Hecken?']]],
   ['Rosenbogen', [[F, 'Unter so einem Bogen könnte man glatt jemandem einen Antrag machen.'], [J, 'Fiete, wirst du etwa rot?']]],
   ['Apfelbaum retten', [[BE, 'Der alte Baum trägt wieder! Nur unten hängt kein einziger Apfel.'], [M, 'Der Täter ist also klein. Oder faul.']]],
   ['Gewächshaus', [[L, 'Dieses Licht! Hier male ich meine nächsten Bilder.'], [L, 'Moment, wer hat denn meinen Strohhut gegessen?']]],
   ['Seerosenteich', [[O, 'Am Teich habe ich ein Glöckchen gefunden. Es ist ganz verbeult.'], [J, 'Ein Glöckchen, Hufe, Hunger. Ich habe da einen Verdacht.']]],
   ['Rote Brücke', [[T, 'Auf dieser Brücke hat mir Fiete mal ein Eis geschenkt. Vor dreißig Jahren.'], [F, 'Erdbeer. Mit Streuseln.']]],
   ['Gartenbank', [[Q, 'Ich saß hier, und plötzlich sagte jemand hinter mir: Mäh.'], [M, 'Mäh? Bitte genau zitieren, Frau Petersen!']]],
   ['Gemüsebeet', [[BE, 'Ich habe extra viele Karotten gepflanzt. Als Köder.'], [J, 'Um Mitternacht legen wir uns auf die Lauer.']]],
   ['Springbrunnen', [[M, 'Da! Am Brunnen! Zwei Hörner und ein Bart!'], [J, 'Das ist ja eine Ziege!']]],
   ['Vogelhaus', [[HI, 'Das ist Klausi, meine Ziege! Die suche ich seit Wochen.'], [BE, 'Ihre Ziege hat zweihundert Rosen gefressen!']]],
   ['Gartentor', [[HI, 'Ich zahle den Schaden mit Mist. Bestem Mist! Da wachsen die Rosen doppelt so schön.'], [BE, 'Das ist das netteste Angebot, das ich je bekommen habe.']]],
   ['Gartenfest', [[T, 'Mein Garten blüht wieder. Danke, euch allen.'], [M, 'Schlagzeile: „Rosendieb hat Hörner!“ Und Klausi bekommt eine eigene Wiese.']]]],
  [['Fliesen putzen', [[LI, 'Blitzblank! Und da klebt eine gelbe Feder. Nein, das ist Plastik.'], [J, 'Ein Stück Quietscheente. Die Spur ist noch frisch.']]],
   ['Großes Becken', [[LI, 'Wasser marsch! Aber ohne Enten ist es nur halb so schön.'], [F, 'Zu meiner Zeit hatten wir im Meer echte Enten.']]],
   ['Umkleiden', [[Q, 'In Kabine drei hängt ein Zettel: „Noch 40 Startnummern malen.“'], [M, 'Startnummern? Wofür denn?']]],
   ['Kassenhäuschen', [[LI, 'Das Kassenhäuschen steht! Bald kommen die ersten Badegäste.'], [J, 'Perfekt. Die Leute stehen schon Schlange.']]],
   ['Sprungturm', [[H, 'Als Bürgermeister eröffne ich den Turm mit einem Kopfsprung!'], [H, 'Ach, ist das hoch. Vielleicht doch lieber mit einem Band und einer Schere.']]],
   ['Riesenrutsche', [[O, 'Juhu! Fünf Sekunden bis unten! Das ist wichtig, ich meine, das ist schön!'], [J, 'Ole, warum stoppst du die Zeit?']]],
   ['Kinderbecken', [[L, 'Auf dem Beckenrand hat jemand mit Kreide Bahnen gemalt. Hundert Stück!'], [M, 'Hundert Bahnen, hundert Enten. Na, klingelt es?']]],
   ['Palmen pflanzen', [[BE, 'Palmen an der Küste? Mit Hinnerks Mist wächst hier alles.'], [LI, 'Bitte nicht so nah am Becken, Ben.']]],
   ['Liegewiese', [[T, 'Fiete, reichst du mir die Sonnencreme?'], [F, 'Für dich hole ich sie sogar aus der Stadt.']]],
   ['Sonnenschirme', [[M, 'Unter einem Schirm lag ein Plan: „Start: Leuchtturm. Ziel: Schwimmbad.“'], [J, 'Das klingt nach einem Rennen!']]],
   ['Duschen', [[Q, 'Die Dusche ist herrlich. Aber warum quakt es im Abfluss?'], [LI, 'Da steckt eine Ente! Nummer 57!']]],
   ['Rettungsturm', [[LI, 'Von hier oben sehe ich alles. Auch Ole, mit einem riesigen Sack.'], [J, 'Jetzt haben wir ihn.']]],
   ['Pommesbude', [[O, 'Na gut, ich gebe es zu. Ich habe die Enten ausgeliehen!'], [O, 'Ich plane ein Entenrennen. Für das Kinderheim. Es sollte eine Überraschung werden.']]],
   ['Hundert Enten', [[LI, 'Hundert Enten mit Startnummer. Ole, das ist das Netteste, was ich je gesehen habe!'], [O, 'Du bist mir nicht böse?']]],
   ['Große Poolparty', [[M, 'Das Entenrennen bringt dreitausend Euro für das Kinderheim!'], [H, 'Und Nummer 57 gewinnt! Die aus dem Abfluss!']]]],
  [['Pflaster legen', [[H, 'Neue Steine für unsere Straße! Unter dem alten Pflaster lag ein goldener Knopf.'], [J, 'Den heben wir auf. Vielleicht vermisst ihn jemand.']]],
   ['Bäckerei', [[Q, 'Es duftet wieder nach Brötchen! Wissen Sie, wer die Miete bezahlt hat? Niemand weiß es!'], [M, 'Ein Umschlag ohne Absender. Darauf nur ein kleines Kleeblatt.']]],
   ['Blumenladen', [[BE, 'Ich darf den Blumenladen führen! Auch bei mir lag ein Umschlag mit Kleeblatt.'], [J, 'Unser Wohltäter mag also Glücksbringer.']]],
   ['Obststand', [[F, 'Frisches Obst direkt vom Schiff! Bald bekommst du eine ganze Marktkiste davon.'], [J, 'Danke, Fiete! Die stelle ich gleich auf die Theke.']]],
   ['Buchladen', [[M, 'Im ältesten Buch steckte ein Lottoschein. Von vor zwei Jahren.'], [J, 'Sechs Richtige! Wem gehört der bloß?']]],
   ['Spielzeugladen', [[O, 'Die Kinder drücken sich schon die Nasen am Fenster platt.'], [H, 'Nur die Kinder? Ich will die Eisenbahn auch sehen!']]],
   ['Straßenlaternen', [[LI, 'Gestern Abend sah ich jemanden mit Umschlägen. Kleine Person, großer Hut.'], [M, 'Groß wie Holms Ego oder groß wie ein Sonnenhut?']]],
   ['Fischstand', [[F, 'Mein Matjes ist der beste der Küste. Probier mal, Thea!'], [T, 'Fiete, das ist schon mein dritter. Aber gut.']]],
   ['Käsestand', [[HI, 'Käse von meinen Kühen! Klausi durfte leider nicht mit.'], [BE, 'Dafür danke ich Ihnen von Herzen.']]],
   ['Uhrturm', [[H, 'Die Uhr schlägt wieder! Nach elf Jahren endlich zur richtigen Zeit.'], [L, 'Von oben habe ich einen Hut gesehen. Er verschwand in der Bäckerei!']]],
   ['Marktbrunnen', [[Q, 'Ach, ich werfe immer eine Münze hinein. Das bringt Glück.'], [J, 'Frau Petersen, an Ihrem Mantel fehlt ja ein goldener Knopf.']]],
   ['Straßenbäume', [[M, 'Ein Knopf, ein Hut, ein Lottoschein. Frau Petersen!'], [Q, 'Du meine Güte. Ihr seid aber auch neugierig!']]],
   ['Blumenfahrrad', [[Q, 'Ja, ich habe gewonnen. Zwei Millionen! Was soll ich denn mit so viel Geld?'], [Q, 'Eine neue Straße voller Freunde ist mir lieber als eine Villa.']]],
   ['Litfaßsäule', [[H, 'Ich möchte ein Denkmal für Sie aufstellen!'], [Q, 'Kein Denkmal, Herr Bürgermeister. Aber ein Stück Torte nehme ich gern.']]],
   ['Straßenfest', [[M, 'Schlagzeile: „Der Engel trägt Sonnenhut!“'], [J, 'Auf Frau Petersen! Und auf unsere Ladenstraße!']]]],
  [['Feld pflügen', [[HI, 'Gute Erde! Und mittendrin Tanzschuhe, Größe 45.'], [J, 'Wer verliert denn Tanzschuhe auf einem Acker?']]],
   ['Scheune reparieren', [[M, 'Auf dem Boden sind Kreidekreise. Und Pfeile. Links, rechts, Drehung!'], [HI, 'Das ist mir nicht geheuer.']]],
   ['Windmühle', [[H, 'Sie dreht sich wieder! Wie ich früher beim Tango.'], [M, 'Sie tanzen, Herr Holm? Interessant.']]],
   ['Hühnerstall', [[HI, 'Die Hühner legen wieder! So viele Eier hatte ich lange nicht.'], [J, 'Frische Eier fürs Café. Danke, Hinnerk!']]],
   ['Weidezaun', [[BE, 'Dieser Zaun hält sogar Klausi auf.'], [HI, 'Klausi steht hinter dir, Ben.']]],
   ['Traktor flottmachen', [[O, 'Der Motor schnurrt! Auf dem Sitz lag eine Kassette: „Walzer für Anfänger“.'], [J, 'Das Gespenst lernt also Walzer.']]],
   ['Heuballen stapeln', [[LI, 'Von hier oben sieht man direkt in die Scheune.'], [M, 'Popcorn mitbringen. Heute Abend, acht Uhr.']]],
   ['Kuhweide', [[HI, 'Berta gibt mehr Milch, seit abends Musik läuft.'], [J, 'Dann ist der Spuk ja sogar nützlich.']]],
   ['Schafe', [[L, 'Ich habe die Schafe gemalt. Eins trug einen Kapitänsknopf im Fell.'], [M, 'Kapitän? Oh. Oh!']]],
   ['Sonnenblumenfeld', [[T, 'Sonnenblumen! Meine Lieblingsblumen. Wer wusste das bloß?'], [J, 'Da fällt mir nur einer ein.']]],
   ['Ententeich', [[F, 'Jule, kannst du ein Geheimnis für dich behalten?'], [J, 'Du tanzt nachts in der Scheune, Fiete?']]],
   ['Vogelscheuche', [[F, 'Ich übe mit der Vogelscheuche. Sie tritt mir wenigstens nicht auf die Füße.'], [F, 'Ich will Thea zum Tanz bitten. Aber ich habe zwei linke Füße!']]],
   ['Kürbisbeet', [[H, 'Zwei linke Füße? Kein Problem. Ich gebe Tangostunden seit 1985.'], [F, 'Du? Na schön. Aber kein Wort zu Thea!']]],
   ['Alter Brunnen', [[J, 'Und eins, zwei, drei! Fiete, du kannst es!'], [HI, 'Meine Kühe klatschen. Also fast.']]],
   ['Erntefest', [[F, 'Thea, darf ich bitten?'], [T, 'Ich dachte schon, du fragst nie, du alter Seebär.'], [M, 'Ich weine nicht. Ich habe nur Heu im Auge.']]]],
  [['Eingangstor', [[H, 'Es steht wieder! Genau wie früher.'], [J, 'Am Tor ist etwas eingeritzt: „Der Schatz ist dort, wo alle lachen.“']]],
   ['Wege anlegen', [[O, 'Unter dem Weg lag eine alte Eintrittskarte. Nummer eins!'], [M, 'Auf der Rückseite steht ein Name: Emil Möller.']]],
   ['Karussell', [[T, 'Emil Möller war mein Großvater. Er hat diesen Park gebaut?'], [J, 'Dann ist es ja unser Familienpark!']]],
   ['Riesenrad', [[F, 'Von oben sieht man bis zum Leuchtturm. Kommst du mit, Thea?'], [T, 'Nur, wenn du nicht wieder schaukelst.']]],
   ['Popcornstand', [[Q, 'Karamell oder salzig? Ach was, beides!'], [Q, 'Im alten Popcornkessel lag ein Schlüssel, Liebes.']]],
   ['Losbude', [[LI, 'Jedes Los gewinnt! Ich habe eine Quietscheente gezogen.'], [O, 'Nummer 57. Die hat einfach immer Glück.']]],
   ['Achterbahn', [[H, 'Ich fahre zuerst! Bürgermeister haben keine Angst!'], [M, 'Man hat ihn bis zum Hafen schreien hören.']]],
   ['Schiffschaukel', [[F, 'Endlich ein Schiff, das nicht nass wird.'], [J, 'Fiete, du wirkst nervös. Ist alles gut?']]],
   ['Geisterhaus', [[L, 'Ich habe die Geister neu angemalt. Einer sieht aus wie Holm.'], [H, 'Das ist mein bestes Porträt!']]],
   ['Autoscooter', [[BE, 'Klausi sitzt am Steuer! Wer hat der Ziege einen Chip gegeben?'], [HI, 'Er fährt besser als ich.']]],
   ['Luftballons', [[M, 'Ich habe das Rätsel gelöst: Wo lachen alle? Im Zirkuszelt!'], [J, 'Dann bauen wir es wieder auf!']]],
   ['Zirkuszelt', [[J, 'Unter der Manege steht eine Truhe. Der Schlüssel passt!'], [T, 'Fotos. Hunderte Fotos von lachenden Menschen. Das war Großvaters Schatz.']]],
   ['Laternen', [[T, 'Kein Gold, kein Geld. Nur glückliche Gesichter. Das ist so typisch Möller.'], [J, 'Dann machen wir heute neue Fotos. Von uns allen!']]],
   ['Festbühne', [[F, 'Jule, die Bühne ist fertig. Ich brauche gleich ein Mikrofon. Und Mut.'], [J, 'Beides hast du, Fiete.']]],
   ['Das große Fest', [[F, 'Thea Möller, ich habe zehn Jahre geschwiegen und dreißig Jahre gewartet. Willst du mich heiraten?'], [T, 'Ja! Aber nur, wenn es Erdbeereis mit Streuseln gibt.'], [M, 'Schlagzeile: „Die Möwenbucht feiert!“ Mehr passt heute nicht drauf.'], [J, 'Vor hundert Schritten war hier nur ein kaputtes Dach. Danke, dass du mitgeholfen hast!']]]]
];
const UNLOCK = { '1-3': 'pool', '2-3': 'laden', '3-3': 'hof' };
function addStory(chapters, story, cost, unlock) {
  story.forEach((ch, k) => {
    if (chapters) C.CHAPTERS.push(Object.assign({ len: ch.length }, chapters[k]));
    ch.forEach(([n, d], i) => C.TASKS.push({ n, d, cost: Math.round(cost(k, i) / 10) * 10, unlock: unlock[k + '-' + i] }));
  });
  let sum = 0; C.CHAPTERS.forEach(q => { q.start = sum; sum += q.len; });
}
addStory(null, STORY, (k, i) => 260 + k * 60 + i * 18, UNLOCK);
C.kit = { B, at, many, star5, weed, junk, ruin, pit, ic, PLACES, addStory };

const old = C.scene;
C.scene = (done, fresh, vb, ch) => ch > 1 ? paint(place(ch - 2, done - C.CHAPTERS[ch].start, fresh - C.CHAPTERS[ch].start, vb), 'l') : old(done, fresh, vb, ch);
C.EVENTS.push(
  { c: 'pool', n: 'Badewoche', d: 'Arschbomben-Wettbewerb im Schwimmbad!' },
  { c: 'laden', n: 'Markttage', d: 'Frisches Obst, so weit das Auge reicht.' },
  { c: 'hof', n: 'Tierwoche', d: 'Klausi die Ziege lädt auf den Hof ein.' }
);
})();
