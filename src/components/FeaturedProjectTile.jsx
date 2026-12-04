import { Link } from "react-router-dom";
import "./FeaturedProjectTile.css";

function FeaturedProjectTile({ project, className }) {
  return (
    <Link className={"featured-tile " + (className || "")} to={"/projets#projet-" + project.number}>
      {project.image ? (
        <img src={project.image} alt="" />
      ) : project.video ? (
        <video src={project.video} muted playsInline preload="metadata" aria-hidden="true" />
      ) : (
        <span className="featured-tile-art">{project.title}</span>
      )}
      <span className="featured-tile-caption">
        <span className="featured-tile-number">Nº {project.number}</span>
        <strong>{project.title}</strong>
        <small>{project.type}</small>
      </span>
    </Link>
  );
}

export default FeaturedProjectTile;
