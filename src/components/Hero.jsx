import { ZodiacCapricorn } from "lucide-react";
import portrait from "../assets/images/morgane_paysage_web.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <figure className="hero-portrait">
        <img className="hero-portrait-image" src={portrait} alt="Portrait de Morgane Bourdillon" />
      </figure>
      <p className="hero-label hero-label-dev">Développeuse <span><ZodiacCapricorn size="1em" /></span></p>
      <p className="hero-label hero-label-create">Créative <span><ZodiacCapricorn size="1em" /></span></p>
      <p className="hero-label hero-label-web">Front-end <span><ZodiacCapricorn size="1em" /></span></p>
      <p className="hero-label hero-label-product">Produit <span><ZodiacCapricorn size="1em" /></span></p>
      <div className="hero-bar edito-bar">
        <h1 className="hero-location">Portfolio personnel · Bordeaux, France</h1>
        <span>Développeuse front-end</span>
        <span>Alternance · Studio Lab</span>
        <span>Défiler ↓</span>
      </div>
    </section>
  );
}

export default Hero;
