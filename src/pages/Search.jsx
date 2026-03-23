import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { jobs } from '../data/jobs';

function Search() {
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const q = queryParams.get('q')?.toLowerCase() || '';
  const l = queryParams.get('l')?.toLowerCase() || '';

  const filteredJobs = jobs.filter(job => {
    const searchStr = `${job.title} ${job.discipline} ${job.id} ${job.location}`.toLowerCase();
    
    // Fuzzy keyword search: all words in q must appear in the searchStr
    const qWords = q.split(' ').filter(word => word.length > 0);
    const matchesQ = !q || qWords.every(word => searchStr.includes(word));
    
    // Location matches the location field
    const matchesL = !l || job.location.toLowerCase().includes(l);
    
    return matchesQ && matchesL;
  });

  return (
    <div className="search-results-container">
      <div className="results-header">
        <h1>{filteredJobs.length} results for "{q || 'all jobs'}" {l ? `in ${l}` : ''}</h1>
      </div>
      
      <div className="results-layout">
        <aside className="filters-sidebar">
          <h3>Filters</h3>
          <div className="filter-group">
            <h4>Discipline</h4>
            <label><input type="checkbox" checked /> Engineering</label>
            <label><input type="checkbox" /> Marketing</label>
            <label><input type="checkbox" /> Design</label>
            <label><input type="checkbox" /> Sales</label>
          </div>
          <div className="filter-group">
            <h4>Employment type</h4>
            <label><input type="checkbox" checked /> Full-Time</label>
            <label><input type="checkbox" /> Internship</label>
            <label><input type="checkbox" /> Part-Time</label>
          </div>
        </aside>

        <main className="results-list">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <Link to={`/job/${job.id}`} key={job.id} className="job-card-link">
                <div className="job-card">
                  <div className="job-card-info">
                    <h3>{job.title}</h3>
                    <div className="job-card-meta">
                      <span>{job.location}</span>
                      <span>{job.id}</span>
                      <span>{job.posted}</span>
                    </div>
                    <p className="job-card-excerpt">{job.description}</p>
                  </div>
                  <div className="job-card-action">
                    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="no-results">
              <h3>No jobs found matching your search.</h3>
              <p>Try broadening your keywords or removing filters.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Search;
