#!/usr/bin/env node
// Génère les icônes PNG de Lapin Runner ou de Pompon (180, 192, 512 px) à partir du dessin du lapin du jeu.
// Le lapin est dessiné par le jeu lui-même (<dossier>/index.html), qu'on ouvre dans Chromium avec Playwright.
// Pour Pompon, une carotte est ajoutée à côté du lapin.
// Dessin : le lapin en gros pixels sur un ciel bleu, avec une bande de sol ; il reste dans la zone sûre de 80 %.
// Usage : node tools/build-lapin-icons.js [lapin|pompon]  (nécessite le paquet « playwright » et son navigateur Chromium)
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dossier = process.argv[2] || 'lapin';
const racine = path.join(__dirname, '..', dossier);

(async () => {
  const navigateur = await chromium.launch();
  const page = await navigateur.newPage();
  await page.goto('file://' + path.join(racine, 'index.html'));
  for (const t of [180, 192, 512]) {
    const donnees = await page.evaluate(({ taille, avecCarotte }) => {
      const c = document.createElement('canvas');
      c.width = taille; c.height = taille;
      const x = c.getContext('2d');
      x.imageSmoothingEnabled = false;
      const u = taille / 48;                         // grille de 48 x 48 cases
      x.fillStyle = '#8fd3f4'; x.fillRect(0, 0, taille, taille);
      x.fillStyle = '#5fbf3f'; x.fillRect(0, Math.round(39 * u), taille, Math.ceil(2 * u));
      x.fillStyle = '#c98a4b'; x.fillRect(0, Math.round(41 * u), taille, taille);
      const im = SPR.lapin1;                         // 34 x 34 (32 + contour)
      x.drawImage(im, Math.round(7 * u), Math.round(8 * u), Math.round(im.width * u), Math.round(im.height * u));
      if (avecCarotte) { const ca = SPR.carotte; x.drawImage(ca, Math.round(33 * u), Math.round(22 * u), Math.round(ca.width * u * 0.9), Math.round(ca.height * u * 0.9)); }
      return c.toDataURL('image/png').split(',')[1];
    }, { taille: t, avecCarotte: dossier === 'pompon' });
    fs.writeFileSync(path.join(racine, 'icons', 'icon-' + t + '.png'), Buffer.from(donnees, 'base64'));
    console.log('icons/icon-' + t + '.png');
  }
  await navigateur.close();
})();
