import { Link } from "react-router-dom";

import "./Projects.css";

function Projects() {
  return (
    <section id="projects">
      <h2>Featured Projects</h2>

      <div className="project-grid">

        <Link to="/Cardsage" className="project-card">
          <h3>CardSage</h3>
          <p>View project →</p>
        </Link>

        <Link to="/Cybermart" className="project-card">
          <h3>CyberMart</h3>
          <p>View project →</p>
        </Link>

        <Link to="/Jate" className="project-card">
          <h3>JATE</h3>
          <p>View project →</p>
        </Link>

        <Link to="/Social" className="project-card">
          <h3>Social Network API</h3>
          <p>View project →</p>
        </Link>

      </div>
    </section>
  );
}

export default Projects;