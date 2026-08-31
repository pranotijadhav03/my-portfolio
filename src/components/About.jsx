import React from "react";
import { personalInfo } from "../data/portfolioData";
import { GraduationCap, Award, FolderKanban, CheckCircle2, ArrowRight, FileText } from "lucide-react";

function About({ onOpenResume }) {
  const highlights = [
    "Master of Computer Applications (MCA) student with strong academic foundation",
    "Proficient in ASP.NET, C#, and full-stack web development",
    "Experience in relational database design, SQL Server, and schema normalization",
    "Skilled in modern frontend technologies including React.js and CSS3",
    "Passionate about building scalable, secure, and user-centric software"
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container hidden-on-scroll">
        {/* Section Heading */}
        <div className="section-header" style={{ marginBottom: '24px' }}>
          <span className="section-pill">About Me</span>
          <div className="section-line"></div>
        </div>

        <div className="about-grid">
          {/* Visual Column */}
          <div className="about-visual-card">
            
            {/* Minimal Photo Card */}
            <div className="about-card-inner" style={{ overflow: 'hidden' }}>
              <div className="about-image-wrapper" style={{ height: '320px' }}>
                <img
                  src="/images/profile.jpeg"
                  alt={personalInfo.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              
              <div className="about-quick-specs" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: '16px', gap: '16px', background: 'var(--bg-card-subtle)', color: 'var(--text-heading)', fontSize: '13px', borderRadius: '12px', marginTop: '16px' }}>
                <div className="spec-item">
                  <span className="spec-label" style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '4px' }}>Education</span>
                  <span className="spec-val" style={{ fontWeight: '600' }}>MCA Student</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label" style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '4px' }}>Focus</span>
                  <span className="spec-val" style={{ fontWeight: '600' }}>Web Dev</span>
                </div>
                <div className="spec-item" style={{ gridColumn: '1 / -1' }}>
                  <span className="spec-label" style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '4px' }}>Location</span>
                  <span className="spec-val" style={{ fontWeight: '600' }}>{personalInfo.location.split(',')[0]}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Details Column */}
          <div className="about-details">
            <h3 className="about-tagline">{personalInfo.tagline}</h3>
            <div className="about-text-container">
              {personalInfo.aboutDetailed.split('\n\n').map((paragraph, index) => (
                <p key={index} className="about-text">
                  {paragraph}
                </p>
              ))}
            </div>
            
            <div className="about-stats-grid">
              <div className="about-stat-card">
                <div className="stat-card-icon color-primary">
                  <FolderKanban size={24} />
                </div>
                <div className="stat-card-info">
                  <span className="stat-value">3</span>
                  <span className="stat-label">Projects</span>
                </div>
              </div>
              <div className="about-stat-card">
                <div className="stat-card-icon color-warning">
                  <Award size={24} />
                </div>
                <div className="stat-card-info">
                  <span className="stat-value">4</span>
                  <span className="stat-label">Certificates</span>
                </div>
              </div>
              <div className="about-stat-card">
                <div className="stat-card-icon color-success">
                  <GraduationCap size={24} />
                </div>
                <div className="stat-card-info">
                  <span className="stat-value">MCA</span>
                  <span className="stat-label">Degree</span>
                </div>
              </div>
            </div>
            
            <div className="about-checklist">
              <h4 className="checklist-title">Core Competencies</h4>
              <div className="checklist-items">
                {highlights.map((item, idx) => (
                  <div key={idx} className="checklist-item">
                    <CheckCircle2 size={18} className="check-icon" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;