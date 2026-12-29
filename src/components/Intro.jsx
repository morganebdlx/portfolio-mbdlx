import "./Intro.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import imageAerien from "../assets/images/IMG_2665.JPG";
import imageWeb from "../assets/images/IMG_2664.JPG";
import imageQuotidien from "../assets/images/IMG_2666.JPG";
import ContactModal from "./ContactModal";

const facts = [
  ["Actuellement", "Alternance · Studio Lab"],
  ["Formation", "OpenClassrooms · Intégrateur web"],
  ["Avant", "Carrière dans l’aérien"],
];

const Intro = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="intro edito-section" aria-labelledby="intro-title">
      <div className="edito-bar">
        <span>À propos</span>
        <span>Morgane Bourdillon</span>
        <span>Développeuse front-end</span>
        <span>Bordeaux, France</span>
      </div>

      <div className="intro-top edito-grid">
        <figure className="intro-photo photo-grain intro-photo-small">
          <img src={imageAerien} alt="Affiche vintage Air France" />
        </figure>
        <dl className="intro-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <figure className="intro-photo photo-grain intro-photo-full">
          <img src={imageWeb} alt="Ordinateur portable posé sur un fauteuil en velours vert" />
        </figure>
        <figure className="intro-photo photo-grain intro-photo-side">
          <img src={imageQuotidien} alt="Table avec carnet, téléphone, café et viennoiserie" />
        </figure>
      </div>

      <h2 id="intro-title" className="intro-title edito-title">À propos</h2>

      <div className="intro-bottom edito-grid">
        <p className="intro-motto edito-motto">De l’idée<br />au projet.</p>
        <p>Je suis Morgane Bourdillon, développeuse front-end orientée produit. J’intègre des interfaces fidèles aux maquettes, en tenant compte de l’expérience utilisateur et de la cohérence du design system.</p>
        <p>Après une carrière dans l’aérien, j’ai choisi de me reconvertir dans le développement web. Je travaille aujourd’hui en alternance chez Studio Lab, en parallèle du parcours Intégrateur web d’OpenClassrooms.</p>
        <div className="intro-links edito-links">
          <Link to="/projets">Voir mes projets</Link>
          <button type="button" onClick={() => setIsOpen(true)}>Me contacter</button>
          <Link to="/a-propos">Mon parcours</Link>
        </div>
      </div>

      {isOpen && <ContactModal onClose={() => setIsOpen(false)} />}
    </section>
  );
};

export default Intro;
