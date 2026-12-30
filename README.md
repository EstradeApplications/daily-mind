# DAILY MIND — prototype PWA

Application web progressive (PWA) en français, anglais, allemand et espagnol. Parcours de 5 000 niveaux, sans compte ni serveur à ce stade.

## Fichiers
- `index.html` : structure de l'application
- `style.css` : identité visuelle responsive
- `game.js` : moteur de jeu, énigmes, score et stockage local
- `manifest.json` : configuration PWA
- `service-worker.js` : cache hors ligne
- `icons/` : icônes de l'application

## Publier gratuitement avec GitHub Pages
1. Créer un compte sur https://github.com si nécessaire.
2. Créer un dépôt public nommé `daily-mind`.
3. Envoyer tous les fichiers et le dossier `icons` à la racine du dépôt.
4. Dans le dépôt, ouvrir **Settings → Pages**.
5. Dans **Build and deployment**, choisir **Deploy from a branch**.
6. Sélectionner la branche `main` et le dossier `/ (root)`, puis enregistrer.
7. Attendre la publication. L'application est publiée à l'adresse : https://EstradeApplications.github.io/daily-mind/.

## Installer sur Android
1. Ouvrir l'adresse publiée dans Chrome sur Android.
2. Ouvrir le menu ⋮.
3. Choisir **Installer l'application** ou **Ajouter à l'écran d'accueil**.
4. Lancer DAILY MIND depuis son icône.

## Notes de prototype
- Les scores sont stockés sur l'appareil (localStorage).
- Effacer les données du navigateur peut supprimer les scores.
- Le parcours principal comprend 5 000 niveaux, chacun composé de logique, observation et calcul mental.\n- Les 100 premiers niveaux limitent la difficulté difficile à 20 % des niveaux.\n- Les questions sont générées à partir de plusieurs familles de variantes, selon le mode et la difficulté.
- Les publicités, classements et comptes ne sont pas inclus dans cette version.
- Le premier chargement doit être effectué en ligne avant l'utilisation hors connexion.
- Les polices distantes sont facultatives ; le jeu reste utilisable avec les polices système.
