import tshirt from '../assets/tshirt-bb-ts001.jpg';
import sweat from '../assets/sweat-bb-zh008.jpg';
import ensemble from '../assets/ensemble-veste-jogging.jpg';
import casquette from '../assets/casquette.jpg';
import mug from '../assets/mug.jpg';
import serviette from '../assets/serviette.jpg';
import carnet from '../assets/carnet.jpg';
import gourde from '../assets/gourde.jpg';
import bracelet from '../assets/bracelet.jpg';
import photoFace from '../assets/photo-tshirt-face.jpg';
import photoDos from '../assets/photo-tshirt-dos.jpg';

export const FREE_SHIPPING_THRESHOLD = 50;
export const SHIPPING_COST = 6.9;

const CLOTHING_COLORS = [
  { id: 'noir', name: 'Noir', hex: '#111111' },
  { id: 'ecru', name: 'Écru', hex: '#ECE7DD' },
  { id: 'gris', name: 'Gris chiné', hex: '#8C8C8C' },
];
const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const products = [
  {
    slug: 't-shirt-bb-ts001',
    seoTitle: 'T-shirt noir brodé 3eB',
    seoDescription: "T-shirt noir coupe droite en coton épais, monogramme 3eB brodé et B-ECOM BETTER au dos. 44,90 €, livraison offerte dès 50 €.",
    category: 'drop',
    name: 'T-shirt',
    ref: 'BB-TS001',
    price: 44.9,
    image: tshirt,
    width: 1600,
    height: 1600,
    imageAlt: 'T-shirt noir Become Better, vues de face et de dos',
    gallery: [
      { src: photoFace, width: 1086, height: 1448, alt: 'T-shirt porté de face, monogramme brodé sur la poitrine' },
      { src: photoDos, width: 1086, height: 1448, alt: 'T-shirt porté de dos, inscription B-ECOM BETTER' },
    ],
    description:
      'T-shirt coupe droite en coton épais. Monogramme 3eB brodé sur la poitrine, B-ECOM BETTER au dos.',
    colors: CLOTHING_COLORS,
    sizes: CLOTHING_SIZES,
  },
  {
    slug: 'sweat-a-capuche-bb-zh008',
    seoTitle: 'Sweat à capuche noir brodé 3eB',
    seoDescription: "Sweat à capuche noir, monogramme 3eB brodé et B-ECOM BETTER au dos. 74,90 €, livraison offerte dès 50 €.",
    category: 'drop',
    name: 'Sweat à capuche',
    ref: 'BB-ZH008',
    price: 74.9,
    image: sweat,
    width: 1600,
    height: 1600,
    imageAlt: 'Sweat à capuche noir Become Better, vues de face et de dos',
    description:
      'Sweat à capuche noir. Monogramme 3eB brodé sur la poitrine, B-ECOM BETTER au dos.',
    colors: CLOTHING_COLORS,
    sizes: CLOTHING_SIZES,
  },
  {
    slug: 'ensemble-veste-zippee-jogging',
    seoTitle: 'Ensemble veste zippée et jogging noir',
    seoDescription: "Ensemble veste zippée à capuche et pantalon de jogging noirs, monogramme 3eB brodé. 114,90 €, livraison offerte.",
    category: 'drop',
    name: 'Ensemble veste zippée + jogging',
    ref: 'Ensemble',
    price: 114.9,
    image: ensemble,
    width: 1600,
    height: 1600,
    imageAlt: 'Ensemble veste zippée à capuche et pantalon de jogging noirs, vues de face et de dos',
    description:
      'Veste zippée à capuche et pantalon de jogging assortis. Monogramme 3eB brodé, B-ECOM BETTER au dos de la veste.',
    colors: CLOTHING_COLORS,
    sizes: CLOTHING_SIZES,
  },
  { slug: 'casquette',
    seoTitle: 'Casquette noire brodée 3eB',
    seoDescription: "Casquette noire, monogramme 3eB brodé sur le devant et BECOME BETTER sur le côté. 39,90 €.", category: 'accessoire', name: 'Casquette', price: 39.9, image: casquette, width: 1120, height: 896, imageAlt: 'Casquette noire, monogramme 3eB brodé', description: 'Casquette noire, monogramme 3eB brodé sur le devant, BECOME BETTER sur le côté.' },
  { slug: 'mug',
    seoTitle: 'Mug noir mat 3eB',
    seoDescription: "Mug noir mat avec monogramme 3eB et inscription BECOME BETTER. 14,90 €.", category: 'accessoire', name: 'Mug', price: 14.9, image: mug, width: 1120, height: 896, imageAlt: 'Mug noir mat, monogramme 3eB et BECOME BETTER', description: 'Mug noir mat, monogramme 3eB et BECOME BETTER.' },
  { slug: 'serviette',
    seoTitle: 'Serviette noire brodée 3eB',
    seoDescription: "Serviette noire, monogramme 3eB et BECOME BETTER brodés. 29,90 €.", category: 'accessoire', name: 'Serviette', price: 29.9, image: serviette, width: 1120, height: 896, imageAlt: 'Serviette noire, monogramme 3eB brodé', description: 'Serviette noire, monogramme 3eB et BECOME BETTER brodés.' },
  { slug: 'carnet',
    seoTitle: 'Carnet noir à élastique 3eB',
    seoDescription: "Carnet noir à élastique, monogramme 3eB et BECOME BETTER sur la couverture. 24,90 €.", category: 'accessoire', name: 'Carnet', price: 24.9, image: carnet, width: 1120, height: 896, imageAlt: 'Carnet noir à élastique, monogramme 3eB', description: 'Carnet noir à élastique, monogramme 3eB et BECOME BETTER sur la couverture.' },
  { slug: 'gourde',
    seoTitle: 'Gourde noire inox 3eB',
    seoDescription: "Gourde noire à bouchon inox, BECOME BETTER à la verticale et monogramme 3eB. 19,90 €.", category: 'accessoire', name: 'Gourde', price: 19.9, image: gourde, width: 1120, height: 896, imageAlt: 'Gourde isotherme noire, BECOME BETTER à la verticale et monogramme 3eB', description: 'Gourde noire à bouchon inox, BECOME BETTER à la verticale et monogramme 3eB.' },
  { slug: 'bracelet',
    seoTitle: 'Bracelet tressé noir gravé',
    seoDescription: "Bracelet tressé noir ajustable, plaque en acier gravée BECOME BETTER. 34,90 €.", category: 'accessoire', name: 'Bracelet', price: 34.9, image: bracelet, width: 1120, height: 896, imageAlt: 'Bracelet tressé noir, plaque acier gravée BECOME BETTER', description: 'Bracelet tressé noir ajustable, plaque en acier gravée BECOME BETTER.' },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);

export const formatPrice = (value) =>
  value.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
