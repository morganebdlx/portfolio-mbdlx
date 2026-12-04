import ProjectCard from "./ProjectCard";
import projects from "../data/projects.json";
import "./Projects.css";

const categories = [
  { id: "personnel", label: "Projet personnel" },
  { id: "alternance", label: "Alternance · Studio Lab" },
  { id: "stage", label: "Stage · Inside Therapeutics" },
  { id: "formation", label: "Formation" },
];

function Projects() {
  return (
    <section className="projects-section edito-section" id="projects">
      <div className="edito-bar">
        <span>Portfolio</span>
        <span>Développement web</span>
        <span>Formation &amp; entreprise</span>
        <span>{projects.length} projets</span>
      </div>

      <div className="projects-heading edito-grid">
        <div className="edito-crop">
          <h1 className="edito-title">Archives</h1>
        </div>
        <p className="projects-heading-text">Une sélection de projets web, réalisés en formation et en entreprise.</p>
      </div>

      <div className="archive-layout">
        <nav className="archive-index">
          <p>Projets</p>
          {categories.map((category) => (
            <div className="archive-index-group" key={category.id}>
              <span>{category.label}</span>
              {projects
                .filter((project) => project.category === category.id)
                .map((project) => (
                  <a key={project.number} href={"#projet-" + project.number}>{project.title}</a>
                ))}
            </div>
          ))}
        </nav>

        <div className="archive-content">
          {categories.map((category) => {
            const list = projects.filter((project) => project.category === category.id);
            return (
              <section className="projects-category" key={category.id}>
                <div className="archive-divider">
                  <h2>{category.label}</h2>
                  <span>{list.length} {list.length > 1 ? "projets" : "projet"}</span>
                </div>
                <div className="projects-container">
                  {list.map((project) => (
                    <ProjectCard key={project.number} project={project} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
