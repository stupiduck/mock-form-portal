import React from 'react';
import { Link } from 'react-router-dom';

function Locations() {
  const locs = [
    { city: "Redmond, Washington", desc: "Global Headquarters. A community of 50,000+ employees working across 100+ buildings on a 500-acre campus.", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" },
    { city: "Dublin, Ireland", desc: "One of our largest strategic hubs outside the US, home to our EMEA operations and a thriving engineering community.", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" },
    { city: "Hyderabad, India", desc: "Microsoft India Development Center (MSIDC). One of our largest R&D centers globally, focusing on cloud and AI.", img: "https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=800&q=80" },
    { city: "Shanghai, China", desc: "A key center for hardware engineering, software development, and cloud services for the Asian market.", img: "https://images.unsplash.com/photo-1449156001437-3a10469b072c?auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <div className="page-container">
      <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>Our Locations</h1>
      <p style={{fontSize: '1.2rem', color: '#616161', marginBottom: '2rem'}}>
        Microsoft has over 200 locations in 190 countries. Discover our major hubs and engineering centers around the world.
      </p>
      
      <div className="locations-grid">
        {locs.map(l => (
          <div key={l.city} className="location-card">
            <img src={l.img} alt={l.city} style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px', marginBottom: '16px'}} />
            <h3>{l.city}</h3>
            <p>{l.desc}</p>
            <Link to={`/search?l=${encodeURIComponent(l.city)}`} className="btn-secondary" style={{marginTop: '16px', display: 'inline-block', color: 'inherit', textDecoration: 'none'}}>Explore Campus</Link>
          </div>
        ))}
      </div>

      <div style={{marginTop: '60px', padding: '40px', backgroundColor: '#F3F2F1', borderRadius: '8px'}}>
        <h2>Find your place</h2>
        <p>Whether you’re looking for a large-scale campus experience or a focused urban engineering hub, we have a place for you.</p>
        <button className="btn-primary" style={{marginTop: '20px'}}>Search jobs by location</button>
      </div>
    </div>
  );
}

export default Locations;
