# Lapin Runner

Jeu de course sans fin pour téléphone, en pixel art : un lapin saute par-dessus des buissons, des renards et des chasseurs, et ramasse des carottes. Tous les dessins sont originaux et générés dans le code, ainsi que les sons. Les personnages sont dessinés en haute définition : deux pixels de dessin par pixel de jeu, avec un contour, des reflets et des ombres. Il n'y a aucun fichier externe.

## Jouer sur iPhone

1. Le dossier doit être publié avec GitHub Pages (branche `main`, dossier `/ (root)`).
2. Dans **Safari**, ouvre `https://sylvainmorera.github.io/My-running-Guest/lapin/`.
3. Touche **Partager**, puis **« Sur l'écran d'accueil »**.
4. Lance le jeu depuis son icône. Après une première ouverture avec réseau, il marche hors connexion.

## Règles

- **Bouton SAUTER** : un appui court donne un petit saut, un appui long un grand saut. Toucher le décor fait aussi sauter. Sur ordinateur, utilise Espace ou la flèche du haut.
- **Obstacles** :
  - **buisson** : un petit saut suffit ;
  - **double buisson** : il faut un saut plus long ;
  - **renard** : il court vers le lapin ;
  - **chasseur** : il est grand, il faut un appui long.
- **Ordre d'apparition** :
  - dès le départ : les buissons ;
  - à partir de 80 points : les renards ;
  - à partir de 200 points : les chasseurs et les doubles buissons.
- **Carottes** : +50 points chacune.
- **Vitesse** : elle augmente avec le score.
- **Paliers** : un son est joué tous les 100 points.
- **Jour et nuit** : le décor alterne tous les 700 points.
- **Record** : il est gardé dans le navigateur du téléphone.
- **Son** : le bouton ♪ le coupe ou le remet. Sur iPhone, le son des pages web peut être coupé quand l'interrupteur silencieux est activé.
- **Vibration au choc** : elle marche sur Android. Safari sur iPhone ne permet pas aux pages web de faire vibrer le téléphone, donc il n'y a pas de vibration sur iPhone.

## Fichiers

- `index.html` : tout le jeu (dessins, sons, règles). Les réglages sont dans l'objet `REGLAGES`.
- `manifest.webmanifest`, `sw.js`, `icons/` : installation sur l'écran d'accueil et jeu hors connexion. Incrémente `VERSION` dans `sw.js` à chaque modification.
- `../tools/build-lapin-icons.js` : régénère les icônes à partir du dessin du lapin du jeu (`node tools/build-lapin-icons.js`, nécessite Playwright).
