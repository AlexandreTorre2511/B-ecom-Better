import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

export const ProductCard = ({ product, variant = 'square' }) => {
  const { addItem } = useCart();
  const href = `/produit/${product.slug}/`;
  return (
    <article className={`card reveal card--${variant}`}>
      <div className="card__media">
        <Link to={href}>
          <img src={product.image} alt={product.imageAlt} width={product.width} height={product.height} loading="lazy" />
        </Link>
        <button type="button" className="card__add" onClick={() => addItem(product)}>
          Ajout rapide
        </button>
      </div>
      <div className="card__info">
        <h3>
          <Link to={href}>{product.name}</Link>
        </h3>
        <span className="muted">
          {product.ref ? `${product.ref} · ` : ''}
          {formatPrice(product.price)}
        </span>
      </div>
    </article>
  );
};
