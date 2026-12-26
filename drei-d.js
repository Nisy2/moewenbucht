// 3D-Bilder statt der flachen Zeichnungen. Fehlt eines, bleibt die alte Zeichnung
(function () {
'use strict';
const C = window.CONTENT, B = window.BILD3D || {}, U = {}, vor = [];
for (const k in B) {
  U[k] = URL.createObjectURL(new Blob([Uint8Array.from(atob(B[k]), c => c.charCodeAt(0))], { type: 'image/webp' }));
  const i = new Image(); i.src = U[k]; vor.push(i);
}
window.BILD3D = null; C.vor3d = vor;
const pic = (k, vb, x, y, w, more) => `<svg viewBox="${vb}" ${more || ''} aria-hidden="true"><image href="${U[k]}" x="${x}" y="${y}" width="${w}" height="${w}"/></svg>`;
const ware = k => pic(k, '0 0 64 64', -4, -3, 72), item = C.item, gen = C.gen, face = C.face;
C.item = (c, l) => U[c + l] ? ware(c + l) : item(c, l);
C.gen = c => U['g' + c] ? ware('g' + c) : gen(c);
C.face = (w, m) => { const k = 'p' + w + (['froh', 'oh', 'ernst'].includes(m) ? m : ''); return U[k] ? pic(k, '0 0 64 64', 0, 0, 64, 'preserveAspectRatio="xMidYMax slice"') : face(w, m); };
C.sym3d = (k, alt) => U['i' + k] ? `<i>${pic('i' + k, '0 0 24 24', -1, -1, 26)}</i>` : alt;

/* Die Bucht wird nach dem Zeichnen einmal in ein 3D-Bild umgerechnet. Geht das nicht, bleibt die flache Bucht */
let last = null, aus = false, nr = 0;
// Orte, die es schon als echtes 3D-Modell gibt (Kapitel -> Bauplan). Ohne WebGL bleibt die gemalte Bucht
const ORTE = { 0: 'cafe', 1: 'hotel', 2: 'garten', 3: 'bad', 4: 'laden', 5: 'hof', 6: 'luna', 7: 'winter', 8: 'zoo', 9: 'burg', 10: 'pirat', 11: 'sterne' }; let alt = null, ohneGL = false;
function ort(el, svg, n, kap, done, key) {
  const zeig = q => { el.querySelectorAll('canvas').forEach(x => x.remove()); el.appendChild(q.cv); svg.classList.add('weg'); };
  svg.classList.add('weg'); if (alt && alt.kap === kap) zeig(alt); if (alt && alt.key === key) return;
  setTimeout(() => {
    const w = el.clientWidth, h = el.clientHeight; if (n !== nr || !svg.isConnected || !w) return;
    try {
      const px = Math.min(1100, w * Math.min(2.5, (window.devicePixelRatio || 1) * w / 412)) | 0, py = px * h / w | 0, gl = document.createElement('canvas'), cv = document.createElement('canvas');
      gl.width = cv.width = px; gl.height = cv.height = py; const r = window.ORT3D.bild(gl, window.ORT3D[ORTE[kap]](done - C.CHAPTERS[kap].start)); if (r.fehler) throw new Error('GL ' + r.fehler);
      cv.getContext('2d').drawImage(gl, 0, 0); const x = gl.getContext('webgl2').getExtension('WEBGL_lose_context'); if (x) x.loseContext();
      alt = { kap, key, cv }; zeig(alt);
    } catch (e) { ohneGL = true; svg.classList.remove('weg'); el.querySelectorAll('canvas').forEach(x => x.remove()); C.bucht3d(el, -1, key); }
  }, 40);
}
const f = (id, b) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="${b.x - 9}" y="${b.y - 9}" width="${b.width + 18}" height="${b.height + 20}" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="h"/><feDiffuseLighting in="h" surfaceScale="6" diffuseConstant="1.27" lighting-color="#fff6ea" result="d"><feDistantLight azimuth="238" elevation="52"/></feDiffuseLighting><feColorMatrix in="d" values=".56 0 0 0 .47 0 .66 0 0 .36 0 0 .60 0 .42 0 0 0 1 0" result="d2"/><feBlend in="SourceGraphic" in2="d2" mode="multiply" result="m"/><feSpecularLighting in="h" surfaceScale="6" specularConstant=".2" specularExponent="16" lighting-color="#ffffff" result="s"><feDistantLight azimuth="238" elevation="48"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="m" in2="SourceAlpha" operator="in" result="m2"/><feComposite in="m2" in2="s2" operator="arithmetic" k2="1" k3="1" result="k"/><feComposite in="k" in2="SourceAlpha" operator="in" result="k2"/><feGaussianBlur in="SourceAlpha" stdDeviation="2.2"/><feOffset dx="2" dy="4"/><feColorMatrix values="0 0 0 0 .22 0 0 0 0 .07 0 0 0 0 .1 0 0 0 .34 0" result="z"/><feMerge><feMergeNode in="z"/><feMergeNode in="k2"/></feMerge></filter>`;
function zeigen(el, svg, cv) { el.insertBefore(cv, svg); svg.classList.add('nur'); }
C.bucht3d = function (el, fresh, key) {
  const svg = el.querySelector('svg'), n = ++nr, [done, kap] = key.split(',').map(Number); if (!svg) return;
  if (ORTE[kap] && window.ORT3D && !ohneGL) return ort(el, svg, n, kap, done, key);
  if (aus) return;
  if (last && last.key === key && fresh < 0) { zeigen(el, svg, last.cv); return; }
  setTimeout(() => {
    try {
      const w = el.clientWidth, h = el.clientHeight; if (n !== nr || !svg.isConnected || !w) return;
      const t0 = performance.now(), form = 'rect,path,circle,ellipse', q = svg.cloneNode(true), neu = q.querySelectorAll(form); let defs = '';
      svg.querySelectorAll(form).forEach((a, i) => {
        if (!(a.getAttribute('fill') || '').startsWith('url(#l') || !a.closest('g[stroke]')) return;
        const b = a.getBBox(); if (b.width > 215 || b.height > 215 || b.width < 3 || b.height < 3) return;
        defs += f('t' + i, b); neu[i].setAttribute('filter', `url(#t${i})`); neu[i].setAttribute('stroke', 'none');
      });
      q.querySelectorAll('.cloud,.waves').forEach(x => x.remove());
      const txt = new XMLSerializer().serializeToString(q);
      new Set((txt.match(/url\(["']?#[^)"']+/g) || []).map(u => u.split('#')[1])).forEach(d => { const e = document.getElementById(d); if (e && !svg.contains(e)) defs += new XMLSerializer().serializeToString(e); });
      const px = Math.min(1100, w * Math.min(2, (window.devicePixelRatio || 1) * w / 412)) | 0, py = px * h / w | 0, i = new Image();
      i.onload = () => {
        try {
          const cv = document.createElement('canvas'); cv.width = px; cv.height = py; cv.getContext('2d').drawImage(i, 0, 0, px, py);
          last = { key, cv }; if (performance.now() - t0 > 6000) aus = true; // zu langsames Handy: kuenftig flach
          if (n === nr && svg.isConnected) zeigen(el, svg, cv);
        } catch (e) { aus = true; }
      };
      i.onerror = () => { aus = true; };
      i.src = 'data:image/svg+xml,' + encodeURIComponent(txt.replace('<svg ', `<svg width="${px}" height="${py}" `).replace('>', `><defs>${defs}</defs>`));
    } catch (e) { aus = true; }
  }, fresh < 0 ? 60 : 1700);
};
})();
