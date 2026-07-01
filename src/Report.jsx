import React from 'react';
import { Link } from 'react-router-dom';
import ParticleCanvas from './ParticleCanvas';
import './Report.css';

const Report = () => {
  const handleFullScreen = () => {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  };

  return (
    <div className="report-page">
      <ParticleCanvas />

      <div className="report-header">
        <div className="title-group">
          <Link to="/" className="back-btn" title="Back">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <div className="header-meta">
            <div className="header-eyebrow">🛰 Bhartiya Antariksh Hackathon</div>
            <h1>AstroLens AI — Project PPT</h1>
          </div>
        </div>

        <div className="report-actions">
          <button onClick={handleFullScreen} className="action-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M8 3H5C3.9 3 3 3.9 3 5v3M21 8V5c0-1.1-.9-2-2-2h-3M16 21h3c1.1 0 2-.9 2-2v-3M3 16v3c0 1.1.9 2 2 2h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Full Screen
          </button>
          <a href="/assets/report.pdf" download="AstroLens_AI_PPT.pdf" className="action-btn primary-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Download PPT
          </a>
        </div>
      </div>

      <div className="report-viewer">
        <iframe
          id="report-iframe"
          src="/assets/report.pdf#view=FitH"
          title="AstroLens AI PPT"
          className="pdf-iframe"
          type="application/pdf"
        />
      </div>
    </div>
  );
};

export default Report;
