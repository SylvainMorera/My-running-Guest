#!/usr/bin/env node
// Vérifie qu'un niveau de Pompon peut être terminé : un robot joue le niveau en anticipant
// (il essaie « rien », saut court, moyen, long, glissade sur 0,8 s et garde la première action sans danger).
// Usage : node tools/pompon-robot.js [numéro de niveau, 1 par défaut]   (nécessite Playwright et Chromium)
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const n = (parseInt(process.argv[2], 10) || 1) - 1;

(async () => {
  const navigateur = await chromium.launch();
  const page = await navigateur.newPage({ viewport: { width: 844, height: 390 } });
  const erreurs = []; page.on('pageerror', e => erreurs.push(e.message));
  await page.goto('file://' + path.join(__dirname, '..', 'pompon', 'index.html'));
  const r = await page.evaluate((n) => {
    const st = nouvelEtat(n), dt = 1 / 120, vue = 300;
    const actions = [
      { nom: 'rien', f: () => ({}) },
      { nom: 'tape', f: t => t < 0.03 ? { saut: t < dt, sautTenu: true } : {} },
      { nom: 'moyen', f: t => t < 0.15 ? { saut: t < dt, sautTenu: true } : {} },
      { nom: 'long', f: t => t < 0.4 ? { saut: t < dt, sautTenu: true } : {} },
      { nom: 'glisse', f: t => t < 0.6 ? { glisse: true } : {} }
    ];
    const entree = e => ({ saut: !!e.saut, sautTenu: !!e.sautTenu, glisse: !!e.glisse });
    function sur(S0, a) {
      const S = structuredClone(S0), v = S.vies, x0 = S.p.x; let t = 0;
      while (t < 0.8) {
        etape(S, entree(a.f(t)), dt, vue); t += dt;
        if (S.vies < v || S.p.mort > 0 || S.p.y > HAUT - 8) return false;
        if (S.fini) return true;
      }
      return S.p.x - x0 >= S.vitesse * 0.8 * 0.7;     // bloqué contre une marche = échec
    }
    const journal = []; let enCours = null, tAct = 0, pas = 0;
    while (!st.fini && !st.perdu && pas < 120 * 400) {
      if (!enCours && pas % 4 === 0) {
        const c = actions.find(a => sur(st, a)) || actions[0];
        if (c.nom !== 'rien') { enCours = c; tAct = 0; }
      }
      const v = st.vies;
      etape(st, entree(enCours ? enCours.f(tAct) : {}), dt, vue); st.ev.length = 0;
      if (st.vies < v) journal.push('vie perdue vers x=' + Math.round(st.p.x) + ' (colonne ' + Math.floor(st.p.x / 16) + ')');
      if (enCours) { tAct += dt; if (tAct > 0.05 && (st.p.auSol || tAct > 0.7)) enCours = null; }
      pas++;
    }
    return { termine: st.fini, duree_s: +st.temps.toFixed(1), vies: st.vies, carottes: st.carottesNiveau + '/' + st.totalCarottes,
      ennemis_battus: st.ennemisBattus, journal };
  }, n);
  console.log(JSON.stringify(r, null, 1));
  if (erreurs.length) console.log('Erreurs :', erreurs);
  await navigateur.close();
  process.exit(r.termine && !erreurs.length ? 0 : 1);
})();
