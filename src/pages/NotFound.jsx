import { Link } from 'react-router-dom';

export const NotFound = () => (
  <section className="statement">
    <h1>Page introuvable</h1>
    <p>Cette page n'existe pas ou a été déplacée.</p>
    <Link to="/" className="underline">Retour à l'accueil</Link>
  </section>
);
