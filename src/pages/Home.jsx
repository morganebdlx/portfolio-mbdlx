import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import StackBanner from "../components/StackBanner";
import FeaturedProjectTile from "../components/FeaturedProjectTile";
import projects from "../data/projects.json";
import "./Home.css";

const featuredProjects = projects.filter((project) => project.featured);

function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <section className="home-projects edito-section" aria-labelledby="home-projects-title">
        <div className="edito-bar">
          <span>Portfolio</span>
          <span>Réalisations</span>
          <span>Sélection</span>
          <span>{featuredProjects.length} projets</span>
        </div>

        <div className="edito-crop">
          <h2 id="home-projects-title" className="home-projects-title edito-title">Projets</h2>
        </div>

        <div className="home-projects-tiles edito-grid">
          {featuredProjects.map((project) => (
            <FeaturedProjectTile key={project.number} project={project} />
          ))}
        </div>

        <div className="home-projects-bottom edito-grid">
          <p className="home-projects-motto edito-motto">Projets<br />sélectionnés.</p>
          <p className="home-projects-text">Une sélection de projets web, réalisés en formation et en entreprise.</p>
          <div className="home-projects-links edito-links">
            <Link to="/projets">Tous les projets</Link>
          </div>
        </div>
      </section>
      <StackBanner />
    </>
  );
}

export default Home;
