import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Search from './pages/Search';
import Locations from './pages/Locations';
import Professions from './pages/Professions';
import Programs from './pages/Programs';
import LifeAtMicrosoft from './pages/LifeAtMicrosoft';
import HiringTips from './pages/HiringTips';
import JobListing from './pages/JobListing';
import Apply from './pages/Apply';
import './App.css';

// SVG icons for Header
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const DownChevron = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '4px'}}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ScrollHandler = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollHandler />
      <div className="ms-layout">
        <header className="ms-header">
          <Link to="/" className="ms-logo">
            <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" fill="#f35325" fillRule="evenodd"/>
              <path d="M24 11.4H12.6V0H24v11.4z" fill="#81bc06" fillRule="evenodd"/>
              <path d="M11.4 24H0V12.6h11.4V24z" fill="#00a4ef" fillRule="evenodd"/>
              <path d="M24 24H12.6V12.6H24V24z" fill="#ffba08" fillRule="evenodd"/>
            </svg>
            <span style={{color: '#737373', fontSize: '1.2rem', margin: '0 8px'}}>|</span> Careers
          </Link>
          <nav className="ms-nav-left">
            <div className="nav-item">
              <Link to="/locations">Locations</Link>
            </div>
            <div className="nav-item">
              <Link to="/professions">Professions <DownChevron /></Link>
              <div className="nav-dropdown">
                <Link to="/search?q=Engineering">Engineering</Link>
                <Link to="/search?q=Sales">Sales</Link>
                <Link to="/search?q=Marketing">Marketing</Link>
                <Link to="/search?q=Design">Design</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/programs">Programs <DownChevron /></Link>
              <div className="nav-dropdown">
                <Link to="/programs#students">Students & Graduates</Link>
                <Link to="/programs#diversity">Diversity</Link>
                <Link to="/programs#apprenticeships">Apprenticeships</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/life-at-microsoft">Life at Microsoft <DownChevron /></Link>
              <div className="nav-dropdown">
                <Link to="/life-at-microsoft#culture">Culture</Link>
                <Link to="/life-at-microsoft#benefits">Benefits</Link>
                <Link to="/life-at-microsoft#inclusion">Inclusion</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/hiring-tips">Hiring tips</Link>
            </div>
          </nav>
          <div className="ms-nav-spacer"></div>
          <nav className="ms-nav-right">
            <Link to="/search">Join talent network</Link>
            <Link to="/search" style={{display: 'flex', alignItems: 'center', gap: '4px'}}>Search <SearchIcon /></Link>
            <Link to="/search">Sign in</Link>
          </nav>
        </header>

        <main className="ms-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/job/:jobId" element={<JobListing />} />
            <Route path="/apply/:jobId" element={<Apply />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/professions" element={<Professions />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/life-at-microsoft" element={<LifeAtMicrosoft />} />
            <Route path="/hiring-tips" element={<HiringTips />} />
          </Routes>
        </main>

        <footer className="ms-footer">
          <div className="ms-footer-links-left">
            <Link to="/" style={{display: 'flex', alignItems: 'center', gap: '6px', color: '#242424', fontWeight: 600}}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              English
            </Link>
            <Link to="/">FR - Canada</Link>
            <Link to="/">Support</Link>
            <Link to="/">Accessibility</Link>
            <Link to="/">Microsoft Data Privacy Notice</Link>
            <Link to="/">Transparency FAQ</Link>
            <Link to="/">Legal policies</Link>
            <Link to="/">Contractor roles</Link>
          </div>
          <div className="ms-footer-social">
            {/* Social Icons SVGs */}
            <Link to="/"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></Link>
            <Link to="/"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></Link>
            <Link to="/"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></Link>
            <Link to="/"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></Link>
          </div>
        </footer>
        
        {/* Feedback Right Side Panel */}
        <div className="ms-feedback-tab">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
          Feedback
        </div>
      </div>
    </Router>
  );
}

export default App;
