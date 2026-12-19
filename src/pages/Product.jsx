import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST, formatPrice, getProduct, products } from '../data/products';

const ColorPicker = ({ colors, value, onChange }) => (
  <div className="option">
    <span className="muted">Couleur : {colors.find((c) => c.id === value)?.name}</span>
    <div className="option__row">
      {colors.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-label={c.name}
          aria-pressed={c.id === value}
          className="swatch"
          onClick={() => onChange(c.id)}
        >
          <span style={{ background: c.hex }} />
        </button>
      ))}
    </div>
  </div>
);

const SizePicker = ({ sizes, value, onChange }) => (
  <div className="option">
    <div className="option__head">
      <span className="muted">Taille</span>
      <a href="#infos" className="underline-static">Guide des tailles</a>
    </div>
    <div className="option__row option__row--wrap">
      {sizes.map((s) => (
        <button key={s} type="button" aria-pressed={s === value} className="size" onClick={() => onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  </div>
);

const ProductDetail = ({ product }) => {
  const { addItem } = useCart();
  const [color, setColor] = useState(product.colors?.[0].id);
  const [size, setSize] = useState(product.sizes ? 'M' : undefined);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, { color, size });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4);

  return (
    <>
      <nav aria-label="Fil d'Ariane" className="breadcrumb">
        <ol>
          <li><Link to="/">Accueil</Link></li>
          <li>
            <Link to={product.category === 'drop' ? '/#drop' : '/#accessoires'}>
              {product.category === 'drop' ? 'Drop 01' : 'Accessoires'}
            </Link>
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>
      <div className="product">
        <div className="product__gallery">
          <img className={`fade product__main product__main--${product.category}`} src={product.image} alt={product.imageAlt} width={product.width} height={product.height} fetchPriority="high" />
          {product.gallery && (
            <div className="product__thumbs">
              {product.gallery.map((g) => (
                <img key={g.src} className="reveal" src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" />
              ))}
            </div>
          )}
        </div>

        <div className="product__info">
          <div className="product__title">
            <h1>{product.name}</h1>
            {product.ref && product.ref !== 'Ensemble' && <span className="muted">Réf. {product.ref}</span>}
            <span className="product__price">{formatPrice(product.price)}</span>
          </div>

          {product.colors && <ColorPicker colors={product.colors} value={color} onChange={setColor} />}
          {product.sizes && <SizePicker sizes={product.sizes} value={size} onChange={setSize} />}

          <button type="button" className="buy" onClick={handleAdd}>
            {added ? 'Ajouté au panier' : 'Ajouter au panier'}
          </button>

          <p className="product__desc">{product.description}</p>

          <div id="infos" className="accordion">
            <details>
              <summary>Composition et entretien <span aria-hidden="true">+</span></summary>
              <p>[COMPOSITION]</p>
            </details>
            {product.sizes && (
              <details>
                <summary>Coupe <span aria-hidden="true">+</span></summary>
                <p>Coupe oversize. Prends ta taille habituelle pour un tombé ample.</p>
              </details>
            )}
            <details>
              <summary>Livraison et retours <span aria-hidden="true">+</span></summary>
              <p>
                Livraison {formatPrice(SHIPPING_COST)}, offerte dès {FREE_SHIPPING_THRESHOLD} € d'achat. Retours sous 30 jours.
              </p>
            </details>
          </div>
        </div>
      </div>

      <section aria-labelledby="also-title" className="section">
        <div className="section__head">
          <h2 id="also-title">Tu aimeras aussi</h2>
          <Link to="/" className="underline">Toute la collection</Link>
        </div>
        <div className="grid">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} variant={p.category === 'accessoire' ? 'photo' : 'square'} />
          ))}
        </div>
      </section>
    </>
  );
};

export const Product = () => {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <Navigate to="/" replace />;
  return <ProductDetail key={product.slug} product={product} />;
};
