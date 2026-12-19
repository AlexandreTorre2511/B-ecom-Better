# B-ECOM BETTER

Site vitrine e-commerce de la marque Become Better, en React (Vite).

## Lancer en local

```bash
npm install
npm run dev
```

## Publier sur GitHub Pages

```bash
npm run deploy
```

La commande compile le site, génère une page HTML par article (pré-rendu), le sitemap et le robots.txt, puis pousse le résultat sur la branche `gh-pages`.
Dans les réglages du dépôt (Settings > Pages), la source doit être la branche `gh-pages`, dossier `/ (root)`.

## Où modifier quoi

- Produits, prix, descriptions, photos : `src/data/products.js`
- Seuil de livraison offerte et frais de port : `src/data/products.js`
- Styles : `src/styles.css`
- Accueil : `src/pages/Home.jsx`
- Fiche produit : `src/pages/Product.jsx`
- Images : `src/assets/`
- Titres et descriptions SEO de chaque article : champs `seoTitle` et `seoDescription` dans `src/data/products.js`
- Adresse du site (URL canonique, sitemap) : `src/config.js` et `base` dans `vite.config.js`

## Pages générées

- `/` accueil
- `/produit/<slug>/` une page par article (9 au total)
- `sitemap.xml`, `robots.txt`, `404.html`
