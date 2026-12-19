// Adresse publique du site. À changer ici si tu passes sur un nom de domaine.
export const ORIGIN = 'https://alexandretorre2511.github.io';
export const BASE = import.meta.env.BASE_URL; // '/B-ecom-Better/'
export const SITE_URL = ORIGIN + BASE;
export const SITE_NAME = 'Become Better';
export const LOCALE = 'fr_FR';

export const absoluteUrl = (path = '') => ORIGIN + BASE + path.replace(/^\//, '');
export const absoluteAsset = (assetUrl) => (assetUrl.startsWith('http') ? assetUrl : ORIGIN + assetUrl);
