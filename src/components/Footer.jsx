import { useState } from "react";
import { Link } from "react-router-dom";
import ContactModal from "./ContactModal";
import "./Footer.css";

function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer className="footer edito-section">
      <div className="edito-bar">
        <span>Contact</span>
        <span>Morgane Bourdillon</span>
        <span>Bordeaux, France</span>
        <span>© {year}</span>
      </div>

      <button type="button" className="footer-title edito-title" onClick={() => setIsOpen(true)}>
        Contact
      </button>

      <div className="footer-bottom edito-grid">
        <p className="footer-motto edito-motto">Ouverte aux<br />opportunités.</p>

        <nav className="footer-col footer-nav" aria-label="Navigation du pied de page">
          <span>Pages</span>
          <Link to="/a-propos">À propos</Link>
          <Link to="/projets">Projets</Link>
          <button type="button" onClick={() => setIsOpen(true)}>Contact</button>
        </nav>

        <div className="footer-col">
          <span>Réseaux</span>
          <a href="https://www.linkedin.com/in/morgane-bourdillon-18929042" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/morganebdlx" target="_blank" rel="noreferrer">GitHub</a>
        </div>

        <div className="footer-col footer-mail">
          <span>Email</span>
          <a href="mailto:morganebourdillon@gmail.com">morganebourdillon@gmail.com</a>
        </div>
      </div>

      {isOpen && <ContactModal onClose={() => setIsOpen(false)} />}
    </footer>
  );
}

export default Footer;
