import React from 'react';
import { Link } from 'react-router-dom';

function Professions() {
  const professions = [
    { name: "Engineering", desc: "Build the cloud, the OS, and the hardware that powers the world.", count: "5,000+" },
    { name: "Software Development", desc: "Write code for Azure, Windows, Office 365, and more.", count: "3,200+" },
    { name: "Hardware Engineering", desc: "Design Surface, Xbox, and the future of silicon.", count: "800+" },
    { name: "Marketing", desc: "Tell stories that inspire and empower our customers.", count: "1,200+" },
    { name: "Sales", desc: "Help organizations transform their business with Microsoft technology.", count: "2,500+" },
    { name: "Design", desc: "Create intuitive, beautiful experiences for billions of people.", count: "600+" },
    { name: "Research", desc: "Push the boundaries of AI, quantum computing, and more.", count: "400+" }
  ];

  return (
    <div className="page-container">
      <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>Explore Professions</h1>
      <p style={{fontSize: '1.2rem', color: '#616161', marginBottom: '2rem'}}>
        Find your next career move by exploring our diverse range of professional disciplines.
      </p>
      
      <div className="professions-list">
        {professions.map(p => (
          <div key={p.name} className="profession-item" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{flex: 1}}>
              <h3 style={{margin: '0 0 4px 0'}}>{p.name}</h3>
              <p style={{margin: 0, color: '#616161', fontSize: '0.9rem'}}>{p.desc}</p>
            </div>
            <div style={{textAlign: 'right', marginLeft: '40px'}}>
              <div style={{fontWeight: 700, fontSize: '1.1rem'}}>{p.count}</div>
              <Link to={`/search?q=${encodeURIComponent(p.name)}`} style={{fontSize: '0.85rem', fontWeight: 600}}>View Jobs →</Link>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop: '40px', textAlign: 'center'}}>
        <p>Don't see your profession? We hire across hundreds of unique roles.</p>
        <Link to="/search" className="btn-primary">View All Openings</Link>
      </div>
    </div>
  );
}

export default Professions;
