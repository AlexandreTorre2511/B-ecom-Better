import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import photoFace from '../assets/photo-tshirt-face.jpg';
import photoDos from '../assets/photo-tshirt-dos.jpg';
import monogram from '../assets/monogramme-3eb-noir.png';

const drop = products.filter((p) => p.category === 'drop');
const accessories = products.filter((p) => p.category === 'accessoire');

const Section = ({ id, title, count, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="section">
    <div className="section__head">
      <h2 id={`${id}-title`}>{title}</h2>
      <span className="muted">{count} pièces</span>
    </div>
    <div className="grid">{children}</div>
  </section>
);

export const Home = () => (
  <>
    <section className="hero">
      <h1 className="sr-only">Become Better, streetwear premium homme et unisexe</h1>
      <img className="fade" src={photoFace} width="1086" height="1448" fetchPriority="high" alt="Deux hommes portant le T-shirt noir Become Better, monogramme brodé sur la poitrine" />
      <img className="fade" style={{ animationDelay: '0.15s' }} src={photoDos} width="1086" height="1448" alt="Vue de dos du T-shirt noir, inscription B-ECOM BETTER entre les épaules" />
      <div className="hero__caption">
        <span>Drop 01 · Hiver 2026</span>
        <Link to="/#drop" className="underline">Découvrir le Drop 01</Link>
      </div>
    </section>

    <Section id="drop" title="Drop 01" count={drop.length}>
      {drop.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </Section>

    <Section id="accessoires" title="Accessoires" count={accessories.length}>
      {accessories.map((p) => (
        <ProductCard key={p.slug} product={p} variant="photo" />
      ))}
    </Section>

    <section className="statement reveal">
      <img src={monogram} alt="" aria-hidden="true" width="1200" height="417" loading="lazy" />
      <p>
        Vêtements pensés pour durer.
        <br />
        Produits en petites séries, sans réassort.
      </p>
    </section>

    <section aria-labelledby="nl-title" className="newsletter">
      <h2 id="nl-title">Newsletter</h2>
      <p className="muted">Sois informé des prochains drops.</p>
      <form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="nl-email" className="sr-only">Adresse e-mail</label>
        <input id="nl-email" type="email" placeholder="ADRESSE E-MAIL" required />
        <button type="submit">S'inscrire</button>
      </form>
    </section>
  </>
);
