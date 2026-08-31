import React from "react";

export const GithubIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Tech Language Symbols
export const Html5Symbol = ({ size = 24, color = "#e34f26" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <path d="M4 3l1.8 17.5L12 22l6.2-1.5L20 3H4z" />
    <path d="M8 8h8l-.5 5H8.5l.3 3.5 3.2.8 3.2-.8.2-2" />
  </svg>
);

export const Css3Symbol = ({ size = 24, color = "#1572b6" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <path d="M4 3l1.8 17.5L12 22l6.2-1.5L20 3H4z" />
    <path d="M16 8H8l.5 4.5h7l-.5 4.5-3 .8-3-.8-.2-2" />
  </svg>
);

export const JavascriptSymbol = ({ size = 24, color = "#eab308" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M9 13v3a2 2 0 0 1-2 2H6" />
    <path d="M14 17a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2 2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1" />
  </svg>
);

export const ReactSymbol = ({ size = 24, color = "#06b6d4" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(30 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(90 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(150 12 12)" />
  </svg>
);

export const ResponsiveSymbol = ({ size = 24, color = "#0ea5e9" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <rect x="15" y="9" width="6" height="10" rx="1" fill="#ffffff" stroke="currentColor" />
  </svg>
);

export const SqlSymbol = ({ size = 24, color = "#336791" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M12 8v14" />
  </svg>
);

export const DbDesignSymbol = ({ size = 24, color = "#6366f1" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <rect x="3" y="3" width="8" height="6" rx="1" />
    <rect x="13" y="3" width="8" height="6" rx="1" />
    <rect x="8" y="15" width="8" height="6" rx="1" />
    <path d="M7 9v3h10V9" />
    <path d="M12 12v3" />
  </svg>
);

export const NormalizationSymbol = ({ size = 24, color = "#8b5cf6" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="3" y1="15" x2="21" y2="15" />
    <line x1="9" y1="9" x2="9" y2="21" />
    <line x1="15" y1="9" x2="15" y2="21" />
  </svg>
);

export const CsharpSymbol = ({ size = 24, color = "#9333ea" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" />
    <path d="M10 9a3 3 0 1 0 0 6h1" />
    <path d="M14 11v4" />
    <path d="M17 11v4" />
    <path d="M13 12.5h5" />
    <path d="M13 14h5" />
  </svg>
);

export const AspnetSymbol = ({ size = 24, color = "#5844eb" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
    <circle cx="12" cy="12" r="4" />
  </svg>
);

export const GitSymbol = ({ size = 24, color = "#f05032" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <line x1="6" y1="3" x2="6" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 0 1-9 9" />
  </svg>
);

export const VscodeSymbol = ({ size = 24, color = "#0284c7" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <path d="M16.5 2L5 11l-3-2.5L1 9.5l4 4.5-4 4.5 1 1 3-2.5 11.5 9 5.5-2.5V4.5L16.5 2z" />
    <path d="M16.5 6.5L8.5 12l8 5.5V6.5z" />
  </svg>
);

export const SsmsSymbol = ({ size = 24, color = "#e11d48" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color }}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="M15 9h2" />
    <path d="M9 15h6" />
  </svg>
);
