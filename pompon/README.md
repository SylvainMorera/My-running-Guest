# Pompon — La Grande Fuite

Jeu de plateforme à course automatique pour téléphone, en pixel art haute définition. Les chasseurs ont volé la Carotte d'Or : Pompon le lapin traverse 5 contrées pour la reprendre. Tous les dessins et les sons sont générés dans le code, sans fichier externe.

**État :** seul le niveau 1, La Prairie, est jouable. Les niveaux 2 à 5 apparaissent sur la carte avec la mention « bientôt ».

## Jouer sur iPhone

1. Une fois le dossier publié sur `main`, ouvre `https://sylvainmorera.github.io/My-running-Guest/pompon/` dans Safari.
2. Touche Partager, puis « Sur l'écran d'accueil ».

Après une première ouverture avec réseau, le jeu marche aussi sans connexion.

## Commandes

- **SAUTER** :
  - un appui court donne un petit saut ;
  - un appui long donne un grand saut ;
  - un appui juste avant d'atterrir est mémorisé, et le saut part au contact du sol ;
  - le double saut arrive au niveau 2.
- **GLISSER**, à tenir : Pompon se baisse pour passer sous les branches basses.
- **Sur ordinateur** : Espace ou flèche du haut pour sauter, flèche du bas pour glisser, Échap pour mettre en pause.

## Règles

- **Vies** : 3 au début de chaque niveau. On en perd une en touchant un ennemi ou une branche, ou en tombant dans un ravin. Après une vie perdue, on repart du début, ou du drapeau de mi-parcours s'il a été passé.
- **Ennemis** : on les bat en sautant sur leur tête, et Pompon rebondit.
  - **Renardeau** : il court vers Pompon.
  - **Hérisson** : quand ses piquants sont sortis, on ne peut pas lui sauter dessus.
  - **Corbeau** : il plonge sur Pompon.
  - **Taupe** : elle surgit de sa butte quand Pompon approche ; on peut lui sauter dessus quand elle est sortie.
  - **Essaim d'abeilles** : il zigzague au ras du sol ; on ne peut pas l'écraser, il faut l'éviter.
  - **Chasseur à bouchons** : il tire des bouchons, un coup bas (à sauter) puis un coup haut (à glisser dessous). On ne peut pas le battre, mais son chapeau sert de tremplin.
- **Plateformes mobiles** : elles montent et descendent au-dessus des ravins et portent Pompon.
- **Poursuite** : un chasseur suit Pompon. La jauge sous les vies montre son avance ; elle diminue doucement avec le temps, remonte avec les carottes et les ennemis battus, et baisse quand Pompon est touché. Si elle tombe à zéro, Pompon est rattrapé et perd une vie.
- **Carottes d'Or** : 3 par niveau, cachées en hauteur. La carte garde celles déjà trouvées.
- **Score et combos** : carotte 10 points, ennemi 100 points multipliés par le nombre d'ennemis écrasés sans toucher le sol, Carotte d'Or 1 000, bonus 200, et 500 par vie restante à l'arrivée. Le record de chaque niveau est gardé.
- **Carottes ramassées** : elles sont gardées quand on perd une vie ; le compte repart à zéro seulement quand on recommence le niveau.
- **Bonus** :

  | Bonus | Effet |
  |---|---|
  | 🥕 Carotte | 100 carottes donnent une vie en plus |
  | 🍀 Trèfle à 4 feuilles | +1 vie |
  | 🌰 Gland bouclier | protège d'un coup |
  | 🫐 Myrtille turbo | 5 s de vitesse et d'invincibilité, les ennemis touchés sont éjectés |
  | 🪶 Plume | 8 s de vol plané |
  | Trèfle doré (aimant) | 8 s pendant lesquelles les carottes proches sont attirées |

- **Étoiles**, de 1 à 3 :
  - une pour l'arrivée ;
  - une pour au moins 80 % des carottes du niveau ;
  - une pour aucune vie perdue **et** les 3 Carottes d'Or.

  Le niveau suivant s'ouvre quand le précédent est réussi. La progression est gardée sur le téléphone.

## Fichiers

- `index.html` : tout le jeu.
  - Les niveaux sont décrits par la classe `Constructeur` et les fonctions `niveau1()`…
  - Les réglages de saut sont dans `PHY`.
- `manifest.webmanifest`, `sw.js`, `icons/` : installation et jeu hors connexion. Incrémente `VERSION` dans `sw.js` à chaque modification.
- `../tools/pompon-robot.js` : vérifie qu'un niveau peut être terminé (`node tools/pompon-robot.js 1`).
- `../tools/build-lapin-icons.js pompon` : régénère les icônes.
