import React, { useState } from "react";
import { projectsData } from "../data/portfolioData";
import { Layers, CheckCircle2, ArrowUpRight, Sparkles, Eye } from "lucide-react";
import { GithubIcon } from "./Icons";
import ProjectModal from "./ProjectModal";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", ...Array.from(new Set(projectsData.map((p) => p.category)))];

  const filteredProjects = activeFilter === "All"
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="projects" className="projects-section">
      <div className="section-container hidden-on-scroll">
        {/* Section Heading */}
        <div className="section-header">
          <span className="section-pill">Portfolio Showcase</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Hands-on web applications developed using ASP.NET, C#, SQL database models, HTML, CSS, and JavaScript.
          </p>
        </div>


        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              {/* Project Card Media Frame - Click to Explore Details */}
              <div
                className="project-image-container"
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                aria-label={`Explore details for ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="project-image"
                />
                <div className="project-category-badge">
                  <Layers size={13} />
                  <span>{project.category}</span>
                </div>
                <div className="project-image-overlay">
                  <span className="view-project-hint">
                    Explore Details <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>

              {/* Project Card Content */}
              <div className="project-card-body">
                <div
                  className="project-title-row"
                  onClick={() => setSelectedProject(project)}
                  style={{ cursor: "pointer" }}
                >
                  <h3 className="project-title">{project.title}</h3>
                </div>

                <p className="project-tagline">{project.tagline}</p>
                <p className="project-desc">{project.description}</p>

                {/* Key Features */}
                <div className="project-features">
                  <h4 className="features-heading">Key Highlights:</h4>
                  <ul className="features-list">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="feature-item">
                        <CheckCircle2 size={14} className="feature-check-icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Tags */}
                <div className="project-tech-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="project-actions">
                  <button
                    type="button"
                    className="project-btn btn-explore"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Eye size={16} />
                    <span>Explore Details</span>
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn btn-code"
                  >
                    <GithubIcon size={16} />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="projects-callout">
          <div className="callout-icon">
            <Sparkles size={24} />
          </div>
          <div className="callout-text">
            <h4>Interested in seeing more code or collaboration?</h4>
            <p>I frequently build new components, experiment with APIs, and publish open-source modules.</p>
          </div>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="callout-btn"
          >
            <GithubIcon size={18} />
            <span>Visit My GitHub</span>
          </a>
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
