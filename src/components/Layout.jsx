import { Link, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '../data/products';
import { getSeo } from '../seo';
import monogram from '../assets/monogramme-3eb-noir.png';
import wordmark from '../assets/b-ecom-better-logo.png';

const AnnouncementBar = () => (
  <div className="announcement">Livraison offerte dès {FREE_SHIPPING_THRESHOLD} € d'achat</div>
);

const Header = () => {
  const { count, total } = useCart();
  const remaining = FREE_SHIPPING_THRESHOLD - total;
  return (
    <header className="header">
      <div className="header__inner">
        <nav aria-label="Menu" className="header__nav">
          <Link to="/#drop">Shop</Link>
          <Link to="/produit/t-shirt-bb-ts001/">T-shirts</Link>
          <Link to="/produit/sweat-a-capuche-bb-zh008/">Sweats</Link>
          <Link to="/produit/ensemble-veste-zippee-jogging/">Ensembles</Link>
          <Link to="/#accessoires">Accessoires</Link>
        </nav>
        <Link to="/" aria-label="Become Better, accueil" className="header__logo">
          <img src={monogram} alt="Become Better" width="1200" height="417" />
        </Link>
        <div className="header__actions">
          <span className="header__shipping" aria-live="polite">
            {count > 0 && remaining > 0 ? `Plus que ${formatPrice(remaining)} pour la livraison offerte` : ''}
          </span>
          <span aria-label={`Panier, ${count} articles`}>Panier ({count})</span>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="footer__cols">
      <nav aria-label="Aide" className="footer__col">
        <span className="muted">Aide</span>
        <a href="#livraison">Livraison</a>
        <a href="#retours">Retours</a>
        <a href="#tailles">Guide des tailles</a>
        <a href="#contact">Contact</a>
      </nav>
      <nav aria-label="Infos" className="footer__col">
        <span className="muted">Infos</span>
        <a href="#a-propos">À propos</a>
        <a href="#cgv">CGV</a>
        <a href="#mentions">Mentions légales</a>
        <a href="#confidentialite">Confidentialité</a>
      </nav>
      <nav aria-label="Réseaux" className="footer__col">
        <span className="muted">Suivre</span>
        <a href="#instagram">Instagram</a>
        <a href="#tiktok">TikTok</a>
      </nav>
      <div className="footer__copy muted">© 2026 Become Better</div>
    </div>
    <img src={wordmark} alt="Become Better" className="footer__wordmark" width="1600" height="396" loading="lazy" />
  </footer>
);

const Toast = () => {
  const { toast, count } = useCart();
  if (!toast) return null;
  return (
    <div key={toast.id} role="status" className="toast fade">
      {toast.name} ajouté au panier ({count})
    </div>
  );
};

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Met à jour titre, description et URL canonique lors de la navigation côté client. */
const SeoUpdater = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getSeo(pathname);
    document.title = seo.title;
    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('link[rel="canonical"]', 'href', seo.canonical);
    setMeta('meta[property="og:url"]', 'content', seo.canonical);
    setMeta('meta[property="og:title"]', 'content', seo.title);
  }, [pathname]);
  return null;
};

const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

export const Layout = () => (
  <>
    <ScrollManager />
    <SeoUpdater />
    <div className="intro" aria-hidden="true">
      <img className="fade" src={monogram} alt="" width="1200" height="417" />
    </div>
    <AnnouncementBar />
    <Header />
    <main>
      <Outlet />
    </main>
    <Footer />
    <Toast />
  </>
);
