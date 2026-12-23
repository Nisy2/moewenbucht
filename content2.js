/* Moewenbucht - Kapitel 2: Hotel Seestern, neue Waren, Events */
(function () {
'use strict';
const C = window.CONTENT, { c, e, r, p, l, paint, INK } = C.h, N = 'stroke="none"';
const many = (a, f) => a.map(f).join('');
const cone = p('M20 34H44L32 60Z', '#e2a45c') + l('M25 36L36 51M39 36L28 51', '#a96b3c', 2);
const cup = p('M14 34H50L44 52H20Z', '#8fd3e8') + r(24, 52, 16, 6, 2, '#5cc0c7');
const sea = (x, y, w, h) => r(x, y, w, h, 1, '#bfe9f5') + p(`M${x} ${y + h * 0.55}H${x + w}V${y + h}H${x}Z`, '#3fa7bd', N) + c(x + w * 0.72, y + h * 0.28, h * 0.14, '#ffc94d', N) + p(`M${x + w * 0.25} ${y + h * 0.62}L${x + w * 0.42} ${y + h * 0.2}V${y + h * 0.62}Z`, '#ff7d6b', N);

Object.assign(C.CHAINS, {
  eis: { gen: 'Eismaschine', items: [
    ['Eiswürfel', p('M14 24L32 14L50 24V44L32 54L14 44Z', '#d5f1f7') + l('M14 24L32 34L50 24M32 34V54') + l('M20 34V40', '#fff', 3)],
    ['Wassereis', r(28, 44, 8, 16, 3, '#e5b985') + p('M18 46V20C18 4 46 4 46 20V46Z', '#ff7d6b') + p('M18 30H46V46H18Z', '#ffc94d') + l('M26 16V26', '#fff', 4)],
    ['Eistüte', cone + p('M17 34C12 12 52 12 47 34C44 39 40 34 37 37C33 40 30 35 27 37C23 39 20 38 17 34Z', '#ff9db0')],
    ['Softeis', cone + p('M16 35C12 28 20 26 20 26C16 20 25 18 25 18C25 12 34 12 33 4C42 10 40 17 40 18C48 20 44 26 44 26C52 28 52 35 47 35Z', '#fff6e6') + l('M22 27C30 30 38 29 43 26M27 19C32 21 36 21 39 18', '#e0c9a0', 2.5)],
    ['Eisbecher', c(23, 26, 11, '#ff9db0') + c(41, 26, 11, '#fff0c9') + c(32, 18, 11, '#a9744f') + cup],
    ['Fruchteis', l('M42 20L50 4', '#58b368', 4) + c(23, 27, 11, '#b99cf0') + c(41, 27, 11, '#ffc94d') + c(32, 18, 11, '#ff7d6b') + c(30, 7, 5, '#e84a5f') + cup + l('M20 40H44', '#fff', 3)],
    ['Eistorte', p('M8 34H56V52C56 58 8 58 8 52Z', '#fff0c9') + p('M8 34C8 22 56 22 56 34V40C52 46 48 38 44 42C40 48 36 38 32 42C28 48 24 38 20 42C16 46 12 40 8 40Z', '#8a5230') + c(20, 24, 6, '#ff9db0') + c(32, 21, 6, '#fff') + c(44, 24, 6, '#5cc0c7')],
    ['Königsbecher', p('M10 30H54C54 44 42 48 36 48V54H44V60H20V54H28V48C22 48 10 44 10 30Z', '#ffc94d') + c(20, 23, 10, '#ff9db0') + c(44, 23, 10, '#5cc0c7') + c(32, 17, 11, '#fff6e6') + p('M22 8L27 12L32 3L37 12L42 8L40 17H24Z', '#ffdd85')]
  ] },
  kunst: { gen: 'Malkasten', items: [
    ['Bleistift', p('M12 52L16 38L44 10L54 20L26 48Z', '#ffc94d') + p('M12 52L16 38L26 48Z', '#ffe6b8') + p('M39 15L44 10L54 20L49 25Z', '#ff9db0')],
    ['Farbtube', p('M20 24H44L48 54H16Z', '#4fa9e0') + r(26, 12, 12, 12, 2, '#fff') + r(14, 52, 36, 7, 2, '#d5dfe6') + r(24, 32, 16, 12, 2, '#fff')],
    ['Pinsel', `<g transform="rotate(38 32 32)">${r(28, 2, 8, 34, 3, '#ff7d6b')}${r(26, 34, 12, 9, 2, '#d5dfe6')}${p('M26 43H38C40 52 34 56 32 62C30 56 24 52 26 43Z', '#5cc0c7')}</g>`],
    ['Palette', p('M32 10C50 10 60 22 58 36C56 46 46 38 42 44C38 52 44 56 32 56C16 56 6 46 6 33S16 10 32 10Z', '#e5b985') + c(20, 26, 5, '#e84a5f') + c(34, 20, 5, '#ffc94d') + c(47, 28, 5, '#4fa9e0') + c(17, 40, 5, '#58b368')],
    ['Skizze', p('M12 10H46L54 18V56H12Z', '#fffdf5') + l('M46 10V18H54') + l('M20 44C24 32 28 32 32 40C36 30 42 32 46 44M22 24C25 20 28 21 30 24C32 21 35 20 38 24', '#6d7f8c', 2.5)],
    ['Leinwand', l('M20 46L12 61M44 46L52 61M32 8V3', '#a96b3c', 5) + r(9, 8, 46, 38, 2, '#fff') + sea(13, 12, 38, 30)],
    ['Gerahmtes Bild', r(6, 10, 52, 44, 3, '#a96b3c') + sea(13, 17, 38, 30)],
    ['Meisterwerk', r(4, 12, 56, 44, 4, '#ffc94d') + r(9, 17, 46, 34, 2, '#ffe08a') + sea(13, 21, 38, 26) + p('M22 12L26 3L32 9L38 3L42 12Z', '#ffdd85') + c(32, 12, 3, '#e84a5f')]
  ] }
});
Object.assign(C.GENS, {
  eis: r(12, 6, 40, 38, 6, '#8fd3e8') + r(8, 44, 48, 13, 4, '#5cc0c7') + c(24, 18, 6, '#ff9db0') + c(40, 18, 6, '#fff0c9') + r(27, 28, 10, 6, 2, '#6d7f8c') + p('M26 38H38L32 52Z', '#e2a45c'),
  kunst: p('M8 28L14 10H50L56 28Z', '#c98a55') + r(6, 28, 52, 28, 4, '#a96b3c') + many([['#e84a5f', 17], ['#ffc94d', 27], ['#4fa9e0', 37], ['#58b368', 47]], q => c(q[1], 20, 4, q[0])) + r(26, 34, 12, 8, 2, '#ffc94d')
});
C.PEOPLE.nele = { n: 'Nele', skin: '#f7d3b8', hair: '#4f6fb5', shirt: '#ffc94d', bg: '#cfe6ff', style: 'short' };

C.CH1 = 15;
C.INTRO2 = [
  ['thea', 'Jule, komm mit. Hinter den Dünen steht noch etwas, das unsere Hilfe braucht: das alte Hotel Seestern.'],
  ['mira', 'Das Spukhotel? Da brennt nachts Licht in Zimmer 7. Dabei wohnt dort seit Jahren keiner mehr!'],
  ['jule', 'Ein Gerücht in der Möwenbucht? Da war doch was. Finden wir es heraus.']
];
C.TASKS.push(
  { n: 'Auffahrt räumen', cost: 300, d: [['fiete', 'Weg frei! Schau mal, frische Fußspuren im Sand. Schuhgröße 46, schätze ich.'], ['jule', 'Geister tragen keine Schuhe, Fiete.']] },
  { n: 'Hoteldach decken', cost: 340, unlock: 'eis', d: [['thea', 'Auf dem Dachboden stand noch die Eismaschine von 1962. Die muss ich nur noch reparieren!'], ['mira', 'Und ich habe Zimmer 7 beobachtet. Um Punkt zehn ging das Licht an!']] },
  { n: 'Hotelfenster', cost: 380, d: [['nele', 'Hallo, ich bin Nele, Malerin. Ich suche ein Zimmer mit gutem Licht.'], ['jule', 'Willkommen! Nur Zimmer 7 ist gerade etwas heikel.'], ['nele', 'Komisch. Genau dort riecht es nach frischer Ölfarbe.']] },
  { n: 'Fassade streichen', cost: 420, d: [['holm', 'Rosa? Mutig. Ich hätte ein Möwengrau mit einem Hauch Abendrot gewählt.'], ['mira', 'Seit wann kennen Sie sich denn mit Farben aus?'], ['holm', 'Ich? Gar nicht! Reiner Zufall!']] },
  { n: 'Eingang und Schild', cost: 460, unlock: 'kunst', d: [['nele', 'Unter der Treppe stand ein Malkasten. Die Pinsel sind noch feucht!'], ['jule', 'Dann ist unser Geist wohl ein Künstler.'], ['nele', 'Und ein guter! Auf dem Deckel steht nur ein Buchstabe: H.']] },
  { n: 'Balkone reparieren', cost: 500, d: [['gast2', 'Von hier oben sieht man alles. Gestern Nacht schlich jemand mit einer Leinwand durch die Dünen.'], ['mira', 'Groß? Schnurrbart? Lila Anzug?'], ['gast2', 'Es war dunkel, Liebes. Aber er hat gesummt.']] },
  { n: 'Pool füllen', cost: 550, d: [['gast1', 'Der Pool ist der Hammer! Übrigens, im Technikraum lehnen zwölf Bilder. Lauter Möwen.'], ['thea', 'Zwölf Möwen, und jede schaut ein bisschen traurig. Wer malt denn so etwas?']] },
  { n: 'Sonnenliegen', cost: 600, d: [['jule', 'Heute bleiben wir wach und warten vor Zimmer 7.'], ['fiete', 'Psst! Da kommt wer. Der hat ja Pantoffeln an!'], ['holm', 'Huch! Ich kann das erklären!']] },
  { n: 'Eisbude eröffnen', cost: 650, d: [['holm', 'Ich male. Seit dreißig Jahren. Ein Bürgermeister, der Möwen malt! Man hätte mich ausgelacht.'], ['nele', 'Herr Holm, diese Bilder sind wundervoll. Wir machen eine Ausstellung.'], ['holm', 'Eine Ausstellung? Für mich?']] },
  { n: 'Große Eröffnung', cost: 750, d: [['mira', 'Schlagzeile: „Das Gespenst von Zimmer 7 ist ein Künstler!“ Alle Bilder verkauft!'], ['holm', 'Ich spende alles für den Leuchtturm. Das bin ich Thea schuldig.'], ['thea', 'Weißt du, Holm, aus dir wird noch ein richtiger Möwenbuchter.'], ['jule', 'Und das Hotel ist ausgebucht. Mal sehen, welches Gerücht als Nächstes kommt!']] }
);

function hotel(done, fresh, vb) {
  const T = (i, on, off) => `<g class="${i === fresh ? 'fresh' : ''}">${done > i ? on : off || ''}</g>`, O = 'stroke-width="1.5"', end = done > 9;
  const wall = done > 3 ? '#ffb9b0' : '#b7b0a6', wins = []; [172, 240].forEach(y => [90, 144, 226, 280].forEach(x => wins.push([x, y])));
  const lounge = x => l(`M${x} 512V522M${x + 44} 512V522`, INK, 3) + p(`M${x - 6} 512H${x + 50}V505H${x + 16}L${x} 486L${x - 8} 490Z`, '#fff') + p(`M${x + 12} 505H${x + 46}V500H${x + 8}Z`, '#5cc0c7');
  const palm = (x, y) => l(`M${x} ${y}C${x + 6} ${y - 30} ${x - 4} ${y - 50} ${x + 4} ${y - 76}`, '#a96b3c', 7) + many([-100, -55, 0, 55, 100], a => `<g transform="translate(${x + 4} ${y - 76}) rotate(${a})">${p('M0 0C-9 -12 -6 -30 0 -38C6 -30 9 -12 0 0Z', '#3f9f63')}</g>`);
  return `<svg stroke-width="0" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Hotel Seestern">
<defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${end ? '#5a4a9c' : '#7cc9ee'}"/><stop offset="1" stop-color="${end ? '#ffb38f' : '#fff0d2'}"/></linearGradient></defs>
<rect x="-300" y="-500" width="1000" height="501" fill="${end ? '#5a4a9cff' : '#7cc9eeff'}"/><rect x="-300" width="1000" height="270" fill="url(#sky2)"/>
${c(340, 70, 24, end ? '#ffd9a0' : '#fff3c0')}<g class="cloud">${e(90, 70, 34, 11, '#ffffffcc')}${e(106, 61, 20, 13, '#ffffffcc')}</g>
<rect x="-300" y="225" width="1000" height="60" fill="#3fa7bd"/>
${p('M-300 290C-150 230 20 262 100 280C220 300 320 240 420 262C520 280 600 250 700 270V640H-300Z', '#f4dfae')}
${p('M-300 420C-100 390 100 400 200 398S500 385 700 410V640H-300Z', '#eccf95')}
<rect x="-300" y="552" width="1000" height="900" fill="#2f95ad"/><g class="waves">${l('M20 580q10 -7 20 0t20 0M300 575q10 -7 20 0t20 0M150 600q10 -7 20 0t20 0', '#8fd9e2', 3)}</g>
<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
${T(0, p('M172 344H228L262 480H138Z', '#fff3dc') + palm(38, 350) + palm(364, 346), p('M172 344H228L262 480H138Z', '#d3bd8c') + many([[170, 440, 18], [215, 400, 14], [236, 455, 20], [186, 372, 11]], q => e(q[0], q[1], q[2], q[2] * 0.65, '#9c958c')))}
${r(72, 150, 256, 194, 3, wall)}${done > 3 ? r(72, 222, 256, 6, 0, '#fff', O) : l('M84 330L96 312L90 300M310 160L298 176', '#8b857c', 2.5)}
${T(1, p('M56 152L92 106H308L344 152Z', '#2f8f9b') + p('M164 152L200 88L236 152Z', '#3aa5b2') + p('M200 106L205 118L218 119L208 127L211 140L200 133L189 140L192 127L182 119L195 118Z', '#ffc94d', O), p('M56 152L92 106H308L344 152Z', '#7f7a80') + p('M164 152L200 88L236 152Z', '#918b90') + p('M104 128L132 120L138 142Z', '#4a3d44') + p('M262 118L288 126L270 142Z', '#4a3d44'))}
${T(2, many(wins, q => r(q[0], q[1], 30, 38, 3, end || (q[0] === 280 && q[1] === 172) ? '#ffe08a' : '#cdeff7') + l(`M${q[0] + 15} ${q[1]}V${q[1] + 38}`, '#fff', 3)), many(wins, (q, i) => r(q[0], q[1], 30, 38, 3, i === 3 ? '#ffe08a' : '#5d5560') + l(`M${q[0] - 3} ${q[1] + 8}L${q[0] + 33} ${q[1] + 30}`, '#a5744a', 6)))}
${T(5, many([90, 144, 226, 280], x => r(x - 6, 208, 42, 4, 1, '#fff') + l(`M${x - 4} 196H${x + 34}M${x - 4} 196V208M${x + 5} 196V208M${x + 15} 196V208M${x + 25} 196V208M${x + 34} 196V208`, '#fff', 2.5)))}
${r(180, 292, 40, 52, 3, done > 4 ? '#2f8f9b' : '#6f665f')}
${T(4, p('M166 292C168 272 232 272 234 292Z', '#e8503f') + p('M190 292C191 276 209 276 210 292Z', '#fff') + r(132, 244, 136, 25, 6, '#23566b') + '<text x="200" y="261" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" stroke="none" font-family="system-ui,sans-serif">Hotel Seestern</text>' + c(212, 318, 2.5, '#ffc94d'), r(176, 300, 48, 8, 1, '#a5744a', 'transform="rotate(-12 200 304)"') + r(176, 322, 48, 8, 1, '#a5744a', 'transform="rotate(10 200 326)"'))}
${T(6, e(74, 432, 66, 27, '#fff') + e(74, 432, 57, 21, '#4fc3dc') + l('M44 430q8 -6 16 0t16 0M70 440q8 -6 16 0t16 0', '#c9f3fa', 2.5) + c(98, 426, 9, '#ff7d6b') + c(98, 426, 4, '#4fc3dc'), e(74, 432, 66, 27, '#a89f92') + e(74, 432, 55, 20, '#7d8a76'))}
${T(7, lounge(30) + lounge(104) + l('M92 520V462', INK, 3) + p('M58 474C64 446 120 446 126 474Z', '#ffc94d') + p('M82 474C84 452 100 452 102 474Z', '#fff'))}
${T(8, r(290, 392, 84, 62, 3, '#fff6e6') + r(300, 404, 64, 26, 2, '#8fd3e8') + p('M282 392L292 370H372L382 392Z', '#ff9db0') + p('M312 392L316 370H332V392Z', '#fff') + p('M352 392L348 370H332', 'none') + `<g transform="translate(314 326) scale(.56)">${C.CHAINS.eis.items[2][1]}</g>` + r(286, 430, 92, 6, 1, '#e5b985'))}
${T(9, many([[218, 478], [270, 490], [322, 478]], q => l(`M${q[0] + 6} ${q[1] + 24}L${q[0]} ${q[1] + 40}M${q[0] + 32} ${q[1] + 24}L${q[0] + 38} ${q[1] + 40}`, '#a96b3c', 3) + r(q[0], q[1], 38, 28, 2, '#ffc94d') + sea(q[0] + 4, q[1] + 4, 30, 20)) + many([[60, 120, '#ff7d6b'], [86, 96, '#ffc94d'], [322, 118, '#5cc0c7'], [296, 92, '#ff9db0'], [350, 88, '#b99cf0']], q => l(`M${q[0]} ${q[1] + 14}q6 14 0 30`, INK, 1.5) + e(q[0], q[1], 11, 14, q[2])))}
</g><rect x="-300" y="-500" width="1000" height="1700" fill="url(#warm)"/></svg>`;
}
const scene1 = C.scene;
C.scene = (done, fresh, vb, ch) => ch ? paint(hotel(done - C.CH1, fresh - C.CH1, vb), 'l') : scene1(done, fresh, vb);

C.EVENTS = [
  { c: 'kaffee', n: 'Kaffeewoche', d: 'Die ganze Bucht ist im Kaffeerausch.' },
  { c: 'backen', n: 'Backwettbewerb', d: 'Wer hat das beste Gebäck am Hafen?' },
  { c: 'garten', n: 'Blumenfest', d: 'Alles blüht, und alle wollen Sträuße.' },
  { c: 'meer', n: 'Strandfest', d: 'Schätze suchen, bis die Sonne untergeht.' },
  { c: 'eis', n: 'Eiszeit', d: 'Hitzewelle! Nur Eis kann jetzt helfen.' },
  { c: 'kunst', n: 'Kunstwoche', d: 'Holm stellt neue Möwenbilder aus.' }
];
C.STEPS = [[25, { en: 20 }], [70, { co: 30 }], [140, { gem: 5 }], [240, { en: 50 }], [380, { co: 90 }], [560, { gem: 12 }], [800, { en: 100, gem: 20 }]];
C.WEEK = [{ en: 30 }, { co: 30 }, { gem: 5 }, { en: 50 }, { co: 60 }, { gem: 8 }, { en: 80, gem: 12 }];
// Tages-Event: jeden Tag 10 davon. k = was zaehlt, n = Ziel, l = ab Stufe, c = 'A'/'B' (zwei ausgeloste Warenarten), x = genau diese Ware
C.JOBS = [
  { k: 'free', n: 1, t: 'Hol dir das Gratis-Angebot im Juwelenladen', r: { co: 20 } },
  { k: 'tap', n: 30, t: 'Hole 30 neue Waren', r: { en: 10 } },
  { k: 'tap', n: 80, t: 'Hole 80 neue Waren', r: { gem: 2 } },
  { k: 'merge', n: 20, t: 'Kombiniere 20-mal', r: { en: 10 } },
  { k: 'merge', n: 50, t: 'Kombiniere 50-mal', r: { gem: 2 } },
  { k: 'merge', n: 10, c: 'A', t: 'Kombiniere 10-mal Waren aus: #', r: { en: 10 } },
  { k: 'merge', n: 10, c: 'B', t: 'Kombiniere 10-mal Waren aus: #', r: { co: 20 } },
  { k: 'make', n: 2, l: 4, x: true, c: 'A', t: 'Stelle 2-mal her: #', r: { co: 25 } },
  { k: 'make', n: 1, l: 5, x: true, c: 'B', t: 'Stelle her: #', r: { en: 15 } },
  { k: 'make', n: 3, l: 5, t: 'Stelle 3 Waren ab Stufe 5 her', r: { gem: 2 } },
  { k: 'make', n: 1, l: 6, t: 'Stelle eine Ware ab Stufe 6 her', r: { gem: 3 } },
  { k: 'serve', n: 3, t: 'Bediene 3 Gäste', r: { en: 10 } },
  { k: 'serve', n: 6, t: 'Bediene 6 Gäste', r: { co: 30 } },
  { k: 'earn', n: 80, t: 'Verdiene # Münzen mit Bestellungen', r: { en: 15 } },
  { k: 'tok', n: 40, t: 'Sammle 40 #', r: { en: 10 } },
  { k: 'sell', n: 3, t: 'Verkaufe 3 Waren', r: { co: 15 } },
  { k: 'crate', n: 2, t: 'Öffne 2 alte Kisten', r: { gem: 2 } }
];
})();
