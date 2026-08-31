import React from "react";
import { X, Download, Briefcase } from "lucide-react";

function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal-container" onClick={(e) => e.stopPropagation()} style={{ height: "90vh", display: "flex", flexDirection: "column" }}>
        {/* Modal Top Action Bar */}
        <div className="resume-modal-header no-print">
          <div className="resume-modal-title">
            <Briefcase size={20} className="text-primary" />
            <span>Pranoti Jadhav — Resume</span>
          </div>
          <div className="resume-modal-actions">
            <a href="/Pranoti_Jadhav_Resume.pdf" download="Pranoti_Jadhav_Resume.pdf" className="resume-action-btn btn-print" title="Download PDF">
              <Download size={16} />
              <span>Download PDF</span>
            </a>
            <button className="resume-close-btn" onClick={onClose} aria-label="Close modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="resume-sheet" style={{ padding: 0, flex: 1, overflow: "hidden", borderRadius: "0 0 12px 12px" }}>
          <iframe 
            src="/Pranoti_Jadhav_Resume.pdf" 
            width="100%" 
            height="100%" 
            style={{ border: "none" }}
            title="Resume PDF"
          />
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
