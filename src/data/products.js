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
    slug: 'tshirt-bb-ts001',
    category: 'drop',
    name: 'T-shirt',
    ref: 'BB-TS001',
    price: 44.9,
    image: tshirt,
    imageAlt: 'T-shirt noir Become Better, vues de face et de dos',
    gallery: [
      { src: photoFace, alt: 'T-shirt porté de face, monogramme brodé sur la poitrine' },
      { src: photoDos, alt: 'T-shirt porté de dos, inscription B-ECOM BETTER' },
    ],
    description:
      'T-shirt coupe droite en coton épais. Monogramme 3eB brodé sur la poitrine, B-ECOM BETTER au dos.',
    colors: CLOTHING_COLORS,
    sizes: CLOTHING_SIZES,
  },
  {
    slug: 'sweat-bb-zh008',
    category: 'drop',
    name: 'Sweat à capuche',
    ref: 'BB-ZH008',
    price: 74.9,
    image: sweat,
    imageAlt: 'Sweat à capuche noir Become Better, vues de face et de dos',
    description:
      'Sweat à capuche noir. Monogramme 3eB brodé sur la poitrine, B-ECOM BETTER au dos.',
    colors: CLOTHING_COLORS,
    sizes: CLOTHING_SIZES,
  },
  {
    slug: 'ensemble-veste-jogging',
    category: 'drop',
    name: 'Ensemble veste zippée + jogging',
    ref: 'Ensemble',
    price: 114.9,
    image: ensemble,
    imageAlt: 'Ensemble veste zippée à capuche et pantalon de jogging noirs, vues de face et de dos',
    description:
      'Veste zippée à capuche et pantalon de jogging assortis. Monogramme 3eB brodé, B-ECOM BETTER au dos de la veste.',
    colors: CLOTHING_COLORS,
    sizes: CLOTHING_SIZES,
  },
  { slug: 'casquette', category: 'accessoire', name: 'Casquette', price: 39.9, image: casquette, imageAlt: 'Casquette noire, monogramme 3eB brodé', description: 'Casquette noire, monogramme 3eB brodé sur le devant, BECOME BETTER sur le côté.' },
  { slug: 'mug', category: 'accessoire', name: 'Mug', price: 14.9, image: mug, imageAlt: 'Mug noir mat, monogramme 3eB et BECOME BETTER', description: 'Mug noir mat, monogramme 3eB et BECOME BETTER.' },
  { slug: 'serviette', category: 'accessoire', name: 'Serviette', price: 29.9, image: serviette, imageAlt: 'Serviette noire, monogramme 3eB brodé', description: 'Serviette noire, monogramme 3eB et BECOME BETTER brodés.' },
  { slug: 'carnet', category: 'accessoire', name: 'Carnet', price: 24.9, image: carnet, imageAlt: 'Carnet noir à élastique, monogramme 3eB', description: 'Carnet noir à élastique, monogramme 3eB et BECOME BETTER sur la couverture.' },
  { slug: 'gourde', category: 'accessoire', name: 'Gourde', price: 19.9, image: gourde, imageAlt: 'Gourde isotherme noire, BECOME BETTER à la verticale et monogramme 3eB', description: 'Gourde noire à bouchon inox, BECOME BETTER à la verticale et monogramme 3eB.' },
  { slug: 'bracelet', category: 'accessoire', name: 'Bracelet', price: 34.9, image: bracelet, imageAlt: 'Bracelet tressé noir, plaque acier gravée BECOME BETTER', description: 'Bracelet tressé noir ajustable, plaque en acier gravée BECOME BETTER.' },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);

export const formatPrice = (value) =>
  value.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
