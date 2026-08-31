import React from "react";
import { ArrowRight, Mail, Sparkles, FileText, Terminal } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./Icons";

function Home({ onOpenResume }) {
  return (
    <section id="home" className="hero-section">
      {/* Background Decorative Ambient Blobs */}
      <div className="ambient-blob blob-1"></div>
      <div className="ambient-blob blob-2"></div>

      <div className="section-container hero-container">
        {/* Hero Left Content */}
        <div className="hero-content">
          {/* Status Badge */}
          <div className="status-badge">
            <span className="pulsing-dot"></span>
            <span>Available for Opportunities & Internships</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text name-reveal">{personalInfo.name}</span>
          </h1>

          <div className="hero-role-wrapper">
            <span className="role-prefix">Specializing in</span>
            <span className="hero-role-badge">
              <Sparkles size={16} className="sparkle-icon" />
              {personalInfo.role}
            </span>
          </div>

          <p className="hero-description">
            {personalInfo.about}
          </p>

          {/* Call to Actions */}
          <div className="hero-cta-group">
            <button onClick={onOpenResume} className="btn-primary" aria-label="View Resume">
              <FileText size={18} />
              <span>View Resume</span>
            </button>

            <a href="#contact" className="btn-secondary">
              <Mail size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-social-bar">
            <span className="social-label">Connect with me:</span>
            <div className="social-icon-links">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={19} />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={19} />
              </a>
              <a
                href={personalInfo.socials.email}
                className="social-btn"
                aria-label="Send Email"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Right Visuals - Simple Clean Profile Picture */}
        <div className="hero-visual">
          <div className="simple-avatar-wrapper">
            <div className="simple-avatar-frame">
              <img
                src="/images/profile.jpeg"
                alt={personalInfo.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;