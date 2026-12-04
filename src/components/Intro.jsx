import "./Intro.css";
import { Link } from "react-router-dom";
import portrait from "../assets/images/morgane_paysage_web.jpg";

const facts = [
  ["Actuellement", "Alternance · Studio Lab"],
  ["Formation", "OpenClassrooms · Intégrateur web"],
  ["Avant", "Carrière dans l’aérien"],
];

const Intro = () => (
  <section className="intro edito-section" aria-labelledby="intro-title">
    <div className="edito-bar">
      <span>À propos</span>
      <span>Morgane Bourdillon</span>
      <span>Développeuse front-end</span>
      <span>Bordeaux, France</span>
    </div>

    <div className="intro-top edito-grid">
      <figure className="intro-photo intro-photo-face" aria-hidden="true">
        <img src={portrait} alt="" />
      </figure>
      <dl className="intro-facts">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <figure className="intro-photo intro-photo-full">
        <img src={portrait} alt="Morgane Bourdillon, accroupie, travaille sur son ordinateur portable" />
      </figure>
      <figure className="intro-photo intro-photo-hands" aria-hidden="true">
        <img src={portrait} alt="" />
      </figure>
    </div>

    <h2 id="intro-title" className="intro-title edito-title">À propos</h2>

    <div className="intro-bottom edito-grid">
      <p className="intro-motto edito-motto">De l’idée<br />au projet.</p>
      <p>Je suis Morgane Bourdillon, développeuse front-end orientée produit. J’intègre des interfaces fidèles aux maquettes, en tenant compte de l’expérience utilisateur et de la cohérence du design system.</p>
      <p>Après une carrière dans l’aérien, j’ai choisi de me reconvertir dans le développement web. Je travaille aujourd’hui en alternance chez Studio Lab, en parallèle du parcours Intégrateur web d’OpenClassrooms.</p>
      <div className="intro-links edito-links">
        <Link to="/projets">Voir mes projets</Link>
        <a href="mailto:morganebourdillon@gmail.com">Me contacter</a>
        <Link to="/a-propos">Mon parcours</Link>
      </div>
    </div>
  </section>
);

export default Intro;
