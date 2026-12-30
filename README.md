# DAILY MIND — prototype PWA

Application web progressive (PWA) en français, anglais, allemand et espagnol. Parcours de 5 000 niveaux, profil personnel et synchronisation contrôlée du compte via Supabase.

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
- Le parcours principal comprend 5 000 niveaux, chacun composé de logique, observation et calcul mental.
- Les 100 premiers niveaux limitent la difficulté difficile à 20 % des niveaux.
- Les questions sont générées à partir de plusieurs familles de variantes, selon le mode et la difficulté.
- Le profil, le pseudo, l’avatar et la photo sont enregistrés localement sur l’appareil ; les sauvegardes JSON incluent désormais le profil.
- L’authentification par e-mail et mot de passe est connectée à Supabase ; la confirmation d’adresse e-mail est demandée à la création du compte.
- Le profil et la progression peuvent être comparés, envoyés vers le compte ou récupérés depuis celui-ci sur un autre appareil. Les transferts restent manuels et demandent une confirmation en cas de différence.
- La session de connexion est conservée par Supabase ; lorsque l’application revient en ligne ou au premier plan dans Paramètres, elle relance uniquement la vérification. Aucun transfert automatique n’est effectué.
- Les classements en ligne, la monnaie virtuelle et les aides en jeu ne sont pas encore activés.
- Le premier chargement doit être effectué en ligne avant l'utilisation hors connexion.
- Les polices distantes sont facultatives ; le jeu reste utilisable avec les polices système.

## Préparer la synchronisation du compte
- `supabase-sync.sql` : migration additive à exécuter dans **Supabase → SQL Editor** pour créer le stockage privé du profil et de la progression, avec politiques RLS et écriture conditionnelle par révision.
- Cette migration ne modifie pas les huit tables existantes et ne supprime aucune donnée.
- La synchronisation du profil et de la progression est disponible depuis Paramètres après connexion : l’application compare d’abord les données locales et en ligne, puis demande un choix explicite en cas de différence.
- Avant une restauration depuis le compte, une copie de sécurité locale horodatée est conservée sous une clé `dailyMind_pre_sync_backup_…`. La synchronisation ne remplace jamais silencieusement une sauvegarde distante.
