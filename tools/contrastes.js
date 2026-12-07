// Vérifie les contrastes (WCAG 2.1) de chaque palette de Renfo Cross, en clair et en sombre.
// Les couleurs sont lues dans le CSS de renfo-cross/index.html (rien n'est recopié à la main).
// Usage : node tools/contrastes.js [fichier.html|fichier.css]   → code de sortie 1 si un seuil échoue.
'use strict';
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, '..', 'renfo-cross', 'index.html'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// Blocs « sélecteur { --var: valeur; ... } » contenant des variables.
const blocs = [];
for (const m of src.matchAll(/([^{}]+)\{([^{}]*--[a-z0-9-]+\s*:[^{}]*)\}/g)) {
  const vars = {};
  for (const v of m[2].matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);?/g)) vars[v[1]] = v[2].trim();
  blocs.push({ sel: m[1].trim(), vars });
}
const THEMES = ['marine', 'sousbois', 'volt', 'brique'];
function jeu(theme, sombre) {
  const r = {};
  for (const b of blocs) {
    const sels = b.sel.split(',').map(s => s.trim());
    const ok = sels.some(s => {
      if (s === ':root') return true;
      if (s === ':root[data-mode="sombre"]') return sombre;
      if (s === `[data-theme="${theme}"]`) return true;
      if (s === `[data-theme="${theme}"][data-mode="sombre"]`) return sombre;
      return false;
    });
    if (ok) Object.assign(r, b.vars);
  }
  return r;
}
function rgba(c) {
  if (Array.isArray(c)) return c;
  c = c.trim();
  let m = c.match(/^#([0-9a-f]{6})$/i);
  if (m) return [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16)).concat(1);
  m = c.match(/^rgba?\(([^)]+)\)$/);
  if (m) { const p = m[1].split(',').map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  throw new Error('Couleur non lue : ' + c);
}
const sur = (avant, fond) => { const a = rgba(avant), f = rgba(fond); return [0, 1, 2].map(i => a[i] * a[3] + f[i] * (1 - a[3])).concat(1); };
const lum = c => { const l = c.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

let echecs = 0;
for (const t of THEMES) for (const sombre of [false, true]) {
  const v = jeu(t, sombre), c = n => v[n];
  const S = rgba(c('surface')), S2 = rgba(c('surface2')), F = rgba(c('fond'));
  const puce = sur(c('puce'), c('surface'));
  const tests = [
    ['texte / fond', c('texte'), F, 4.5], ['texte / surface', c('texte'), S, 4.5], ['texte / surface2', c('texte'), S2, 4.5],
    ['texte2 / surface', c('texte2'), S, 4.5], ['texte2 / surface2', c('texte2'), S2, 4.5], ['texte2 / fond', c('texte2'), F, 4.5],
    ['accent / surface', c('accent'), S, 4.5], ['accent / surface2', c('accent'), S2, 4.5], ['accent / puce', c('accent'), puce, 4.5],
    ['texte / puce', c('texte'), puce, 4.5],
    ['sur-plein / plein', c('sur-plein'), rgba(c('plein')), 4.5],
    ['bord-champ / surface', c('bord-champ'), S, 3], ['bord-champ / surface2', c('bord-champ'), S2, 3],
    ['s1 / surface', c('s1'), S, 3], ['s2 / surface', c('s2'), S, 3], ['s1 / surface2 (anneau)', c('s1'), S2, 3],
    ['ok / surface', c('ok'), S, 4.5], ['ok / ok-fond', c('ok'), rgba(c('ok-fond')), 4.5],
    ['alerte / alerte-fond', c('alerte'), rgba(c('alerte-fond')), 4.5], ['erreur / erreur-fond', c('erreur'), rgba(c('erreur-fond')), 4.5],
    ['erreur / surface', c('erreur'), S, 4.5],
    ['blanc / en-tête haut', '#FFFFFF', rgba(c('ecran-1')), 4.5], ['blanc / en-tête bas', '#FFFFFF', rgba(c('ecran-2')), 4.5],
    ['texte2 / barre d\'onglets', c('texte2'), sur(c('barre'), c('fond')), 4.5], ['accent / onglet actif', c('accent'), sur(c('puce'), sur(c('barre'), c('fond'))), 3],
  ];
  const lignes = tests.map(([nom, a, b, seuil]) => { const r = ratio(rgba(a), b); const ok = r >= seuil; if (!ok) echecs++; return (ok ? '  ok ' : '  ÉCHEC ') + nom + ' : ' + r.toFixed(2) + ' (min ' + seuil + ')'; });
  console.log(t + (sombre ? ' sombre' : ' clair'));
  lignes.filter(l => l.startsWith('  ÉCHEC') || process.env.TOUT).forEach(l => console.log(l));
}
console.log(echecs ? echecs + ' échec(s).' : 'Tous les contrastes passent.');
process.exit(echecs ? 1 : 0);
