import React from "react";
import { X, CheckCircle2, Layers, Code2, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="project-modal-overlay" onClick={onClose}>
      <div className="project-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="project-modal-close" onClick={onClose} aria-label="Close Project Details">
          <X size={20} />
        </button>

        {/* Modal Media Banner */}
        <div className="project-modal-banner">
          <img src={project.image} alt={project.title} className="project-modal-img" />
          <div className="project-modal-banner-overlay">
            <span className="project-modal-category">
              <Layers size={14} />
              <span>{project.category}</span>
            </span>
            <h2 className="project-modal-title">{project.title}</h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="project-modal-body">
          <p className="project-modal-tagline">{project.tagline}</p>

          <div className="project-modal-section">
            <h3 className="project-modal-heading">Project Overview</h3>
            <p className="project-modal-desc">{project.description}</p>
          </div>

          <div className="project-modal-section">
            <h3 className="project-modal-heading">Key Features & Highlights</h3>
            <div className="project-modal-features">
              {project.features.map((feature, idx) => (
                <div key={idx} className="modal-feature-item">
                  <CheckCircle2 size={16} className="modal-feature-icon" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="project-modal-section">
            <h3 className="project-modal-heading">Technologies & Architecture</h3>
            <div className="project-modal-tags">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="project-modal-tag">
                  <Code2 size={13} />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="project-modal-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-modal-btn btn-github"
            >
              <GithubIcon size={18} />
              <span>View Source Code on GitHub</span>
            </a>
            <button className="project-modal-btn btn-dismiss" onClick={onClose}>
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
