import React, { useState } from "react";
import { certificationsData, educationData } from "../data/portfolioData";
import { Award, GraduationCap, Database, Cloud, ShieldCheck, Code2, Calendar, CheckCircle } from "lucide-react";

function Experience() {
  const [activeTab, setActiveTab] = useState("all");

  const getCertIcon = (iconName) => {
    switch (iconName) {
      case "Database":
        return <Database size={24} />;
      case "Cloud":
        return <Cloud size={24} />;
      case "ShieldCheck":
        return <ShieldCheck size={24} />;
      case "Code2":
        return <Code2 size={24} />;
      default:
        return <Award size={24} />;
    }
  };

  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        {/* Section Heading */}
        <div className="section-header">
          <span className="section-pill">Credentials & Background</span>
          <h2 className="section-title">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Formal postgraduate education in MCA alongside verified certified courses in SQL, AWS, Cybersecurity, and Python.
          </p>
        </div>

        {/* View Toggle / Tabs */}
        <div className="tab-control-wrap">
          <div className="tab-controls">
            <button
              className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              <Award size={16} />
              <span>All Credentials</span>
            </button>
            <button
              className={`tab-btn ${activeTab === "certs" ? "active" : ""}`}
              onClick={() => setActiveTab("certs")}
            >
              <Award size={16} />
              <span>Certified Courses (4)</span>
            </button>
            <button
              className={`tab-btn ${activeTab === "education" ? "active" : ""}`}
              onClick={() => setActiveTab("education")}
            >
              <GraduationCap size={16} />
              <span>Academic Education</span>
            </button>
          </div>
        </div>

        <div className="credentials-layout">
          {/* Certifications Section */}
          {(activeTab === "all" || activeTab === "certs") && (
            <div className="certifications-block">
              <div className="sub-section-title-wrap">
                <div className="title-icon cert-title-icon">
                  <Award size={22} />
                </div>
                <div>
                  <h3 className="sub-section-title">Certified Specialized Courses</h3>
                  <p className="sub-section-desc">Industry-relevant technical certifications in key development domains</p>
                </div>
              </div>

              <div className="certs-grid">
                {certificationsData.map((cert) => (
                  <div key={cert.id} className="cert-card">
                    <div className="cert-card-top">
                      <div className="cert-icon-badge" style={{ backgroundColor: `${cert.color}18`, color: cert.color }}>
                        {getCertIcon(cert.icon)}
                      </div>
                      <span className="cert-verified-pill">
                        <CheckCircle size={14} />
                        <span>Verified Course</span>
                      </span>
                    </div>

                    <h4 className="cert-title">{cert.title}</h4>
                    <span className="cert-issuer">{cert.issuer}</span>
                    <p className="cert-description">{cert.description}</p>

                    <div className="cert-skills-wrap">
                      <span className="cert-skills-label">Core Competencies:</span>
                      <div className="cert-skill-tags">
                        {cert.skills.map((skill, sIdx) => (
                          <span key={sIdx} className="cert-skill-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          {(activeTab === "all" || activeTab === "education") && (
            <div className="education-block">
              <div className="sub-section-title-wrap">
                <div className="title-icon edu-title-icon">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h3 className="sub-section-title">Academic Background</h3>
                  <p className="sub-section-desc">Formal university education in Computer Applications and Software Systems</p>
                </div>
              </div>

              <div className="timeline-container">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="timeline-card">
                    <div className="timeline-marker">
                      <div className="timeline-dot"></div>
                      {idx !== educationData.length - 1 && <div className="timeline-line"></div>}
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <span className="timeline-period">
                          <Calendar size={14} />
                          {edu.period}
                        </span>
                        <span className="timeline-degree-badge">Degree Program</span>
                      </div>

                      <h4 className="timeline-title">{edu.degree}</h4>
                      <h5 className="timeline-institution">{edu.institution}</h5>
                      <p className="timeline-details">{edu.details}</p>

                      <div className="timeline-highlights">
                        <span className="th-chip"><Database size={13} /> Database Engineering</span>
                        <span className="th-chip"><Code2 size={13} /> Web Application Dev</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Experience;
