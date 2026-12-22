# Denis Vuong — Portfolio

Le site statique utilise Node.js pour générer les cinq pages à partir de `build.mjs`. Les médias, la feuille de style, les polices et le script de navigation sont dans `public/`.

## Aperçu

Lancer `npm ci`, puis `npm run dev` avec Node.js et Python 3. Ouvrir [le site local](http://127.0.0.1:5173/). Relancer `npm run build` après une modification.

## CV

Pour actualiser le CV, remplacer `public/DenisVuong_cv.pdf` par le nouveau PDF et relancer `npm run build`.

## Publication

Le workflow `.github/workflows/deploy.yml` lance `npm ci` et `npm run build` à chaque envoi sur `main`. Il publie uniquement le contenu de `dist/` sur `gh-pages`. Les archives de l’ancien site restent à part dans `backup_old_portfolio/`.
