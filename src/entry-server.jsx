import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import { getSeo, renderHead, productPath } from './seo';
import { products } from './data/products';
import { SITE_URL } from './config';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Rend une page : `path` est relatif au site, ex. '' ou 'produit/casquette/'. */
export const render = (path, options = {}) => {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={basename + '/' + path} basename={basename}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const seo = options.seo || getSeo('/' + path);
  return { html, head: renderHead(seo, options) };
};

export const routes = ['', ...products.map((p) => productPath(p.slug))];
export const siteUrl = SITE_URL;
export const notFoundSeo = {
  title: 'Page introuvable · Become Better',
  description: "Cette page n'existe pas ou a été déplacée. Retrouve toute la collection Become Better sur l'accueil.",
  canonical: SITE_URL,
  image: getSeo('/').image,
  imageAlt: getSeo('/').imageAlt,
  type: 'website',
  jsonLd: [],
};
