/* Moewenbucht - Kapitel 8 bis 12: Winterdorf, Tierpark, Burg, Pirateninsel, Sternenhafen (Level 101 bis 200) */
(function () {
'use strict';
const C = window.CONTENT, { c, e, r, p, l, INK } = C.h, { B, at, many, star5, weed, junk, ruin, pit, ic, PLACES, addStory } = C.kit, N = 'stroke="none"';
const D = '#3a2030', eye = (x, y, z) => c(x, y, z || 2, D, N);
const glow = (x, y, f) => c(x, y, 14, '#ffe59a66', N) + c(x, y, 6, f || '#ffb03b');
const label = (t, y, z) => `<text x="0" y="${y}" text-anchor="middle" font-size="${z || 11}" font-weight="700" fill="#fff" stroke="none" font-family="system-ui,sans-serif">${t}</text>`;

/* ---------- Neue Waren ---------- */
Object.assign(C.CHAINS, {
  winter: { gen: 'Wintersack', items: [
    ['Schneeflocke', l('M32 6V58M10 19L54 45M54 19L10 45M25 11L32 18L39 11M25 53L32 46L39 53M11 29L20 25L18 15M53 35L44 39L46 49M53 29L44 25L46 15M11 35L20 39L18 49', '#5cb8e6', 4)],
    ['Schneeball', c(32, 34, 22, '#eef8ff') + l('M20 30C21 24 25 20 30 19', '#ffffff', 4) + c(40, 42, 2.5, '#c5e2f2', N) + c(33, 47, 2, '#c5e2f2', N)],
    ['Handschuh', p('M16 44V22C16 6 42 6 42 22V28L50 22C58 20 60 30 54 36L42 48Z', '#e4405a') + r(12, 44, 34, 13, 5, '#ffffff') + star5(28, 27, 0.8, '#ffffff')],
    ['Kakao', p('M10 24H46V44C46 54 40 58 28 58S10 54 10 44Z', '#d9503f') + l('M46 30C58 30 58 48 46 48', INK, 3.5) + e(28, 24, 18, 6, '#7a4527') + r(17, 17, 9, 8, 2, '#ffffff') + r(29, 16, 9, 8, 2, '#ffffff') + star5(28, 42, 0.8, '#ffd23d')],
    ['Lebkuchenmann', p('M32 6C44 6 46 20 39 25C48 26 58 28 56 35C54 41 44 37 42 38C44 46 50 52 45 57C38 61 35 50 32 50S26 61 19 57C14 52 20 46 22 38C20 37 10 41 8 35C6 28 16 26 25 25C18 20 20 6 32 6Z', '#c9813e') + eye(27, 15) + eye(37, 15) + l('M27 20C30 23 34 23 37 20', '#ffffff', 2.5) + c(32, 31, 2.5, '#e4304f') + c(32, 39, 2.5, '#58b368')],
    ['Christbaumkugel', r(26, 6, 12, 9, 2, '#ffc93d') + c(32, 36, 21, '#e4405a') + l('M12 33C22 39 42 39 52 33M13 42C24 48 40 48 51 42', '#ffe08a', 3.5)],
    ['Geschenk', r(9, 28, 46, 29, 3, '#4c9f58') + r(6, 19, 52, 12, 3, '#6cc274') + r(27, 19, 10, 38, 0, '#e4405a') + p('M32 19C20 20 12 12 18 7C24 3 31 10 32 19C33 10 40 3 46 7C52 12 44 20 32 19Z', '#ff6b7d')],
    ['Goldener Stern', p('M32 6L40 25L59 25L45 38L50 57L32 46L14 57L19 38L5 25L24 25Z', '#ffc93d') + l('M32 15L27 29L16 29', '#fff3c4', 3) + c(54, 12, 3, '#ffe59a') + c(10, 16, 2.5, '#ffe59a') + c(10, 52, 2, '#ffe59a')]
  ] },
  pirat: { gen: 'Seemannskiste', items: [
    ['Holzplanke', `<g transform="rotate(-20 32 32)">${r(4, 24, 56, 16, 2, '#c98a55')}${l('M10 32H26M34 29H52', '#8a5230', 2)}${c(9, 28, 1.8, '#5a3524')}${c(55, 36, 1.8, '#5a3524')}</g>`],
    ['Kokosnuss', c(32, 33, 23, '#8a5230') + p('M10 28C18 16 46 16 54 28C48 38 16 38 10 28Z', '#fffaf0') + e(32, 28, 15, 5.5, '#d5eef7') + l('M40 22L50 6', '#ff6b7d', 4)],
    ['Seil', `<circle cx="32" cy="29" r="17" fill="none" stroke="#8a5a2e" stroke-width="15"/><circle cx="32" cy="29" r="17" fill="none" stroke="#e8c078" stroke-width="11"/><circle cx="32" cy="29" r="17" fill="none" stroke="#a9743c" stroke-width="11" stroke-dasharray="2 6.900" stroke-linecap="butt"/>` + l('M22 42L14 58M42 42L50 58', '#8a5a2e', 10) + l('M22 42L14 58M42 42L50 58', '#e8c078', 6.5) + r(24, 38, 16, 12, 3, '#e4405a')],
    ['Kompass', c(32, 34, 24, '#ffc93d') + c(32, 34, 18, '#fffaf0') + p('M32 20L37 34H27Z', '#e4304f') + p('M32 48L37 34H27Z', '#4a78b5') + c(32, 34, 3, '#ffc93d') + r(27, 4, 10, 7, 3, '#ffc93d')],
    ['Fernrohr', `<g transform="rotate(-32 32 32)">${r(2, 26, 18, 12, 2, '#ffc93d')}${r(18, 23, 20, 18, 2, '#a9623f')}${r(36, 20, 24, 24, 3, '#ffc93d')}${e(60, 32, 4, 12, '#8fd3e8')}</g>`],
    ['Schatzkarte', p('M8 14L24 8L40 14L56 8V50L40 56L24 50L8 56Z', '#f7d99a') + l('M24 8V50M40 14V56', '#c98a4f', 2) + l('M14 44C20 36 24 42 30 34C34 28 36 32 40 28', '#8a5230', 3) + l('M43 19L52 28M52 19L43 28', '#e4304f', 4.5)],
    ['Piratenhut', p('M4 46C10 40 14 40 16 34C16 14 26 8 32 8S48 14 48 34C50 40 54 40 60 46C46 56 18 56 4 46Z', '#3d3260') + l('M8 46C22 52 42 52 56 46', '#ffc93d', 3.5) + p('M24 28C24 16 40 16 40 28L37 34H27Z', '#ffffff') + eye(29, 27, 2.4) + eye(35, 27, 2.4)],
    ['Kronjuwel', p('M8 22L20 32L32 10L44 32L56 22L52 50H12Z', '#ffc93d') + r(11, 47, 42, 10, 3, '#ffdd85') + c(32, 40, 6, '#e4304f') + c(19, 42, 4, '#4fc3dc') + c(45, 42, 4, '#4fc3dc') + c(8, 20, 4, '#ff6b7d') + c(32, 8, 4, '#ff6b7d') + c(56, 20, 4, '#ff6b7d')]
  ] }
});
Object.assign(C.GENS, {
  winter: p('M14 24C2 42 6 58 32 58S62 42 50 24Z', '#d9304f') + p('M16 24C10 10 24 14 32 12S54 10 48 24Z', '#e4506a') + l('M15 24H49', '#ffc93d', 5) + star5(32, 41, 1.1, '#ffffff'),
  pirat: p('M6 30C6 8 58 8 58 30Z', '#7a4a30') + r(6, 29, 52, 28, 3, '#a9623f') + l('M6 38H58M18 14V56M46 14V56', '#ffc93d', 4) + c(32, 38, 9, '#ffffff') + eye(29, 37, 2.2) + eye(35, 37, 2.2) + l('M29 43H35', D, 2)
});
Object.assign(C.PEOPLE, {
  frieda: { n: 'Oma Frieda', skin: '#f6d2ba', hair: '#f2f2f7', shirt: '#4c9f58', bg: '#d8ecfa', style: 'bun', glasses: true, from: 100 },
  tom: { n: 'Tierpfleger Tom', skin: '#a66b45', hair: '#33232a', shirt: '#c9a24a', bg: '#dcf0c0', style: 'short', from: 120 },
  kuno: { n: 'Ritter Kuno', skin: '#f3c9a8', hair: '#8c3f2a', shirt: '#8fa3b5', bg: '#e6dcf5', style: 'bald', from: 140 },
  rosa: { n: 'Kapitänin Rosa', skin: '#d99a72', hair: '#2f2230', shirt: '#d9304f', bg: '#c5f0ea', style: 'long', from: 160 },
  stella: { n: 'Stella', skin: '#8a5a3f', hair: '#6a4bb5', shirt: '#f2f5fa', bg: '#c9c5f0', style: 'bun', from: 180 }
});

/* ---------- Bausteine ---------- */
const X = {
  fir: (h, snow) => r(-4, -10, 8, 10, 1, '#8a5230') + [0, 1, 2].map(i => { const w = h * (0.36 - i * 0.08), y = -8 - i * h * 0.27; return p(`M${-w} ${y}L0 ${y - h * 0.42}L${w} ${y}Z`, '#3f8f5a') + (snow ? p(`M${-w * 0.42} ${y - h * 0.24}L0 ${y - h * 0.42}L${w * 0.42} ${y - h * 0.24}L${w * 0.15} ${y - h * 0.2}L${-w * 0.12} ${y - h * 0.26}Z`, '#ffffff') : ''); }).join(''),
  cabin: (wall, door) => r(-36, -46, 72, 46, 2, wall) + l('M-36 -12H36M-36 -24H36M-36 -36H36', '#6d352655', 2) + p('M-46 -42L0 -82L46 -42L38 -38L0 -70L-38 -38Z', '#ffffff') + r(-9, -30, 18, 30, 2, door) + r(-29, -32, 14, 14, 2, '#ffd95a') + r(15, -32, 14, 14, 2, '#ffd95a') + r(18, -80, 9, 16, 1, '#a9623f'),
  tower: (h, w, f, roof) => r(-w / 2, -h, w, h, 2, f) + p(`M${-w / 2 - 6} ${-h}L0 ${-h - w}L${w / 2 + 6} ${-h}Z`, roof) + r(-6, -h * 0.75, 12, 18, 6, '#4a4058') + l(`M0 ${-h - w}V${-h - w - 16}`, INK, 3) + p(`M0 ${-h - w - 16}L20 ${-h - w - 10}L0 ${-h - w - 4}Z`, '#ffd23d'),
  wall: (w, h, f) => p(`M${-w / 2} 0V${-h}` + Array.from({ length: Math.round(w / 20) }, (_, i) => `H${-w / 2 + i * 20 + 10}V${-h + 9}H${-w / 2 + i * 20 + 20}V${i < Math.round(w / 20) - 1 ? -h : -h + 9}`).join('') + 'V0Z', f),
  fire: () => l('M-20 0L20 -8M20 0L-20 -8', '#8a5230', 7) + p('M-15 -6C-20 -26 -4 -28 -2 -46C10 -36 20 -24 14 -6Z', '#ff8a3d') + p('M-7 -6C-9 -18 0 -20 1 -30C8 -22 10 -14 6 -6Z', '#ffe27a'),
  pen: (w, f) => e(0, -8, w / 2, 17, f || '#c5dc7a') + l(`M${-w / 2} -6V-24M${-w / 4} 5V-14M0 9V-10M${w / 4} 5V-14M${w / 2} -6V-24M${-w / 2} -18C${-w / 4} 2 ${w / 4} 2 ${w / 2} -18`, '#a96b3c', 4),
  chest: () => p('M-26 -22C-26 -46 26 -46 26 -22Z', '#a9623f') + e(0, -22, 23, 8, '#ffc93d') + c(-10, -26, 5, '#ffe08a') + c(8, -27, 6, '#ffe08a') + c(0, -31, 4, '#ff6b7d') + r(-26, -21, 52, 21, 3, '#8a4a35') + r(-5, -21, 10, 10, 2, '#ffc93d'),
  sign: (t, f) => l('M-34 0V-44M34 0V-44', '#8a5230', 6) + r(-50, -66, 100, 28, 6, f) + label(t, -47, 13),
  moonlamp: f => l('M0 0V-44', '#8fa3b5', 4) + c(0, -52, 18, f + '55', N) + c(0, -52, 9, f),
  dome: (w, f) => r(-w / 2, -w * 0.34, w, w * 0.34, 2, '#e6eaf5') + p(`M${-w / 2} ${-w * 0.34}A${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-w * 0.34}Z`, f)
};
const A = { // Tiere, Fusspunkt 0,0
  elephant: () => r(-24, -18, 12, 18, 3, '#93a4b8') + r(8, -18, 12, 18, 3, '#93a4b8') + e(0, -32, 34, 22, '#a9bacb') + c(-32, -42, 18, '#a9bacb') + e(-20, -42, 11, 15, '#c0cedb') + l('M-46 -38C-56 -28 -46 -14 -56 -8', '#a9bacb', 9) + eye(-38, -45),
  giraffe: () => l('M-14 0V-28M-4 0V-28M12 0V-28M20 0V-28', '#e8a94a', 5) + e(3, -34, 22, 12, '#ffcf5a') + p('M-18 -36L-34 -88H-22L-4 -42Z', '#ffcf5a') + e(-34, -92, 13, 8, '#ffcf5a') + l('M-30 -98V-106M-25 -98V-106', '#a9623f', 3) + many([[-2, -36], [10, -32], [-18, -54], [-24, -70], [16, -38]], q => c(q[0], q[1], 4, '#b5703a', N)) + eye(-36, -94),
  lion: () => l('M-12 0V-14M14 0V-14', '#e0a04a', 7) + e(6, -20, 25, 14, '#ffc25a') + l('M30 -22C42 -26 38 -38 44 -40', '#ffc25a', 4) + c(-18, -32, 21, '#b5602a') + c(-18, -31, 13, '#ffd07a') + eye(-23, -34) + eye(-13, -34) + p('M-21 -29H-15L-18 -25Z', D),
  penguin: () => e(0, -18, 13, 19, '#3d4460') + e(0, -15, 9, 14, '#ffffff') + eye(-4, -28) + eye(4, -28) + p('M-4 -25H4L0 -20Z', '#ff9a3d') + e(-6, 0, 6, 3, '#ff9a3d') + e(6, 0, 6, 3, '#ff9a3d'),
  flamingo: () => l('M-2 0V-28M4 -14V-28', '#e8758f', 3) + e(2, -32, 18, 11, '#ff9ab5') + l('M-12 -34C-28 -46 -6 -56 -14 -66', '#ff9ab5', 6) + c(-16, -67, 7, '#ff9ab5') + p('M-22 -68L-32 -62L-21 -62Z', '#4a4048') + eye(-17, -69, 1.5),
  turtle: () => e(-20, -4, 7, 4, '#8fcf6c') + e(18, -4, 7, 4, '#8fcf6c') + c(-30, -14, 9, '#8fcf6c') + p('M-26 -5C-26 -36 28 -36 28 -5Z', '#4c9f58') + l('M-12 -26L-6 -6M14 -26L8 -6M-22 -14H24', '#2f7040', 2.5) + eye(-33, -16),
  bear: () => l('M-18 0V-14M-6 0V-14M12 0V-14M24 0V-14', '#e8eef5', 9) + e(4, -26, 32, 18, '#ffffff') + c(-28, -34, 15, '#ffffff') + c(-38, -46, 5, '#ffffff') + c(-20, -47, 5, '#ffffff') + c(-41, -32, 3.5, D) + eye(-32, -38),
  zebra: () => l('M-16 0V-22M-6 0V-22M12 0V-22M20 0V-22', '#ffffff', 5) + e(3, -30, 27, 14, '#ffffff') + p('M-20 -34L-36 -56L-22 -64L-8 -40Z', '#ffffff') + e(-36, -58, 13, 8, '#ffffff') + l('M-4 -43V-18M6 -44V-17M16 -42V-19M-14 -40L-20 -46M-20 -52L-28 -46M-12 -58L-22 -66', D, 4) + eye(-38, -60),
  croc: () => p('M-60 -10L-20 -16C-16 -30 14 -28 28 -18L62 -8C40 0 -30 2 -60 -2Z', '#5aa860') + l('M-58 -6L-24 -7', '#ffffff', 3) + p('M-14 -22L-8 -32L-2 -24L4 -33L10 -23L16 -30L20 -20Z', '#3f8a4a') + c(-22, -19, 5, '#ffe27a') + eye(-22, -19),
  monkey: () => c(0, -14, 11, '#9a6240') + c(-11, -30, 5, '#e8b98a') + c(11, -30, 5, '#e8b98a') + c(0, -30, 12, '#9a6240') + e(0, -27, 8, 7, '#f2cfa5') + eye(-3, -30, 1.7) + eye(3, -30, 1.7) + l('M9 -10C24 -8 20 -26 28 -26', '#9a6240', 4) + l('M-3 -24C-1 -22 1 -22 3 -24', D, 1.6),
  parrot: f => e(0, -14, 9, 14, f) + c(0, -30, 8, f) + p('M6 -32L15 -28L6 -25Z', '#ffc93d') + eye(2, -31, 1.7) + p('M-7 -18C-14 -8 -10 0 -6 4Z', '#4fa9e0') + p('M-3 -2L0 14L4 -2Z', '#ffd23d'),
  goat: () => l('M-10 0V-14M12 0V-14', '#e8e0d5', 5) + e(2, -20, 20, 12, '#ffffff') + p('M-14 -22L-30 -38L-16 -46L-4 -30Z', '#ffffff') + e(-26, -38, 9, 7, '#ffffff') + l('M-20 -44C-20 -54 -12 -56 -8 -52', '#a9826a', 3.5) + p('M-30 -32L-28 -22L-24 -32Z', '#e8e0d5') + eye(-27, -40, 1.7),
  reindeer: () => l('M-14 0V-20M-6 0V-20M10 0V-20M18 0V-20', '#8a5230', 4) + e(2, -27, 22, 12, '#b5794a') + p('M-16 -28L-28 -48L-16 -52L-6 -34Z', '#b5794a') + e(-28, -50, 11, 8, '#b5794a') + l('M-22 -56C-28 -66 -20 -72 -22 -78M-24 -68L-32 -72M-16 -56C-12 -66 -18 -70 -10 -78M-14 -67L-6 -70', '#8a5230', 3) + c(-39, -49, 4, '#e4304f') + eye(-29, -52)
};
const spots = (a, f) => many(a, q => at(q[0], q[1], q[2] || 1, f));
const party = (f, bal) => B.flags(f, 34) + at(18, 440, 1, B.balloons()) + at(384, 440, 1, B.balloons()) + (bal || '');

PLACES.push(
  { sky: ['#5a78c0', '#ffd9c9'], ground: ['#f4faff', '#dceaf7'], far: p('M-300 300L-120 200L-40 250L70 150L170 250L280 170L400 260L520 190L700 300Z', '#a9c3e0') + p('M70 150L42 176L64 184L78 176L98 186L100 178ZM280 170L256 190L276 198L292 190L306 192Z', '#ffffff'), o: [
    [200, 1, 1, p('M-24 330H24C40 420 -30 480 50 612H-50C-90 480 -20 420 -24 330Z', '#e3cfae') + p('M-200 430C-100 410 100 440 200 420V452C100 470 -100 440 -200 462Z', '#e3cfae'), many([[-120, 420], [60, 400], [-60, 540], [130, 520]], q => e(q[0], q[1], 46, 18, '#ffffff'))],
    [52, 350, 1, X.cabin('#c9583f', '#4c9f58'), ruin(76, 62)],
    [142, 344, 0.92, X.cabin('#4f8fb8', '#e4405a'), ruin(76, 62)],
    [200, 372, 1.25, X.fir(118, true) + many([[-18, -24, '#ff6b7d'], [14, -30, '#ffd23d'], [-8, -52, '#4fc3dc'], [12, -62, '#ff6b7d'], [0, -84, '#ffd23d']], q => c(q[0], q[1], 4, q[2])) + star5(0, -122, 1.1, '#ffd23d'), l('M0 0V-46M0 -20L-18 -36M0 -30L16 -46', '#8a6a4f', 6)],
    [282, 398, 0.95, B.stall('#d9304f', ['#8a5230', '#ffffff', '#8a5230', '#ffffff', '#8a5230']), junk],
    [200, 520, 1, e(0, -34, 100, 36, '#ffffff') + e(0, -34, 90, 29, '#a9def5') + l('M-60 -40C-20 -58 20 -20 60 -38M-40 -26C-10 -12 10 -50 40 -24', '#ffffff', 3), pit(190, 66)],
    [66, 482, 1, c(0, -14, 19, '#ffffff') + c(0, -42, 14, '#ffffff') + c(0, -62, 10, '#ffffff') + eye(-3, -64, 1.6) + eye(4, -64, 1.6) + p('M0 -61L14 -58L0 -57Z', '#ff8a3d') + r(-9, -86, 18, 15, 1, '#3d3a50') + r(-14, -73, 28, 4, 1, '#3d3a50') + l('M-9 -53C-3 -49 5 -49 10 -53L14 -40', '#e4304f', 5) + c(0, -42, 2, D) + c(0, -34, 2, D), e(0, -8, 26, 12, '#ffffff')],
    [348, 350, 1, r(-38, -50, 76, 50, 3, '#c9813e') + p('M-48 -48L0 -88L48 -48Z', '#ffffff') + l('M-46 -48q6 10 12 0t12 0t12 0t12 0t12 0t12 0t12 0t8 0', '#ff9db0', 4) + r(-10, -30, 20, 30, 9, '#ff6b7d') + c(-24, -26, 7, '#ffd23d') + c(24, -26, 7, '#ffd23d') + c(0, -64, 6, '#58b368') + c(-20, -54, 4, '#e4304f') + c(20, -54, 4, '#4fc3dc'), ruin(78, 62)],
    [330, 462, 1, l('M-40 0C-54 0 -52 -16 -44 -16M-40 0H34M-26 0V-12M20 0V-12', '#ffc93d', 5) + p('M-36 -12C-40 -40 -22 -28 -12 -28H22C34 -28 34 -42 30 -46H40V-12Z', '#d9304f') + e(8, -32, 18, 12, '#8a5230') + r(-4, -48, 14, 14, 2, '#58b368'), junk],
    [264, 470, 0.9, A.reindeer(), at(0, 0, 0.8, weed)],
    [60, 580, 1.05, p('M-42 0A42 40 0 0 1 42 0Z', '#e8f5fd') + l('M-38 -14H38M-28 -28H28M-14 0V-14M14 -14V-28M-10 -28V-39M26 0V-14', '#9cc8e2', 2.5) + p('M-14 0A14 17 0 0 1 14 0Z', '#4a6a94'), e(0, -8, 40, 14, '#ffffff')],
    [200, 412, 1, spots([[-180, 14], [-92, 4], [88, 26], [184, 10]], B.lamp())],
    [200, 316, 1, spots([[-196, 4, 0.8], [-106, -4, 0.62], [-50, -8, 0.7], [52, -8, 0.66], [96, -2, 0.85], [196, 6, 0.8]], X.fir(100, true))],
    [150, 420, 0.85, r(-34, -26, 34, 26, 2, '#4fa9e0') + r(-20, -26, 6, 26, 0, '#ffd23d') + r(2, -34, 30, 34, 2, '#e4405a') + r(14, -34, 6, 34, 0, '#ffffff') + r(-22, -46, 28, 20, 2, '#8fcf4c') + r(-11, -46, 6, 20, 0, '#ff6b7d') + c(-8, -50, 5, '#ff6b7d') + c(17, -38, 5, '#ffffff')],
    [340, 548, 1, X.fire() + at(-42, 6, 0.8, r(-14, -12, 28, 12, 4, '#8a5230')) + at(42, 6, 0.8, r(-14, -12, 28, 12, 4, '#8a5230')), junk],
    [128, 588, 1, r(-18, -10, 36, 10, 2, '#cfe6f5') + p('M-14 -10C-22 -34 -8 -40 -10 -56C-8 -68 8 -66 6 -54L2 -50C14 -44 26 -34 20 -10Z', '#bfe6fa') + p('M4 -14C10 -26 22 -30 30 -40C30 -24 26 -14 16 -10Z', '#e0f4ff') + p('M-10 -60L-20 -56L-9 -54Z', '#8fc8e8'), r(-14, -16, 28, 16, 2, '#cfe6f5')],
    [230, 306, 0.8, r(-18, -70, 36, 70, 2, '#f0dcc5') + p('M-24 -70L0 -120L24 -70Z', '#ffffff') + r(-9, -62, 18, 20, 9, '#5a4a68') + p('M-6 -46C-6 -58 6 -58 6 -46Z', '#ffc93d') + l('M0 -120V-134M-6 -128H6', '#ffc93d', 3.5) + r(-8, -24, 16, 24, 8, '#8a5230'), ruin(40, 60)],
    [278, 590, 1, B.bench() + r(-28, -39, 56, 5, 2, '#ffffff'), junk],
    [376, 590, 0.85, X.sign('SKIPISTE', '#4f8fd0').replace('font-size="13"', 'font-size="14"') + l('M-20 -66V-104M-10 -66V-104M10 -66V-104M20 -66V-104', '#ff6b7d', 4), junk],
    [0, 0.5, 1, l('M0 270Q100 318 200 280T400 272', INK, 1.5) + many([[20, 280], [60, 294], [100, 299], [140, 295], [180, 286], [220, 274], [260, 266], [300, 264], [340, 266], [380, 270]], (q, i) => glow(q[0], q[1] + 6, ['#ffd23d', '#ff6b7d', '#7fd45c', '#4fc3dc'][i % 4])) + many(Array.from({ length: 34 }, (_, i) => [(i * 97) % 400, 90 + (i * 61) % 500]), q => c(q[0], q[1], 2.6, '#ffffffdd', N))]
  ] },
  { sky: ['#5cb8e6', '#f5f5c5'], ground: ['#b5d86c', '#94c45a'], far: p('M-300 290C-150 210 50 262 200 236S480 220 700 280V340H-300Z', '#6faf5a') + many([20, 90, 165, 240, 320, 385], (x, i) => at(x, 300, 0.75 + i % 2 * 0.2, B.tree())), o: [
    [200, 1, 1, p('M-30 612C-20 520 -120 480 -60 400S30 350 10 320H40C70 370 10 390 -20 420C-60 470 40 520 36 612Z', '#f0d9a5') + p('M-60 480C40 440 120 500 200 470V498C120 528 40 470 -40 508Z', '#f0d9a5'), spots([[-130, 400], [80, 420], [-90, 560], [130, 560]], weed)],
    [200, 604, 1, X.sign('TIERPARK', '#4c9f58') + at(-62, 0, 0.8, B.bush(40)) + at(62, 0, 0.8, B.bush(40)), junk],
    [58, 384, 1, r(-6, -66, 12, 66, 3, '#8a5230') + c(-18, -74, 20, '#58b368') + c(18, -76, 20, '#6cc274') + c(0, -92, 20, '#4c9f58') + l('M6 -40H34', '#8a5230', 6) + at(26, -42, 0.85, A.monkey()) + at(-20, 0, 0.8, A.monkey()), junk],
    [320, 392, 1.05, X.pen(126) + at(8, -8, 0.95, A.elephant()), at(0, 0, 1.2, weed)],
    [148, 392, 1, X.pen(84) + at(6, -8, 0.95, A.giraffe()), weed],
    [66, 484, 1.05, X.pen(108, '#e8c97a') + at(4, -6, 1, A.lion()), at(0, 0, 1.2, weed)],
    [330, 492, 1, e(0, -14, 62, 24, '#e6f4fc') + e(14, -8, 40, 14, '#4fc3dc') + at(-32, -14, 0.9, A.penguin()) + at(-8, -24, 0.8, A.penguin()) + at(40, -18, 0.75, A.penguin()), pit(120, 44)],
    [206, 476, 1, e(0, -8, 50, 15, '#5fd0ec') + at(-16, -6, 0.85, A.flamingo()) + at(20, -8, 0.95, A.flamingo()), pit(96, 28)],
    [142, 540, 0.95, A.turtle() + at(48, 8, 0.55, A.turtle()), weed],
    [246, 348, 0.95, p('M-34 0V-50C-34 -90 34 -90 34 -50V0Z', '#dff3f5aa') + l('M-34 0V-50C-34 -90 34 -90 34 -50V0ZM-12 0V-78M12 0V-78M-34 -40H34', '#e0a83d', 3) + at(-14, -18, 0.75, A.parrot('#e4405a')) + at(16, -30, 0.75, A.parrot('#4c9f58')), ruin(66, 70)],
    [62, 582, 0.95, e(0, -6, 62, 18, '#dceefa') + at(4, -6, 1, A.bear()), pit(118, 34)],
    [250, 550, 0.95, A.zebra(), weed],
    [336, 582, 1, l('M-50 0V-18M-25 0V-18M0 0V-18M25 0V-18M50 0V-18M-54 -12H54', '#ffffff', 4) + at(-18, -4, 0.85, A.goat()) + at(28, -4, 0.7, A.goat()), junk],
    [358, 330, 0.95, B.house(78, 56, '#4f9fd0', '#2f6f9f', '#ffd23d', e(0, -72, 17, 12, '#bfe9f5') + at(0, -72, 0.4, `<g transform="translate(-32 -32)">${ic('meer', 5)}</g>`)), ruin(78, 60)],
    [134, 466, 0.72, B.stall('#8fcf4c', ['#ffd94a', '#ff8a3d', '#ffd94a', '#ff8a3d']), junk],
    [306, 324, 0.9, l('M-20 0L-10 -84M20 0L10 -84M-17 -26H17M-13 -56H13', '#8a5230', 5) + r(-22, -108, 44, 24, 2, '#d99a5b') + p('M-28 -108L0 -130L28 -108Z', '#e4405a'), l('M-20 0L-14 -50M20 0L16 -36', '#8a6a4f', 5)],
    [186, 596, 0.8, e(-70, -4, 64, 13, '#5fb8c9') + at(-70, -4, 0.9, A.croc()), at(-70, 0, 1, pit(112, 26))],
    [386, 450, 0.9, l('M-28 0V-60M28 0V-60M-28 -60H28M-10 -60V-22M8 -60V-22', '#ff8a3d', 5) + r(-15, -24, 28, 6, 2, '#4fc3dc'), junk],
    [36, 326, 0.9, r(-34, -48, 68, 48, 3, '#ffffff') + r(-40, -58, 80, 12, 2, '#4c9f58') + l('M0 -42V-24M-9 -33H9', '#e4304f', 7) + r(-28, -20, 16, 20, 2, '#8fd3e8') + r(12, -20, 14, 12, 2, '#8fd3e8'), ruin(68, 54)],
    [0, 0.5, 1, party(262)]
  ] },
  { sky: ['#6a8fd8', '#ffd0a5'], ground: ['#a5cc78', '#88b45f'], far: p('M-300 300C-150 220 0 270 110 240S420 200 700 290V340H-300Z', '#7f9f8a'), o: [
    [200, 456, 1, p('M-200 -40C-100 -58 100 -58 200 -40V0C100 -16 -100 -16 -200 0Z', '#4fa9d0') + l('M-150 -30q8 -6 16 0t16 0M90 -34q8 -6 16 0t16 0M-70 -36q8 -6 16 0t16 0', '#bff0fb', 2.5), p('M-200 -40C-100 -58 100 -58 200 -40V0C100 -16 -100 -16 -200 0Z', '#8f8a6a')],
    [200, 458, 1, p('M-26 -72H26L36 4H-36Z', '#c98a55') + l('M-28 -56H28M-30 -40H30M-32 -24H32M-34 -8H34', '#8a5230', 2.5) + l('M-26 -72L-24 -108M26 -72L24 -108', '#6d6478', 3), l('M-26 -40L-10 -12M20 -60L30 -20', '#8a6a4f', 7)],
    [200, 388, 1, r(-40, -92, 80, 92, 2, '#c5bccb') + X.wall(88, 104, '#c5bccb').replace('M-44 0', 'M-44 -86').replace('V0Z', 'V-86Z') + p('M-22 0V-44C-22 -70 22 -70 22 -44V0Z', '#4a3040') + l('M-12 0V-58M0 0V-64M12 0V-58M-21 -20H21M-22 -40H22', '#8a7a6a', 3), ruin(80, 80)],
    [64, 390, 1, X.tower(150, 48, '#cfc5d5', '#c9405a'), ruin(50, 90)],
    [336, 390, 1, X.tower(150, 48, '#cfc5d5', '#c9405a'), ruin(50, 76)],
    [200, 389, 1, at(-88, 0, 1, X.wall(96, 70, '#b9aebf')) + at(88, 0, 1, X.wall(96, 70, '#b9aebf')), many([-100, -70, 70, 100], x => e(x, -6, 18, 10, '#9c958c'))],
    [200, 330, 1, r(-52, -108, 104, 108, 2, '#d9cfdd') + p('M-60 -108L0 -160L60 -108Z', '#8a4a9f') + r(-34, -92, 16, 28, 8, '#ffd95a') + r(-8, -96, 16, 32, 8, '#ffd95a') + r(18, -92, 16, 28, 8, '#ffd95a') + star5(0, -126, 1.1, '#ffd23d'), ruin(104, 96)],
    [200, 391, 1, many([-116, -64, 64, 116], (x, i) => p(`M${x - 10} -58H${x + 10}V-14L${x} -24L${x - 10} -14Z`, i % 2 ? '#e4405a' : '#4a78c5') + star5(x, -42, 0.55, '#ffd23d'))],
    [52, 524, 0.95, l('M-34 0V-46M34 0V-46', '#8a5230', 6) + p('M-44 -44L0 -72L44 -44Z', '#8a4a35') + r(-26, -22, 26, 22, 2, '#8f8a99') + p('M-22 -22C-20 -36 -6 -36 -4 -22Z', '#ff8a3d') + p('M8 -18H32L28 -10H22V0H16V-10Z', '#5a5a70'), junk],
    [346, 526, 0.95, r(-40, -44, 80, 44, 2, '#c98a55') + p('M-48 -42L0 -74L48 -42Z', '#d9b06a') + r(-30, -32, 26, 32, 2, '#5a3a30') + r(6, -32, 26, 32, 2, '#5a3a30') + p('M-26 -8L-24 -34L-16 -40L-6 -24L-8 -18L-14 -20L-12 -8Z', '#a9623f') + eye(-16, -30, 1.6), ruin(78, 60)],
    [150, 512, 1, r(-9, -20, 7, 20, 2, '#8fa3b5') + r(2, -20, 7, 20, 2, '#8fa3b5') + r(-12, -46, 24, 28, 5, '#b5c5d5') + c(0, -56, 11, '#b5c5d5') + l('M-8 -57H8', D, 4) + p('M0 -66C-10 -82 8 -84 12 -76Z', '#e4304f') + l('M20 0V-72', '#a9623f', 3.5) + p('M15 -70L20 -86L25 -70Z', '#dfe6ee') + p('M-22 -42H-6V-28C-6 -20 -14 -16 -14 -16S-22 -20 -22 -28Z', '#4a78c5'), junk],
    [264, 522, 0.95, c(-22, -9, 10, '#8a5230') + c(22, -9, 10, '#8a5230') + r(-32, -20, 64, 8, 2, '#a9623f') + l('M-16 -20L4 -52L20 -20M4 -52L-34 -64', '#a9623f', 6) + e(-38, -66, 10, 6, '#8a5230') + c(-38, -72, 7, '#9c95a8') + r(8, -50, 14, 16, 2, '#6d6478'), junk],
    [36, 592, 0.95, l('M-16 0L0 -48M16 0L0 -48', '#8a5230', 5) + c(0, -48, 24, '#ffffff') + c(0, -48, 17, '#e4405a') + c(0, -48, 10, '#ffffff') + c(0, -48, 4, '#e4405a') + l('M2 -50L30 -66', '#8a5230', 3), at(0, 0, 0.9, weed)],
    [300, 592, 1, p('M-42 0L-34 -44L0 -72L34 -44L42 0Z', '#ffd23d') + p('M-14 0L-11 -52L0 -72L11 -52L14 0Z', '#e4405a') + p('M-10 0C-8 -24 0 -34 0 -40C0 -34 8 -24 10 0Z', '#5a2a3a') + l('M0 -72V-84', INK, 3) + p('M0 -84L16 -79L0 -74Z', '#4a78c5'), junk],
    [204, 540, 0.9, r(-24, -26, 48, 26, 5, '#b9aebf') + l('M-24 -13H24M-8 -26V-13M8 -13V0', '#8f8499', 2.5) + e(0, -26, 24, 8, '#4fa9d0') + l('M-20 -28V-62M20 -28V-62', '#8a5230', 4) + p('M-30 -58L0 -80L30 -58Z', '#8a4a9f'), junk],
    [112, 592, 1, r(-26, -12, 52, 12, 2, '#a59daf') + p('M-20 -12C-26 -40 -2 -36 -6 -56C-22 -58 -20 -72 -6 -72C10 -74 14 -58 8 -46C22 -40 26 -24 22 -12Z', '#5aa88a') + p('M6 -40C20 -66 36 -58 38 -46C30 -46 26 -36 16 -30Z', '#7fc9a5') + eye(-8, -64) + p('M-16 -60L-34 -56L-18 -52Z', '#ff8a3d'), r(-24, -18, 48, 18, 2, '#a59daf')],
    [384, 594, 0.85, B.bed(['#ff6b8a', '#ffffff', '#e4304f', '#ffb0c4', '#ff6b8a']) + at(0, -18, 0.8, B.bed(['#e4304f', '#ffb0c4', '#ff6b8a'])), weed],
    [206, 492, 0.9, l('M-70 0V-16M-35 0V-16M0 0V-16M35 0V-16M70 0V-16', '#ffffff', 5) + r(-76, -20, 152, 7, 2, '#e4405a') + many([-52, -17, 17, 52], x => r(x - 9, -20, 18, 7, 0, '#ffffff')), junk],
    [220, 600, 0.95, X.chest(), junk],
    [0, 0.5, 1, B.flags(228, 40) + many([[30, 470], [370, 470], [130, 440], [270, 440]], q => glow(q[0], q[1])) + B.fireworks([[120, 130, 26, '#ffe08a'], [290, 120, 30, '#ff9db0']])]
  ] },
  { sky: ['#3fb0e0', '#fff2c0'], ground: ['#4fc3d0', '#f7dfa0'], far: p('M100 298L180 170C190 160 206 160 216 170L300 298Z', '#8a7a6a') + p('M178 172C190 160 206 160 218 172L206 186L196 178L186 188Z', '#ff7a4d') + p('M-300 306C-100 270 60 290 200 282S500 280 700 306V330H-300Z', '#5aa860'), o: [
    [200, 1, 1, p('M-200 440C-80 408 80 424 200 440V612H-200Z', '#ffe9b5', N) + many([[-150, 560], [-20, 470], [120, 590]], q => at(q[0], q[1], 0.45, `<g transform="translate(-32 -40)">${ic('meer', 2)}</g>`)), spots([[-140, 480], [40, 500], [120, 460], [-30, 590]], junk)],
    [200, 330, 1, spots([[-176, 20, 0.95], [-134, 6, 0.8], [128, 4, 0.85], [180, 18, 1]], B.palm()), spots([[-176, 20], [180, 18]], weed)],
    [286, 408, 1.15, p('M-66 -30H62L50 0H-50Z', '#8a4a35') + p('M40 -30L66 -50L62 -30Z', '#a9623f') + l('M-58 -20H56', '#ffc93d', 3) + l('M-20 -30V-114M24 -30V-98', '#8a5230', 5) + p('M-46 -104H4C-2 -86 -2 -70 4 -52H-46C-38 -70 -38 -86 -46 -104Z', '#fff6e6') + p('M6 -90H42C38 -76 38 -66 42 -50H6C12 -66 12 -76 6 -90Z', '#fff6e6') + p('M-20 -132H8L2 -124L8 -116H-20Z', '#3d3260') + c(-21, -80, 9, '#3d3260') + eye(-24, -81, 0) + c(-40, -14, 4, '#3a2030') + c(-10, -14, 4, '#3a2030') + c(20, -14, 4, '#3a2030'), p('M-50 -6L-40 -26L20 -14L48 0Z', '#8b7a70')],
    [176, 432, 1, r(-18, -70, 36, 72, 2, '#d99a5b') + l('M-18 -56H18M-18 -42H18M-18 -28H18M-18 -14H18', '#a96b3c', 2.5), l('M-14 0V-50M14 0V-34', '#6b5a50', 6)],
    [56, 420, 1, l('M-34 0V-20M34 0V-20', '#8a5230', 6) + r(-38, -60, 76, 42, 2, '#e0b06a') + p('M-52 -54L0 -98L52 -54C30 -48 -30 -48 -52 -54Z', '#c9983d') + l('M-30 -58L-10 -84M0 -52V-92M30 -58L10 -84', '#a5752a', 2.5) + r(-10, -46, 20, 28, 2, '#8a4a35') + r(16, -44, 14, 12, 2, '#8fd3e8'), ruin(76, 60)],
    [120, 494, 1, l('M-40 0V-52M40 0V-52', '#8a5230', 6) + p('M-38 -46C-20 -10 20 -10 38 -46C20 -28 -20 -28 -38 -46Z', '#ff8a3d') + l('M-26 -34C-10 -20 10 -20 26 -34', '#ffe08a', 3), junk],
    [116, 352, 0.95, p('M-34 0V-70C-30 -84 30 -84 34 -70V0Z', '#8f9a8a') + p('M-14 -78H14L18 0H-18Z', '#7fdcf5') + l('M-7 -74V-6M2 -76V-10M9 -72V-4', '#ffffff', 3) + e(0, 0, 36, 9, '#7fdcf5') + c(-28, -72, 9, '#58b368') + c(28, -70, 9, '#58b368'), p('M-34 0V-70C-30 -84 30 -84 34 -70V0Z', '#9a948a')],
    [30, 330, 0.8, p('M-36 0V-20C-52 -60 -28 -88 0 -88S52 -60 36 -20V0Z', '#b5aa9a') + e(-15, -46, 10, 12, '#4a4048') + e(15, -46, 10, 12, '#4a4048') + p('M-5 -28L0 -38L5 -28Z', '#4a4048') + l('M-18 -12V0M-6 -12V0M6 -12V0M18 -12V0', '#4a4048', 3), p('M-36 0C-40 -50 40 -50 36 0Z', '#9a948a')],
    [214, 508, 1, X.chest(), junk],
    [270, 484, 0.95, l('M0 0V-40M-14 -40H14', '#8a5230', 5) + at(0, -40, 1, A.parrot('#e4405a')), weed],
    [340, 474, 1, p('M-30 -14L28 -36L34 -20L-24 -2Z', '#4a4a60') + c(-8, -8, 12, '#8a5230') + c(-8, -8, 4, '#ffc93d') + c(-36, -4, 5, '#4a4a60') + c(-46, -4, 5, '#4a4a60'), junk],
    [40, 520, 1, r(-17, -72, 34, 72, 4, '#a9623f') + e(-8, -52, 5, 6, '#fff6e6') + e(8, -52, 5, 6, '#fff6e6') + eye(-8, -52) + eye(8, -52) + r(-12, -34, 24, 12, 3, '#fff6e6') + l('M-6 -34V-22M0 -34V-22M6 -34V-22', D, 2) + p('M-22 -72L-14 -90L-6 -74L0 -96L6 -74L14 -90L22 -72Z', '#4c9f58') + l('M-17 -14H17', '#ffd23d', 4), r(-15, -22, 30, 22, 4, '#8a6a4f')],
    [344, 552, 1, B.stall('#58b368', ['#8a5230', '#ffb03b', '#8a5230', '#ff6b7d', '#8a5230']), junk],
    [150, 566, 1, X.fire() + at(-46, 8, 0.9, r(-16, -11, 32, 11, 5, '#8a5230')) + at(46, 8, 0.9, r(-16, -11, 32, 11, 5, '#8a5230')), junk],
    [216, 402, 0.7, l('M-30 -6H34M-32 0H32M-28 6H36', '#a9623f', 7) + l('M0 -8V-66', '#8a5230', 5) + p('M3 -64L32 -18H3Z', '#ffd23d'), l('M-30 -4H10M-8 6H30', '#8a6a4f', 6)],
    [262, 580, 0.95, A.turtle() + at(-50, 6, 0.5, A.turtle()) + at(46, 8, 0.45, A.turtle()), weed],
    [382, 408, 0.95, r(-7, -104, 14, 104, 3, '#8a5230') + c(-20, -112, 20, '#58b368') + c(16, -116, 20, '#6cc274') + r(-34, -76, 62, 34, 2, '#d99a5b') + p('M-42 -74L-3 -100L36 -74Z', '#c9503f') + r(-22, -66, 14, 16, 2, '#ffe59a') + r(6, -66, 12, 24, 2, '#8a4a35') + l('M-24 -42V0M-14 -42V0M-24 -12H-14M-24 -26H-14', '#a96b3c', 3), l('M0 0V-70M0 -40L-18 -56', '#8a6a4f', 9)],
    [198, 306, 0.75, p('M-16 0L-11 -80H11L16 0Z', '#ffffff') + p('M-14.500 -26L-13 -50H13L14.500 -26Z', '#ff8a3d') + r(-15, -84, 30, 6, 2, '#5b6672') + r(-9, -100, 18, 16, 2, '#ffe59a') + p('M-13 -100L0 -114L13 -100Z', '#ff8a3d') + c(0, -92, 30, '#ffe59a44', N), ruin(34, 44)],
    [60, 594, 1, r(-40, -26, 80, 6, 2, '#d99a5b') + l('M-32 -20L-24 0M32 -20L24 0', '#8a5230', 5) + at(-18, -26, 0.42, `<g transform="translate(-32 -60)">${ic('laden', 5)}</g>`) + at(10, -26, 0.42, `<g transform="translate(-32 -60)">${ic('pirat', 2)}</g>`), junk],
    [0, 0.5, 1, l('M0 300Q100 350 200 306T400 300', '#4c9f58', 3) + many([[20, 310], [60, 325], [100, 330], [140, 325], [180, 314], [220, 298], [260, 288], [300, 285], [340, 288], [380, 295]], (q, i) => at(q[0], q[1], 0.7, many([0, 72, 144, 216, 288], a => `<g transform="rotate(${a})">${e(0, -8, 5, 7, ['#ff6b8a', '#ffd23d', '#ffffff'][i % 3])}</g>`) + c(0, 0, 4, '#ffb03b'))) + many([[24, 470], [386, 500], [200, 450]], q => glow(q[0], q[1]))]
  ] },
  { moon: 1, sky: ['#1d1b52', '#8a5aa8'], ground: ['#a59ad0', '#8479b5'], far: many(Array.from({ length: 40 }, (_, i) => [(i * 83) % 400, 20 + (i * 47) % 230]), (q, i) => c(q[0], q[1], i % 5 ? 1.5 : 2.8, '#fff6d0ff', N)) + at(330, 130, 1, c(0, 0, 26, '#ff9a6b') + `<path d="M-42 8C-20 24 30 6 42 -10" fill="none" stroke="#ffd9a0" stroke-width="5"/>`) + p('M-300 300C-160 240 -20 280 90 256S330 270 420 250S600 260 700 300V340H-300Z', '#6a5fa0'), o: [
    [200, 1, 1, many([[-140, 400, 34], [120, 380, 26], [-80, 560, 30], [150, 570, 36], [30, 470, 20]], q => e(q[0], q[1], q[2], q[2] * 0.36, '#9489c4')) + p('M-24 330H24L60 612H-60Z', '#c9c5e8') + l('M0 340V600', '#ffd23d', 4), spots([[-130, 420], [100, 400], [-60, 580], [140, 560]], junk)],
    [62, 350, 1.05, X.dome(86, '#4f7fc5') + p('M-6 -72L22 -92L30 -82L4 -58Z', '#dfe6ee') + r(-9, -24, 18, 24, 2, '#5a4a9f') + c(-28, -16, 5, '#ffe59a') + c(28, -16, 5, '#ffe59a'), ruin(84, 66)],
    [200, 372, 1.2, p('M-18 -10L-34 6V-24L-18 -44ZM18 -10L34 6V-24L18 -44Z', '#e4405a') + p('M-19 -8C-26 -60 -14 -98 0 -114C14 -98 26 -60 19 -8Z', '#ffffff') + p('M-13 -88C-9 -100 -4 -108 0 -114C4 -108 9 -100 13 -88Z', '#e4405a') + c(0, -64, 10, '#5cc4ee') + r(-12, -9, 24, 7, 2, '#8fa3b5') + r(-3, -36, 6, 30, 3, '#e4405a'), l('M-20 0V-50M20 0V-70M-20 -30H20', '#6d6478', 5) + junk],
    [340, 350, 1, l('M-16 0L0 -30L16 0', '#8fa3b5', 5) + `<g transform="rotate(-35 0 -40)">${p('M-38 -46C-34 -12 34 -12 38 -46Z', '#e6eaf5')}${e(0, -46, 38, 9, '#b5bfd5')}${l('M0 -46V-68', '#8fa3b5', 3)}${c(0, -70, 4, '#ff6b7d')}</g>`, junk],
    [130, 356, 0.95, r(-34, -58, 68, 58, 6, '#dfe3f2') + r(-28, -50, 56, 20, 3, '#3a3a70') + l('M-22 -40H-10L-6 -46L0 -34L6 -42H22', '#7fffb0', 2.5) + r(-8, -24, 16, 24, 2, '#5a4a9f') + l('M22 -58V-80', '#8fa3b5', 3) + c(22, -82, 4, '#ff6b7d'), ruin(66, 62)],
    [326, 458, 1, r(-36, -30, 72, 14, 4, '#e6eaf5') + p('M-18 -30L-12 -52H16L22 -30Z', '#8fd3f0') + c(-24, -10, 11, '#4a4a68') + c(0, -10, 11, '#4a4a68') + c(24, -10, 11, '#4a4a68') + l('M30 -30V-54', '#8fa3b5', 3) + e(30, -56, 9, 4, '#ffd23d'), junk],
    [270, 350, 0.9, X.dome(80, '#8a5ad0') + star5(0, -46, 0.9, '#ffd23d') + star5(-20, -36, 0.5, '#ffd23d') + star5(20, -36, 0.5, '#ffd23d') + p('M-12 0V-16C-12 -26 12 -26 12 -16V0Z', '#3a3260'), ruin(78, 60)],
    [200, 440, 1, many([[-110, 10, '#7fe0ff'], [-52, -20, '#ffb0e0'], [52, -20, '#ffb0e0'], [110, 10, '#7fe0ff']], q => at(q[0], q[1], 1, X.moonlamp(q[2])))],
    [60, 458, 1, l('M0 -30L-18 0M0 -30L18 0M0 -30V2', '#8a5230', 4) + `<g transform="rotate(-32 0 -36)">${r(-26, -44, 30, 14, 3, '#ffc93d')}${r(2, -47, 28, 20, 3, '#4f7fc5')}${e(30, -37, 4, 10, '#bfe9f5')}</g>`, junk],
    [262, 516, 0.95, r(-10, -48, 20, 28, 3, '#ffc93d') + r(-48, -44, 34, 18, 2, '#4f7fc5') + r(14, -44, 34, 18, 2, '#4f7fc5') + l('M-37 -44V-26M-26 -44V-26M25 -44V-26M36 -44V-26M0 -20V0', '#dfe6ee', 2) + p('M-9 -48C-9 -62 9 -62 9 -48Z', '#e6eaf5'), junk],
    [122, 520, 1, r(-9, -14, 7, 14, 2, '#8fa3b5') + r(2, -14, 7, 14, 2, '#8fa3b5') + r(-16, -42, 32, 30, 5, '#5cc4c9') + r(-13, -64, 26, 20, 5, '#dfe6ee') + c(-5, -54, 3.5, '#3affc0') + c(5, -54, 3.5, '#3affc0') + l('M0 -64V-74M-16 -34L-26 -24M16 -34L26 -46', '#8fa3b5', 4) + c(0, -76, 3.5, '#ff6b7d') + c(0, -28, 5, '#ffd23d'), junk],
    [80, 250, 0.9, p('M-16 -4L-34 60H34L16 -4Z', '#b5ffb044', N) + e(0, -8, 42, 13, '#b5bfd5') + p('M-20 -14C-20 -38 20 -38 20 -14Z', '#9affc5') + c(-24, -6, 3.5, '#ffd23d') + c(0, -2, 3.5, '#ff6b7d') + c(24, -6, 3.5, '#ffd23d') + eye(-6, -22) + eye(6, -22)],
    [374, 414, 0.85, r(-30, -56, 24, 56, 11, '#ff8a6b') + r(2, -56, 24, 56, 11, '#ffd23d') + l('M-6 -20H2M-30 -36H-6M2 -36H26', '#8a4a5a', 3), junk],
    [340, 550, 0.98, B.stall('#5a4ad0', ['#ffb0e0', '#7fe0ff', '#ffd23d', '#b5ffb0']), junk],
    [200, 530, 0.95, e(0, -8, 42, 14, '#dfe3f2') + e(0, -11, 34, 9, '#5cc4ee') + l('M0 -12V-34', '#dfe3f2', 7) + c(0, -46, 15, '#ff9ad0') + l('M-24 -40C-10 -34 14 -44 24 -54', '#ffe59a', 4), pit(82, 28)],
    [46, 560, 1, many([[-24, 30, '#7fe0ff'], [-6, 52, '#c59aff'], [14, 36, '#ff9ad0'], [28, 22, '#7fe0ff']], q => p(`M${q[0] - 9} 0L${q[0] - 7} ${-q[1] * 0.7}L${q[0]} ${-q[1]}L${q[0] + 8} ${-q[1] * 0.7}L${q[0] + 9} 0Z`, q[2])), weed],
    [132, 596, 0.95, r(-26, -14, 52, 14, 2, '#c5c0dc') + r(-10, -30, 8, 18, 3, '#ffffff') + r(2, -30, 8, 18, 3, '#ffffff') + r(-14, -52, 28, 26, 7, '#ffffff') + c(0, -62, 14, '#ffffff') + e(0, -62, 10, 8, '#4a5a9f') + l('M14 -46L26 -62', '#ffffff', 7) + c(-4, -42, 2.5, '#e4304f') + c(4, -42, 2.5, '#4fc3dc'), r(-26, -14, 52, 14, 2, '#c5c0dc')],
    [200, 380, 1.1, r(-44, -8, 88, 10, 3, '#8f8ab0') + l('M38 -8V-116M52 -8V-116M38 -20L52 -36M52 -52L38 -68M38 -84L52 -100M38 -92H22M38 -56H24', '#ff8a6b', 4), r(-44, -8, 88, 10, 3, '#6d6888')],
    [272, 596, 0.9, X.sign('STERNENHAFEN', '#5a4ad0').replace('font-size="13"', 'font-size="11"'), junk],
    [0, 0.5, 1, B.fireworks([[60, 130, 30, '#ffe08a'], [190, 170, 34, '#ff9db0'], [270, 90, 24, '#8fe0d8'], [120, 200, 20, '#c5a8ff'], [370, 200, 26, '#ffe08a']]) + party(300)]
  ] }
);

/* ---------- Geschichten ---------- */
const J = 'jule', T = 'thea', F = 'fiete', M = 'mira', H = 'holm', L = 'nele', O = 'gast1', Q = 'gast2', BE = 'ben', LI = 'lina', HI = 'hinnerk', FR = 'frieda', TO = 'tom', K = 'kuno', R = 'rosa', ST = 'stella';
addStory([
  { n: 'Das Winterdorf', intro: [[FR, 'Huhu, ich bin Oma Frieda aus dem Winterdorf. Oben in den Bergen liegt schon Schnee!'], [FR, 'Aber unser goldener Stern ist weg. Ohne ihn gibt es kein Lichterfest.'], [J, 'Dann packen wir die Handschuhe ein!']] },
  { n: 'Der Tierpark', intro: [[TO, 'Ich bin Tom, der Tierpfleger. Der alte Tierpark soll wieder öffnen!'], [TO, 'Nur eins ist merkwürdig: Im leeren Gehege liegt ein riesiges Ei. Von wem ist das?'], [M, 'Ein Rätsel-Ei! Ich nehme gleich den ersten Zug.']] },
  { n: 'Burg Möwenstein', intro: [[K, 'Seid gegrüßt! Ritter Kuno, letzter Wächter von Burg Möwenstein. Und Hausmeister.'], [K, 'Die Krone der Burg ist verschollen. Und nachts klirren Ketten im Turm!'], [H, 'Ketten? Ich warte dann mal im Café.']] },
  { n: 'Die Pirateninsel', intro: [[R, 'Ahoi! Kapitänin Rosa. Ich habe eine halbe Schatzkarte und ein ganzes Loch im Schiff.'], [F, 'Rosa? DIE Rosa? Die mich 1989 beim Wettsegeln besiegt hat?'], [R, 'Du hast geschummelt, Fiete. Und trotzdem verloren.']] },
  { n: 'Der Sternenhafen', intro: [[ST, 'Hallo, ich bin Stella. Auf dem Hügel stand früher eine Sternwarte. Ich will sie retten!'], [ST, 'Seit Tagen empfange ich ein Signal. Dreimal kurz, einmal lang. Jede Nacht.'], [J, 'Aus dem Weltall? Jetzt wird es wirklich verrückt.']] }
], [
  [['Wege freischaufeln', [[FR, 'Endlich kommt man wieder zum Bäcker!'], [J, 'Im Schnee sind Abdrücke. Ganz kleine, mit drei Zehen.']]],
   ['Rote Hütte', [[M, 'Hier richte ich mein Redaktionsbüro ein. Mit Kamin!'], [M, 'Auf dem Fensterbrett fehlt mein silberner Löffel.']]],
   ['Blaue Hütte', [[L, 'Schneelandschaften malen, bis die Finger kalt sind!'], [L, 'Komisch, meine glänzende Farbtube ist weg.']]],
   ['Große Tanne', [[BE, 'Zwölf Meter hoch und kerzengerade. Ein Prachtstück!'], [FR, 'Und ganz oben fehlt der Stern. Seufz.']]],
   ['Kakaostand', [[FR, 'Probier mal! Kakao und Lebkuchen, ganz frisch.'], [J, 'Danke, Oma Frieda! Den Gästen wird warm ums Herz.']]],
   ['Eisbahn', [[H, 'Ich war Vizemeister im Eiskunstlauf! Seht her!'], [M, 'Er ist gelandet. Allerdings nicht auf den Füßen.']]],
   ['Schneemann', [[O, 'Der Schneemann hatte Knöpfe aus Messing. Jetzt hat er keine mehr!'], [J, 'Löffel, Tube, Knöpfe. Alles glänzt.']]],
   ['Lebkuchenhaus', [[Q, 'Ist das Haus echt aus Lebkuchen?'], [FR, 'Ja, Liebes. Bitte nicht die Tür essen.']]],
   ['Schlitten', [[F, 'Ein Schlitten ist auch nur ein Boot ohne Wasser.'], [T, 'Dann bist du heute mein Kapitän.']]],
   ['Rentier', [[HI, 'Klausi hat einen neuen Freund. Sie üben zusammen Ziehen.'], [BE, 'Klausi zieht vor allem an meinem Schal.']]],
   ['Iglu', [[LI, 'Drinnen ist es richtig gemütlich.'], [LI, 'Und über mir hat etwas gekrächzt!']]],
   ['Laternen', [[J, 'Im Licht sieht man es glitzern. Dort oben, im Glockenturm!'], [M, 'Aber der Turm ist noch kaputt.']]],
   ['Tannenwald', [[BE, 'Sechs neue Tannen. In zehn Jahren sind sie riesig.'], [J, 'Gärtner denken immer an übermorgen.']]],
   ['Geschenke packen', [[O, 'Hundert Päckchen für das Kinderheim. Ich habe an jedes eine Ente gemalt.'], [FR, 'Du bist ein Schatz, Ole.']]],
   ['Lagerfeuer', [[T, 'Stockbrot und gute Freunde. Mehr braucht kein Winter.'], [F, 'Und Streusel. Streusel gehen immer.']]],
   ['Eisschwan', [[L, 'Mein erstes Werk aus Eis!'], [H, 'Wenn die Sonne kommt, ist es moderne Kunst.']]],
   ['Glockenturm', [[J, 'Ein Nest! Voller Löffel, Knöpfe und mittendrin der goldene Stern.'], [M, 'Unser Dieb ist eine Elster!']]],
   ['Winterbank', [[FR, 'Die Elster hat Eier im Nest. Sie wollte es ihren Kleinen nur schön machen.'], [J, 'Dann tauschen wir. Stern gegen Lametta!']]],
   ['Skipiste', [[H, 'Diesmal fahre ich ganz langsam!'], [M, 'Er war sehr schnell.']]],
   ['Lichterfest', [[FR, 'Der Stern leuchtet wieder! Und schaut, die Elster sitzt daneben.'], [M, 'Schlagzeile: „Diebin mit Geschmack!“ Frohes Fest euch allen!']]]],
  [['Wege anlegen', [[TO, 'Jetzt kommen auch Kinderwagen durch.'], [J, 'Und wo liegt nun dieses Ei?']]],
   ['Eingangsschild', [[TO, 'Das Ei ist so groß wie ein Fußball und ganz warm.'], [M, 'Ich nenne es vorerst Eugen.']]],
   ['Affenbaum', [[O, 'Der Affe hat meine Mütze geklaut!'], [TO, 'Er mag dich. Er klaut nur von Leuten, die er mag.']]],
   ['Elefantengehege', [[TO, 'Das ist Elfriede. Sie vergisst nie ein Gesicht.'], [H, 'Warum schaut sie mich dann so vorwurfsvoll an?']]],
   ['Giraffengehege', [[L, 'Für dieses Porträt brauche ich eine längere Leinwand.'], [J, 'Von ihr ist das Ei schon mal nicht.']]],
   ['Löwenfelsen', [[K, 'Ein Löwe! Das Wappentier meiner Burg!'], [TO, 'Er heißt Schnurri. Und er mag Baldrian.']]],
   ['Pinguinbecken', [[LI, 'Schwimmstunde für Pinguine! Die können das ja schon.'], [TO, 'Pinguineier sind viel kleiner. Wieder nichts.']]],
   ['Flamingoteich', [[Q, 'So ein schönes Rosa! Genau wie mein Badezimmer.'], [M, 'Flamingos kann ich auch von der Liste streichen.']]],
   ['Schildkröten', [[F, 'Diese Schildkröte ist älter als ich.'], [T, 'Und bewegt sich morgens schneller.']]],
   ['Papageienhaus', [[TO, 'Der grüne Papagei sagt ständig: „Achtung, Emma!“'], [J, 'Wer ist denn Emma?']]],
   ['Eisbärbecken', [[FR, 'Dem habe ich einen Schal gestrickt. Drei Meter.'], [TO, 'Er trägt ihn sogar beim Schwimmen.']]],
   ['Zebraweide', [[H, 'Weiß mit schwarzen Streifen? Oder schwarz mit weißen?'], [L, 'Darüber habe ich eine Woche nicht geschlafen.']]],
   ['Streichelzoo', [[HI, 'Klausi arbeitet jetzt hier. Teilzeit.'], [BE, 'Endlich sind meine Rosen sicher!']]],
   ['Aquarium', [[LI, 'Hinter dem Aquarium lagen riesige Federn. Braun und flauschig.'], [M, 'Federn! Endlich eine richtige Spur!']]],
   ['Futterstand', [[TO, 'Jemand frisst nachts den ganzen Mais. Zwanzig Kilo!'], [J, 'Großes Ei, große Federn, großer Hunger.']]],
   ['Aussichtsturm', [[M, 'Von oben sehe ich Staub. Da rennt etwas. Sehr schnell!'], [TO, 'Das kann doch nicht wahr sein!']]],
   ['Krokodilteich', [[H, 'Ist das ein Baumstamm?'], [TO, 'Nein, Herr Bürgermeister. Bitte ganz langsam zurück.']]],
   ['Spielplatz', [[O, 'Da sitzt ein riesiger Vogel auf der Schaukel!'], [TO, 'Emma! Unsere Straußendame! Sie ist vor Jahren ausgebüxt.']]],
   ['Tierklinik', [[TO, 'Emma geht es prima. Und ihr Ei wackelt!'], [J, 'Eugen kommt! Schnell, holt alle her!']]],
   ['Tierparkfest', [[TO, 'Willkommen auf der Welt, kleiner Eugen!'], [M, 'Er hält Holm für seine Mama.'], [H, 'Hört auf zu lachen. Er ist entzückend.']]]],
  [['Burggraben', [[K, 'Wasser marsch! Jetzt ist die Burg wieder uneinnehmbar.'], [O, 'Darf eine Quietscheente hinein?']]],
   ['Zugbrücke', [[K, 'Sie geht hoch! Und runter! Und hoch!'], [Q, 'Herr Ritter, ich stehe noch drauf!']]],
   ['Burgtor', [[J, 'Über dem Tor steht: „Die Krone trägt, wer teilen kann.“'], [M, 'Ein Rätsel! Ich liebe Rätsel.']]],
   ['Westturm', [[L, 'Von hier oben male ich das ganze Tal.'], [L, 'Da! Habt ihr das gehört? Ketten!']]],
   ['Ostturm', [[H, 'Ich gehe nachsehen. Also, Kuno geht nachsehen.'], [K, 'Mein Helm klemmt. Ich sehe nichts.']]],
   ['Burgmauer', [[HI, 'Schöne Steine. Klausi steht schon oben.'], [BE, 'Natürlich steht er oben.']]],
   ['Thronsaal', [[K, 'Der Thron ist leer seit dreihundert Jahren.'], [T, 'Bequem ist er auch nicht. Da fehlt ein Kissen.']]],
   ['Banner hissen', [[FR, 'Die Banner habe ich genäht. Der Löwe sieht ein bisschen aus wie Schnurri.'], [TO, 'Er wird sich geehrt fühlen.']]],
   ['Schmiede', [[F, 'Früher habe ich meine Anker selbst geschmiedet.'], [T, 'Früher hast du auch behauptet, du könntest kochen.']]],
   ['Pferdestall', [[HI, 'Das Pferd heißt Blitz. Es ist eher gemütlich.'], [K, 'Mein treues Ross! Es schläft im Stehen.']]],
   ['Ritterrüstung', [[M, 'In der Rüstung steckte ein Tagebuch von Königin Adele!'], [J, '„Meine Krone gehört dem, der Hunger stillt.“ Hm.']]],
   ['Katapult', [[O, 'Man kann damit Brötchen bis ins Dorf schießen!'], [Q, 'Mein Frühstück kam durchs Fenster. Sehr praktisch.']]],
   ['Zielscheibe', [[LI, 'Dreimal ins Schwarze!'], [H, 'Ich habe das Zelt getroffen. Das zählt auch.']]],
   ['Festzelt', [[M, 'Heute Nacht stellen wir dem Kettengeist eine Falle.'], [K, 'Mit Käsebroten. Geister lieben Käse.']]],
   ['Burgbrunnen', [[J, 'Es klirrt! Direkt aus dem Brunnen!'], [TO, 'Da sitzt ein kleiner Hund! Mit einer alten Kette am Halsband.']]],
   ['Drachenstatue', [[K, 'Der Hund hat mich schon ein Jahr lang erschreckt! Er heißt jetzt Drache.'], [TO, 'Drache wedelt. Er mag dich, Kuno.']]],
   ['Rosengarten', [[BE, 'Königin Adele hat hier Kräuter gezogen. Für die Armenküche.'], [J, 'Eine Königin, die kocht? Dann ist die Krone in der Küche!']]],
   ['Turnierplatz', [[H, 'Ich fordere dich heraus, Kuno! Im Eierlauf!'], [K, 'Bei meiner Ehre, ich nehme an!']]],
   ['Schatzkammer', [[J, 'Die Krone lag im größten Suppentopf!'], [K, 'Sie passt mir nicht. Aber dir, Jule. Du teilst alles mit allen.']]],
   ['Ritterfest', [[K, 'Kniet nieder! Ich meine, setzt euch. Es gibt Suppe!'], [J, 'Die Krone bleibt hier in der Burg. Für alle.'], [M, 'Schlagzeile: „Suppe mit Krone!“']]]],
  [['Strand säubern', [[R, 'Sauber! Jetzt sieht man das Kreuz im Sand.'], [F, 'Das ist ein Seestern, Rosa.']]],
   ['Palmenhain', [[BE, 'Kokosnüsse fallen schneller, als man denkt.'], [H, 'Aua.']]],
   ['Piratenschiff', [[R, 'Die „Wilde Rosa“ schwimmt! Willkommen an Bord!'], [J, 'In der Kajüte klebt die zweite Hälfte der Karte!']]],
   ['Bootssteg', [[R, 'Willkommen an Bord! Meine alte Seemannskiste habt ihr ja schon gefunden.'], [J, 'Kompass, Seil und Kokosnüsse? Die Gäste werden staunen.']]],
   ['Strandhütte', [[T, 'Hier könnte man glatt Flitterwochen machen.'], [F, 'Da sagst du was!']]],
   ['Hängematte', [[H, 'Ich teste sie nur kurz.'], [M, 'Das war vor vier Stunden.']]],
   ['Wasserfall', [[LI, 'Dahinter ist eine Höhle! Mit Zeichnungen an der Wand.'], [L, 'Zwei Piraten, die sich die Hand geben. Wie schön!']]],
   ['Totenkopffels', [[O, 'Der Fels schaut mich an.'], [R, 'Er schaut jeden an. Das ist sein Beruf.']]],
   ['Alte Truhe', [[J, 'Leer! Nur ein Zettel: „Zu früh gefreut.“'], [R, 'Das ist die Handschrift meiner Großmutter!']]],
   ['Papagei', [[TO, 'Er ruft: „Links vom Lachen!“'], [M, 'Links vom Totenkopf vielleicht?']]],
   ['Kanone', [[K, 'Darf ich? Nur ein einziges Mal?'], [R, 'Sie schießt nur Konfetti. Also bitte!']]],
   ['Tiki-Statue', [[L, 'Er hat Holms Augenbrauen.'], [H, 'Ein gut aussehender Bursche.']]],
   ['Kokosbar', [[Q, 'Einmal mit Schirmchen, bitte!'], [Q, 'Unter der Theke ist etwas eingeritzt. Zwei Herzen, Liebes.']]],
   ['Lagerfeuer', [[R, 'Großmutter war Piratin. Und Großvater war Kapitän der Marine.'], [T, 'Verfeindet und verliebt? Das ist ja besser als jeder Roman.']]],
   ['Floß bauen', [[F, 'Wettrennen, Rosa? Wie 1989?'], [R, 'Diesmal ohne Schummeln, alter Mann!']]],
   ['Schildkrötenstrand', [[TO, 'Heute Nacht schlüpfen die Kleinen. Bitte alle leise sein.'], [H, 'Ich flüstere doch schon!']]],
   ['Baumhaus', [[O, 'Von hier sieht man es genau: Links vom Lachen steht der alte Leuchtturm!'], [J, 'Da liegt der Schatz!']]],
   ['Inselleuchtturm', [[R, 'Briefe. Hunderte Liebesbriefe. Und zwei Ringe.'], [R, 'Der Schatz war nie Gold. Jetzt weine ich auch noch, verflixt.']]],
   ['Festtafel', [[R, 'Fiete, Thea, die Ringe sollt ihr haben. Großmutter hätte es so gewollt.'], [T, 'Rosa! Das ist das schönste Geschenk der Welt.']]],
   ['Inselhochzeit', [[H, 'Kraft meines Amtes erkläre ich euch zu Mann und Frau!'], [F, 'Mit Erdbeereis!'], [T, 'Und Streuseln!'], [M, 'Ich habe keine Schlagzeile. Ich habe nur Taschentücher.']]]],
  [['Landeplatz räumen', [[ST, 'Perfekt. Hier kann später sogar etwas landen.'], [J, 'Etwas? Oder jemand?']]],
   ['Sternwarte', [[ST, 'Das Signal kommt wieder. Dreimal kurz, einmal lang.'], [F, 'Das kenne ich! So haben wir früher auf See gegrüßt.']]],
   ['Rakete', [[O, 'Fliegt die wirklich?'], [ST, 'Sie braucht nur Treibstoff, Mut und sehr viel Klebeband.']]],
   ['Radarschüssel', [[ST, 'Jetzt empfangen wir das Signal ganz klar.'], [M, 'Es klingt fast wie ein Lied.']]],
   ['Kontrollzentrum', [[H, 'Was macht der rote Knopf?'], [ST, 'Nicht! Ach, das war nur die Kaffeemaschine.']]],
   ['Mondauto', [[LI, 'Es fährt! Klausi sitzt schon wieder am Steuer.'], [HI, 'Er hat jetzt einen Führerschein.']]],
   ['Planetarium', [[L, 'Ich habe zweitausend Sterne an die Kuppel gemalt.'], [J, 'Einer davon sieht aus wie eine Ente.']]],
   ['Sternenweg', [[Q, 'Als ob man durch die Milchstraße spaziert.'], [Q, 'Ich habe die Lampen gestiftet, Liebes. Psst!']]],
   ['Teleskop', [[ST, 'Ich sehe die Quelle. Etwas Kleines, Blinkendes. Es kreist um uns!'], [J, 'Ein Satellit?']]],
   ['Satellit', [[ST, 'Er trägt ein Zeichen: „E. M.“'], [T, 'Emil Möller! Mein Großvater hat einen Satelliten gebaut?']]],
   ['Roboter', [[ST, 'Das ist Piep. Er übersetzt das Signal für uns.'], [M, 'Piep sagt: „Spieldose. Spieldose.“']]],
   ['Fliegende Untertasse', [[H, 'Außerirdische! Rettet den Bürgermeister!'], [O, 'Das bin nur ich, Herr Holm. Die ist aus Pappe.']]],
   ['Treibstofftanks', [[HI, 'Biogas von meinen Kühen. Beste Qualität!'], [ST, 'Die erste Rakete, die nach Bauernhof riecht.']]],
   ['Weltraumcafé', [[J, 'Der Cappuccino schwebt fast von allein.'], [FR, 'Meine Lebkuchen sind jetzt offiziell Raumfahrernahrung.']]],
   ['Planetenbrunnen', [[TO, 'Eugen trinkt daraus. Er ist schon größer als ich!'], [H, 'Mein Großer. Ich bin so stolz.']]],
   ['Kristallgarten', [[BE, 'Kristalle muss man nicht gießen. Ein Traum.'], [BE, 'Und keine Ziege der Welt frisst sie. Klausi! Aus!']]],
   ['Raumfahrerdenkmal', [[K, 'Ein Ritter der Sterne!'], [R, 'Oder eine Piratin. Unter dem Helm sieht man das nicht.']]],
   ['Startrampe', [[ST, 'Alles bereit. Wir holen Emils Satelliten nach Hause.'], [T, 'Großvater, wir kommen.']]],
   ['Willkommensschild', [[ST, 'Er ist gelandet! In ihm liegt eine Spieldose und ein Brief.'], [T, '„Wenn ihr das hört, dann habt ihr nie aufgehört, neugierig zu sein. Euer Emil.“']]],
   ['Das Sternenfest', [[T, 'Vom kaputten Dach bis zu den Sternen. Jule, du hast uns allen ein Zuhause gebaut.'], [J, 'Wir haben das zusammen gebaut. Jeder von uns.'], [M, 'Schlagzeile: „Zweihundert Schritte ins Glück!“'], [J, 'Und du da draußen: Danke, dass du die ganze Reise dabei warst!']]]]
], (k, i) => 600 + k * 70 + i * 15, {});
// Neue Maschinen: ab Level 20 alle 10 Level (Bau 19 fertig = Level 20), die letzten beiden passend zu Winterdorf und Pirateninsel
C.TASKS.forEach(t => { delete t.unlock; });
[[19, 'garten', 'fiete', 'Hier, Theas alte Gießkanne! Damit wachsen Blumen für die Gäste.'],
  [29, 'meer', 'fiete', 'Und nimm meinen Strandeimer. Am Strand findest du die schönsten Sachen!'],
  [39, 'eis', 'thea', 'Übrigens: Die Eismaschine von 1962 ist repariert. Sie läuft wie am ersten Tag!'],
  [59, 'kunst', 'nele', 'Ich schenke dir meinen Malkasten. Jetzt wird es bunt auf der Theke!'],
  [49, 'pool', 'lina', 'Hier, meine Badetasche! Damit kannst du die Badegäste versorgen.'],
  [69, 'laden', 'fiete', 'Und hier ist deine Marktkiste, wie versprochen!'],
  [79, 'hof', 'hinnerk', 'Nimm dir einen kleinen Stall mit an die Theke!'],
  [100, 'winter', 'thea', 'Und für die kalten Tage bekommst du meinen Wintersack, Kind.'],
  [160, 'pirat', 'fiete', 'Schau, was ich gefunden habe: eine alte Seemannskiste! Die gehört auf deine Theke.']
].forEach(([lv, c, w, t]) => { const q = C.TASKS[lv - 1]; q.unlock = c; q.d.push([w, t]); });
// Preise fuers Bauen: am Anfang doppelt, spaeter weniger Aufschlag, weil die Bestellungen dort schon schwer sind
C.TASKS.forEach((t, i) => { t.cost = Math.round(t.cost * (i < 5 ? 2 : i < 10 ? 1.7 : i < 29 ? 1.5 : i < 44 ? 1.4 : 1.3) / 10) * 10; });
C.EVENTS.push(
  { c: 'winter', n: 'Winterzauber', d: 'Oma Frieda verteilt Kakao an alle.' },
  { c: 'pirat', n: 'Piratenwoche', d: 'Rosa sucht die beste Mannschaft der Küste.' }
);
})();
