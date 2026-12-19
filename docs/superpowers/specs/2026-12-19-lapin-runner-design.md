# Lapin Runner — design (validé le 19/12/2026)

- **But** : un jeu de course sans fin, dans l'esprit du jeu du dinosaure de Chrome, à jouer sur iPhone.
- **Personnages** : un lapin, avec pour obstacles des buissons, des renards et des chasseurs.
- **Choix de l'utilisateur** :
  - appli web installable (PWA) dans le dossier `lapin/`, publiée avec GitHub Pages ;
  - iPhone ;
  - style pixel art rétro ;
  - bonus : sons, jour et nuit, vibration au choc, carottes à ramasser.
- **Commandes** : un gros bouton SAUTER. Un appui court donne un petit saut, un appui long un grand saut.
- **Approches écartées** :
  - APK Android : ne fonctionne pas sur iPhone ;
  - application iOS native : demande un compte développeur Apple et Xcode.
- **Limite connue** : pas de vibration sur iPhone, car Safari ne permet pas aux pages web de faire vibrer le téléphone.
