import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import portrait from "../assets/images/morgane_paysage_web.jpg";
import useDialog from "../hooks/useDialog";
import "./ContactModal.css";

const pages = [
  { tab: "Contact" },
  {
    tab: "Email",
    value: "morganebourdillon@gmail.com",
    link: "Écrire un email",
    href: "mailto:morganebourdillon@gmail.com",
  },
  {
    tab: "LinkedIn",
    value: "Morgane Bourdillon",
    link: "Voir mon profil",
    href: "https://www.linkedin.com/in/morgane-bourdillon-18929042",
  },
  {
    tab: "GitHub",
    value: "morganebdlx",
    link: "Voir mon GitHub",
    href: "https://github.com/morganebdlx",
  },
];

function ContactModal({ onClose }) {
  const [current, setCurrent] = useState(0);
  const page = pages[current];

  const dialogRef = useDialog(onClose);

  return (
    <div className="contact-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Me contacter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="contact-card">
          <button
            type="button"
            className={current === 0 ? "contact-close light" : "contact-close"}
            aria-label="Fermer"
            onClick={onClose}
          >
            <X size={22} />
          </button>

          {current === 0 ? (
            <div className="contact-page contact-cover" key="cover">
              <img src={portrait} alt="" />
              <div className="contact-bar">
                <span>Contact</span>
                <span>Bordeaux, France</span>
              </div>
              <div className="contact-cover-text">
                <h3>Me<br />contacter.</h3>
                <p>
                  En alternance chez Studio Lab.<br />
                  Ouverte aux opportunités en développement front-end et produit.
                </p>
                <p className="contact-small">Front-end · Produit</p>
              </div>
            </div>
          ) : (
            <div className="contact-page" key={page.tab}>
              <div className="contact-bar">
                <span>{page.tab}</span>
                <span>Nº {String(current).padStart(2, "0")} / {String(pages.length - 1).padStart(2, "0")}</span>
              </div>
              <p className="contact-value">{page.value}</p>
              <a
                className="contact-link"
                href={page.href}
                target={page.tab === "Email" ? "_self" : "_blank"}
                rel="noreferrer"
              >
                {page.link} <ArrowUpRight size="1.1em" />
              </a>
            </div>
          )}
        </div>

        <div className="contact-tabs">
          {pages.map((item, index) => (
            <button
              type="button"
              key={item.tab}
              aria-pressed={index === current}
              className={index === current ? "contact-tab active" : "contact-tab"}
              onClick={() => setCurrent(index)}
            >
              {item.tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContactModal;
