#!/usr/bin/env node
// Génère les icônes PNG de Lapin Runner (180, 192, 512 px) sans dépendance ni service externe.
// Dessin : le sprite du lapin (lu dans lapin/index.html) agrandi en gros pixels,
// sur un ciel bleu avec une bande de sol. Le lapin reste dans la zone sûre centrale de 80 %.
// Usage : node tools/build-lapin-icons.js
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const racine = path.join(__dirname, '..', 'lapin');
const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
const PAL = Function('return ' + html.match(/const PAL = (\{[\s\S]*?\});/)[1])();
const bloc1 = html.match(/lapin1: \[([\s\S]*?)\]/)[1];
const LAPIN = bloc1.match(/"([^"]*)"/g).map(s => s.slice(1, -1));

function hex(c) { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
const CIEL = hex('#8fd3f4'), HERBE = hex('#5fbf3f'), TERRE = hex('#c98a4b');

// Grille logique de 24 x 24 cases : lapin 16 x 16 centré, sol en bas.
function caseCouleur(cx, cy) {
  if (cy >= 19) return cy === 19 ? HERBE : TERRE;
  const lx = cx - 4, ly = cy - 3;
  if (lx >= 0 && lx < 16 && ly >= 0 && ly < 16) {
    const ch = (LAPIN[ly] || '')[lx];
    if (ch && PAL[ch]) return hex(PAL[ch]);
  }
  return CIEL;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    let c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function bloc(type, data) {
  const lg = Buffer.alloc(4); lg.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([lg, td, crc]);
}
function png(taille) {
  const brut = Buffer.alloc((taille * 3 + 1) * taille);
  for (let y = 0; y < taille; y++) {
    brut[y * (taille * 3 + 1)] = 0;
    for (let x = 0; x < taille; x++) {
      const c = caseCouleur(Math.floor(x * 24 / taille), Math.floor(y * 24 / taille));
      const i = y * (taille * 3 + 1) + 1 + x * 3;
      brut[i] = c[0]; brut[i + 1] = c[1]; brut[i + 2] = c[2];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(taille, 0); ihdr.writeUInt32BE(taille, 4);
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    bloc('IHDR', ihdr), bloc('IDAT', zlib.deflateSync(brut)), bloc('IEND', Buffer.alloc(0))
  ]);
}
for (const t of [180, 192, 512]) {
  fs.writeFileSync(path.join(racine, 'icons', 'icon-' + t + '.png'), png(t));
  console.log('icons/icon-' + t + '.png');
}
