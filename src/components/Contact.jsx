import React, { useState } from "react";
import { personalInfo } from "../data/portfolioData";
import { Mail, MapPin, Send, Copy, Check, Sparkles, MessageSquare } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ state: "error", msg: "Please fill in all required fields." });
      return;
    }

    setStatus({ state: "submitting", msg: "Sending your message..." });

    // Simulate reliable form submission
    setTimeout(() => {
      setStatus({
        state: "success",
        msg: "Thank you! Your message has been sent successfully. I will get back to you shortly."
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus({ state: "idle", msg: "" }), 6000);
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container hidden-on-scroll">
        {/* Section Heading */}
        <div className="section-header">
          <span className="section-pill">Get In Touch</span>
          <h2 className="section-title">
            Let's Discuss & <span className="gradient-text">Collaborate</span>
          </h2>
          <p className="section-subtitle">
            Whether you have a job opportunity, project inquiry, or just want to connect, my inbox is always open!
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Contact Info */}
          <div className="contact-info-panel">
            <div className="contact-card-highlight">
              <div className="contact-badge">
                <Sparkles size={16} />
                <span>Open for Roles</span>
              </div>
              <h3 className="contact-info-title">Let's build something remarkable together.</h3>
              <p className="contact-info-desc">
                Currently looking for Web Developer positions, Graduate Engineering roles, and collaborative projects.
              </p>
            </div>

            {/* Channels List */}
            <div className="contact-channels">
              {/* Email Card */}
              <div className="channel-card">
                <div className="channel-icon-box">
                  <Mail size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Email Address</span>
                  <a href={`mailto:${personalInfo.email}`} className="channel-value">
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="channel-card">
                <div className="channel-icon-box">
                  <MapPin size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Location</span>
                  <span className="channel-value">{personalInfo.location}</span>
                </div>
              </div>

              {/* LinkedIn Card */}
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="channel-card hoverable"
              >
                <div className="channel-icon-box linkedin-icon">
                  <LinkedinIcon size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">LinkedIn</span>
                  <span className="channel-value">Connect on LinkedIn</span>
                </div>
              </a>

              {/* GitHub Card */}
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="channel-card hoverable"
              >
                <div className="channel-icon-box github-icon">
                  <GithubIcon size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">GitHub</span>
                  <span className="channel-value">Explore Repositories</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-panel">
            <div className="form-card">
              <div className="form-card-header">
                <div className="form-icon-wrap">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h3 className="form-title">Send a Message</h3>
                  <p className="form-subtitle">Fill in the details below and I'll respond as soon as possible.</p>
                </div>
              </div>

              {status.state === "success" && (
                <div className="form-alert alert-success">
                  <Check size={18} />
                  <span>{status.msg}</span>
                </div>
              )}

              {status.state === "error" && (
                <div className="form-alert alert-error">
                  <span>{status.msg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name <span className="req">*</span></label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address <span className="req">*</span></label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Project Inquiry / Opportunity"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message <span className="req">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Pranoti, I would like to discuss..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-submit"
                  disabled={status.state === "submitting"}
                >
                  {status.state === "submitting" ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={17} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
