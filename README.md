# Biblio Frontend

Application frontend de gestion de bibliothèque.

## Démarrage

1. Installer les dépendances :

```bash
npm install
```

2. Démarrer le serveur de développement :

```bash
npm run dev
```

3. Ouvrir le navigateur sur l'URL indiquée par Vite.

## Pages

- `/` : Landing page
- `/auth` : Écran d'authentification (login / inscription / reset)
- `/dashboard` : Tableau de bord des emprunts

## Notes

- `react-router-dom` a été installé pour le routage
- Le projet a été construit avec succès via `npm run build`

## Collaboration Git/GitHub

1. Créez un dépôt GitHub et liez-le à ce projet :

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<votre-utilisateur>/Biblio-Frontend.git
git push -u origin main
```

2. Créez une branche `develop` :

```bash
git checkout -b develop
git push -u origin develop
```

3. Chaque membre travaille sur sa branche :

- `feature/landing-page`
- `feature/auth`
- `feature/dashboard`
- `feature/style`

4. Ouvrez des Pull Requests vers `develop`, révisez-les puis mergez.

## Déploiement

- Utilisez Vercel, Netlify ou GitHub Pages.
- Déployez la branche `main`.
- Ajoutez le lien du projet déployé dans le README.
