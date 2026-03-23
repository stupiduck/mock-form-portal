import React from 'react';

function HiringTips() {
  return (
    <div className="page-container">
      <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>Hiring Tips</h1>
      <p style={{fontSize: '1.2rem', color: '#616161', marginBottom: '2rem'}}>
        Our hiring process is designed to be fair, transparent, and respectful. Here’s how you can prepare for your journey with us.
      </p>

      <div style={{width: '100%', height: '300px', overflow: 'hidden', borderRadius: '8px', marginBottom: '40px'}}>
        <img 
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80" 
          alt="Candidate interviewing" 
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      <div className="tips-list">
        <div className="tip-card" style={{marginBottom: '24px', borderLeft: '6px solid #0078D4'}}>
          <h3>1. Do your research</h3>
          <p>Familiarize yourself with our mission, our culture, and our products. Understand the role you're applying for and how your skills align with our goals.</p>
        </div>

        <div className="tip-card" style={{marginBottom: '24px', borderLeft: '6px solid #0078D4'}}>
          <h3>2. Prepare your resume</h3>
          <p>Keep it clear and concise. Focus on your accomplishments and the impact you’ve made in previous roles. Use data and metrics where possible.</p>
        </div>

        <div className="tip-card" style={{marginBottom: '24px', borderLeft: '6px solid #0078D4'}}>
          <h3>3. Practice your storytelling</h3>
          <p>We use behavioral interviewing techniques. Prepare stories that demonstrate our core values: collaboration, innovation, and customer obsession.</p>
        </div>
      </div>

      <div style={{marginTop: '40px', textAlign: 'center', padding: '40px', backgroundColor: '#0078D4', color: 'white', borderRadius: '8px'}}>
        <h2>Ready to apply?</h2>
        <p style={{color: 'rgba(255,255,255,0.9)'}}>Your future starts here. Browse our open roles and find your fit.</p>
        <button className="btn-primary" style={{backgroundColor: 'white', color: '#0078D4', marginTop: '20px'}}>Search Jobs</button>
      </div>
    </div>
  );
}

export default HiringTips;
