import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Report from './Report';
import Globe from './Globe';
import ParticleCanvas from './ParticleCanvas';
import './App.css';

function HomePage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const px = (mousePos.x - window.innerWidth / 2) * 0.008;
  const py = (mousePos.y - window.innerHeight / 2) * 0.008;

  return (
    <div className={`home ${loaded ? 'loaded' : ''}`}>
      <ParticleCanvas />

      {/* Decorative planets following mouse parallax */}
      <div className="planet p1" style={{ transform: `translate(${px * 5}px, ${py * 5}px)` }} />
      <div className="planet p2" style={{ transform: `translate(${-px * 3}px, ${-py * 3}px)` }} />
      <div className="planet p3" style={{ transform: `translate(${px * 7}px, ${py * 2}px)` }} />
      <div className="planet p4" style={{ transform: `translate(${-px * 2}px, ${py * 4}px)` }} />

      {/* Orbital rings decoration */}
      <div className="orbit-line o1" />
      <div className="orbit-line o2" />
      <div className="orbit-line o3" />

      {/* Grid overlay */}
      <div className="grid-overlay" />

      {/* Top bar */}
      <header className="topbar">
        <div className="topbar-left">
          <div className="logo-mark">
            <div className="logo-ring" />
            <span className="logo-dot" />
          </div>
          <span className="logo-text">AstroLens <strong>AI</strong></span>
        </div>
        <div className="topbar-right">
          <span className="topbar-tag">🛰 Bhartiya Antariksh Hackathon</span>
        </div>
      </header>

      {/* Main hero */}
      <main className="hero">
        <div className="hero-content">
          {/* Left side: text */}
          <div className="hero-text">
            <div className="eyebrow">
              <span className="pulse-dot" />
              Project Presentation
            </div>

            <h1>
              <span className="line line-1">AstroLens</span>
              <span className="line line-2 accent">AI</span>
            </h1>

            <p className="subtitle">
              AI-Powered Exoplanet Detection from Noisy Astronomical Light Curves
            </p>

            <div className="divider" />

            <Link to="/report" className="cta-btn">
              <div className="cta-glow" />
              <span className="cta-text">Open Presentation</span>
              <svg className="cta-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            <a href="/assets/report.pdf" download="AstroLens_AI_PPT.pdf" className="download-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Or download directly
            </a>
          </div>

          {/* Right side: globe */}
          <div className="hero-globe" style={{ transform: `translate(${px * 2}px, ${py * 2}px)` }}>
            <div className="globe-wrap">
              <div className="globe-aura" />
              <div className="globe-ring gr-1" />
              <div className="globe-ring gr-2" />
              <div className="globe-ring gr-3" />
              <Globe />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom status bar */}
      <footer className="statusbar">
        <div className="status-item">
          <span className="status-dot green" />
          System Active
        </div>
        <div className="status-item">v2.1.0</div>
        <div className="status-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeWidth="2"/><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
        </div>
        <div className="status-item right">Bhartiya Antariksh Hackathon 2024</div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/report" element={<Report />} />
      </Routes>
    </Router>
  );
}

export default App;
