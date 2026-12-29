import { useState } from "react";
import { Link } from "react-router-dom";
import ContactModal from "../components/ContactModal";
import Photo from "../assets/images/morgane_paysage_web.jpg";
import ImageAerien from "../assets/images/IMG_2665.JPG";
import "./About.css";

const timeline = [
  ["2015–2017", "Aérien", "Hôtesse de l’air chez China Eastern Airlines, entre Paris et Shanghai."],
  ["2018", "Aérien", "Hôtesse de l’air chez Joon, filiale d’Air France."],
  ["2019", "Aérien", "Passage chez Air France, sur long-courrier."],
  ["Octobre 2024", "Web", "Bootcamp Le Wagon à Bordeaux : Ruby on Rails, JavaScript, SQL et Git."],
  ["Début 2025", "Web", "Stage chez Inside Therapeutics : développement et mise en production du calculateur de formulation LNP."],
  ["Depuis septembre 2025", "Web", "Alternance chez Studio Lab et parcours Intégrateur web d’OpenClassrooms."],
];

const education = [
  ["Le Wagon", "Titre RNCP niveau 6 · 2024"],
  ["OpenClassrooms", "Intégrateur web · en cours"],
];

export default function About() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="about-page">
      <section className="about-hero edito-section" aria-labelledby="about-title">
        <div className="edito-bar">
          <span>À propos</span>
          <span>Morgane Bourdillon</span>
          <span>Développeuse front-end</span>
          <span>Bordeaux, France</span>
        </div>

        <div className="edito-crop">
          <h1 id="about-title" className="about-title edito-title">Parcours</h1>
        </div>

        <div className="about-lead edito-grid">
          <figure className="about-photo">
            <img src={Photo} alt="Portrait de Morgane Bourdillon" />
          </figure>
          <p className="about-motto edito-motto">De l’aérien<br />au web.</p>
          <div className="about-lead-text">
            <p>Je suis Morgane Bourdillon, développeuse front-end orientée produit. J’intègre des interfaces fidèles aux maquettes, attentives à l’expérience utilisateur et à la cohérence du design system.</p>
            <p>Après plusieurs années en tant qu’hôtesse de l’air, j’ai choisi en 2024 de me reconvertir dans le développement web. Je travaille aujourd’hui chez Studio Lab et poursuis le parcours Intégrateur web d’OpenClassrooms.</p>
          </div>
        </div>
      </section>

      <section className="about-journey edito-section" aria-labelledby="about-journey-title">
        <div className="about-divider">
          <h2 id="about-journey-title">Mon parcours</h2>
          <span>{timeline.length} étapes</span>
        </div>
        <div className="journey-layout edito-grid">
          <figure className="journey-poster">
            <div className="photo-grain">
              <img src={ImageAerien} alt="Affiche vintage Air France" />
            </div>
            <figcaption>
              <span>Fig. 01</span>
              <strong>Avant le web, l’aérien.</strong>
              <small>Paris · Shanghai · Long-courrier</small>
            </figcaption>
          </figure>
          <ol className="journey-list">
            {timeline.map(([date, sector, text], index) => (
              <li className="journey-row" data-sector={sector} key={date}>
                <span className="journey-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="journey-date">{date}</span>
                <span className="journey-sector">{sector}</span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-approach edito-section" aria-labelledby="about-approach-title">
        <div className="about-divider">
          <h2 id="about-approach-title">Ma façon de travailler</h2>
          <span>Méthode &amp; formation</span>
        </div>
        <div className="about-approach-grid edito-grid">
          <p className="about-approach-motto edito-motto">Rigueur<br />&amp; soin.</p>
          <p>Je suis minutieuse dans l’intégration des maquettes et attentive au SEO et à l’accessibilité dès le début d’un projet. Je travaille avec rigueur et je tiens les délais.</p>
          <p>Je souhaite évoluer vers un profil hybride entre développement et produit, avec davantage de gestion de projet et de transmission.</p>
          <dl className="about-education">
            {education.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-links edito-links">
          <Link to="/projets">Voir mes projets</Link>
          <button type="button" onClick={() => setIsOpen(true)}>Me contacter</button>
        </div>
      </section>

      {isOpen && <ContactModal onClose={() => setIsOpen(false)} />}
    </div>
  );
}
