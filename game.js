/* Moewenbucht - Spiellogik. Laeuft offline, ohne externe Bibliotheken. */
(function () {
'use strict';
const { CHAINS, PEOPLE, INTRO, TASKS, CHAPTERS, EVENTS, STEPS, WEEK, JOBS, face, scene, item, gen, crate } = window.CONTENT;
const $ = id => document.getElementById(id);
// Euro-Angebote und VIP zeigen? Erst auf true stellen, wenn eine echte Bezahlung (window.Kasse) eingebaut ist
const KAUF = false;
document.body.classList.toggle('ohne', !KAUF);
const COLS = 6, ROWS = 8, MID = 27, MAXE = 100, REGEN = 60000, KEY = 'moewenbucht1';
const rnd = n => Math.random() * n | 0;
const I = {
  lock: '<i><svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="#4b3350" stroke-width="3"/><rect x="4" y="10.500" width="16" height="11.500" rx="3" fill="#ffc94d" stroke="#4b3350" stroke-width="1.8"/><circle cx="12" cy="16" r="2" fill="#4b3350"/></svg></i>',
  en: '<i><svg viewBox="0 0 24 24"><path d="M14 2L4 14h7l-2 8 11-13h-7z" fill="#ffb400" stroke="#4b3350" stroke-width="1.8" stroke-linejoin="round"/></svg></i>',
  co: '<i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffc94d" stroke="#4b3350" stroke-width="1.8"/><path d="M12 7v10" stroke="#a8740c" stroke-width="3" stroke-linecap="round"/></svg></i>',
  st: '<i><svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.400 4.700 1.700 7.200L12 17.600 5.700 21.500l1.700-7.200L2 9.600 9 9z" fill="#ff7a5c" stroke="#4b3350" stroke-width="1.800" stroke-linejoin="round"/></svg></i>',
  joker: '<i><svg viewBox="0 0 24 24"><path d="M3 21L12 12" stroke="#4b3350" stroke-width="5" stroke-linecap="round"/><path d="M3 21L12 12" stroke="#c98a55" stroke-width="2.4" stroke-linecap="round"/><path d="M15 2l2 5 5 .5-4 3.500 1.200 5.500L15 13.500 10.500 16.500l1.200-5.500-4-3.500 5-.5z" fill="#ff7ac0" stroke="#4b3350" stroke-width="1.6" stroke-linejoin="round"/></svg></i>',
  day: '<i><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="18" rx="3" fill="#fff6e2" stroke="#4b3350" stroke-width="1.8"/><rect x="8" y="2" width="8" height="5" rx="2" fill="#ff7a5c" stroke="#4b3350" stroke-width="1.6"/><path d="M8 14l3 3 5-6" fill="none" stroke="#3f9f3c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i>',
  hammer: '<i><svg viewBox="0 0 24 24"><path d="M5 21L13 10" stroke="#4b3350" stroke-width="5.4" stroke-linecap="round"/><path d="M5 21L13 10" stroke="#d99a5b" stroke-width="2.600" stroke-linecap="round"/><path d="M8 5l4-3 10 7-3 5-4-3-3-1z" fill="#9fb4c8" stroke="#4b3350" stroke-width="1.6" stroke-linejoin="round"/></svg></i>',
  gem: '<i><svg viewBox="0 0 24 24"><path d="M6 4h12l4 6-10 11L2 10z" fill="#b48cff" stroke="#4b3350" stroke-width="1.8" stroke-linejoin="round"/><path d="M2 10h20M9 10l3 10 3-10" fill="none" stroke="#4b3350" stroke-width="1.4"/></svg></i>'
};

/* ---------- Spielstand ---------- */
let S = null, quiet = false;
function fresh() {
  const b = Array(COLS * ROWS).fill(null), at = (x, y) => y * COLS + x;
  b[MID] = { g: 'kaffee' }; b[at(1, 2)] = { c: 'kaffee', l: 1 }; b[at(3, 2)] = { c: 'kaffee', l: 1 };
  return { b, en: MAXE, ts: Date.now(), co: 0, xp: 0, lv: 1, done: 0, served: 0, gens: ['kaffee'], wait: [], intro: false, sound: true, day: '', gem: 10, bag: [], slots: 4, album: {}, cal: 0, daily: null, ev: null, shop: null, packs: null, mon: null, cards: null, medals: [], joker: 0, hammer: 0, ch: 0, mult: 1, asked: { n: 0 }, tips: {}, grp: 1, up: 1, hi: 4, lo: 2, m10: 3,
    orders: [{ w: 'fiete', i: [['kaffee', 2]], co: 10 }] };
}
// Kisten mit versteckten Waren gibt es zurzeit nicht. Aus alten Spielstaenden verschwinden sie, Kistenoeffner werden zu Energie
function noCrates(d) {
  d.b = d.b.map(q => q && q.x ? null : q); d.wait = (d.wait || []).filter(q => !(q && q.x));
  if (d.hammer) { d.en += d.hammer * 10; d.hammer = 0; }
  if (d.daily && d.daily.j) d.daily.j.forEach(q => { if (q.k === 'crate' && q.n < q.g) Object.assign(q, { k: 'serve', n: 0, g: 4, t: 'Bediene 4 Gäste' }); });
}
// Alte Spielstaende hatten 7 mal 9 Felder. Maschinen und Waren bleiben, ueberzaehlige Kisten fallen weg,
// und wenn es eng wird, werden gleiche Waren zusammengelegt
function shrink(d) {
  try { localStorage.setItem(KEY + '-alt4', localStorage.getItem(KEY)); } catch (e) { /* kein Platz fuer die Sicherung */ }
  const all = d.b.map((q, i) => q && { q, x: i % 7, y: i / 7 | 0 }).filter(Boolean), N = COLS * ROWS, far = e => Math.max(Math.abs(e.x - 3) / 3, Math.abs(e.y - 4) / 4);
  const gens = all.filter(e => e.q.g), want = new Set((d.orders || []).flatMap(o => o.i.map(q => q.join())));
  let goods = all.filter(e => !e.q.g && !e.q.x).sort((a, b) => b.q.l - a.q.l);
  for (let l = 1; l < 8; l++) for (let i = 0; i < goods.length && gens.length + goods.length > N - 6; i++) {
    const a = goods[i].q; if (a.l !== l || want.has(a.c + ',' + l)) continue;
    const j = goods.findIndex((e, k) => k > i && e.q.c === a.c && e.q.l === l); if (j < 0) continue;
    goods[i] = { ...goods[i], q: { c: a.c, l: l + 1 } }; goods.splice(j, 1);
  }
  const free = Math.max(6, Math.min(15, Math.round((63 - all.length) * 0.76)));
  const boxes = all.filter(e => e.q.x).sort((a, b) => far(b) - far(a)).slice(0, Math.max(0, N - free - gens.length - goods.length));
  const b = Array(N).fill(null), rest = [];
  for (const e of [...gens, ...goods, ...boxes]) {
    const x = e.x > 3 ? e.x - 1 : e.x, y = e.y > 4 ? e.y - 1 : e.y; let best = -1, bd = 99;
    for (let i = 0; i < N; i++) if (!b[i]) { const r = Math.hypot(i % COLS - x, (i / COLS | 0) - y); if (r < bd) { bd = r; best = i; } }
    if (best < 0) rest.push(e.q); else b[best] = e.q;
  }
  d.b = b; d.wait = [...(d.wait || []), ...rest];
}
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && d.b && d.b.length === 63) shrink(d);
    if (d && d.b && d.b.length === COLS * ROWS) { if (d.ch === undefined && d.intro2) d.ch = 1; if (!d.m10) d.m10 = 0; noCrates(d); return Object.assign(fresh(), d); }
  } catch (e) { /* neu beginnen */ }
  return fresh();
}
function store() { if (!quiet) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* kein Speicher */ } }

/* ---------- Ton ---------- */
let ac = null;
// iPhone: Ton geht erst beim Loslassen des Fingers an, und 'playback' spielt auch bei Stummschaltung.
// Haengt der Ton (zum Beispiel nach einem Anruf), wird er bei der naechsten Beruehrung neu aufgebaut
let wakeT = 0, out = null;
let tonT = 0; // Ton nach 5 Sekunden Stille abschalten, die naechste Beruehrung oder der naechste Klang weckt ihn
function tonAus() { clearTimeout(tonT); tonT = setTimeout(() => { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); }, 5000); }
function wake(on) {
  tonAus();
  try { if (navigator.audioSession) navigator.audioSession.type = on ? 'playback' : 'auto'; } catch (e) { /* aeltere iPhones */ }
  if (!ac || ac.state === 'running' || document.hidden) return;
  const x = ac; x.resume().catch(() => {}); clearTimeout(wakeT);
  wakeT = setTimeout(() => { if (ac === x && x.state !== 'running' && !document.hidden) { ac = null; x.close().catch(() => {}); } }, 700);
}
function speaker() { // etwas lauter, ohne zu uebersteuern
  const g = ac.createGain(), k = ac.createDynamicsCompressor(); g.gain.value = 2.2; g.connect(k); k.connect(ac.destination); out = g;
}
function audio() {
  const A = window.AudioContext || window.webkitAudioContext;
  if (!ac && A) { ac = new A(); speaker(); }
  wake(S && S.sound);
}
for (const t of ['touchend', 'click', 'keydown']) document.addEventListener(t, audio, true);
function snd(...notes) {
  if (quiet || !S.sound || !ac) return;
  tonAus(); const x = ac, at = Date.now();
  if (x.state === 'running') play(notes); else x.resume().then(() => { if (x === ac && Date.now() - at < 500) play(notes); }).catch(() => {});
}
function play(notes) {
  notes.forEach((f, i) => {
    const t = ac.currentTime + i * 0.08, o = ac.createOscillator(), g = ac.createGain();
    o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.22);
  });
}
function buzz(ms) {
  if (quiet) return;
  const h = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.haptic;
  if (h) h.postMessage(ms); else if (navigator.vibrate && ac) navigator.vibrate(ms);
}

/* ---------- Regeln ---------- */
const xpNeed = () => 20 + S.lv * 15;
const count = (c, l) => S.b.reduce((n, q) => n + (q && !q.x && !q.g && q.c === c && q.l === l ? 1 : 0), 0);
function ready(o) {
  const need = {};
  o.i.forEach(q => { const k = q.join(); need[k] = (need[k] || 0) + 1; });
  return Object.keys(need).every(k => { const [c, l] = k.split(','); return count(c, +l) >= need[k]; });
}
function chapter() { let k = 0; CHAPTERS.forEach((q, i) => { if (S.done >= q.start) k = i; }); return k; }
// Wuensche der Gaeste steigen langsam mit dem Bau: [ab so vielen Bauten, Stufe]
const TOP = [[0, 2], [1, 3], [9, 4], [17, 5], [29, 6], [44, 7], [64, 8]], LOW = [[0, 1], [5, 2], [17, 3], [44, 4], [84, 5]];
// Leichte Wuensche zahlen am Anfang etwas mehr, damit das Bauen nicht zaeh wird: Grundbetrag und Faktor
const BASE = [[0, 8], [29, 6], [44, 4]], PAY = [[0, 0.9], [5, 1.02], [10, 1.14], [29, 1.08], [44, 0.9]]; // kleine Preise, dafuer auch wenige Muenzen
const stage = T => T.reduce((v, q) => S.done >= q[0] ? q[1] : v, 1);
// Jede Ware wird nur von einem Gast gewuenscht, moeglichst auch jede Maschine nur einmal. null = nichts Neues mehr frei
// Bunt gemischt: 1 Ware, 2 gleiche oder 2 verschiedene. more = so viele Gaeste sollen nach diesem noch kommen
function newOrder(more) {
  const top = stage(TOP), low = stage(LOW), taken = new Set(), chains = new Set();
  S.orders.forEach(o => o.i.forEach(q => { taken.add(q.join()); chains.add(q[0]); }));
  const busy = S.orders.map(o => o.w), people = Object.keys(PEOPLE).filter(k => S.done >= (PEOPLE[k].from || 0) && !busy.includes(k));
  const items = [], min = S.done >= 5 ? 2 : 1, kind = Math.random();
  const list = (gens, i) => { const L = []; gens.forEach(c => { for (let l = Math.max(min, low - i); l <= Math.max(min, top - i); l++) if (!taken.has(c + ',' + l)) L.push([c, l]); }); return L; };
  for (let i = 0; i < 2; i++) {
    if (i) {
      if (kind < 0.4) break; // nur 1 Ware
      const a = items[0], twin = a[1] < 4 || a[1] < top; // die schwerste Ware nie doppelt
      if (twin && (kind < 0.7 || list(S.gens, 0).length <= more)) { items.push(a.slice()); break; }
      if (list(S.gens, 0).length <= more) break;
    }
    // Alle Maschinen kommen reihum dran: gewuenscht wird, was laenger nicht dran war
    let L = list(S.gens, i); if (!L.length) L = list(S.gens, 0); const other = L.filter(q => !chains.has(q[0])); if (other.length) L = other;
    if (!L.length) break;
    const cs = [...new Set(L.map(q => q[0]))].sort((a, b) => (S.asked[a] || 0) - (S.asked[b] || 0)), c = cs[rnd(Math.ceil(cs.length / 2))];
    L = L.filter(q => q[0] === c); const q = L[rnd(L.length)];
    S.asked[c] = ++S.asked.n; items.push(q); taken.add(q.join()); chains.add(c);
  }
  if (!items.length || !people.length) return null;
  return { w: people[rnd(people.length)], i: items, co: Math.round((stage(BASE) * items.length + items.reduce((s, q) => s + Math.pow(2, q[1] - 1) * 0.9, 0)) * stage(PAY) * (1 + Math.max(0, chapter() - 1) * 0.3)) };
}
function tick() {
  const now = Date.now();
  if (S.en >= MAXE || S.ts > now) S.ts = now;
  else { const n = Math.floor((now - S.ts) / REGEN); if (n > 0) { S.en = Math.min(MAXE, S.en + n); S.ts += n * REGEN; } }
}
function useEnergy(n) { tick(); if (S.en < n) return false; if (S.en >= MAXE) S.ts = Date.now(); S.en -= n; return true; }
function freeNear(i) {
  let best = -1, bd = 1e9;
  S.b.forEach((q, j) => { if (!q) { const d = Math.hypot(i % COLS - j % COLS, (i / COLS | 0) - (j / COLS | 0)); if (d < bd) { bd = d; best = j; } } });
  return best;
}
function placeWaiting() { while (S.wait.length) { const j = freeNear(MID); if (j < 0) return; const w = S.wait.shift(); S.b[j] = w.c ? w : { g: w }; popped.add(j); } }
// Bessere Maschinen nach Baufortschritt: x2 ab Level 6, x4 ab Level 30, x8 ab Level 60 (Marktkiste), x16 ab Level 106 (Wintersack)
const FREE = [[0, 1], [5, 2], [29, 4], [59, 8], [105, 16]];
const cap = () => stage(FREE), mult = () => Math.min(S.mult, cap()), nextFree = () => FREE.find(q => q[0] > S.done);
function produce(i) {
  // x2 kostet 2 Energie und bringt gleich Stufe 2, x4 kostet 4 und bringt Stufe 3: so viel wie 2 oder 4 einzelne Waren.
  // Reicht die Energie nicht, gilt die naechstkleinere Einstellung. Die gesparten Schritte zaehlen fuer die Tagesaufgaben
  const g = S.b[i].g, j = freeNear(i); let m = mult();
  if (j < 0) { toast('Die Theke ist voll. Kombiniere oder verkaufe etwas.'); return false; }
  tick(); while (m > 1 && S.en < m) m /= 2;
  if (!useEnergy(m)) { noEnergy(); return false; }
  const l = Math.log2(m) + (!tutOn() && Math.random() < 0.25 ? 2 : 1);
  S.b[j] = { c: g, l }; flyFrom[j] = i; snd(380 + l * 60); note('tap', m);
  if (m > 1) {
    note('merge', m - 1, g); for (let k = 2, n = m / 2; n >= 1; k++, n /= 2) note('make', n, g, k);
    if (l > Math.log2(m) + 1) note('make', 1, g, l);
    if (m > 4) gain(m > 8 ? 4 : 1); // Event-Punkte, die das Kombinieren gebracht haette
  }
  changed(); return true;
}
function move(a, b) {
  const A = S.b[a], B = S.b[b];
  if (!A || A.x || a === b || (B && B.x)) return false;
  if (B && !A.g && !B.g && A.c === B.c && A.l === B.l) {
    if (A.l >= 8) { toast('Das ist schon die höchste Stufe.'); return false; }
    S.b[a] = null; S.b[b] = { c: A.c, l: A.l + 1 }; popped.add(b);
    const x = b % COLS;
    [[b - COLS, true], [b + COLS, true], [b - 1, x > 0], [b + 1, x < COLS - 1]].forEach(([n, ok]) => {
      const q = ok && S.b[n]; if (q && q.x) { S.b[n] = { c: q.c, l: q.l }; popped.add(n); note('crate', 1); }
    });
    snd(392 + A.l * 60, 523 + A.l * 80); buzz(10); sel = b; sparkle(b); note('merge', 1, A.c); note('make', 1, A.c, A.l + 1); if (A.l >= 3) { gain(A.l - 2); tokFx(b, A.l - 2); }
  } else { S.b[a] = B || null; S.b[b] = A; sel = b; }
  changed(); return true;
}
const price = q => Math.max(1, Math.floor(Math.pow(2, q.l - 1) * 0.3));
function sell() {
  const q = S.b[sel]; if (!q || q.g || q.x) return;
  S.co += price(q); S.b[sel] = null; sel = -1; snd(660, 880); note('sell', 1); changed();
}
function serve(k) {
  const o = S.orders[k]; if (!o || !ready(o)) return false;
  o.i.forEach(([c, l]) => { const j = S.b.findIndex(q => q && !q.x && !q.g && q.c === c && q.l === l); S.b[j] = null; if (sel === j) sel = -1; });
  coinFx(k); S.co += o.co; S.xp += Math.ceil(o.co * 0.625); S.served++; snd(523, 659, 784); buzz(20);
  news.push(`+${o.co} Münzen`); note('serve', 1); note('earn', o.co); eventPoints(o);
  while (S.xp >= xpNeed()) { S.xp -= xpNeed(); S.lv++; S.gem += 3; news.push('Bonus fürs Bedienen: +3 Juwelen'); }
  S.orders.splice(k, 1); if (!tutOn()) o.i.forEach(cardStep); news.length = 0; changed(); return true; // Belohnungen kommen ohne Text
}
// Aeltere Spielstaende: doppelte und zu schwere Wuensche gehen, ausser es liegt schon fast Passendes auf der Theke
function easeOrders() {
  const top = stage(TOP), seen = new Set(), near = ([c, l]) => l <= top || S.b.some(q => q && !q.x && !q.g && q.c === c && q.l >= l - 1);
  S.orders = S.orders.filter(o => { if (!o.i.every(near) || o.i.some(q => seen.has(q.join()))) return false; o.i.forEach(q => seen.add(q.join())); return true; });
}
// Einmalig: Maschinen, die nach der neuen Einteilung noch nicht dran sind, gehen zurueck. Ihre Waren werden in Muenzen ausgezahlt
function easeGens() {
  if (S.m10 === 3) return; S.m10 = 3;
  const due = ['kaffee', 'backen', ...TASKS.slice(0, S.done).map(t => t.unlock).filter(Boolean)], gone = c => !due.includes(c), old = S.gens.filter(gone);
  due.forEach(c => { if (!S.gens.includes(c)) { S.gens.push(c); S.wait.push(c); } });
  if (!old.length) return;
  try { localStorage.setItem(KEY + '-alt3', localStorage.getItem(KEY)); } catch (e) { /* kein Platz fuer die Sicherung */ }
  let co = 0; const pay = q => { co += Math.round(Math.pow(2, q.l - 1) * 1.3); return null; };
  S.b = S.b.map(q => !q ? q : q.g ? (gone(q.g) ? null : q) : gone(q.c) ? (q.x ? { x: 1, c: 'kaffee', l: q.l } : pay(q)) : q);
  S.bag = S.bag.filter(q => !gone(q.c) || pay(q)); S.wait = S.wait.filter(w => !gone(w.c || w) || (w.c && pay(w))); S.gens = S.gens.filter(c => !gone(c)); S.co += co;
  S.orders = S.orders.filter(o => !o.i.some(q => gone(q[0])));
  if (S.ev && gone(S.ev.c)) S.ev.c = 'kaffee';
  if (S.shop && S.shop.o) S.shop.o.forEach(q => { if (q.it && gone(q.it[0])) q.it[0] = 'kaffee'; });
  if (S.daily && S.daily.j) S.daily.j.forEach(q => { if (!q.c || !gone(q.c)) return; const a = CHAINS[q.c], b = CHAINS.backen; q.t = q.x ? q.t.replace(a.items[q.l - 1][0], b.items[q.l - 1][0]) : q.t.replace(a.gen, b.gen); q.c = 'backen'; });
  news.push('Neue Maschinen kommen jetzt ab Level 20.' + (co ? ` +${co} Münzen für deine Waren.` : ''));
}
// Alle Gaeste stehen rechts. Fertige gehen ganz an den rechten Rand, und die Reihe springt dorthin
function readyFirst() {
  const old = S.orders, ok = old.filter(ready); S.orders = [...old.filter(o => !ok.includes(o)), ...ok];
  if (ok.some(o => !was.has(o))) { jump = true; rowX = 9999; } was = new Set(ok);
}
let was = new Set(), jump = false;
// Die Gruppen wachsen und schrumpfen sanft: 2, 3, 4, 5, 4, 3, 2 ... mit wechselndem Hoch und Tief, nie im Sprung
function nextSize() {
  if (S.up > 0 && S.grp >= S.hi) { S.up = -1; S.lo = rnd(3) ? 2 : 1; } else if (S.up < 0 && S.grp <= S.lo) { S.up = 1; S.hi = 4 + rnd(2); }
  else if (S.grp > 2 && rnd(5) === 0) return S.grp;
  return Math.max(1, Math.min(5, S.grp + S.up));
}
// Gaeste kommen in Gruppen von 1 bis 5. Erst wenn alle bedient sind, kommt die naechste Gruppe
function fillOrders() {
  if (S.orders.length) return;
  if (tutOn() && S.served === 1) { S.orders = [{ w: 'gast2', i: [['kaffee', 2]], co: 10 }]; return; } // zweiter Gast der Anleitung
  const n = nextSize();
  while (S.orders.length < n) { const o = newOrder(n - S.orders.length - 1); if (!o) break; S.orders.push(o); }
  S.grp = S.orders.length; if (S.grp < n) S.up = -1; // so viele verschiedene Waren gibt es noch nicht
  rowX = 0; $('brow').scrollLeft = 0;
}
function build() {
  const t = TASKS[S.done]; if (!t || S.co < t.cost) return false;
  S.co -= t.cost; S.done++; S.en += S.done < 10 ? 2 : S.done < 30 ? 10 : 20; // immer weniger, als der Bau gekostet hat
  const neu = t.unlock && !S.gens.includes(t.unlock) ? t.unlock : '';
  if (S.done && FREE.some(q => q[0] === S.done)) S.neu = 'mul', news.push(`Neu auf der Theke: ×${cap()}`);
  if (neu) { S.gens.push(neu); S.wait.push(neu); S.neu = neu; }
  snd(392, 523, 659, 784, 1047); buzz(40); confetti(); changed(); drawBay(S.done - 1);
  tutWait = tutOn() && !quiet; tutDraw();
  if (!quiet) setTimeout(() => talk(t.d, () => {
    tutWait = false; tutDraw();
    if (neu) { box('Neue Maschine!', `Du bekommst: <b>${CHAINS[neu].gen}</b>`, [['board', 'Abholen'], ['close', 'Später']]); $('modal').querySelector('p').insertAdjacentHTML('beforebegin', `<div class="neu">${gen(neu)}</div>`); }
    else if (chapter() > S.ch) nextChapter();
    else if (S.done === TASKS.length) box('Alle 200 Level geschafft!', 'Die Möwenbucht strahlt vom Hafen bis zu den Sternen. Bestellungen, Tagesaufgaben und Wochen-Events gehen immer weiter.', [['close', 'Schön!']]);
  }), 1300);
  return true;
}
function changed() {
  menu = false;
  fillOrders(); readyFirst(); placeWaiting(); discover(); store();
  if (news.length) { toast(news.join('\n')); news.length = 0; }
  if (!quiet) { drawAll(); if (jump && view === 'board') { jump = false; const b = $('brow'); b.scrollLeft = 9999; rowX = b.scrollLeft; hint(); tutDraw(); } }
}

/* ---------- Anzeige ---------- */
let view = 'bay', sel = -1, cell = 50, cw = 50, idle = 0;
const popped = new Set(), flyFrom = {}, els = {};
// Akku schonen: die Leiste nur anfassen, wenn sich wirklich etwas aendert
function setz(id, h) { const e = $(id); if (e.leiste !== h) { e.leiste = h; e.innerHTML = h; } }
function drawTop() {
  tick();
  // Stern oben links: Level des Spiels, gefuellt nach Muenzen fuer den naechsten Bau
  const nt = TASKS[S.done], level = Math.min(S.done + 1, TASKS.length);
  const stand = level + '|' + S.co; if ($('lv').stand !== stand) { $('lv').stand = stand; setz('lv', `${I.st}${level}`); $('lv').setAttribute('aria-label', `Level ${level} von ${TASKS.length}`); $('lv').style.setProperty('--p', (nt ? Math.min(1, S.co / nt.cost) : 1) * 100 + '%'); }
  const left = Math.max(0, Math.ceil((REGEN - (Date.now() - S.ts)) / 1000));
  setz('en', `${I.en}${S.en}${S.en < MAXE ? `<small>${left >= 60 ? '1:00' : '0:' + String(left).padStart(2, '0')}</small>` : ''}`);
  setz('co', `${I.co}${S.co}`); setz('ge', `${I.gem}${S.gem}`);
}
// Das Spiel hat feste Masse wie auf einem langen Handy (mindestens 412 x 850) und wird als Ganzes auf den Bildschirm skaliert
let Z = 1, WW = 412, HH = 850;
function fit() {
  if (!innerWidth || !innerHeight) return;
  Z = Math.min(innerWidth / 412, innerHeight / 850); WW = innerWidth / Z; HH = innerHeight / Z;
  const s = document.body.style, r = document.documentElement.style;
  s.width = WW + 'px'; s.height = HH + 'px'; s.transform = `scale(${Z})`;
  r.setProperty('--z', Z); r.setProperty('--vh', HH / 100 + 'px'); r.setProperty('--app', WW > 560 ? '440px' : '560px');
}
fit();
// Lage eines Elements in Spiel-Massen (ohne Skalierung)
const area = el => { const r = el.getBoundingClientRect(); return { left: r.left / Z, top: r.top / Z, width: r.width / Z, height: r.height / Z }; };
function layout() {
  const v = $('board-view'); if (v.hidden) return;
  const h = v.clientHeight - parseFloat(getComputedStyle(v).paddingTop) - $('brow').offsetHeight - 31;
  cell = cw = Math.floor(Math.min((Math.min(v.clientWidth, 440) - 11) / COLS, h / ROWS));
  const g = $('grid'); g.style.width = cw * COLS + 'px'; g.style.height = cell * ROWS + 'px';
  let s = ''; for (let i = 0; i < COLS * ROWS; i++) s += `<div class="cell" style="width:${cw}px;height:${cell}px;left:${i % COLS * cw}px;top:${(i / COLS | 0) * cell}px"><u></u></div>`;
  g.innerHTML = s; for (const k in els) delete els[k];
  $('brow').scrollLeft = rowX; hint();
  drawBoard(); drawInfo();
}
// Reihe mit Events und Kunden: mit dem Finger oder der Maus seitlich schieben. Der Pfeil zeigt, dass rechts ein Kunde bedient werden kann
let rowX = 0, R = null, slid = false;
function hint() {
  const b = $('brow'), end = b.scrollLeft + b.clientWidth;
  $('more').hidden = view !== 'board' || ![...$('orders').children].some(o => o.classList.contains('ready') && o.offsetLeft + o.offsetWidth * 0.6 > end);
}
{
  const b = $('brow');
  b.addEventListener('scroll', () => { if (view === 'board' && b.clientWidth) { rowX = b.scrollLeft; hint(); } }, { passive: true });
  b.addEventListener('wheel', e => { if (!e.deltaX) { b.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  b.addEventListener('pointerdown', e => { slid = false; if (e.pointerType === 'mouse') R = { x: e.clientX, s: b.scrollLeft }; });
  addEventListener('pointermove', e => {
    if (!R) return; if (!(e.buttons & 1)) { R = null; return; }
    if (!slid && Math.abs(e.clientX - R.x) < 7) return;
    slid = true; b.scrollLeft = R.s - (e.clientX - R.x) / Z;
  });
  addEventListener('pointerup', () => { R = null; });
  b.addEventListener('dragstart', e => e.preventDefault());
  b.addEventListener('click', e => { if (slid) { slid = false; e.stopPropagation(); } }, true);
}
const pos = i => `translate(${i % COLS * cw}px,${(i / COLS | 0) * cell}px)`;
function drawBoard() {
  if (view !== 'board') { popped.clear(); return; }
  const wanted = new Set(); S.orders.forEach(o => o.i.forEach(q => wanted.add(q.join())));
  S.b.forEach((q, i) => {
    let el = els[i];
    if (!q) { if (el) { el.remove(); delete els[i]; } return; }
    const key = q.x ? 'x' : q.g ? 'g' + q.g : q.c + q.l;
    if (!el) { el = els[i] = document.createElement('div'); $('grid').appendChild(el); el.style.width = cw + 'px'; el.style.height = cell + 'px'; }
    if (el.dataset.k !== key) { el.dataset.k = key; el.innerHTML = q.x ? crate : q.g ? gen(q.g) : item(q.c, q.l); }
    el.className = 'it' + (q.g ? ' gen' : '') + (!q.x && !q.g && wanted.has(q.c + ',' + q.l) ? ' wanted' : '') + (sel === i ? ' sel' : '') + (popped.has(i) ? ' pop' : '');
    el.style.transition = 'none'; el.style.transform = pos(i);
    if (flyFrom[i] !== undefined) {
      el.style.transform = pos(flyFrom[i]); el.getBoundingClientRect();
      el.style.transition = 'transform .22s ease-out'; el.style.transform = pos(i); delete flyFrom[i];
    }
  });
  popped.clear();
}
// Jedes Event und jedes Angebot hat ein eigenes Feld mit Resttagen und ein eigenes Fenster
const GIFT = { t: '<i><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2" fill="#ff7a6b" stroke="#4b3350" stroke-width="1.7"/><rect x="3" y="7" width="18" height="5" rx="1.8" fill="#ff7a6b" stroke="#4b3350" stroke-width="1.7"/><path d="M12 7v14" stroke="#fff2a8" stroke-width="3"/><path d="M12 7C9 1 4 4 7 7zM12 7c3-6 8-3 5 0z" fill="#ffd45a" stroke="#4b3350" stroke-width="1.5" stroke-linejoin="round"/></svg></i>', k: '<i><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2" fill="#5cb8e0" stroke="#4b3350" stroke-width="1.7"/><rect x="3" y="7" width="18" height="5" rx="1.8" fill="#5cb8e0" stroke="#4b3350" stroke-width="1.7"/><path d="M12 7v14" stroke="#fff2a8" stroke-width="3"/><path d="M12 7C9 1 4 4 7 7zM12 7c3-6 8-3 5 0z" fill="#ffd45a" stroke="#4b3350" stroke-width="1.5" stroke-linejoin="round"/></svg></i>' };
const SIDES = KAUF ? { tl: ['day', 'week', 'k', 'w', 'vip'], bl: ['day', 'week', 'month', 'shop', 'cards'], br: ['t', 'k', 'w', 'vip'] }
  : { tl: ['day', 'week'], bl: ['day', 'week', 'month'], br: ['shop', 'cards'] };
const weekDays = () => 7 - (new Date().getDay() + 6) % 7;
function drawTiles(...ids) {
  if (!S.cards || !S.packs || !S.packs.w || !S.mon || !S.ev || !S.daily || !S.daily.j[0].g) return;
  const T = packTimes(), P = S.packs, n = dayDone(), d = weekDays();
  const left = k => timeLeft(T[k].end).replace('Noch ', '').replace(/Stunden?/, 'Std.').replace(/Minuten?/, 'Min.'), pack = k => P[k].got ? 'Gekauft' : left(k);
  const F = {
    day: [I.day, n >= 10 ? 'Fertig' : n + '/10', 'Tages-Event'], week: [`<i>${gen(S.ev.c)}</i>`, d === 1 ? '1 Tag' : d + ' Tage', 'Wochen-Event'], month: [tokI(), left('p'), 'Monats-Event'],
    t: [GIFT.t, pack('t'), 'Tagesangebot'], k: [GIFT.k, pack('k'), 'Kurzangebot'], w: [`<i>${item('meer', 8)}</i>`, pack('w'), 'Wochenangebot'],
    vip: [`<i>${item('pirat', 8)}</i>`, P.p.got && P.v.got ? 'Gekauft' : left('p'), 'VIP-Angebote', 'gold'], shop: [I.gem, left('t'), 'Juwelenladen', freebie() ? 'dot' : ''],
    cards: [CARDI, `${cardN()}/36`, 'Kartensammlung', cardDot() ? 'dot' : '']
  };
  ids.forEach(id => { $(id).innerHTML = SIDES[id].map(k => `<button class="${F[k][3] || ''}" data-act="ev-${k}" aria-label="${F[k][2]}, ${F[k][1]}">${F[k][0]}<small>${F[k][1]}</small></button>`).join(''); });
}
function drawOrders() {
  drawTiles('tl');
  $('orders').innerHTML = S.orders.map((o, k) => {
    const ok = ready(o), used = {};
    return `<button class="order ${ok ? 'ready' : ''}" data-act="serve-${k}" aria-label="Bestellung von ${PEOPLE[o.w].n}"><div class="who"><span>${face(o.w, ok ? 'froh' : '')}</span><div class="pay"><b>${I.co}${o.co}</b><b>${tokI()}${tokFor(o)}</b></div></div><div class="wants">${o.i.map(([c, l]) => {
      const key = c + l; used[key] = (used[key] || 0) + 1;
      return `<div class="want ${count(c, l) >= used[key] ? 'ok' : ''}"${ok ? '' : ` data-act="goods-${c}-${l}"`}>${item(c, l)}</div>`; }).join('')}</div><div class="go">${ok ? 'Servieren' : PEOPLE[o.w].n.replace(/^(Bürgermeister|Kapitän|Kapitänin|Bauer|Gärtner|Tierpfleger|Ritter|Oma|Tante|Frau|Herr) /, '')}</div></button>`;
  }).join('');
}
// Kleine Knoepfe neben der angetippten Ware (oder Kiste), sonst ist nichts zu sehen
let menu = false;
function drawInfo() {
  const q = S.b[sel], el = $('info'); let h = '';
  if (menu && q && q.x) h = S.hammer ? `<button class="tl" data-act="hammer">${I.hammer}Öffnen (${S.hammer})</button>` : '';
  else if (menu && q && !q.g) {
    const n = CHAINS[q.c].items[q.l - 1][0];
    h = `${S.joker && q.l < 8 ? `<button class="tl" data-act="joker" aria-label="Joker benutzen: ${n} eine Stufe höher">${I.joker}${S.joker}</button>` : ''}<button data-act="stash" aria-label="${n} lagern">Lagern</button>${S.bag.length ? `<button data-act="bag">Lager ${S.bag.length}/${S.slots}</button>` : ''}<button class="tl" data-act="sell" aria-label="${n} verkaufen für ${price(q)} Münzen">Verkaufen ${I.co}${price(q)}</button>`;
  }
  el.hidden = !h; if (!h) return;
  el.innerHTML = h;
  const v = $('board-view'), a = area($('grid')), o = area(v), w = el.offsetWidth, x = a.left - o.left + (sel % COLS + 0.5) * cw - w / 2, y = a.top - o.top + (sel / COLS | 0) * cell;
  el.style.left = Math.max(6, Math.min(v.clientWidth - w - 6, x)) + 'px';
  el.style.top = (sel < COLS ? y + cell + 6 : y - el.offsetHeight - 6) + 'px';
}
function drawTask() {
  const ch = chapter(), num = S.done - CHAPTERS[ch].start, all = CHAPTERS[ch].len;
  const t = TASKS[S.done], pr = `<div class="prog"><i style="width:${num / all * 100}%"></i></div>`;
  $('look').hidden = !ch; $('look').textContent = CHAPTERS[shownCh].n;
  $('task').innerHTML = t ? `<h2>${t.n}</h2>${pr}${S.co >= t.cost ? `<button class="btn" data-act="build" aria-label="Bauen für ${t.cost} Münzen">Bauen ${I.co}${t.cost}</button>` : `<button class="btn alt" data-act="board" aria-label="Noch ${t.cost - S.co} Münzen verdienen">Noch ${I.co}${t.cost - S.co}</button>`}`
    : `<h2>Die Bucht strahlt wieder</h2><p>Servierte Bestellungen: ${S.served}</p>${pr}<button class="btn" data-act="board">Zur Theke</button>`;
}
// Bildausschnitt so waehlen, dass die ganze Bucht ueber der Aufgabenkarte sichtbar ist
let look = -1, shownCh = 0;
function drawBay(freshIdx) {
  shownCh = look >= 0 ? look : chapter();
  if (freshIdx !== undefined) CHAPTERS.forEach((q, i) => { if (freshIdx >= q.start) shownCh = i; });
  drawTask();
  const el = $('scene'), w = el.clientWidth || 375, h = el.clientHeight || 700, card = $('task').offsetHeight + 12;
  const k = Math.max(400 / w, 610 / Math.max(120, h - card)), vw = w * k, vh = h * k;
  el.innerHTML = scene(S.done, freshIdx === undefined ? -1 : freshIdx, [200 - vw / 2, 610 + card * k - vh, vw, vh].map(n => n.toFixed(1)).join(' '), shownCh);
  if (window.CONTENT.bucht3d) window.CONTENT.bucht3d(el, freshIdx === undefined ? -1 : freshIdx, [S.done, shownCh, w, h, card].join());
}
function drawAll() {
  drawTop(); if (view === 'bay') drawSide();
  if (view === 'board') { drawOrders(); hint(); drawBoard(); drawInfo(); } else if (view === 'extra') drawExtra(); else drawTask();
  const t = TASKS[S.done];
  $('ge').classList.toggle('dot', freebie());
  $('mul').hidden = view !== 'board'; $('mul').className = mult() > 1 ? 'an' : cap() < 2 ? 'zu' : ''; $('mul').innerHTML = cap() < 2 ? `${I.lock}×2` : `${I.en}×${mult()}`; $('mul').setAttribute('aria-label', cap() < 2 ? `×2 gibt es ab Level ${FREE[1][0] + 1}` : `Energie pro Tippen: ${mult()}, die Ware kommt mit Stufe ${Math.log2(mult()) + 1}`);
  $('nBay').classList.toggle('dot', view !== 'bay' && ((!!t && S.co >= t.cost) || cardDot()));
  $('nBoard').classList.toggle('dot', view !== 'board' && S.orders.some(ready));
  tutDraw();
}
// Die Events haben kein eigenes Fenster: sie oeffnen sich ueber der Theke (oder Bucht) und fuehren dorthin zurueck
let from = 'board';
const freebie = () => !!S.shop && !S.shop.got.includes(0);
function go(v) {
  if (v === 'extra' && view !== 'extra') from = view;
  const tab = v === 'extra' ? from : v; view = v; sel = -1; menu = false; look = -1; $('extra-view').hidden = v !== 'extra'; $('bay-view').hidden = v !== 'bay'; $('board-view').hidden = v !== 'board';
  $('nBay').classList.toggle('on', tab === 'bay'); $('nBoard').classList.toggle('on', tab === 'board');
  if (v === 'bay') drawBay(); else if (v === 'board') { drawOrders(); layout(); }
  drawAll();
  if (v === 'bay' && tutOn() && !S.done && S.co >= TASKS[0].cost && !S.story) talk(INTRO, () => { S.story = 1; store(); tutDraw(); });
  if (v === 'board' && S.intro && S.neu && !lines && $('modal').hidden) { const n = S.neu; S.neu = ''; store(); guide(n === 'mul' ? 'mul' : 'neu', true, n); }
}
let toastT = 0;
function toast(s) { if (quiet) return; const t = $('toast'); t.style.whiteSpace = 'pre-line'; t.textContent = s; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1700 + (s.split('\n').length - 1) * 900); }
function box(h, txt, btns) {
  $('modal').innerHTML = `<div class="box"><h2>${h}</h2><p>${txt}</p>${btns.map((b, i) => `<button class="btn ${i ? 'alt' : ''}" data-act="${b[0]}">${b[1]}</button>`).join('')}</div>`; $('modal').hidden = false;
}
function noEnergy() { if (!quiet) box('Keine Energie mehr', 'Jede Minute kommt 1 Energie dazu, auch wenn das Spiel geschlossen ist. Beim Bauen und bei den Events bekommst du auch etwas.', [['close', 'Alles klar']]); }
let lines = null, li = 0, after = null;
function talk(d, cb) { lines = d; li = 0; after = cb; say(); tutDraw(); }
function say() {
  const [w, t] = lines[li];
  $('dlg').innerHTML = `<div class="say"><div class="pic">${face(w, mood(t))}</div><b>${PEOPLE[w].n}</b><div>${t}</div><em>${li + 1 < lines.length ? 'Tippen für weiter' : 'Tippen zum Schließen'}</em></div>`; $('dlg').hidden = false;
}
function sayNext() { if (!lines) return; audio(); snd(500); if (++li < lines.length) say(); else { $('dlg').hidden = true; lines = null; const f = after; after = null; if (f) f(); } }
$('dlg').addEventListener('click', sayNext);

/* ---------- Events, Aufgaben, Angebote, Lager, Waren ---------- */
const news = [], NAMES = { en: 'Energie', co: 'Münzen', gem: 'Juwelen', joker: 'Joker', hammer: 'Kistenöffner' };
function give(r) { for (const k in r) S[k] += r[k]; }
const words = r => Object.keys(r).map(k => `+${r[k]} ${NAMES[k]}`).join(', ');
const prize = r => Object.keys(r).map(k => `<span style="white-space:nowrap">${I[k]}${r[k]}</span>`).join(' ');
function monday() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); }
function refresh() { // neuer Tag, neue Woche
  refreshPacks(); refreshMonth(); refreshCards();
  const m = monday(), wk = Math.floor((Date.UTC(m.getFullYear(), m.getMonth(), m.getDate()) / 864e5 - 4) / 7);
  if (!S.ev || S.ev.wk !== wk) { const a = EVENTS.filter(x => S.gens.includes(x.c)); S.ev = { wk, c: a[wk % a.length].c, pts: 0, got: 0 }; }
  if (!S.daily || S.daily.day !== today() || !S.daily.j[0].g) S.daily = newDay();
  if (!S.shop || S.shop.day !== today()) {
    const c = S.gens[rnd(S.gens.length)], l = 4 + (S.done > 7 ? 1 : 0) + rnd(2);
    S.shop = { day: today(), got: [], o: [{ r: { en: 20 }, p: 0 }, { r: { en: 60 }, p: 8 }, { r: { co: 20 + S.done * 4 }, p: 10 }, { it: [c, l], p: l * 2 }] };
  }
}
/* ---------- Angebote fuer Euro ----------
   Echte Zahlung: Die App stellt window.Kasse.buy(produkt) bereit und ruft nach bestaetigter Zahlung window.onPaid(produkt) auf.
   Ohne window.Kasse laeuft ein beschrifteter Testkauf, bei dem nichts abgebucht wird. */
const PACKS = {
  t: { id: 'tagesangebot', p: '0,99 €', n: ['Energie-Frühstück', 'Juwelenbeutel', 'Handwerkerpaket', 'Kleine Stärkung'], r: [{ en: 100, gem: 10 }, { gem: 25 }, { co: 0.5, en: 60 }, { en: 60, gem: 15 }] },
  k: { id: 'kurzangebot', p: '2,99 €', n: ['Wochenstart-Paket', 'Wochenend-Paket'], r: [{ en: 250, gem: 40 }, { co: 1.5, en: 150, gem: 30 }] },
  w: { id: 'wochenangebot', p: '4,99 €', n: ['Große Schatzkiste', 'Baumeister-Kiste'], r: [{ en: 500, co: 1, gem: 80 }, { en: 300, co: 2.5, gem: 60 }] },
  p: { id: 'vip_pass', p: '9,99 €', n: ['VIP-Pass'], r: [{ gem: 30 }] },
  v: { id: 'vip_kiste', p: '14,99 €', n: ['VIP-Schatzkiste'], r: [{ en: 1600, co: 4, gem: 300, joker: 5 }] }
};
function packTimes() { // Kurzangebot: Montag bis Mittwoch, dann Donnerstag bis Sonntag
  const d = new Date(), m = monday(), wd = (d.getDay() + 6) % 7, day = n => new Date(m.getFullYear(), m.getMonth(), m.getDate() + n);
  const num = x => Math.round(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 864e5), week = Math.floor((num(m) - 4) / 7);
  return { t: { key: num(d), v: num(d), end: day(wd + 1) }, k: { key: week * 2 + (wd > 2 ? 1 : 0), v: wd > 2 ? 1 : 0, end: day(wd > 2 ? 7 : 3) }, w: { key: week, v: week, end: day(7) }, p: { key: monthKey(), v: 0, end: new Date(d.getFullYear(), d.getMonth() + 1, 1) }, v: { key: monthKey(), v: 0, end: new Date(d.getFullYear(), d.getMonth() + 1, 1) } };
}
function refreshPacks() {
  const T = packTimes(), cost = (TASKS[S.done] || TASKS[TASKS.length - 1]).cost; if (!S.packs) S.packs = {};
  for (const k in PACKS) if (!S.packs[k] || S.packs[k].key !== T[k].key || (k === 'v' && !S.packs[k].got && !S.packs[k].r.joker)) {
    const i = T[k].v % PACKS[k].r.length, r = Object.assign({}, PACKS[k].r[i]);
    if (r.co) r.co = Math.max(50, Math.round(r.co * cost / 10) * 10);
    S.packs[k] = { key: T[k].key, i, r, got: false };
  }
}
function timeLeft(end) {
  const min = Math.max(1, Math.ceil((end - Date.now()) / 60000));
  return min < 60 ? `Noch ${min} Minute${min > 1 ? 'n' : ''}` : min < 1440 ? `Noch ${Math.floor(min / 60)} Stunde${min >= 120 ? 'n' : ''}` : min < 2880 ? 'Noch 1 Tag' : `Noch ${Math.floor(min / 1440)} Tage`;
}
/* ---------- Monats-Event ---------- */
const monthKey = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
const MONTHS = [['Januar', 'Neujahrszauber', 'winter', 2, 'Schneebälle'], ['Februar', 'Monat der Herzen', 'backen', 6, 'Donuts'], ['März', 'Frühlingserwachen', 'garten', 2, 'Keimlinge'], ['April', 'Große Eiersuche', 'hof', 1, 'Ostereier'], ['Mai', 'Blütenfest', 'garten', 5, 'Margeriten'], ['Juni', 'Badespaß', 'pool', 4, 'Wasserbälle'], ['Juli', 'Strandmonat', 'meer', 3, 'Seesterne'], ['August', 'Eisfestival', 'eis', 3, 'Eistüten'], ['September', 'Obsternte', 'laden', 2, 'Äpfel'], ['Oktober', 'Goldener Herbst', 'laden', 4, 'Trauben'], ['November', 'Kakaozeit', 'winter', 4, 'Kakaotassen'], ['Dezember', 'Winterwunder', 'winter', 1, 'Schneeflocken']];
// Punkte, Belohnung fuer alle, zusaetzliche VIP-Belohnung
const MSTEPS = [[100, { co: 10 }, { en: 40 }], [300, { en: 20 }, { gem: 10 }], [600, { joker: 1 }, { joker: 1 }], [1000, { en: 20 }, { co: 200 }], [1500, { co: 80 }, { joker: 2 }], [2100, { joker: 1 }, { en: 150 }], [2800, { en: 40 }, { co: 400 }], [3500, { gem: 25 }, { gem: 50 }]];
// Tauschladen: Preis in Sammelstuecken, n = so oft im Monat
const SWAP = [{ r: { joker: 1 }, p: 150, n: 10 }, { r: { hammer: 2 }, p: 100, n: 10 }, { r: { en: 20 }, p: 100, n: 10 }, { r: { co: 0.25 }, p: 120, n: 10 }, { r: { gem: 10 }, p: 200, n: 5 }, { deko: true, p: 300, n: 1 }];
const month = () => MONTHS[monthKey() % 12];
const tokI = () => `<i class="tok">${item(month()[2], month()[3])}</i>`;
const tokFor = o => Math.round((5 * o.i.length + o.co / 4.2) * (weekend() ? 1.5 : 1));
function gain(n) { refreshMonth(); S.mon.pts += n; S.mon.tok += n; monthClaim(); note('tok', n); }
const swapWin = s => s.r.co ? { co: Math.max(20, Math.round(s.r.co * (TASKS[S.done] || TASKS[TASKS.length - 1]).cost / 10) * 10) } : s.r;
function swap(i) {
  refresh(); const s = SWAP[i], m = S.mon; if (!s || (m.buys[i] || 0) >= s.n) return;
  if (m.tok < s.p) { toast(`Dir fehlen noch ${s.p - m.tok} ${month()[4]}.`); return; }
  m.tok -= s.p; m.buys[i] = (m.buys[i] || 0) + 1;
  if (s.deko) { m.deko = true; news.push('Schau mal in die Bucht!'); } else { const r = swapWin(s); give(r); news.push(words(r)); }
  snd(523, 659, 784); changed();
}
function useTool(k) {
  const q = S.b[sel]; if (!q || q.g || !S[k]) return;
  if (k === 'hammer') { if (!q.x) return; S.b[sel] = { c: q.c, l: q.l }; note('crate', 1); } else { if (q.x || q.l >= 8) return; q.l++; note('make', 1, q.c, q.l); }
  S[k]--; popped.add(sel); sparkle(sel); snd(523, 784, 1047); buzz(20); changed();
}
function monthIntro() {
  if (!S.mon || S.mon.seen || S.done < 1 || lines || !$('modal').hidden) return;
  S.mon.seen = true; store(); const M = month();
  box(M[1], `Sammle ${M[4]}! Du bekommst sie für jede Bestellung und wenn du Waren ab Stufe 4 herstellst. Tausche sie gegen Joker, Energie und andere Geschenke.`, [['month', 'Zum Event'], ['close', 'Später']]);
  $('modal').querySelector('p').insertAdjacentHTML('beforebegin', `<div class="bigtok">${tokI()}</div>`);
}
function drawSide() {
  if (!S.mon) return; const m = S.mon;
  drawTiles('bl', 'br');
  const d = $('deko'), on = m.deko ? String(m.key) : ''; if (d.dataset.k === on) return; d.dataset.k = on;
  d.innerHTML = on ? Array.from({ length: 16 }, (_, i) => `<div style="left:${(i * 37 + 4) % 97}%;width:${16 + i * 7 % 14}px;height:${16 + i * 7 % 14}px;animation-duration:${9 + i * 5 % 7}s;animation-delay:-${i * 1.7}s">${item(month()[2], month()[3])}</div>`).join('') : '';
}
/* ---------- Monatliche Kartensammlung: 4 Alben mit je 9 Karten ---------- */
const CARDI = '<i><svg viewBox="0 0 24 24" stroke="#4b3350" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="5" width="11" height="15" rx="2.500" fill="#5cb8e0" transform="rotate(-12 8 12)"/><rect x="9" y="4" width="12" height="16" rx="2.500" fill="#fff6e2" transform="rotate(8 15 12)"/><path d="M15.600 8l1.300 2.700 2.900.3-2.200 2 .7 2.900-2.700-1.400-2.500 1.500.5-2.900-2.200-1.900 2.900-.5z" fill="#ffc23d" stroke-width="1.200"/></svg></i>';
const SETN = { kaffee: 'Im Café', backen: 'Backstube', garten: 'Blumen', meer: 'Am Strand', eis: 'Eisdiele', kunst: 'Malstunde', pool: 'Badetag', laden: 'Markttag', hof: 'Bauernhof', winter: 'Winterzeit', pirat: 'Piraten' };
const FOLK = [['jule', 'fiete', 'mira', 'holm', 'thea', 'gast1', 'gast2', 'nele', 'ben'], ['lina', 'hinnerk', 'frieda', 'tom', 'kuno', 'rosa', 'stella', 'jule', 'fiete']];
const CGIFT = [{ en: 30, gem: 5 }, { en: 50 }, { joker: 2, gem: 5 }, { joker: 2, gem: 15 }], CBIG = { en: 80, gem: 50, joker: 3 }, SWAPN = 5;
// Jeden Monat andere Alben: Monatsthema, Leute, Orte und ein wechselndes Thema
function cardSets(key) {
  const m = MONTHS[key % 12][2], ks = Object.keys(SETN).filter(k => k !== m), goods = k => ({ n: SETN[k], c: [...CHAINS[k].items.map((x, i) => [x[0], () => item(k, i + 1)]), [CHAINS[k].gen, () => gen(k)]] });
  return [goods(m), { n: 'Leute', c: FOLK[key % 2].map(k => [PEOPLE[k].n.replace(/^(Bürgermeister|Kapitän|Bauer|Gärtner|Tierpfleger|Ritter|Kapitänin) /, ''), () => face(k, 'froh')]) },
    { n: 'Orte', c: CHAPTERS.map((q, i) => [q.n.replace(/^(Der|Die|Das) /, ''), () => placePic(i)]).slice(key % 2 * 3, key % 2 * 3 + 9) }, goods(ks[key * 3 % ks.length])];
}
const pics = {};
function placePic(i) { // als Bild, damit neun Orte auf einmal das Handy nicht bremsen
  const q = CHAPTERS[i];
  if (!pics[i]) {
    const s = scene(q.start + q.len, -1, '20 170 360 360', i), ids = [...new Set((s.match(/url\(#[^)]+\)/g) || []).map(u => u.slice(5, -1)))];
    // Die Farbverlaeufe liegen in der Seite und muessen mit ins Bild
    const defs = ids.filter(d => !s.includes(`id="${d}"`)).map(d => $(d)).filter(Boolean).map(d => new XMLSerializer().serializeToString(d)).join('');
    pics[i] = 'data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" ').replace('>', `><defs>${defs}</defs>`));
  }
  return `<img src="${pics[i]}" alt="">`;
}
const cardHas = (s, i) => (S.cards.have[s + '-' + i] || 0) > 0, setN = s => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(i => cardHas(s, i)).length, cardN = () => Object.keys(S.cards.have).length;
const giftOpen = s => s === 4 ? !S.cards.got[4] && cardN() === 36 : !S.cards.got[s] && setN(s) === 9;
const cardDot = () => !!S.cards && (S.cards.pend > 0 || [0, 1, 2, 3, 4].some(giftOpen));
function refreshCards() {
  const key = monthKey(); if (S.cards && S.cards.key === key) return;
  if (S.cards) for (let s = 0; s < 5; s++) if (giftOpen(s)) { give(s === 4 ? CBIG : CGIFT[s]); news.push('Kartensammlung: ' + words(s === 4 ? CBIG : CGIFT[s])); }
  S.cards = { key, have: {}, dup: 0, pend: 2, o: 0, got: [] };
}
// Hoechstens 4 neue Karten am Tag, damit ein Album ungefaehr eine bis zwei Wochen braucht
function addCard() {
  refreshCards(); const C = S.cards, d = today(); if (C.d !== d) { C.d = d; C.dn = 0; }
  if (C.dn >= 4) return false; C.dn++; C.pend++; return true;
}
function cardStep() { refreshCards(); if (++S.cards.o >= (S.done < 30 ? 12 : S.done < 60 ? 8 : 5) && addCard()) S.cards.o = 0; }
let cardSet = 0;
const cardHtml = (c, cls, tag, act) => `<${act ? `button data-act="${act}"` : 'div'} class="card ${cls}"><span>${cls.includes('un') ? '<b>?</b>' : c[1]()}</span><small>${c[0]}</small>${tag ? `<em>${tag}</em>` : ''}</${act ? 'button' : 'div'}>`;
function cardView() {
  const C = S.cards, sets = cardSets(C.key), s = cardSet;
  const gift = (k, name, n, of, r) => `<div class="cgift ${k === 4 ? 'big' : ''}"><small>${name}</small><b>${prize(r)}</b>${C.got[k] ? '<span>✓ Abgeholt</span>' : giftOpen(k) ? `<button class="btn" data-act="cgift-${k}">Abholen</button>` : `<div class="prog"><i style="width:${n / of * 100}%"></i><em>${n}/${of}</em></div>`}</div>`;
  return `<div class="sec" id="sec-cards"><div class="cgifts">${gift(s, sets[s].n, setN(s), 9, CGIFT[s])}${gift(4, 'Alle 4 Alben', cardN(), 36, CBIG)}</div>
    ${C.pend ? `<button class="btn" data-act="copen">${C.pend === 1 ? '1 neue Karte' : C.pend + ' neue Karten'} aufdecken</button>` : ''}
    <div class="ctabs">${sets.map((q, i) => `<button class="${i === s ? 'on' : ''} ${giftOpen(i) ? 'dot' : ''}" data-act="cset-${i}">${q.n}<small>${C.got[i] ? '✓' : setN(i) + '/9'}</small></button>`).join('')}</div>
    <div class="cards c${s}">${sets[s].c.map((c, i) => cardHas(s, i) ? cardHtml(c, '', C.have[s + '-' + i] > 1 ? '×' + C.have[s + '-' + i] : '') : cardHtml(c, 'un', '', 'cswap-' + i)).join('')}</div></div>`;
}
function openCards() {
  refresh(); const C = S.cards, n = Math.min(9, C.pend), sets = cardSets(C.key); if (!n) return; let h = '', first = -1;
  for (let k = 0; k < n; k++) {
    const s = rnd(4), i = rnd(9), id = s + '-' + i, neu = !C.have[id]; C.have[id] = (C.have[id] || 0) + 1; if (neu) { if (first < 0) first = s; } else C.dup++;
    h += cardHtml(sets[s].c[i], 'c' + s + (neu ? ' neu' : ''), neu ? 'Neu' : 'Doppelt');
  }
  C.pend -= n; if (first >= 0) cardSet = first; snd(523, 659, 784, 1047); buzz(20); changed(); if (quiet) return;
  box(n === 1 ? 'Deine Karte' : 'Deine Karten', '', [['close', 'Super!']]); $('modal').querySelector('p').outerHTML = `<div class="cards show">${h}</div>`;
}
function cardGift(s) {
  refresh(); if (!giftOpen(s)) return; const r = s === 4 ? CBIG : CGIFT[s];
  S.cards.got[s] = true; give(r); snd(523, 659, 784, 1047); buzz(40); confetti(); changed(); if (quiet) return;
  box(s === 4 ? 'Alle Alben voll!' : 'Album voll!', `Dein Geschenk: ${words(r)}`, [['close', 'Danke!']]);
}
function cardSwap(i, yes) {
  refresh(); const C = S.cards, id = cardSet + '-' + i, c = cardSets(C.key)[cardSet].c[i]; if (C.have[id]) return;
  if (C.dup < SWAPN) { toast(`Karten gibt es für Bestellungen. ${SWAPN} Doppelte kannst du tauschen, du hast ${C.dup}.`); return; }
  if (!yes) { box(c[0], `Möchtest du ${SWAPN} Doppelte gegen diese Karte tauschen?`, [['cdo-' + i, 'Tauschen'], ['close', 'Abbrechen']]); return; }
  let need = SWAPN; C.dup -= SWAPN; for (const k in C.have) while (need && C.have[k] > 1) { C.have[k]--; need--; }
  C.have[id] = 1; $('modal').hidden = true; snd(523, 784); changed();
}
let ev = 'day';
function openEv(k) { $('modal').hidden = true; ev = k; snd(500); go('extra'); $('extra-view').scrollTop = 0; }
function tokFx(i, n) {
  if (quiet || calm || view !== 'board') return;
  const r = area($('grid')), x = r.left + (i % COLS + 0.5) * cw - 22, y = r.top + (i / COLS | 0) * cell - 6;
  const b = bit('height:24px;display:flex;align-items:center;gap:2px;font-size:18px;color:#fff;text-shadow:0 0 3px #4b3350,0 0 3px #4b3350,0 1px 3px #4b3350', [{ transform: `translate(${x}px,${y}px) scale(.5)`, opacity: 1 }, { transform: `translate(${x}px,${y - 26}px) scale(1.15)`, opacity: 1, offset: 0.4 }, { transform: `translate(${x}px,${y - 54}px)`, opacity: 0 }], 1100);
  b.innerHTML = `${tokI()}+${n}`; b.firstChild.style.cssText = 'width:24px;height:24px';
}
const VIPDAY = { en: 20, gem: 3 };
function refreshMonth() {
  const key = monthKey(), m = S.mon;
  if (m && m.key === key) { if (m.tok === undefined) { m.tok = m.pts; m.buys = {}; } return; }
  const rest = m ? Math.floor((m.tok || 0) / 50) : 0; if (rest) { S.gem += rest; news.push(`Übrige ${MONTHS[m.key % 12][4]} umgetauscht: +${rest} Juwelen`); }
  S.mon = { key, pts: 0, tok: 0, buys: {}, got: 0, vip: false, vgot: 0, day: '' };
}
function monthClaim() {
  const m = S.mon;
  while (m.got < MSTEPS.length && m.pts >= MSTEPS[m.got][0]) {
    const r = MSTEPS[m.got++][1]; give(r); news.push(`Monats-Event: ${words(r)}`);
    if (m.got === MSTEPS.length && !S.medals.includes(m.key)) { S.medals.push(m.key); news.push(`Medaille für ${MONTHS[m.key % 12][0]} gewonnen!`); }
  }
  const sum = {}; while (KAUF && m.vip && m.vgot < m.got) { const r = MSTEPS[m.vgot++][2]; for (const k in r) sum[k] = (sum[k] || 0) + r[k]; }
  if (Object.keys(sum).length) { give(sum); news.push(`VIP: ${words(sum)}`); }
}
function vipDaily() { if (KAUF && S.mon.vip && S.mon.day !== today()) { S.mon.day = today(); give(VIPDAY); news.push(`VIP-Tagesgeschenk: ${words(VIPDAY)}`); } }
let monOpen = false;
function monthView() {
  const m = S.mon, M = MONTHS[m.key % 12], T = packTimes();
  const next = MSTEPS.find(s => m.pts < s[0]);
  const shop = SWAP.map((s, i) => { const n = m.buys[i] || 0, off = n >= s.n || m.tok < s.p; if (s.r && s.r.hammer && !S.b.some(x => x && x.x)) return ''; const r = s.r && swapWin(s), k = r && Object.keys(r)[0];
    return `<button class="deal ${off ? 'no' : ''}" data-act="swap-${i}"><div class="pic">${s.deko ? tokI() : I[k]}</div><span>${s.deko ? 'Deko für deine Bucht' : words(r)}</span><small>${n >= s.n ? '' : s.n > 1 ? `Noch ${s.n - n}-mal` : 'Einmalig'}</small><u>${n >= s.n ? 'Geholt' : tokI() + s.p}</u></button>`; }).join('');
  return `<div class="sec" id="sec-month"><div class="evt"><div class="pic">${item(M[2], M[3])}</div><div><h2>${M[1]}</h2><p>${timeLeft(T.p.end)}</p></div></div>
    <div class="mnext"><span>${next ? `<b>${m.pts} von ${next[0]}</b> ${M[4]}` : `<b>Alles geschafft!</b> ${m.pts} ${M[4]}`}</span><span>${next ? prize(next[1]) : ''}</span></div>
    <div class="prog"><i style="width:${next ? m.pts / next[0] * 100 : 100}%"></i></div>
    <button class="more" data-act="montable" aria-expanded="${monOpen}">${monOpen ? 'Belohnungen ausblenden' : `Alle ${MSTEPS.length} Belohnungen ansehen`}</button>
    ${monOpen ? `<div class="mt" style="margin-bottom:16px"><div class="mr mh"><span>Gesammelt</span><span>Für alle</span>${KAUF ? '<span>VIP extra</span>' : ''}</div>${MSTEPS.map((s, i) => `<div class="mr"><span>${s[0]}</span><span class="${i < m.got ? 'ok' : ''}">${prize(s[1])}</span>${KAUF ? `<span class="vip ${i < m.vgot ? 'ok' : ''}">${prize(s[2])}</span>` : ''}</div>`).join('')}</div>` : ''}
    <div class="mshop"><h2>Tauschladen</h2><span>${tokI()}<b>${m.tok}</b></span></div><div class="deals">${shop}</div>
    ${S.medals.length ? `<p style="margin-top:12px"><b>Deine Medaillen</b></p><div class="medals">${S.medals.map(k => `<div><div>${item(MONTHS[k % 12][2], MONTHS[k % 12][3])}</div>${MONTHS[k % 12][0]} ${Math.floor(k / 12)}</div>`).join('')}</div>` : ''}</div>`;
}
function vipView() {
  return `<div class="sec" id="sec-vip"><h2>VIP-Angebote</h2><p>Kosten echtes Geld und sind freiwillig. Die Preise sind für alle gleich.${window.Kasse ? '' : ' In dieser Testversion wird nichts abgebucht.'}</p>
    ${packCard('p', 'Gilt nur diesen Monat', `Alle VIP-Belohnungen aus dem Monats-Event, auch für schon erreichte Stufen. Dazu jeden Tag, an dem du spielst: ${words(VIPDAY)}. Kein Abo, endet von selbst.`)}${packCard('v', 'Einmal im Monat')}</div>`;
}
function packCard(k, title, info) {
  const q = S.packs[k];
  return `<div id="pack-${k}" class="pack ${k === 'p' || k === 'v' ? 'gold' : ''}"><div class="ph"><b>${title}</b><span>${timeLeft(packTimes()[k].end)}</span></div><h3>${PACKS[k].n[q.i]}</h3><div class="pr">${Object.keys(q.r).map(x => `<span>${I[x]}${q.r[x]} ${NAMES[x]}</span>`).join('')}</div>${info ? `<p>${info}</p>` : ''}${q.got ? `<div class="done">${k === 'p' ? 'Aktiv' : 'Gekauft'}</div>` : `<button class="btn" data-act="pack-${k}">${PACKS[k].p}</button>`}</div>`;
}
function packView(k) {
  const title = { t: 'Tagesangebot', k: packTimes().k.v ? 'Donnerstag bis Sonntag' : 'Montag bis Mittwoch', w: 'Wochenangebot' };
  return `<div class="sec"><h2>Sonderangebot</h2><p>Kostet echtes Geld und ist freiwillig. Alles im Spiel geht auch ohne Kauf.${window.Kasse ? '' : ' In dieser Testversion wird nichts abgebucht.'}</p>${packCard(k, title[k])}</div>`;
}
function openPack(k) {
  const q = S.packs[k]; if (!KAUF || !q || q.got) return;
  if (window.Kasse) { window.Kasse.buy(PACKS[k].id); return; }
  box(PACKS[k].n[q.i], `${words(q.r)}${k === 'p' ? `<br>plus VIP-Belohnungen und Tagesgeschenk<br><b>${timeLeft(packTimes().p.end)} gültig</b>, kein Abo` : ''}<br><br><b>Testversion: Es wird kein Geld abgebucht.</b>`, [['paid-' + k, `Testkauf für ${PACKS[k].p}`], ['close', 'Abbrechen']]);
}
function paid(k) {
  const q = S.packs && S.packs[k]; if (!KAUF || !q || q.got) return;
  q.got = true; give(q.r); store(); $('modal').hidden = true; confetti(); snd(523, 659, 784, 1047); news.push('Danke! ' + words(q.r));
  if (k === 'p') { S.mon.vip = true; monthClaim(); vipDaily(); }
  changed();
}
window.onPaid = id => { const k = Object.keys(PACKS).find(x => PACKS[x].id === id); if (k) paid(k); };
/* ---------- Tages-Event: 10 Aufgaben ---------- */
const DAYSTEPS = [[3, { en: 10 }], [6, { en: 10, gem: 3 }], [10, { joker: 1, en: 30, gem: 10 }]];
const DAYNAMES = ['Sonntagsfest', 'Montagsfrühstück', 'Dienstagsmarkt', 'Mittwochspicknick', 'Donnerstagsgrillen', 'Freitagsparty', 'Samstagsausflug'];
function newDay() {
  const g = S.gens.slice(), A = g.splice(rnd(g.length), 1)[0], B = g[rnd(g.length)] || A, freeGone = S.shop && S.shop.day === today() && S.shop.got.includes(0);
  const pool = JOBS.map((_, i) => i).filter(i => !(S.done < 17 && JOBS[i].l >= 5) && !(S.done < 29 && JOBS[i].l >= 6) && !(JOBS[i].k === 'free' && freeGone) && JOBS[i].k !== 'crate' && !(JOBS[i].c === 'B' && !g.length)), pick = [];
  while (pick.length < 10) pick.push(pool.splice(rnd(pool.length), 1)[0]);
  return { day: today(), got: 0, j: pick.sort((a, b) => a - b).map(i => {
    const J = JOBS[i], c = J.c && (J.c === 'A' ? A : B), g = J.k === 'earn' ? Math.round(J.n * (1 + Math.max(0, chapter() - 1) * 0.3) / 10) * 10 : J.n;
    return { k: J.k, n: 0, g, c, l: J.l, x: J.x, r: J.r, t: J.t.replace('#', J.k === 'earn' ? g : J.k === 'tok' ? month()[4] : J.x ? CHAINS[c].items[J.l - 1][0] : c ? CHAINS[c].gen : '') };
  }) };
}
const dayDone = () => S.daily.j.filter(q => q.n >= q.g).length;
function note(k, n, c, l) {
  const D = S.daily; if (!D || !D.j[0].g) return;
  D.j.forEach(q => {
    if (q.k !== k || q.n >= q.g || (q.c && q.c !== c) || (q.l && (q.x ? l !== q.l : l < q.l))) return;
    q.n = Math.min(q.g, q.n + n); if (q.n >= q.g) { give(q.r); news.push(`Tages-Event ${dayDone()} von 10: ${words(q.r)}`); }
  });
  while (D.got < DAYSTEPS.length && dayDone() >= DAYSTEPS[D.got][0]) {
    const s = DAYSTEPS[D.got++]; give(s[1]); if (s[0] >= 6) addCard(); news.push(`${s[0] === 10 ? 'Tages-Event geschafft!' : 'Zwischenziel:'} ${words(s[1])}`); if (s[0] === 10) { confetti(); snd(392, 523, 659, 784, 1047); }
  }
}
function dayView() {
  const D = S.daily, done = dayDone();
  return `<div class="sec" id="sec-day"><div class="evt"><div class="pic">${I.day}</div><div><h2>${DAYNAMES[new Date().getDay()]}</h2><p>${timeLeft(packTimes().t.end)}</p></div></div>
    <div class="prog" style="margin-top:14px"><i style="width:${done * 10}%"></i></div><b>${done} von 10 Aufgaben</b>
    <div class="steps three">${DAYSTEPS.map((s, i) => `<div class="step ${i < D.got ? 'ok' : i === D.got ? 'now' : ''}"><small>${s[0]} Aufgaben</small>${prize(s[1])}</div>`).join('')}</div>
    ${D.j.slice().sort((a, b) => (a.n >= a.g) - (b.n >= b.g)).map(q => `<div class="job ${q.n >= q.g ? 'fin' : ''}"><div>${q.t}</div><span>${q.n >= q.g ? '✓ Fertig' : prize(q.r)}</span><div class="prog"><i style="width:${q.n / q.g * 100}%"></i></div><small>${q.n} von ${q.g}</small></div>`).join('')}</div>`;
}
const weekend = () => [0, 6].includes(new Date().getDay());
function eventPoints(o) {
  if (!S.ev) return; refresh();
  const n = tokFor(o); news.push(`+${n} ${month()[4]}`); gain(n);
  S.ev.pts += Math.round((5 * o.i.length + o.co / 4.2) * (o.i.some(q => q[0] === S.ev.c) ? 2 : 1) * (weekend() ? 1.5 : 1));
  while (S.ev.got < STEPS.length && S.ev.pts >= STEPS[S.ev.got][0]) { const r = STEPS[S.ev.got++][1]; give(r); news.push(`Event-Belohnung: ${words(r)}`); }
}
function discover() {
  const neu = [];
  S.b.forEach(q => { if (!q || q.x || q.g) return; const k = q.c + q.l; if (S.album[k]) return; S.album[k] = 1; if (q.l >= 3) { S.gem++; neu.push(CHAINS[q.c].items[q.l - 1][0]); } });
}
function stash() {
  const q = S.b[sel]; if (!q || q.g || q.x) return;
  if (S.bag.length >= S.slots) { toast('Das Lager ist voll.'); return; }
  S.bag.push(q); S.b[sel] = null; sel = -1; snd(330, 440); changed();
}
function openBag() {
  let h = ''; for (let i = 0; i < S.slots; i++) { const q = S.bag[i]; h += q ? `<button data-act="take-${i}" aria-label="${CHAINS[q.c].items[q.l - 1][0]} zurückholen">${item(q.c, q.l)}</button>` : '<div></div>'; }
  box('Lager', S.bag.length ? 'Tippe eine Ware an, um sie zurückzuholen.' : 'Wähle eine Ware auf der Theke und tippe auf Lagern.', [['close', 'Schließen']]);
  $('modal').querySelector('p').insertAdjacentHTML('afterend', `<div class="bag">${h}</div>`);
}
function take(i) {
  const q = S.bag[i], j = freeNear(MID); if (!q) return;
  if (j < 0) { toast('Die Theke ist voll.'); return; }
  S.bag.splice(i, 1); S.b[j] = q; popped.add(j); snd(440, 550); changed(); if (!quiet) openBag();
}
function buy(i) {
  refresh();
  if (i === 9) { if (S.slots >= 10) return; if (S.gem < 15) { toast('Dafür brauchst du 15 Juwelen.'); return; } S.gem -= 15; S.slots++; news.push('+1 Platz im Lager'); }
  else {
    const o = S.shop.o[i]; if (!o || S.shop.got.includes(i)) return;
    if (S.gem < o.p) { toast(`Dafür brauchst du ${o.p} Juwelen.`); return; }
    if (o.it) { const j = freeNear(MID); if (j < 0) { toast('Die Theke ist voll.'); return; } S.b[j] = { c: o.it[0], l: o.it[1] }; popped.add(j); news.push('Die Ware steht auf deiner Theke.'); } else { give(o.r); news.push(words(o.r)); }
    S.gem -= o.p; S.shop.got.push(i); if (i === 0) note('free', 1);
  }
  snd(523, 659, 784); changed();
}
function nextChapter() { const k = chapter(); go('bay'); talk(CHAPTERS[k].intro, () => { S.ch = k; store(); go('bay'); }); }
function openMap() {
  box('Orte', 'Wohin möchtest du schauen?', [['close', 'Schließen']]);
  $('modal').querySelector('p').insertAdjacentHTML('afterend', `<div class="map">${CHAPTERS.map((q, i) => S.done >= q.start ? `<button class="btn alt" data-act="ch-${i}">${q.n}<small>${Math.min(q.len, S.done - q.start)} von ${q.len}</small></button>` : `<div class="btn no">${q.n}<small>ab Level ${q.start + 1}</small></div>`).join('')}</div>`);
}
function weekView() {
  const E = EVENTS.find(x => x.c === S.ev.c), days = weekDays(), top = STEPS[STEPS.length - 1][0];
  return `<div class="sec" id="sec-week"><div class="evt"><div class="pic">${gen(E.c)}</div><div><h2>${E.n}</h2><p>${days === 1 ? 'Endet heute' : `Noch ${days} Tage`}</p></div></div>
    <div class="prog" style="margin-top:14px"><i style="width:${Math.min(100, S.ev.pts / top * 100)}%"></i></div><b>${S.ev.pts} Punkte</b>
    <div class="steps">${STEPS.map((s, i) => `<div class="step ${i < S.ev.got ? 'ok' : i === S.ev.got ? 'now' : ''}"><small>${s[0]} Punkte</small><span>${i < S.ev.got ? '✓ ' : ''}${prize(s[1])}</span></div>`).join('')}</div></div>`;
}
function shopView() {
  const deal = (act, pic, name, cost, off) => `<button class="deal ${off ? 'no' : ''}" data-act="${act}"><div class="pic">${pic}</div>${name}<u>${cost}</u></button>`;
  return `<div class="sec" id="sec-shop"><h2>Juwelenladen</h2><div class="deals" style="margin-top:20px">${S.shop.o.map((o, i) => { const g = S.shop.got.includes(i); return deal('deal-' + i, o.it ? item(...o.it) : I[Object.keys(o.r)[0]], o.it ? CHAINS[o.it[0]].items[o.it[1] - 1][0] : words(o.r), g ? 'Abgeholt' : o.p ? I.gem + o.p : 'Gratis', g || S.gem < o.p); }).join('')}${S.slots < 10 ? deal('deal-9', crate, '+1 Lagerplatz', I.gem + 15, S.gem < 15) : ''}</div></div>`;
}
// Sammlung zu einer bestellten Ware: alles aus derselben Maschine, noch unbekannte Waren als Schatten. mark = bestellte Stufe
function openGoods(c, mark) {
  const L = CHAINS[c].items, has = i => S.album[c + (i + 1)] || mark === i + 1;
  box(CHAINS[c].gen, `Bestellt: <b>${L[mark - 1][0]}</b>. Ziehe zwei gleiche Waren aufeinander, dann entsteht die nächste.`, [['close', 'Schließen']]);
  $('modal').querySelector('p').insertAdjacentHTML('afterend', `<div class="goods">${L.map((x, i) => `<div class="${has(i) ? '' : 'un'}${mark === i + 1 ? ' now' : ''}"><span>${item(c, i + 1)}</span><small>${has(i) ? x[0] : '?'}</small></div>`).join('')}</div>`);
}
// Zeigt immer nur das eine Event, das angetippt wurde
function drawExtra() {
  refresh();
  const el = $('extra-view'), y = el.scrollTop, V = { day: dayView, week: weekView, month: monthView, vip: vipView, shop: shopView, cards: cardView };
  el.innerHTML = `<div id="evx"><button data-act="eback" aria-label="Schließen">✕</button></div>${V[ev] ? V[ev]() : packView(ev)}`;
  el.scrollTop = y;
}

const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function daily() {
  refresh();
  if (S.day !== today()) {
    S.day = today(); const i = S.cal++ % 7; give(WEEK[i]);
    box('Schön, dass du da bist!', `Dein Geschenk für Tag ${i + 1}. Wenn du mal einen Tag auslässt, geht es einfach hier weiter.`, [['close', 'Danke!']]);
    $('modal').querySelector('p').insertAdjacentHTML('afterend', `<div class="steps">${WEEK.map((r, k) => `<div class="step ${k < i ? 'ok' : k === i ? 'ok now' : ''}"><small>Tag ${k + 1}</small>${prize(r)}</div>`).join('')}</div>`);
  }
  vipDaily();
  if (chapter() > S.ch && $('modal').hidden) nextChapter(); else monthIntro();
  changed();
}
function settings() { box('Einstellungen', 'Das Spiel speichert automatisch.', [['close', 'Weiterspielen'], ['help', 'Hilfe noch einmal zeigen'], ['sound', S.sound ? 'Ton ist an' : 'Ton ist aus'], ['reset', 'Neu beginnen']]); }
function act(a) {
  audio();
  if (!S.intro) { // am Anfang geht nur der gezeigte Zug
    if (a === 'start') { S.tut = 1; refresh(); store(); snd(523, 659, 784); buzz(20); go('board'); return; }
    const s = tutStep(); if (!s || a !== s.act) return;
    if (S.done) { S.intro = true; S.day = today(); refresh(); store(); }
  }
  if (a === 'bay' || a === 'board' || a === 'extra') { $('modal').hidden = true; if (view !== a) { snd(500); go(a); } }
  else if (a === 'build') build();
  else if (a === 'sell') sell();
  else if (a === 'mul') { const m = mult(), f = nextFree(); if (m === cap() && f) toast(`×${f[1]} gibt es ab Level ${f[0] + 1}.`); S.mult = m < cap() ? m * 2 : 1; snd(440 + S.mult * 60); buzz(10); store(); drawAll(); }
  else if (a === 'stash') stash();
  else if (a === 'bag') openBag();
  else if (a.startsWith('goods-')) { const [, c, l] = a.split('-'); snd(500); openGoods(c, +l); }
  else if (a.startsWith('take-')) take(+a.slice(5));
  else if (a.startsWith('deal-')) buy(+a.slice(5));
  else if (a === 'month') openEv('month');
  else if (a.startsWith('ev-')) openEv(a.slice(3));
  else if (a === 'eback') { snd(500); go(from); }
  else if (a.startsWith('cset-')) { cardSet = +a.slice(5); snd(500); drawExtra(); }
  else if (a === 'copen') openCards();
  else if (a.startsWith('cgift-')) cardGift(+a.slice(6));
  else if (a.startsWith('cswap-')) cardSwap(+a.slice(6));
  else if (a.startsWith('cdo-')) cardSwap(+a.slice(4), true);
  else if (a === 'montable') { monOpen = !monOpen; drawExtra(); }
  else if (a === 'joker' || a === 'hammer') useTool(a);
  else if (a.startsWith('swap-')) swap(+a.slice(5));
  else if (a.startsWith('pack-')) openPack(a.slice(5));
  else if (a.startsWith('paid-')) paid(a.slice(5));
  else if (a === 'look') openMap();
  else if (a.startsWith('ch-')) { look = +a.slice(3); $('modal').hidden = true; drawBay(); }
  else if (a === 'close') { $('modal').hidden = true; if (S.intro && chapter() > S.ch) nextChapter(); else if (S.intro) monthIntro(); }
  else if (a === 'settings') settings();
  else if (a === 'sound') { S.sound = !S.sound; store(); audio(); snd(523, 659, 784); settings(); }
  else if (a === 'reset') box('Wirklich neu beginnen?', 'Dein ganzer Fortschritt wird gelöscht.', [['close', 'Nein, behalten'], ['wipe', 'Ja, alles löschen']]);
  else if (a === 'wipe') { S = fresh(); fillOrders(); store(); $('modal').hidden = true; start(); }
  else if (a.startsWith('serve-')) { if (!serve(+a.slice(6))) { const o = S.orders[+a.slice(6)], q = o.i.find(([c, l]) => !count(c, l)) || o.i[0]; openGoods(...q); } }
  else if (a.startsWith('info-')) { snd(500); guide(a.slice(5), true); }
  else if (a === 'help') { S.tips = {}; store(); $('modal').hidden = true; toast('Tippe einfach auf etwas. Jule zeigt dir dann, wie es geht.'); }
  // Beim ersten Antippen zeigt Jule, wie es geht
  if (a.startsWith('ev-')) guide(a.slice(3)); else if (a === 'month' || a === 'look' || a === 'bag') guide(a); else if (a === 'mul' && cap() > 1) guide('mul');
  else if (!$('modal').hidden && $('modal').querySelector('.goods')) guide('goods');
}
$('more').addEventListener('click', () => $('brow').scrollTo({ left: 9999, behavior: 'smooth' }));
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act); });

/* ---------- Effekte ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mood = t => /Huch|geschämt|leid|traurig|Niemals|ausgelacht/.test(t) ? 'ernst' : /\?$/.test(t) ? 'oh' : /!/.test(t) ? 'froh' : '';
function bit(css, frames, ms, delay) {
  const b = document.createElement('b'); b.style.cssText = css; b.style.opacity = 0; $('fx').appendChild(b);
  b.animate(frames, { duration: ms, delay: delay || 0, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => b.remove();
  return b;
}
const STAR = 'clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);';
function sparkle(i) {
  if (quiet || calm || view !== 'board') return;
  const r = area($('grid')), x = r.left + (i % COLS + 0.5) * cw, y = r.top + ((i / COLS | 0) + 0.5) * cell;
  for (let k = 0; k < 10; k++) {
    const a = k * Math.PI / 5 + Math.random() * 0.4, d = cell * (0.6 + Math.random() * 0.6), z = 10 + rnd(12);
    bit(`width:${z}px;height:${z}px;background:${['#ffe27a', '#ffffff', '#ffb03b'][k % 3]};${STAR}`, [{ transform: `translate(${x - z / 2}px,${y - z / 2}px) scale(.3)`, opacity: 1 }, { transform: `translate(${x - z / 2 + Math.cos(a) * d}px,${y - z / 2 + Math.sin(a) * d}px) scale(1) rotate(90deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(${x - z / 2 + Math.cos(a) * d * 1.2}px,${y - z / 2 + Math.sin(a) * d * 1.2 + 10}px) scale(0) rotate(160deg)`, opacity: 0 }], 520);
  }
}
function coinFx(k) {
  const el = $('orders').children[k]; if (quiet || calm || view !== 'board' || !el) return;
  const a = area(el), z = area($('co')), x = a.left + a.width / 2 - 13, y = a.top + a.height / 2 - 13, tx = z.left + 12, ty = z.top + 6;
  for (let i = 0; i < 7; i++) {
    const dx = (Math.random() - 0.5) * 90, dy = 20 + Math.random() * 50;
    bit('width:26px;height:26px', [{ transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 1 }, { transform: `translate(${x + dx}px,${y + dy}px) scale(1.1)`, opacity: 1, offset: 0.35 }, { transform: `translate(${tx}px,${ty}px) scale(.7)`, opacity: 1 }], 750, i * 45).innerHTML = I.co.replace(/<\/?i>/g, '');
  }
}
function confetti() {
  if (quiet || calm) return;
  for (let i = 0; i < 46; i++) {
    const x = Math.random() * WW, dx = (Math.random() - 0.5) * 140, w = 7 + rnd(7);
    bit(`width:${w}px;height:${w * 1.6}px;border-radius:2px;background:${['#ff5d73', '#ffc23d', '#4fc3dc', '#7fd45c', '#b48cff'][i % 5]}`, [{ transform: `translate(${x}px,-20px)`, opacity: 1 }, { transform: `translate(${x + dx}px,${HH * 0.75}px) rotate(${rnd(900)}deg)`, opacity: 1, offset: 0.85 }, { transform: `translate(${x + dx}px,${HH * 0.85}px) rotate(${rnd(900)}deg)`, opacity: 0 }], 1700 + rnd(900), rnd(350));
  }
}

/* ---------- Ziehen und Tippen ---------- */
let D = null;
const at = e => {
  const r = area($('grid')), x = Math.floor((e.clientX / Z - r.left) / cw), y = Math.floor((e.clientY / Z - r.top) / cell);
  return x < 0 || y < 0 || x >= COLS || y >= ROWS ? -1 : y * COLS + x;
};
const G = $('grid');
G.addEventListener('pointerdown', e => {
  audio(); idle = 0;
  if (D) { if (!e.isPrimary) return; D = null; drawBoard(); } // haengen gebliebene Beruehrung loesen
  const i = at(e); if (i < 0 || !tutMay(i)) return;
  D = { id: e.pointerId, i, x: e.clientX, y: e.clientY, moved: false };
  try { G.setPointerCapture(e.pointerId); } catch (err) { /* egal */ }
});
G.addEventListener('pointermove', e => {
  if (!D || e.pointerId !== D.id) return;
  const q = S.b[D.i], el = els[D.i]; if (!q || q.x || !el) return;
  if (!D.moved && Math.hypot(e.clientX - D.x, e.clientY - D.y) < 8) return;
  if (!D.moved) { menu = false; $('info').hidden = true; }
  D.moved = true; el.classList.add('drag'); el.style.transition = 'none';
  const r = area(G);
  el.style.transform = `translate(${e.clientX / Z - r.left - cw / 2}px,${e.clientY / Z - r.top - cell / 2}px) scale(1.15)`;
});
G.addEventListener('pointerup', e => {
  if (!D || e.pointerId !== D.id) return;
  const d = D, q = S.b[d.i]; D = null; idle = 0;
  if (d.moved) { const j = at(e); if (j < 0 || !tutMay(j) || !move(d.i, j)) { drawBoard(); drawInfo(); } return; }
  menu = S.intro && !!q && !q.g && !(menu && sel === d.i); sel = q && (menu || q.g) ? d.i : -1;
  if (q && q.g && produce(d.i)) return;
  drawBoard(); drawInfo(); if (menu) guide(S.tips.ware && S.joker ? 'joker' : 'ware');
});
G.addEventListener('pointercancel', () => { D = null; drawBoard(); });
function pair() {
  const seen = {}, want = S.orders.flatMap(o => o.i), spare = q => count(q.c, q.l) - 2 >= want.filter(w => w[0] === q.c && w[1] === q.l).length;
  for (let i = 0; i < S.b.length; i++) { const q = S.b[i]; if (!q || q.x || q.g || q.l >= 8 || !spare(q)) continue; const k = q.c + q.l; if (seen[k] !== undefined) return [seen[k], i]; seen[k] = i; }
  return null;
}
// Ohne Beruehrung ruhen nach 5 Sekunden Wolken und Wellen, nach 20 Sekunden alles; die Energie-Uhr geht dann nur alle 10 Sekunden weiter
let still = 0; const wach = () => { const lang = still >= 20; still = 0; document.documentElement.classList.remove('ruhe', 'windstill'); if (lang && !quiet) drawTop(); };
for (const e of ['pointerdown', 'touchstart', 'keydown']) document.addEventListener(e, wach, true);
setInterval(() => {
  if (quiet || document.hidden) return;
  still++; if (still === 5) document.documentElement.classList.add('windstill'); if (still === 20) document.documentElement.classList.add('ruhe');
  if (still < 20 || still % 10 === 0) drawTop(); if (S.intro && S.daily && S.daily.day !== today() && !lines && $('modal').hidden) daily();
  if (view === 'board' && S.intro && !D && ++idle % 6 === 0 && idle < 20) { const h = pair(); if (h) h.forEach(i => { const el = els[i]; if (el) { el.classList.remove('hint'); el.getBoundingClientRect(); el.classList.add('hint'); } }); }
}, 1000);
addEventListener('resize', () => { fit(); if (view === 'bay') drawBay(); else if (view === 'board') layout(); tutDraw(); coachDraw(); });
addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) { store(); if (ac) ac.suspend(); } else { if (ac) ac.resume(); if (S.intro) daily(); drawAll(); } });
// Zurueck-Taste von Android: true = im Spiel behandelt, false = App verlassen
window.onNativeBack = () => {
  if (coach) { coachNext(); return true; }
  if (lines) { sayNext(); return true; }
  if (!$('modal').hidden) { $('modal').hidden = true; return true; }
  if (view === 'extra') { go(from); return true; }
  if (view !== 'bay') { go('bay'); return true; }
  return false;
};
/* ---------- Startbild und Anleitung in den ersten Zuegen ----------
   Der naechste Zug ergibt sich immer aus dem Spielstand. So geht es auch nach dem Schliessen richtig weiter */
var tutWait = false, tutKey = '';
function tutOn() { return !!S.tut && !S.intro; }
function tutStep() {
  if (!tutOn() || tutWait) return null;
  if (S.done) return { act: 'board', at: 'nBoard', t: 'Geschafft! Auf der Theke warten schon neue Gäste.' };
  if (S.co >= TASKS[0].cost) return view === 'bay' ? { act: 'build', at: 'task', t: 'Tippe auf Bauen. Dann wird das Dach repariert!' } : { act: 'bay', at: 'nBay', t: 'Genug Münzen! Tippe auf Bucht, dort bauen wir das Café auf.' };
  if (view !== 'board') return { act: 'board', at: 'nBoard', t: 'Tippe auf Theke. Dort warten die Gäste.' };
  const k = S.orders.findIndex(ready); if (k >= 0) return { act: 'serve-' + k, order: k, t: 'Super, genau das wurde bestellt! Tippe auf Servieren.' };
  const [c, l] = S.orders[0].i[0], p = S.b.flatMap((q, i) => q && !q.x && !q.g && q.c === c && q.l === l - 1 ? [i] : []);
  if (p.length > 1) return { cells: p.slice(0, 2), t: 'Ziehe die zwei gleichen Waren aufeinander. Daraus wird etwas Besseres!' };
  return { cells: [S.b.findIndex(q => q && q.g === c)], t: `Tippe auf ${c === 'backen' ? 'den Backofen' : 'die Kaffeemaschine'}. Hier kommen neue Waren heraus.` };
}
function tutMay(i) { if (S.intro) return true; const s = tutStep(); return !!s && !!s.cells && s.cells.includes(i); }
const HAND = (p => `<svg viewBox="0 0 60 68"><g fill="#4b3350" stroke="#4b3350" stroke-width="5" stroke-linejoin="round">${p}</g><g fill="#fff6e8">${p}</g><path d="M31 34v9M40 36v8" stroke="#4b3350" stroke-width="2" stroke-linecap="round"/><path d="M18 58h28v8H18z" fill="#e4405a"/></svg>`)('<rect x="13" y="4" width="11" height="40" rx="5.500"/><path d="M14 30h30q8 0 8 8v8q0 14-14 14H26Q16 60 11 50L4 39q-1-5 5-5l5 5z"/>');
function tutDraw() {
  if (quiet) return;
  const el = $('tut'), first = !S.intro && !S.tut; $('start').hidden = !first; document.body.classList.toggle('tut', !S.intro); document.body.classList.toggle('first', first);
  const s = lines || !$('modal').hidden ? null : tutStep(); el.hidden = !s; if (!s) { tutKey = ''; return; }
  const G0 = area($('grid')), R0 = s.cells ? s.cells.map(i => ({ left: G0.left + i % COLS * cw, top: G0.top + (i / COLS | 0) * cell, width: cw, height: cell }))
    : [area(s.order !== undefined ? $('orders').children[s.order] : s.at === 'task' ? $('task').querySelector('.btn') || $('task') : $(s.at))];
  const nav = !!s.at && s.at !== 'task', low = HH - area(view === 'bay' && s.at === 'task' ? $('task') : document.querySelector('nav')).top + (nav ? 66 : 12);
  const key = JSON.stringify([s, R0, low]); if (key === tutKey) return; tutKey = key;
  el.innerHTML = R0.map(r => `<u style="left:${r.left - 3}px;top:${r.top - 3}px;width:${r.width + 6}px;height:${r.height + 6}px"></u>`).join('') + `<div class="tip" style="bottom:${low}px"><span>${face('jule', 'froh')}</span><p>${s.t}</p></div><i>${HAND}</i>`;
  const P = R0.map(r => [r.left + r.width / 2 - 12, r.top + r.height * (s.order !== undefined ? 0.93 : nav ? 0.12 : 0.55) - 3]), h = el.querySelector('i'), T = (q, z) => `translate(${q[0]}px,${q[1]}px) scale(${z})${nav ? ' rotate(180deg)' : ''}`;
  h.style.transform = T(P[0], 1);
  if (P[1]) h.animate([{ transform: T(P[0], 1.12), opacity: 0 }, { transform: T(P[0], 1.12), opacity: 1, offset: 0.12 }, { transform: T(P[0], 1), offset: 0.25 }, { transform: T(P[1], 1), offset: 0.72 }, { transform: T(P[1], 1.12), opacity: 1, offset: 0.88 }, { transform: T(P[1], 1.12), opacity: 0 }], { duration: 2000, iterations: Infinity, easing: 'ease-in-out' });
  else if (!calm) h.animate([{ transform: T([P[0][0] + 5, P[0][1] + 9], 1.1) }, { transform: T(P[0], 1) }, { transform: T([P[0][0] + 5, P[0][1] + 9], 1.1) }], { duration: 950, iterations: Infinity, easing: 'ease-in-out' });
}
G.addEventListener('pointerdown', () => { if (D) $('tut').classList.add('zieh'); });
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => $('tut').classList.remove('zieh'));
/* ---------- Hilfe beim ersten Antippen: Jule zeigt auf eine Stelle und erklaert sie ---------- */
var coach = null;
const on = s => () => { const e = document.querySelector(s); return e && e.offsetWidth ? area(e) : null; };
const onGen = c => () => { const i = S.b.findIndex(q => q && q.g === c), r = area($('grid')); return i < 0 ? null : { left: r.left + i % COLS * cw, top: r.top + (i / COLS | 0) * cell, width: cw, height: cell }; };
const GUIDE = {
  lv: () => [[on('#lv'), 'Das ist dein Level. Mit jedem Bau in der Bucht steigt es. Der Balken zeigt, ob deine Münzen schon für den nächsten Bau reichen.']],
  en: () => [[on('#en'), 'Das ist deine Energie. Jedes Tippen auf eine Maschine kostet 1 Energie. Jede Minute kommt 1 dazu, auch wenn das Spiel zu ist.']],
  co: () => [[on('#co'), 'Das sind deine Münzen. Die bekommst du von den Gästen. In der Bucht baust du damit.']],
  day: () => [[on('#sec-day .job'), 'Das sind deine Aufgaben für heute. Du schaffst sie einfach beim Spielen.'], [on('#sec-day .steps'), 'Für 3, 6 und 10 geschaffte Aufgaben gibt es Geschenke. Sie kommen von selbst.']],
  week: () => [[on('#sec-week .evt'), `Diese Woche zählt besonders: ${CHAINS[S.ev.c].gen}. Bestellungen mit Waren daraus bringen doppelte Punkte.`], [on('#sec-week .step.now'), 'Für genug Punkte bekommst du diese Geschenke, eins nach dem anderen. Sie kommen von selbst.']],
  month: () => [[on('#sec-month .mnext'), `Sammle ${month()[4]}! Es gibt sie für jede Bestellung und für Waren ab Stufe 4.`], [on('#sec-month .deals .deal'), 'Hier tauschst du sie gegen Geschenke. Tippe einfach auf das, was du möchtest.']],
  shop: () => [[on('#sec-shop .deal'), 'Hier gibt es jeden Tag etwas gratis. Tippe darauf, um es abzuholen.'], [on('#sec-shop .deal:nth-child(2)'), 'Alles andere kostet Juwelen. Die bekommst du bei den Events und wenn du neue Waren entdeckst.']],
  cards: () => [[on('#sec-cards .cards .card'), 'Sammle alle Karten! Neue Karten bekommst du, wenn du viele Gäste bedienst.'], [on('#sec-cards [data-act=copen]'), 'Hier warten neue Karten. Tippe darauf, um sie aufzudecken.'], [on('#sec-cards .ctabs'), 'Es gibt 4 Alben. Hier wechselst du zwischen ihnen.'], [on('#sec-cards .cgifts'), 'Ist ein Album voll, bekommst du dieses Geschenk.'], [on('#sec-cards .card.un'), 'Fehlt noch eine Karte? Tippe sie an. Du kannst sie gegen 5 doppelte tauschen.']],
  mul: () => [[on('#mul'), 'Hier stellst du ein, wie viel Energie ein Tippen kostet. Bei ×2 kostet es 2 Energie, dafür kommt gleich eine bessere Ware.']],
  look: () => [[on('#modal .map'), 'Das sind alle Orte. Tippe auf einen, um ihn anzusehen. Neue Orte öffnen sich mit deinem Level.']],
  bag: () => [[on('#modal .bag'), 'Das ist dein Lager. Tippe auf eine Ware, dann kommt sie zurück auf die Theke.']],
  goods: () => [[on('#modal .goods .now'), 'Das wünscht sich der Gast. Zwei gleiche Waren ergeben immer die nächste in der Reihe.']],
  ware: () => [[on('#info'), 'Eine Ware kannst du lagern oder verkaufen. Zum Kombinieren ziehst du sie auf eine gleiche Ware.']],
  joker: () => [[on('#info [data-act=joker]'), 'Das ist ein Joker. Er macht diese Ware sofort eine Stufe besser.']],
  neu: c => [[onGen(c), `Das ist neu: ${CHAINS[c].gen}! Tippe darauf, dann kommen neue Waren heraus.`], [on('#orders .order:last-child'), 'Ab jetzt wünschen sich die Gäste auch Waren aus der neuen Maschine.']]
};
function guide(k, always, x) {
  if (quiet || coach || !S.intro || !GUIDE[k] || (!always && S.tips[k])) return;
  S.tips[k] = 1; store(); coach = { L: GUIDE[k](x), i: 0 }; coachDraw();
}
function coachNext() { if (!coach) return; snd(500); coach.i++; coachDraw(); }
function coachDraw() {
  const el = $('coach'); let r = null;
  while (coach && coach.i < coach.L.length && !(r = coach.L[coach.i][0]())) coach.i++;
  if (!r) { coach = null; el.hidden = true; return; }
  const v = $('extra-view'); if (view === 'extra') { v.scrollTop += r.top - HH * 0.3; r = coach.L[coach.i][0](); }
  const last = !coach.L.slice(coach.i + 1).some(q => q[0]());
  el.innerHTML = `<u></u><i>${HAND}</i><div class="tip"><span>${face('jule', 'froh')}</span><p>${coach.L[coach.i][1]}</p><b>${last ? 'Verstanden' : 'Weiter'}</b></div>`; el.hidden = false;
  const top = Math.max(4, r.top - 5), end = Math.min(HH - 4, r.top + r.height + 5), left = Math.max(4, r.left - 5), right = Math.min(WW - 4, r.left + r.width + 5);
  el.querySelector('u').style.cssText = `left:${left}px;top:${top}px;width:${right - left}px;height:${end - top}px`;
  const tip = el.querySelector('.tip'), h = tip.offsetHeight, x = Math.max(6, Math.min(WW - 62, (left + right) / 2 - 18)), hand = el.querySelector('i');
  const below = end + 70 + h < HH - 8, y = below ? end - 6 : top + 6; tip.style.top = (below ? end + 66 : Math.max(8, top - 66 - h)) + 'px';
  const T = d => `translate(${x}px,${y - 4 + (below ? d : -d)}px)${below ? '' : ' rotate(180deg)'}`; hand.style.transform = T(0);
  if (!calm) hand.animate([{ transform: T(9) }, { transform: T(0) }, { transform: T(9) }], { duration: 950, iterations: Infinity, easing: 'ease-in-out' });
}
$('coach').addEventListener('click', coachNext);
function start() {
  go(tutOn() && !S.done && S.co < TASKS[0].cost ? 'board' : 'bay');
  if (S.intro) daily();
}
S = load(); easeGens(); easeOrders(); fillOrders(); readyFirst(); refreshCards(); start();

// Zugriff fuer automatische Tests
window.__bay = { get S() { return S; }, set S(v) { S = v; }, fresh, produce, move, serve, build, ready, pair, count, go, store, refresh, buy, swap, gain, packTimes, stashAt: i => { sel = i; stash(); }, take, daily, openCards, cardGift, cardSwap, cardSets, get ac() { return ac; }, set cardSet(v) { cardSet = v; }, sellAt: i => { sel = i; sell(); }, set quiet(v) { quiet = v; } };
})();
