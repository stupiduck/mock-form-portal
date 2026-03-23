import React from 'react';

function Programs() {
  const progs = [
    { 
      id: "students", 
      icon: "🎓", 
      title: "University Internships", 
      desc: "Work on real projects with real impact. Our 12-week summer internships are designed to give you a taste of life at Microsoft while building your network.",
      img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      points: ["Mentorship from senior engineers", "Competitive compensation", "Housing and travel support"]
    },
    { 
      id: "recent-grads", 
      icon: "🚀", 
      title: "Microsoft Aspire", 
      desc: "A two-year development program for recent graduates. Build your career foundation through focused learning, community, and leadership exposure.",
      img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
      points: ["Global community of peers", "Professional development workshops", "Exclusive executive sessions"]
    },
    { 
      id: "apprenticeships", 
      icon: "🛠️", 
      title: "LEAP Apprenticeship", 
      desc: "Designed for those with non-traditional backgrounds. Combine classroom learning with hands-on engineering experience in a supportive environment.",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
      points: ["16-week immersive program", "Path to full-time employment", "Available in multiple global locations"]
    }
  ];

  return (
    <div className="page-container">
      <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>Early Career Programs</h1>
      <p style={{fontSize: '1.2rem', color: '#616161', marginBottom: '2rem'}}>
        We offer a variety of programs for students, recent graduates, and those looking to transition into tech.
      </p>
      
      <div className="programs-grid">
        {progs.map(p => (
          <div key={p.id} id={p.id} className="program-card" style={{display: 'flex', flexDirection: 'column'}}>
            <img src={p.img} alt={p.title} style={{width: '100%', height: '160px', objectFit: 'cover', borderRadius: '4px', marginBottom: '16px'}} />
            <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px'}}>
              <span style={{fontSize: '1.5rem'}}>{p.icon}</span>
              <h3 style={{margin: 0}}>{p.title}</h3>
            </div>
            <p style={{flex: 1}}>{p.desc}</p>
            <ul style={{fontSize: '0.9rem', paddingLeft: '20px', marginTop: '12px', color: '#616161'}}>
              {p.points.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div style={{marginTop: '60px', padding: '40px', borderLeft: '4px solid #0078D4', backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'}}>
        <h2>Ready to start your journey?</h2>
        <p>Applications for our 2026 University programs are now open in most regions.</p>
        <button className="btn-primary" style={{marginTop: '20px'}}>View Student Roles</button>
      </div>
    </div>
  );
}

export default Programs;
