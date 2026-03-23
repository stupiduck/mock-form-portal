import React from 'react';

function LifeAtMicrosoft() {
  return (
    <div className="page-container">
      <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>Life at Microsoft</h1>
      <p style={{fontSize: '1.2rem', color: '#616161', marginBottom: '2rem'}}>
        We are a community of passionate individuals united by a common mission: to empower every person and every organization on the planet to achieve more.
      </p>

      <section id="culture" style={{marginBottom: '60px'}}>
        <div style={{display: 'flex', gap: '40px', alignItems: 'center'}}>
          <div style={{flex: 1}}>
            <h2>Our Culture</h2>
            <p>Our culture is centered on embrace of a growth mindset, a theme of inspiring excellence, and encouraging teams and individuals to bring their best each day.</p>
            <p>We believe that anyone can learn and grow; that potential is nurtured, not fixed; and that mistakes are opportunities to learn.</p>
          </div>
          <div style={{flex: 1, height: '300px', overflow: 'hidden', borderRadius: '8px'}}>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="People working together" 
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          </div>
        </div>
      </section>

      <section id="benefits" style={{marginBottom: '60px', padding: '40px', backgroundColor: '#F3F2F1', borderRadius: '8px'}}>
        <h2 style={{textAlign: 'center', marginBottom: '32px'}}>Designed to help you live well</h2>
        <div className="programs-grid">
          <div className="program-card">
            <h4>Health & Wellness</h4>
            <p>Comprehensive medical, dental, and vision coverage for you and your family.</p>
          </div>
          <div className="program-card">
            <h4>Financial Future</h4>
            <p>Generous 401(k) matching, employee stock purchase plans, and financial planning resources.</p>
          </div>
          <div className="program-card">
            <h4>Time Away</h4>
            <p>Generous vacation time, paid holidays, and paid parental leave (up to 20 weeks).</p>
          </div>
        </div>
      </section>

      <section id="inclusion">
        <div style={{display: 'flex', gap: '40px', alignItems: 'center'}}>
          <div style={{flex: 1, height: '300px', overflow: 'hidden', borderRadius: '8px'}}>
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" 
              alt="Diverse office environment" 
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          </div>
          <div style={{flex: 1}}>
            <h2>Diversity and Inclusion</h2>
            <p>We believe that diversity of perspective, background, and experience makes us stronger. Our Employee Resource Groups (ERGs) provide a place for community and connection.</p>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px'}}>
              <span className="btn-secondary" style={{padding: '6px 12px', fontSize: '0.8rem'}}>BAM (Blacks at Microsoft)</span>
              <span className="btn-secondary" style={{padding: '6px 12px', fontSize: '0.8rem'}}>GLEAM (LGBTQ+)</span>
              <span className="btn-secondary" style={{padding: '6px 12px', fontSize: '0.8rem'}}>Women at Microsoft</span>
              <span className="btn-secondary" style={{padding: '6px 12px', fontSize: '0.8rem'}}>HOLA (Hispanic/Latinx)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LifeAtMicrosoft;
