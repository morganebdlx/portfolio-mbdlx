import { useState } from "react";
import "./Header.css";
import { Link, NavLink } from "react-router-dom";
import ContactModal from "./ContactModal";


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
  <header className="header">
        <div className="header-content edito-bar">
        <Link to="/" className="logo-content">
            Morgane Bourdillon
        </Link>
          <nav className="nav-menu" aria-label="Navigation principale">
            <ul>
              <li><NavLink to="/projets">Projets</NavLink></li>
              <li><NavLink to="/a-propos">À propos</NavLink></li>
              <li><button type="button" onClick={() => setIsOpen(true)}>Contact</button></li>
            </ul>
          </nav>
        </div>

        {isOpen && <ContactModal onClose={() => setIsOpen(false)} />}
  </header>
);
}

export default Header;
