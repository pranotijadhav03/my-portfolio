import React, { useState, useEffect } from "react";
import { personalInfo } from "../data/portfolioData";
import { ArrowUp, Mail, Heart, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span>{personalInfo.name}</span>
              <span className="logo-dot">.</span>
            </a>
            <p className="footer-tagline">
              MCA Student & Aspiring Software Developer dedicated to engineering elegant, high-impact digital solutions.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="footer-nav">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Me</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#experience">Education & Certs</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Certifications Quick View */}
          <div className="footer-certs">
            <h4 className="footer-heading">Verified Certifications</h4>
            <ul className="footer-certs-list">
              <li>SQL Database Specialization</li>
              <li>AWS Cloud Foundations</li>
              <li>Cybersecurity Defense</li>
              <li>Python Programming & OOP</li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="footer-social-panel">
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-social-icons">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={personalInfo.socials.email}
                className="footer-social-btn"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Divider */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="built-with">
            Designed & Built with <Heart size={14} className="heart-icon" /> using React & Vite
          </p>
        </div>
      </div>

      {/* Floating Scroll To Top Button */}
      <button
        className={`scroll-top-btn ${showScrollTop ? "visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}

export default Footer;
