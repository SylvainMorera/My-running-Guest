# Pompon — design (validé le 19/12/2026)

- **But** : un jeu de plateforme à 5 niveaux pour iPhone, avec ravins à sauter, vies, boosters et ennemis sur lesquels on saute.
- **Univers** :
  - **histoire** : « La Grande Fuite de Pompon ». La Carotte d'Or a été volée par les chasseurs ;
  - **contrées** : la Prairie, la Forêt profonde, les Marais, la Montagne et le Campement ;
  - **ennemis** : renardeau, hérisson, corbeau, crapaud, chasseur à bouchons, et le Grand Chasseur comme boss ;
  - **boosters** : carotte, trèfle, gland bouclier, myrtille turbo, plume et trèfle aimant ;
  - **actions** : saut court ou long, rebond sur les ennemis, double saut à partir du niveau 2, glissade.
- **Choix de l'utilisateur** :
  - course automatique, avec les boutons SAUTER et GLISSER ;
  - l'univers proposé est gardé en entier.
- **Approche écartée** : le déplacement libre avec des flèches, moins adapté à un écran de téléphone.
- **Organisation** :
  - un second jeu dans le dossier `pompon/`, à côté de Lapin Runner ;
  - le niveau 1 d'abord, validé par l'utilisateur, puis les niveaux 2 à 5 et le boss.
- **Vérification** : chaque niveau doit être terminable par le robot `tools/pompon-robot.js`.
