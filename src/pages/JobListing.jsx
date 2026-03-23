import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobs } from '../data/jobs';

function JobListing() {
  const { jobId } = useParams();
  const job = jobs.find(j => j.id === jobId) || jobs[0]; // Fallback to first job if not found

  return (
    <div className="job-container">
      <div className="job-header">
        <h1 className="job-title">{job.title}</h1>
        <div className="job-meta">
          <span>📍 {job.location}</span>
          <span>💼 {job.type}</span>
          <span>🏢 {job.discipline}</span>
          <span>📅 Date posted: {job.posted}</span>
          <span>🆔 Job number: {job.id}</span>
        </div>
        <Link to={`/apply/${job.id}`} className="btn-primary" data-testid="apply-button">Apply Now</Link>
      </div>

      <div className="job-content-layout">
        <div className="job-description">
          <p>
            Microsoft's mission is to empower every person and every organization on the planet to achieve more. As employees we come together with a growth mindset, innovate to empower others, and collaborate to realize our shared goals. Each day we build on our values of respect, integrity, and accountability to create a culture of inclusion where everyone can thrive at work and beyond.
          </p>
          <p>
            {job.description}
          </p>

          <h3>Responsibilities</h3>
          <ul>
            {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
          </ul>

          <h3>Qualifications</h3>
          <ul>
            {job.qualifications.map((q, i) => <li key={i}>{q}</li>)}
          </ul>

          <p>
            Microsoft is an equal opportunity employer. All qualified applicants will receive consideration for employment without regard to age, ancestry, color, family or medical care leave, gender identity or expression, genetic information, marital status, medical condition, national origin, physical or mental disability, political affiliation, protected veteran status, race, religion, sex (including pregnancy), sexual orientation, or any other characteristic protected by applicable laws, regulations and ordinances.
          </p>
          
          <div style={{ marginTop: '40px' }}>
            <Link to={`/apply/${job.id}`} className="btn-primary">Apply Now</Link>
          </div>
        </div>

        <div className="job-sidebar">
          <div className="role-info-card">
            <h4>Role Information</h4>
            <div className="info-row">
              <span className="info-label">Employment type</span>
              <span className="info-value">{job.type}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Work site</span>
              <span className="info-value">Up to 50% work from home</span>
            </div>
            <div className="info-row">
              <span className="info-label">Role type</span>
              <span className="info-value">Individual Contributor</span>
            </div>
            <div className="info-row">
              <span className="info-label">Discipline</span>
              <span className="info-value">{job.discipline}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobListing;
