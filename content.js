/* Moewenbucht - Grafiken (SVG), Figuren und Geschichte */
(function () {
'use strict';
const INK = '#6a3a44';
/* Malt flache Formen plastisch: Verlauf, Glanzpunkt und Kontur passend zur Farbe */
document.body.insertAdjacentHTML('beforeend', `<svg style="position:absolute;left:0;top:0;width:0;height:0;pointer-events:none" aria-hidden="true"><defs id="paints">
<radialGradient id="warm" gradientUnits="userSpaceOnUse" cx="70" cy="70" r="640"><stop offset="0" stop-color="#ffe08a" stop-opacity=".42"/><stop offset=".5" stop-color="#ff9a5c" stop-opacity=".1"/><stop offset="1" stop-color="#4a1f6a" stop-opacity=".3"/></radialGradient></defs></svg>`);
const paints = new Set();
const blend = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
function paint(svg, kind) {
  return svg.replace(/<(circle|ellipse|rect|path)([^>]*?) fill="(#[0-9a-fA-F]{6})"([^>]*)>/g, (_, tag, a, col, z) => {
    const id = kind + col.slice(1);
    if (!paints.has(id)) {
      paints.add(id);
      const hi = blend(col, '#ffffff', kind === 'r' ? 0.62 : 0.2), lo = blend(col, '#7a1f5a', kind === 'r' ? 0.3 : 0.17);
      document.getElementById('paints').insertAdjacentHTML('beforeend', kind === 'r'
        ? `<radialGradient id="${id}" cx=".34" cy=".24" r=".9"><stop offset="0" stop-color="${hi}"/><stop offset=".38" stop-color="${col}"/><stop offset="1" stop-color="${lo}"/></radialGradient>`
        : `<linearGradient id="${id}" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${lo}"/></linearGradient>`);
    }
    return `<${tag}${a} fill="url(#${id})"${(a + z).includes('stroke="') ? '' : ` stroke="${blend(col, '#4a1a3a', 0.55)}"`}${z}>`;
  });
}
const c = (x, y, r, f, a) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a || ''}/>`;
const e = (x, y, rx, ry, f, a) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a || ''}/>`;
const r = (x, y, w, h, q, f, a) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${a || ''}/>`;
const p = (d, f, a) => `<path d="${d}" fill="${f}" ${a || ''}/>`;
const l = (d, s, w) => `<path d="${d}" fill="none" stroke="${s || INK}" stroke-width="${w || 2.5}"/>`;
const N = 'stroke="none"';
const icon = s => `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="32" cy="59" rx="19" ry="4" fill="#3a1a3a2e" stroke="none"/>${paint(s, 'r')}</g></svg>`;

/* ---------- Gegenstaende ---------- */
const bean = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${e(0, 0, 12, 17, '#8a5230')}${l('M0 -16C-7 -6 7 6 0 16')}</g>`;
const steam = l('M25 15c-4-4 4-6 0-11M37 15c-4-4 4-6 0-11', '#9db8c4', 3);
const leaf = (x, y, rot, s) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s || 1})">${p('M0 0C-10 -8 -8 -20 0 -26C8 -20 10 -8 0 0Z', '#58b368')}</g>`;
const petals = (x, y, n, ro, rx, ry, f) => { let s = ''; for (let i = 0; i < n; i++) s += `<g transform="translate(${x} ${y}) rotate(${i * 360 / n})">${e(0, -ro, rx, ry, f)}</g>`; return s; };
const bloom = (x, y, s, f, m) => `<g transform="translate(${x} ${y}) scale(${s})">${petals(0, 0, 7, 10, 5, 8, f)}${c(0, 0, 6.5, m)}</g>`;
const shell = f => p('M32 52C14 46 8 30 14 20C20 10 44 10 50 20C56 30 50 46 32 52Z', f) + l('M32 51L32 14M31 50L20 17M33 50L44 17');

const CHAINS = {
  kaffee: { gen: 'Kaffeemaschine', items: [
    ['Kaffeebohne', bean(32, 32, 1.15, 25)],
    ['Bohnenmix', bean(21, 25, 0.8, -20) + bean(43, 26, 0.8, 30) + bean(32, 43, 0.85, 75)],
    ['Kaffeetüte', p('M16 18L48 18L51 56L13 56Z', '#c98a55') + p('M16 18L20 9L44 9L48 18Z', '#a96b3c') + c(32, 37, 11, '#fff3dc') + bean(32, 37, 0.45, 25)],
    ['Espresso', p('M19 28H43V38C43 47 38 50 31 50S19 47 19 38Z', '#ffffff') + l('M43 32C52 31 52 42 42 42') + e(31, 28, 12, 4, '#6b3d22') + e(31, 53, 18, 4, '#e3edf2') + l('M31 20c-3-3 3-5 0-9', '#9db8c4', 3)],
    ['Milchkaffee', p('M12 24H46V36C46 48 39 53 29 53S12 48 12 36Z', '#5cc0c7') + l('M46 28C58 27 57 43 45 43', INK, 3) + e(29, 24, 17, 5.5, '#c08a5c') + steam],
    ['Cappuccino', c(32, 34, 25, '#ffffff') + c(32, 34, 18, '#b9794a') + p('M32 44C18 34 24 24 32 31C40 24 46 34 32 44Z', '#fff6e6') ],
    ['Eiskaffee', l('M36 20L44 4', '#ff7d6b', 4) + p('M16 18H48L43 58H21Z', '#d9a877') + p('M17.5 28H46.5L48 18H16Z', '#fff6e6') + r(23, 32, 9, 9, 2, '#e8f7fb') + r(33, 39, 9, 9, 2, '#e8f7fb')],
    ['Goldene Kanne', p('M18 22C10 40 14 56 32 56S54 40 46 22Z', '#ffc94d') + l('M47 28C61 26 60 48 48 46', INK, 3) + p('M17 34L4 22L10 20L20 26Z', '#ffc94d') + p('M18 22C20 12 44 12 46 22Z', '#ffdd85') + c(32, 11, 4, '#ff7d6b') + l('M23 32C21 40 23 46 27 50', '#fff3c9', 4)]
  ] },
  backen: { gen: 'Backofen', items: [
    ['Teig', p('M10 44C8 28 20 20 33 21C48 20 57 32 54 44C52 52 12 52 10 44Z', '#ffe6b8') + l('M22 32C26 28 30 28 33 30', '#e0b878', 3)],
    ['Keks', c(32, 32, 22, '#e2a45c') + [[24, 24], [39, 22], [42, 37], [28, 42], [31, 32]].map(q => c(q[0], q[1], 3.4, '#6b3d22', N)).join('')],
    ['Brötchen', e(32, 36, 25, 17, '#e09a4d') + l('M20 28L26 38M31 25L37 37M42 27L47 36', '#fff0d0', 4)],
    ['Croissant', p('M6 42C8 20 22 12 32 12S56 20 58 42C52 48 46 44 44 36C38 30 26 30 20 36C18 44 12 48 6 42Z', '#eba850') + l('M20 36L15 21M28 32L26 13M36 32L38 13M44 36L49 21')],
    ['Muffin', p('M16 34H48L43 56H21Z', '#6bb7e0') + l('M25 36L27 55M32 36V55M39 36L37 55') + p('M12 35C8 26 16 22 19 21C20 10 44 10 45 21C50 22 56 28 52 35Z', '#ff9db0') + c(32, 10, 5, '#e84a5f')],
    ['Donut', c(32, 32, 24, '#e2a45c') + p('M32 10C48 10 55 22 54 34C50 40 47 33 42 40C36 46 30 38 24 43C16 44 10 38 10 31C11 18 20 10 32 10Z', '#ff8fb1') + c(32, 31, 7.5, '#fff6e6') + l('M20 22L23 25M42 20L40 24M46 32L43 31M19 34L23 33', '#fff', 3)],
    ['Tortenstück', p('M6 34L46 20C56 24 58 30 58 36V52L6 52Z', '#fff0d0') + p('M6 34L46 20C56 24 58 30 58 36Z', '#ff9db0') + l('M6 43H58', '#e84a5f', 4) + c(44, 19, 6, '#e84a5f') + l('M44 13C45 9 48 8 50 8', '#58b368', 3)],
    ['Festtorte', r(8, 38, 48, 18, 4, '#ff9db0') + r(15, 24, 34, 15, 4, '#fff6e6') + r(23, 12, 18, 13, 3, '#5cc0c7') + l('M8 44C12 50 16 50 20 44C24 50 28 50 32 44C36 50 40 50 44 44C48 50 52 50 56 44', '#fff', 3) + l('M32 12V5', '#ffc94d', 4) + c(24, 32, 2.5, '#e84a5f', N) + c(32, 32, 2.5, '#ffc94d', N) + c(40, 32, 2.5, '#e84a5f', N)]
  ] },
  garten: { gen: 'Gießkanne', items: [
    ['Samen', `<g transform="rotate(-25 24 34)">${e(24, 34, 7, 12, '#c98a55')}</g><g transform="rotate(30 42 34)">${e(42, 34, 7, 12, '#e2a45c')}</g>`],
    ['Keimling', p('M12 46C16 38 48 38 52 46C54 54 10 54 12 46Z', '#8a5230') + l('M32 42V26', '#58b368', 4) + leaf(32, 28, -55, 0.75) + leaf(32, 28, 55, 0.75)],
    ['Kräutertopf', leaf(32, 38, -45, 1.1) + leaf(32, 38, 45, 1.1) + leaf(32, 38, 0, 1.25) + p('M17 36H47L43 57H21Z', '#ff7d6b') + r(14, 33, 36, 8, 3, '#ff9a88')],
    ['Tulpe', l('M32 34V58', '#3f9350', 4) + leaf(32, 57, -40, 0.95) + leaf(32, 57, 40, 0.95) + p('M19 12L26 18L32 8L38 18L45 12C49 28 43 36 32 36S15 28 19 12Z', '#ff6b8a')],
    ['Margerite', l('M32 32V60', '#3f9350', 4) + leaf(32, 58, 50, 0.8) + bloom(32, 25, 1.25, '#ffffff', '#ffc94d')],
    ['Sonnenblume', l('M32 34V61', '#3f9350', 4) + leaf(32, 59, -50, 0.8) + petals(32, 26, 11, 15, 5, 9, '#ffc94d') + c(32, 26, 11, '#8a5230')],
    ['Blumenstrauß', bloom(20, 21, 0.85, '#ff9db0', '#ffc94d') + bloom(44, 21, 0.85, '#b99cf0', '#ffc94d') + bloom(32, 15, 0.85, '#ffffff', '#ffc94d') + bloom(32, 28, 0.85, '#ff7d6b', '#ffe08a') + p('M14 32L32 38L50 32L36 60H28Z', '#8fd3e8') + l('M25 50H39', '#e84a5f', 5)],
    ['Blumenkorb', l('M10 38C10 -4 54 -4 54 38', '#a96b3c', 5) + bloom(18, 29, 0.85, '#ff9db0', '#ffc94d') + bloom(46, 29, 0.85, '#b99cf0', '#ffc94d') + bloom(32, 24, 0.95, '#ffe08a', '#ff7d6b') + p('M7 37H57L50 58H14Z', '#d99a5b') + l('M10 45H54M12 52H52M23 38L25 58M41 38L39 58', '#a96b3c', 2.5)]
  ] },
  meer: { gen: 'Strandeimer', items: [
    ['Kiesel', p('M10 42C8 28 22 20 34 22C48 22 57 34 53 44C48 52 14 52 10 42Z', '#a9bcc8') + l('M22 32C27 28 33 28 37 29', '#e3edf2', 3)],
    ['Muschel', shell('#ffb8a3')],
    ['Seestern', p('M32 6L40 23L58 25L45 38L49 57L32 47L15 57L19 38L6 25L24 23Z', '#ff9a4d') + [[32, 18], [32, 32], [20, 29], [44, 29], [25, 44], [39, 44]].map(q => c(q[0], q[1], 2, '#ffe0b0', N)).join('')],
    ['Krebs', l('M14 44L6 50M16 50L10 57M50 44L58 50M48 50L54 57', INK, 3.5) + l('M17 32L11 24M47 32L53 24', INK, 4) + p('M10 25C2 20 4 8 13 8L11 15L18 12C21 20 16 26 10 25Z', '#ff6b5c') + p('M54 25C62 20 60 8 51 8L53 15L46 12C43 20 48 26 54 25Z', '#ff6b5c') + e(32, 41, 20, 14, '#ff6b5c') + c(25, 31, 5, '#fff') + c(39, 31, 5, '#fff') + c(25, 32, 1.6, INK) + c(39, 32, 1.6, INK) + l('M26 45C30 49 34 49 38 45')],
    ['Buntfisch', p('M44 32L60 18V46Z', '#ffc94d') + e(28, 32, 23, 16, '#4fa9e0') + p('M26 17C30 8 38 8 40 20Z', '#ffc94d') + l('M28 18C34 26 34 38 28 46', '#fff', 5) + c(15, 28, 4, '#fff') + c(14, 28, 1.6, INK)],
    ['Perle', p('M6 34C4 14 20 6 32 6S60 14 58 34Z', '#b99cf0') + l('M32 33V8M22 33L17 13M42 33L47 13') + p('M6 34H58C56 52 44 57 32 57S8 52 6 34Z', '#d6c4fa') + c(32, 35, 10, '#ffffff') + l('M28 32C29 30 31 29 33 29', '#d6c4fa', 3)],
    ['Buddelschiff', r(4, 20, 44, 30, 13, '#d5f1f7') + r(47, 28, 8, 14, 2, '#d5f1f7') + r(54, 29, 6, 12, 2, '#a96b3c') + p('M10 41C20 37 30 44 43 40C41 48 34 48 28 48S12 48 10 41Z', '#4fa9e0', N) + p('M15 37H37L33 43H19Z', '#c0673e') + l('M26 37V24') + p('M27 24L36 34H27Z', '#ffffff')],
    ['Schatztruhe', p('M8 30C8 12 56 12 56 30Z', '#c98a55') + e(32, 31, 21, 7, '#ffc94d') + c(24, 28, 4, '#ffe08a') + c(38, 28, 4, '#ffe08a') + r(8, 32, 48, 24, 3, '#a96b3c') + r(27, 32, 10, 13, 2, '#ffc94d') + l('M16 33V55M48 33V55', '#ffc94d', 4)]
  ] }
};
const GENS = {
  kaffee: r(10, 8, 44, 14, 4, '#e84a5f') + r(14, 22, 36, 26, 2, '#fbe3e0') + r(8, 48, 48, 9, 3, '#e84a5f') + r(25, 22, 14, 6, 2, '#7d8c98') + p('M24 35H40V41C40 47 24 47 24 41Z', '#fff') + l('M32 29V34', '#6b3d22', 3) + c(18, 15, 2.5, '#ffe08a') + c(26, 15, 2.5, '#fff'),
  backen: r(8, 8, 48, 49, 6, '#4f9fb8') + r(14, 24, 36, 26, 4, '#4b3350') + p('M17 46C19 32 45 32 47 46Z', '#ffb03b', N) + e(32, 42, 11, 6, '#e09a4d') + c(18, 16, 3, '#fff') + c(28, 16, 3, '#fff') + r(37, 13, 13, 6, 2, '#ffe08a'),
  garten: l('M24 22C24 6 50 6 48 26', INK, 5) + p('M20 24H50V52C50 57 20 57 20 52Z', '#58b8a0') + p('M20 42L8 22L13 19L20 30Z', '#58b8a0') + p('M3 21L14 12L16 19L9 25Z', '#ffc94d') + bloom(35, 39, 0.6, '#fff', '#ffc94d'),
  meer: l('M12 24C12 4 52 4 52 24', INK, 4) + p('M10 24H54L47 57H17Z', '#ff8f5c') + e(32, 24, 22, 6, '#ffe2a8') + p('M32 31L35 38L43 39L37 44L39 52L32 48L25 52L27 44L21 39L29 38Z', '#ffe08a')
};
const CRATE = r(7, 10, 50, 46, 4, '#d3a06a') + l('M7 22H57M7 44H57', '#a5744a', 3) + p('M12 50L46 15L52 20L18 55Z', '#e5b985');

/* ---------- Figuren ---------- */
const PEOPLE = {
  jule: { n: 'Jule', skin: '#f6c9a4', hair: '#c4553a', shirt: '#2f9aa0', bg: '#bfe9e6', style: 'long' },
  fiete: { n: 'Kapitän Fiete', skin: '#eab58e', hair: '#e9eef2', shirt: '#2d4b7a', bg: '#c5dcf5', style: 'cap' },
  mira: { n: 'Mira', skin: '#b97a50', hair: '#3a2733', shirt: '#f2b13c', bg: '#ffe6b0', style: 'bun' },
  holm: { n: 'Bürgermeister Holm', skin: '#f3c3a5', hair: '#7d6a62', shirt: '#6a4b8c', bg: '#dccff5', style: 'bald' },
  thea: { n: 'Tante Thea', skin: '#f2c7a8', hair: '#cfc6dc', shirt: '#d95576', bg: '#ffd3da', style: 'bun', glasses: true },
  gast1: { n: 'Ole', skin: '#8d5a3b', hair: '#2b2028', shirt: '#58b368', bg: '#d3f0d0', style: 'short' },
  gast2: { n: 'Frau Petersen', skin: '#f4cbb0', hair: '#e5b04a', shirt: '#ff8f5c', bg: '#ffe0cf', style: 'long', glasses: true }
};
function face(id, mood) {
  const q = PEOPLE[id];
  let back = '', top = '';
  if (q.style === 'long') { back = p('M14 34C10 8 54 8 50 34L53 54H11Z', q.hair); top = p('M17 30C16 12 48 12 47 30C40 28 32 25 29 19C27 25 22 29 17 30Z', q.hair); }
  if (q.style === 'bun') { back = c(32, 9, 8, q.hair) + p('M15 34C12 10 52 10 49 34Z', q.hair); top = p('M17 28C18 12 46 12 47 28C38 20 26 20 17 28Z', q.hair); }
  if (q.style === 'short') top = p('M16 28C14 8 50 8 48 28C44 20 38 22 32 20C26 22 20 20 16 28Z', q.hair);
  if (q.style === 'bald') { back = p('M14 36C12 24 18 22 20 22H44C46 22 52 24 50 36Z', q.hair); top = l('M26 40C29 37 31 38 32 39C33 38 35 37 38 40', q.hair, 4); }
  if (q.style === 'cap') top = p('M19 38C20 54 44 54 45 38C40 42 36 40 32 40S24 42 19 38Z', q.hair) + p('M14 22C12 8 52 8 50 22Z', '#fff') + r(15, 20, 34, 6, 2, '#2d4b7a') + c(32, 15, 3, '#ffc94d');
  const D = '#3a2030', up = mood === 'oh' ? -2.5 : 0, sad = mood === 'ernst' ? 1.8 : 0;
  const mouth = mood === 'froh' ? p('M26.5 41.5C28 49 36 49 37.5 41.5Z', '#a8324a') + p('M28 42H36L35 44H29Z', '#ffffff', N)
    : mood === 'oh' ? e(32, 44, 2.6, 3.2, '#a8324a') : mood === 'ernst' ? l('M28 45.5C30 43 34 43 36 45.5', D, 2) : l('M27 42.5C30 46 34 46 37 42.5', D, 2);
  const eye = x => e(x, 33, 3.7, 4.5, '#ffffff', 'stroke="#3a2030" stroke-width="1.2"') + c(x + 0.4, 33.6, 2.5, '#5a3a2a', N) + c(x + 0.4, 33.8, 1.4, '#20101a', N) + c(x + 1.3, 32.3, 0.9, '#ffffffff', N);
  const brow = l(`M21.5 ${26.5 + up + sad}Q25 ${24.5 + up} 28.5 ${26.5 + up - sad}M35.5 ${26.5 + up - sad}Q39 ${24.5 + up} 42.5 ${26.5 + up + sad}`, blend(q.hair, '#3a2030', 0.45), 2);
  return `<svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="64" height="64" fill="${q.bg}ff"/><circle cx="20" cy="14" r="26" fill="#ffffff55"/>${paint(`<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${back}${p('M8 66C8 52 20 50 32 50S56 52 56 66Z', q.shirt)}${r(27, 42, 10, 11, 4, q.skin)}${e(32, 33, 15, 16, q.skin)}${top}${eye(26)}${eye(38)}${brow}${l('M31.5 37.5Q33.5 39 32.5 36', '#b5654f', 1.3)}${mouth}${c(22, 38, 2.6, '#ff8f7d88', N)}${c(42, 38, 2.6, '#ff8f7d88', N)}${q.glasses ? c(25.5, 33, 5.8, 'none') + c(38.5, 33, 5.8, 'none') + l('M31.3 33H32.7', INK, 1.6) : ''}</g>`, 'r')}</svg>`;
}

/* ---------- Geschichte ---------- */
const INTRO = [
  ['fiete', 'Moin! Du musst Jule sein. Theas Nichte. Ganz die Tante, sogar der Blick.'],
  ['jule', 'Sie hat mir ihr Café vermacht. Im Brief stand nur: „Mach wieder auf. Und glaub nicht alles, was man sich erzählt.“'],
  ['fiete', 'Tja. Im Ort heißt es, sie sei vor zehn Jahren mit der Hafenkasse durchgebrannt.'],
  ['jule', 'Niemals! Ich bringe das Café in Schwung und finde heraus, was damals wirklich war.']
];
const TASKS = [
  { n: 'Dach flicken', cost: 20, x: 142, y: 160, d: [['jule', 'Endlich dicht! Moment, unter den alten Ziegeln steckt ein Zettel.'], ['jule', '„Danke, dass du schweigst. F.“ Wer ist F?'], ['mira', 'Hi, ich bin Mira vom Buchtblatt. Sagtest du gerade Zettel? Erzähl mir alles!']] },
  { n: 'Fenster einsetzen', cost: 35, x: 90, y: 250, d: [['mira', 'Schöne Fenster! Jetzt sieht auch jeder, wer bei dir Kaffee trinkt.'], ['jule', 'Und wer nur draußen steht und starrt. Der Mann im lila Anzug war schon dreimal da.'], ['mira', 'Das ist Bürgermeister Holm. Der hat das Café früher nie eines Blickes gewürdigt.']] },
  { n: 'Fassade streichen', cost: 55, x: 175, y: 215, d: [['holm', 'Welch frische Farbe. Trotzdem, junge Dame: Verkaufen Sie. Ich mache Ihnen einen guten Preis.'], ['jule', 'Warum wollen Sie ein altes Café so dringend haben?'], ['holm', 'Ich? Dringend? Ach was. Guten Tag!']] },
  { n: 'Neues Schild', cost: 75, x: 142, y: 196, unlock: 'garten', d: [['fiete', '„Café Möwenbucht“. Da wird mir ganz warm ums Herz.'], ['jule', 'Fiete, fängt dein Name nicht mit F an?'], ['fiete', 'Öhm. Hier, Theas alte Gießkanne! Damit wachsen Blumen für die Gäste. Ich muss los!']] },
  { n: 'Lichterkette', cost: 100, x: 220, y: 205, d: [['mira', 'Wie das leuchtet! Ich habe im Archiv gewühlt: Die Kasse verschwand in der Nacht des großen Sturms.'], ['jule', 'Und am nächsten Morgen war Thea weg?'], ['mira', 'Genau. Nur hat damals niemand gefragt, was in dieser Nacht noch passiert ist.']] },
  { n: 'Holzterrasse bauen', cost: 125, x: 142, y: 372, d: [['jule', 'Unter den alten Dielen lag ein Foto: Thea und Fiete vor dem Leuchtturm. In der Sturmnacht!'], ['mira', 'Hinten steht: „Das Licht muss brennen, egal was es kostet.“ Gänsehaut!']] },
  { n: 'Tische aufstellen', cost: 150, x: 85, y: 385, d: [['gast2', 'Endlich wieder draußen sitzen! Wissen Sie, Ihre Tante hat mir oft den Kuchen geschenkt.'], ['jule', 'Klingt nicht nach einer Diebin.'], ['gast2', 'Diebin? Dieses Gerücht kam doch aus dem Rathaus, Liebes.']] },
  { n: 'Sonnenschirme', cost: 180, x: 205, y: 350, d: [['holm', 'Sonnenschirme brauchen eine Genehmigung! Formular 12 b!'], ['mira', 'Herr Bürgermeister, wer hat eigentlich das Gerücht über Thea in die Welt gesetzt?'], ['holm', 'Die Schirme sind genehmigt. Schönen Tag noch!']] },
  { n: 'Blumenbeete', cost: 210, x: 40, y: 420, unlock: 'meer', d: [['fiete', 'Theas Lieblingsblumen. Na gut, Jule. Das F war ich. Aber ich habe ihr mein Wort gegeben.'], ['jule', 'Wem hilft dein Schweigen denn noch?'], ['fiete', 'Nimm diesen Strandeimer und schau dich am Hafen um. Mehr sage ich nicht.']] },
  { n: 'Laternen am Weg', cost: 240, x: 265, y: 410, d: [['gast1', 'Mein Vater war in der Sturmnacht auf See. Er sagt, plötzlich ging der Leuchtturm wieder an.'], ['jule', 'Wieder? War er denn aus?'], ['gast1', 'Seit Wochen kaputt! Das Rathaus wollte die Reparatur nicht bezahlen.']] },
  { n: 'Steg erneuern', cost: 270, x: 150, y: 510, d: [['mira', 'Ich hab’s schwarz auf weiß: Holm hat die Reparatur damals gestrichen. Zu teuer!'], ['jule', 'Und dann kam der Sturm, und die Boote waren noch draußen.']] },
  { n: 'Fietes Kutter', cost: 310, x: 235, y: 545, d: [['fiete', 'Meine alte „Lütte Deern“ schwimmt wieder! Jule, ich war einer von denen da draußen.'], ['fiete', 'Ohne das Licht wären wir an den Klippen zerschellt. Elf Mann. Thea hat uns gerettet.'], ['jule', 'Mit der Hafenkasse. Sie hat davon das Ersatzteil bezahlt!']] },
  { n: 'Leuchtturm streichen', cost: 350, x: 330, y: 170, d: [['jule', 'Hinter der Treppe hing ein Umschlag. Eine Quittung! „Linse für Leuchtfeuer, bezahlt: T. Möller.“'], ['mira', 'Auf den Cent genau die Summe aus der Hafenkasse. Das ist der Beweis!']] },
  { n: 'Leuchtfeuer reparieren', cost: 400, x: 330, y: 90, d: [['holm', 'Das Licht. Es brennt wieder. Ich, also, ich muss etwas sagen.'], ['holm', 'Ich habe mich geschämt. Darum ließ ich alle glauben, Thea sei eine Diebin. Es tut mir leid.'], ['jule', 'Sagen Sie das nicht mir. Sagen Sie es allen. Und ihr.']] },
  { n: 'Hafenfest feiern', cost: 500, x: 200, y: 450, d: [['holm', 'Liebe Möwenbuchter! Thea Möller hat nichts gestohlen. Sie hat elf Leben gerettet.'], ['thea', 'Na endlich, Holm. Zehn Jahre hast du dafür gebraucht.'], ['jule', 'Tante Thea! Du bist zurück!'], ['thea', 'Ich habe den Leuchtturm gesehen, Kind. Da wusste ich: Du hast es geschafft. Und jetzt: Kaffee für alle!']] }
];

/* ---------- Bild der Bucht ---------- */
function scene(done, fresh, vb) {
  const has = i => done > i, T = (i, on, off) => `<g class="${i === fresh ? 'fresh' : ''}">${has(i) ? on : off || ''}</g>`;
  const many = (a, f) => a.map(f).join(''), O = 'stroke-width="1.5"';
  const wall = has(2) ? '#fff4d6' : '#b9b3a8', trim = has(2) ? '#2f9aa0' : '#8b857c';
  const win = x => has(1)
    ? r(x, 232, 38, 42, 3, '#ffe59a') + l(`M${x + 19} 232V274M${x} 252H${x + 38}`, '#fff', 3) + r(x - 3, 274, 44, 6, 2, trim)
    : r(x, 232, 38, 42, 3, '#5d5560') + r(x - 4, 238, 46, 8, 1, '#a5744a', `transform="rotate(12 ${x + 19} 242)"`) + r(x - 4, 258, 46, 8, 1, '#a5744a', `transform="rotate(-10 ${x + 19} 262)"`);
  const lamp = (x, y) => l(`M${x} ${y}V${y - 46}`, INK, 4) + c(x, y - 62, 24, '#ffe59a55', N) + r(x - 7, y - 64, 14, 18, 4, '#ffe59a');
  const table = x => l(`M${x} 392V412M${x - 9} 412H${x + 9}`, INK, 3) + e(x, 390, 24, 7, '#fff') + r(x - 34, 396, 12, 15, 3, '#ff8f5c') + r(x + 22, 396, 12, 15, 3, '#ff8f5c') + c(x, 385, 4, '#ff9db0');
  const shade = x => l(`M${x} 390V322`, INK, 3) + p(`M${x - 40} 340C${x - 30} 312 ${x + 30} 312 ${x + 40} 340Z`, '#ff7d6b') + p(`M${x - 14} 340C${x - 12} 318 ${x + 12} 318 ${x + 14} 340Z`, '#fff');
  const flowers = (x, y) => p(`M${x - 28} ${y}C${x - 20} ${y - 16} ${x + 20} ${y - 16} ${x + 28} ${y}Z`, '#58b368') + many([[-17, '#ff9db0'], [-6, '#ffffff'], [6, '#ffc94d'], [17, '#b99cf0']], (q, i) => c(x + q[0], y - 9 - i % 2 * 5, 5, q[1]));
  return `<svg stroke-width="0" viewBox="${vb || '0 0 400 620'}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Die Möwenbucht">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${has(14) ? '#38509a' : '#6cc5e8'}"/><stop offset="1" stop-color="${has(14) ? '#f7a58f' : '#ffe3bd'}"/></linearGradient></defs>
<rect x="-300" y="-500" width="1000" height="501" fill="${has(14) ? '#38509aff' : '#6cc5e8ff'}"/><rect x="-300" width="1000" height="260" fill="url(#sky)"/>
${c(66, 62, 24, has(14) ? '#fff3cf' : '#ffe08a')}
<g class="cloud" fill="#ffffffcc">${e(210, 66, 34, 11, '#ffffffcc')}${e(226, 57, 20, 13, '#ffffffcc')}</g>
<rect x="-300" y="205" width="1000" height="60" fill="#3fa7bd"/>
${p('M-300 262C-100 190 60 215 150 235C260 255 300 235 400 245L700 250V480H-300Z', '#8fcf7c')}
${p('M282 262C290 232 372 232 385 262Z', '#93a2ac')}
<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
${many([[8, 236, 1.1], [38, 222, 0.8], [268, 246, 0.9], [392, 262, 1.2]], q => `<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})">${r(-4, 0, 8, 26, 2, '#8a5230')}${c(-13, -6, 15, '#4c9f58')}${c(13, -8, 16, '#58b368')}${c(0, -21, 17, '#6cc274')}</g>`)}
${T(13, p('M330 86L190 52V118Z', '#fff3b066', N) + p('M330 86L470 52V118Z', '#fff3b066', N))}
${p('M314 104H346L354 244H306Z', has(12) ? '#ffffff' : '#a9a49c')}
${T(12, p('M312.4 132H347.6L349.2 160H310.8Z', '#e84a5f') + p('M309.2 188H350.8L352.4 216H307.6Z', '#e84a5f'), l('M322 130L330 142L325 152M338 185L332 200', '#7d776f', 3))}
${r(308, 98, 44, 8, 2, '#5b6672')}${r(318, 76, 24, 22, 2, has(13) ? '#ffe59a' : '#6f7882')}${p('M314 76L330 60L346 76Z', has(12) ? '#e84a5f' : '#7d776f')}${r(324, 226, 12, 18, 5, '#6b4a3a')}
${r(48, 210, 190, 122, 3, wall)}
${has(2) ? '' : l('M60 300L72 312L66 322M222 222L212 234', '#8b857c', 2.5)}
${T(0, p('M34 212L66 150H220L252 212Z', '#e8604c') + l('M44 192H242M55 171H231', '#b9402f', 2.5), p('M34 212L66 150H220L252 212Z', '#86756f') + p('M88 170L112 164L120 186L96 194Z', '#4a3d44') + p('M172 160L196 168L186 184Z', '#4a3d44'))}
${T(1, win(64) + win(184), win(64) + win(184))}
${r(122, 246, 42, 86, 3, trim)}${r(129, 254, 28, 32, 3, has(1) ? '#ffe59a' : '#5d5560')}${c(156, 296, 3, '#ffc94d')}
${T(3, r(84, 196, 118, 27, 6, '#23566b') + `<text x="143" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" stroke="none" font-family="system-ui,sans-serif">Café Möwenbucht</text>`, r(100, 200, 80, 18, 2, '#8a6a4f', 'transform="rotate(8 140 209)"'))}
${T(4, l('M40 214Q92 246 143 226Q194 246 246 214', INK, 1.5) + many([[56, 222], [76, 229], [98, 233], [120, 231], [143, 226], [166, 231], [188, 233], [210, 229], [230, 222]], (q, i) => c(q[0], q[1] + 4, 4, ['#ffe08a', '#ff9db0', '#8fe0d8'][i % 3], O)))}
${T(5, p('M36 332H252L272 422H16Z', '#d99a5b') + l('M32 350H256M27 370H260M22 392H266', '#a96b3c', 2), p('M36 332H252L272 422H16Z', '#b3a58c') + l('M60 350L90 358M160 380L200 372M80 402L110 396', '#8b7f6a', 3))}
${T(7, shade(205) + shade(85))}
${T(6, table(85) + table(205))}
${T(8, flowers(36, 440) + flowers(110, 444) + flowers(186, 444), l('M30 438L34 428M40 438L42 430M108 440L112 430', '#7d9a5c', 3))}
${T(9, lamp(268, 446) + lamp(372, 446))}
</g>
${p('M-300 446H700V480H-300Z', '#f2dcaa')}
<rect x="-300" y="472" width="1000" height="900" fill="#2f95ad"/>
<g class="waves">${l('M20 500q10 -7 20 0t20 0M290 505q10 -7 20 0t20 0M40 590q10 -7 20 0t20 0M310 590q10 -7 20 0t20 0M150 605q10 -7 20 0t20 0', '#8fd9e2', 3)}</g>
<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
${T(10, l('M116 500V566M184 500V566', '#6b4a3a', 8) + r(110, 462, 80, 96, 2, '#d99a5b') + l('M110 478H190M110 494H190M110 510H190M110 526H190M110 542H190', '#a96b3c', 2), l('M116 480V540M184 480V552', '#6b5a50', 8) + r(112, 464, 76, 14, 1, '#9b8570') + r(112, 490, 50, 11, 1, '#9b8570', 'transform="rotate(9 137 495)"'))}
${T(11, `<g class="boat">${l('M256 540V486', INK, 4) + p('M258 488L292 526H258Z', '#ffe08a') + r(226, 520, 28, 22, 3, '#fff') + r(232, 526, 14, 9, 2, '#8fe0f0') + p('M204 541H310C304 570 292 574 282 574H232C220 574 210 562 204 541Z', '#e84a5f') + l('M210 552H304', '#fff', 3)}</g>`, p('M208 552L306 566C296 580 230 584 216 572Z', '#8b7a70'))}
${T(14, l('M-4 300Q140 262 268 384Q320 330 404 300', INK, 1.5) + many([[30, 291], [70, 288], [110, 292], [150, 303], [190, 321], [230, 347], [300, 356], [335, 332], [372, 312]], (q, i) => p(`M${q[0] - 8} ${q[1]}H${q[0] + 8}L${q[0]} ${q[1] + 17}Z`, ['#ff7d6b', '#ffe08a', '#5cc0c7', '#b99cf0'][i % 4], O)) + many([[130, 60, '#ffe08a'], [260, 110, '#ff9db0'], [200, 28, '#8fe0d8']], q => { let s = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; s += `M${(q[0] + Math.cos(a) * 9).toFixed(1)} ${(q[1] + Math.sin(a) * 9).toFixed(1)}L${(q[0] + Math.cos(a) * 24).toFixed(1)} ${(q[1] + Math.sin(a) * 24).toFixed(1)}`; } return `<g class="spark">${l(s, q[2], 3)}</g>`; }))}
</g><rect x="-300" y="-500" width="1000" height="1700" fill="url(#warm)"/></svg>`;
}

const cache = {};
window.CONTENT = {
  h: { c, e, r, p, l, icon, paint, INK }, GENS,
  CHAINS, PEOPLE, INTRO, TASKS, face, scene: (...a) => paint(scene(...a), 'l'),
  item: (ch, lv) => cache[ch + lv] || (cache[ch + lv] = icon(CHAINS[ch].items[lv - 1][1])),
  gen: ch => cache['g' + ch] || (cache['g' + ch] = icon(GENS[ch])),
  crate: icon(CRATE)
};
})();
