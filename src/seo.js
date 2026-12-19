import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST, getProduct, products } from './data/products';
import { SITE_NAME, SITE_URL, absoluteAsset, absoluteUrl } from './config';
import heroImage from './assets/photo-tshirt-face.jpg';
import logo from './assets/monogramme-3eb-noir.png';

const HOME_TITLE = 'Become Better · Streetwear premium homme et unisexe';
const HOME_DESCRIPTION =
  "Become Better : T-shirts, sweats à capuche, ensembles et accessoires brodés du monogramme 3eB. Séries limitées, livraison offerte dès 50 € d'achat.";

export const productPath = (slug) => `produit/${slug}/`;

const organization = {
  '@type': 'Organization',
  '@id': SITE_URL + '#organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteAsset(logo),
};

const productJsonLd = (p) => {
  const url = absoluteUrl(productPath(p.slug));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.seoTitle,
      description: p.description,
      image: [absoluteAsset(p.image), ...(p.gallery || []).map((g) => absoluteAsset(g.src))],
      sku: p.ref && p.ref.startsWith('BB-') ? p.ref : p.slug,
      brand: { '@type': 'Brand', name: SITE_NAME },
      ...(p.colors ? { color: p.colors.map((c) => c.name).join(', ') } : {}),
      offers: {
        '@type': 'Offer',
        url,
        priceCurrency: 'EUR',
        price: p.price.toFixed(2),
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@id': SITE_URL + '#organization' },
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          shippingRate: {
            '@type': 'MonetaryAmount',
            value: (p.price >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST).toFixed(2),
            currency: 'EUR',
          },
          shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'FR' },
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: p.category === 'drop' ? 'Drop 01' : 'Accessoires',
          item: SITE_URL + (p.category === 'drop' ? '#drop' : '#accessoires'),
        },
        { '@type': 'ListItem', position: 3, name: p.name, item: url },
      ],
    },
  ];
};

const homeJsonLd = () => [
  { '@context': 'https://schema.org', ...organization },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'fr-FR',
    publisher: { '@id': SITE_URL + '#organization' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(productPath(p.slug)),
      name: p.seoTitle,
    })),
  },
];

/** Métadonnées d'une page à partir de son chemin (sans le préfixe du site). */
export const getSeo = (path) => {
  const match = path.match(/^\/?produit\/([^/]+)\/?$/);
  const product = match && getProduct(match[1]);
  if (product) {
    return {
      title: `${product.seoTitle} · ${SITE_NAME}`,
      description: product.seoDescription,
      canonical: absoluteUrl(productPath(product.slug)),
      image: absoluteAsset(product.image),
      imageAlt: product.imageAlt,
      type: 'product',
      price: product.price,
      jsonLd: productJsonLd(product),
    };
  }
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: SITE_URL,
    image: absoluteAsset(heroImage),
    imageAlt: 'Deux hommes portant le T-shirt noir Become Better',
    type: 'website',
    jsonLd: homeJsonLd(),
  };
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Balises <head> complètes pour le rendu statique. */
export const renderHead = (seo, { noindex = false } = {}) =>
  [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}">`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">`,
    noindex ? '' : `<link rel="canonical" href="${seo.canonical}">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:locale" content="fr_FR">`,
    `<meta property="og:type" content="${seo.type}">`,
    `<meta property="og:title" content="${esc(seo.title)}">`,
    `<meta property="og:description" content="${esc(seo.description)}">`,
    `<meta property="og:url" content="${seo.canonical}">`,
    `<meta property="og:image" content="${seo.image}">`,
    `<meta property="og:image:alt" content="${esc(seo.imageAlt)}">`,
    seo.price ? `<meta property="product:price:amount" content="${seo.price.toFixed(2)}">` : '',
    seo.price ? `<meta property="product:price:currency" content="EUR">` : '',
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(seo.title)}">`,
    `<meta name="twitter:description" content="${esc(seo.description)}">`,
    `<meta name="twitter:image" content="${seo.image}">`,
    ...seo.jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ]
    .filter(Boolean)
    .join('\n    ');
