import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Modal from "./Modal";
import "./ProjectCard.css";

function ProjectCard({ project }) {
  const [showVideo, setShowVideo] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="project-card" id={"projet-" + project.number}>
      {project.image ? (
        <figure className="project-visual project-image">
          <img src={project.image} alt={"Aperçu du projet " + project.title} loading="lazy" />
        </figure>
      ) : project.video ? (
        <figure className="project-visual project-image">
          <video src={project.video} muted playsInline preload="metadata" aria-hidden="true" />
        </figure>
      ) : (
        <div className="project-visual project-graphic">
          <span>{project.title}</span>
        </div>
      )}

      <div className="project-summary">
        <p className="project-card-topline"><span>Nº {project.number}</span>{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        {project.tags && (
          <ul className="project-tags" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        <div className="project-actions">
          {project.details && (
            <button
              type="button"
              className="text-link project-link project-button"
              aria-expanded={showDetails}
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails ? "Masquer le détail" : "Voir le détail"}
              <ChevronDown className="project-chevron" size="1.1em" />
            </button>
          )}
          {project.video && (
            <button type="button" className="text-link project-link project-button" onClick={() => setShowVideo(true)}>
              Voir la vidéo
            </button>
          )}
          {project.href && (
            <a className="text-link project-link project-button" href={project.href} target="_blank" rel="noreferrer">
              Découvrir le projet <ArrowUpRight size="1.1em" />
            </a>
          )}
        </div>
      </div>

      {project.details && showDetails && (
        <div className="project-details">
          {Object.entries(project.details).map(([title, text]) => (
            <div className="project-detail" key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      )}

      {showVideo && (
        <Modal title={project.title} className="modal-video" onClose={() => setShowVideo(false)}>
          <video src={project.video} controls autoPlay playsInline />
        </Modal>
      )}
    </article>
  );
}

export default ProjectCard;
