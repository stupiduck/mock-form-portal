import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { jobs } from '../data/jobs';

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [showQSuggestions, setShowQSuggestions] = useState(false);
  const [showLSuggestions, setShowLSuggestions] = useState(false);

  // Generate unique lists for suggestions
  const allJobTitles = Array.from(new Set(jobs.map(j => j.title)));
  const allLocations = Array.from(new Set(jobs.map(j => j.location)));

  const qSuggestions = allJobTitles.filter(t => t.toLowerCase().includes(searchQuery.toLowerCase()) && searchQuery.trim() !== '');
  const lSuggestions = allLocations.filter(l => l.toLowerCase().includes(locationQuery.toLowerCase()) && locationQuery.trim() !== '');

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchQuery)}&l=${encodeURIComponent(locationQuery)}`);
  };

  const handleSuggestionClick = (type, val) => {
    if (type === 'q') {
      setSearchQuery(val);
      setShowQSuggestions(false);
    } else {
      setLocationQuery(val);
      setShowLSuggestions(false);
    }
  };

  return (
    <div className="home-page-container">
      {/* Informational Banner */}
      <div className="ms-alert-banner">
        <strong>Welcome to the new Microsoft Careers site!</strong> We're excited for you to explore our refreshed platform and all the opportunities it offers. To get started, please take a moment to create a new profile and set up your preferences—this helps us tailor your experience. Note: <strong>Your previous application history has not been carried over to the new site.</strong> If you were already in the interview process or created an account before <strong>November 17, 2025</strong>, your previous profile and applications remain available. <Link to="/search">View previous applications and profile here.</Link>
      </div>

      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url('https://careers.microsoft.com/content/dam/microsoftcareersvnext/en/images/herobanner/fy26/Home_Desktop.jpg')` }}>
        <div className="hero-content">
          <h1 className="hero-title">Win and thrive together</h1>
          <form className="hero-search-bar" onSubmit={handleSearch}>
            <div className="search-input-group" style={{position: 'relative'}}>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="#616161" strokeWidth="2" fill="none"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input 
                type="text" 
                placeholder="Search by job title, ID, or keyword" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowQSuggestions(true)}
                onBlur={() => setTimeout(() => setShowQSuggestions(false), 200)}
              />
              {showQSuggestions && qSuggestions.length > 0 && (
                <div className="autocomplete-dropdown">
                  {qSuggestions.map(s => (
                    <div key={s} className="autocomplete-item" onClick={() => handleSuggestionClick('q', s)}>
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="#616161" strokeWidth="2" fill="none" style={{marginRight: '8px'}}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="search-divider"></div>
            <div className="search-input-group" style={{position: 'relative'}}>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="#616161" strokeWidth="2" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <input 
                type="text" 
                placeholder="City, state, or country/region" 
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                onFocus={() => setShowLSuggestions(true)}
                onBlur={() => setTimeout(() => setShowLSuggestions(false), 200)}
              />
              {showLSuggestions && lSuggestions.length > 0 && (
                <div className="autocomplete-dropdown">
                  {lSuggestions.map(s => (
                    <div key={s} className="autocomplete-item" onClick={() => handleSuggestionClick('l', s)}>
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="#616161" strokeWidth="2" fill="none" style={{marginRight: '8px'}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button type="submit" className="btn-search-hero">Find jobs</button>
          </form>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="mission-video-wrapper">
          <div className="mission-video-container" style={{boxShadow: 'none', border: 'none', borderRadius: '8px', padding: 0}}>
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/Cf036tDc6NI?rel=0" 
              title="Microsoft Mission Video" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              style={{ position: 'absolute', top: 0, left: 0 }}
            ></iframe>
          </div>
        </div>
        <div className="mission-text-container">
          <h2>Empowered by Purpose. United by Mission</h2>
          <p>
            When you join Microsoft, you're not just stepping into a job— you're stepping into a mission-driven company where purpose is at the heart of everything we do.
          </p>
          <p>
            Our mission—to empower every person and every organization on the planet to achieve more—isn't just words.
          </p>
          <p>
            It's our foundation. It's what sets us apart.
          </p>
        </div>
      </section>

      {/* Life at Microsoft Section */}
      <section className="life-section">
        <h2 className="section-title">Life at Microsoft</h2>
        <div className="cards-grid">
          <Link to="/life-at-microsoft#benefits" className="info-card" style={{color: 'inherit', textDecoration: 'none', display: 'block'}}>
            <img src="https://careers.microsoft.com/content/dam/microsoftcareersvnext/en/images/clickablecards-3-1-/02_Homepage_ClickableCard_Benefits_1_414x138.png/jcr:content/renditions/clickable-cards-2ndvar-desktoptwo.png" alt="Benefits" />
            <div className="card-content">
              <h3>Benefits</h3>
              <p>Explore Microsoft's world-class benefits designed to help you and your family live well.</p>
            </div>
          </Link>
          <Link to="/life-at-microsoft#culture" className="info-card" style={{color: 'inherit', textDecoration: 'none', display: 'block'}}>
            <img src="https://careers.microsoft.com/content/dam/microsoftcareersvnext/en/images/clickablecards-3-1-/02_Homepage_ClickableCard_Culture_2_414x138.png/jcr:content/renditions/clickable-cards-2ndvar-desktoptwo.png" alt="Culture" />
            <div className="card-content">
              <h3>Culture</h3>
              <p>We will only achieve our mission if we live our culture, which starts with applying a growth mindset.</p>
            </div>
          </Link>
          <Link to="/life-at-microsoft#inclusion" className="info-card" style={{color: 'inherit', textDecoration: 'none', display: 'block'}}>
            <img src="https://careers.microsoft.com/content/dam/microsoftcareersvnext/en/images/clickablecards-3-1-/02_Homepage_ClickableCard_DiversityandInclusion_3_414x138.png/jcr:content/renditions/clickable-cards-2ndvar-desktoptwo.png" alt="Diversity and inclusion" />
            <div className="card-content">
              <h3>Diversity and inclusion</h3>
              <p>We are committed to celebrating the diversity around us and its power to drive us forward together.</p>
            </div>
          </Link>
          <Link to="/hiring-tips" className="info-card" style={{color: 'inherit', textDecoration: 'none', display: 'block'}}>
            <img src="https://careers.microsoft.com/content/dam/microsoftcareersvnext/en/images/clickablecards-3-1-/02_Homepage_ClickableCard_FlexibleWork_4_414x138.png/jcr:content/renditions/clickable-cards-2ndvar-desktoptwo.png" alt="Hiring Tips" />
            <div className="card-content">
              <h3>Hiring Tips</h3>
              <p>Explore resources to help you prepare—Microsoft is here to support your interview journey.</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
