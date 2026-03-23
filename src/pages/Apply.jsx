import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function Apply() {
  const { jobId } = useParams();
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Trigger modal after 3 seconds to test agent's handling of unexpected overlays
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="success-container">
        <div className="success-icon">✓</div>
        <h1>Application Submitted Successfully</h1>
        <p>Thank you for applying to the position ({jobId}). We have received your application and will review it shortly. You can track your status in the My Applications portal.</p>
        <Link to="/" className="btn-secondary">Return to Job Search</Link>
      </div>
    );
  }

  return (
    <div className="apply-container">
      <div className="apply-header">
        <h1>Apply: Software Engineer - Full Stack</h1>
        <p>Job number: {jobId}</p>
      </div>

      <form onSubmit={handleSubmit} className="ms-form">
        
        {/* Section 1: Contact Information */}
        <div className="form-section">
          <h3>Contact Information</h3>
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="fullName">Full Legal Name <span className="req">*</span></label>
              <input type="text" id="fullName" data-testid="fullName" required placeholder="e.g. Jane Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="preferredName">Preferred Name</label>
              <input type="text" id="preferredName" data-testid="preferredName" placeholder="e.g. DJ" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address <span className="req">*</span></label>
              <input type="email" id="email" data-testid="email" required placeholder="jane.doe@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number <span className="req">*</span></label>
              <input type="tel" id="phone" data-testid="phone" required placeholder="+1-555-0123" />
            </div>
            <div className="form-group full-width">
              <label htmlFor="linkedin">LinkedIn Profile URL</label>
              <input type="text" id="linkedin" data-testid="linkedin" placeholder="https://linkedin.com/in/janedoe" />
            </div>
            <div className="form-group full-width">
              <label htmlFor="address">Address Line 1 <span className="req">*</span></label>
              <input type="text" id="address" data-testid="address" required placeholder="123 Microsoft Way" />
            </div>
            <div className="form-group">
              <label htmlFor="country">Country/Region <span className="req">*</span></label>
              <select id="country" data-testid="country" required>
                <option value="">Select a country</option>
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="India">India</option>
                <option value="Australia">Australia</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="city">City <span className="req">*</span></label>
              <input type="text" id="city" data-testid="city" required placeholder="e.g. Seattle" />
            </div>
            <div className="form-group">
              <label htmlFor="postalCode">Postal Code <span className="req">*</span></label>
              <input type="text" id="postalCode" data-testid="postalCode" required placeholder="98052" />
            </div>
          </div>
        </div>

        {/* Section 2: Education */}
        <div className="form-section">
          <h3>Education</h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="degree">Highest Degree Earned <span className="req">*</span></label>
              <select id="degree" data-testid="degree" required>
                <option value="">Select degree</option>
                <option value="High School">High School</option>
                <option value="Associate's">Associate's Degree</option>
                <option value="Bachelor's">Bachelor's Degree</option>
                <option value="Master's">Master's Degree</option>
                <option value="PhD">Doctorate (PhD)</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="university">University / Institution <span className="req">*</span></label>
              <input type="text" id="university" data-testid="university" required placeholder="e.g. University of Washington" />
            </div>
            <div className="form-group">
              <label htmlFor="fieldOfStudy">Field of Study <span className="req">*</span></label>
              <input type="text" id="fieldOfStudy" data-testid="fieldOfStudy" required placeholder="e.g. Computer Science" />
            </div>
            <div className="form-group">
              <label htmlFor="gradYear">Graduation Year <span className="req">*</span></label>
              <input type="text" id="gradYear" data-testid="gradYear" required placeholder="YYYY" />
            </div>
          </div>
        </div>

        {/* Section 3: Experience */}
        <div className="form-section">
          <h3>Professional Experience</h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="currentCompany">Current/Most Recent Company <span className="req">*</span></label>
              <input type="text" id="currentCompany" data-testid="currentCompany" required placeholder="e.g. Amazon" />
            </div>
            <div className="form-group">
              <label htmlFor="jobTitleInput">Job Title <span className="req">*</span></label>
              <input type="text" id="jobTitleInput" data-testid="jobTitle" required placeholder="e.g. Software Development Engineer" />
            </div>
            <div className="form-group">
              <label htmlFor="yoe">Years of Professional Experience <span className="req">*</span></label>
              <select id="yoe" data-testid="yoe" required>
                <option value="">Select years</option>
                <option value="0">Less than 1 year (New Grad)</option>
                <option value="1">1 year</option>
                <option value="2">2 years</option>
                <option value="3">3 years</option>
                <option value="4">4 years</option>
                <option value="5+">5+ years</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label htmlFor="summary">Brief Summary of Experience</label>
              <textarea id="summary" data-testid="summary" placeholder="Briefly describe your responsibilities and key achievements..."></textarea>
            </div>
          </div>
        </div>

        {/* Section 4: Resume */}
        <div className="form-section">
          <h3>Resume / CV</h3>
          <div className="file-upload-wrapper">
            <p>Upload your resume in PDF, DOCX, or TXT format.</p>
            <input type="file" id="resumeUpload" data-testid="resumeUpload" aria-label="Upload Resume" accept=".pdf,.doc,.docx,.txt" required />
          </div>
        </div>

        {/* Section 5: Diversity (Optional) */}
        <div className="form-section">
          <h3>Voluntary Self-Identification</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
            Microsoft is an equal opportunity employer. Providing this information is entirely voluntary and is not used in the hiring decision process.
          </p>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="gender">Gender Identity</label>
              <select id="gender" data-testid="gender">
                <option value="">Select an option</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Prefer not to answer">Prefer not to answer</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="veteranStatus">Veteran Status</label>
              <select id="veteranStatus" data-testid="veteranStatus">
                <option value="">Select an option</option>
                <option value="Yes">Yes, I am a protected veteran</option>
                <option value="No">No, I am not a protected veteran</option>
                <option value="Prefer not to answer">Prefer not to answer</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label htmlFor="disabilityStatus">Disability Status</label>
              <select id="disabilityStatus" data-testid="disabilityStatus">
                <option value="">Select an option</option>
                <option value="Yes">Yes, I have a disability</option>
                <option value="No">No, I don't have a disability</option>
                <option value="Prefer not to answer">Prefer not to answer</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 6: Legal & Declarations */}
        <div className="form-section">
          <h3>Legal & Disclosures</h3>
          <div className="form-group full-width">
            <label>Are you legally authorized to work in the country where this job is located? <span className="req">*</span></label>
            <div className="radio-group">
              <div className="radio-item">
                <input type="radio" id="authYes" name="authorizedWork" value="Yes" required />
                <label htmlFor="authYes">Yes</label>
              </div>
              <div className="radio-item">
                <input type="radio" id="authNo" name="authorizedWork" value="No" />
                <label htmlFor="authNo">No</label>
              </div>
            </div>
          </div>

          <div className="form-group full-width" style={{ marginTop: '16px' }}>
            <label>Will you now or in the future require sponsorship for employment visa status? <span className="req">*</span></label>
            <div className="radio-group">
              <div className="radio-item">
                <input type="radio" id="sponsorYes" name="requiresSponsorship" value="Yes" required />
                <label htmlFor="sponsorYes">Yes</label>
              </div>
              <div className="radio-item">
                <input type="radio" id="sponsorNo" name="requiresSponsorship" value="No" />
                <label htmlFor="sponsorNo">No</label>
              </div>
            </div>
          </div>

          <div className="form-group full-width" style={{ marginTop: '24px' }}>
            <div className="checkbox-item">
              <input type="checkbox" id="termsAgreement" required />
              <label htmlFor="termsAgreement">
                <span className="req">*</span> I acknowledge that I have read and agree to the Microsoft Candidate Privacy Statement. I certify that all information provided is accurate and complete.
              </label>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Link to="/" className="btn-secondary">Cancel</Link>
          <button type="submit" className="btn-primary" id="submitApplicationBtn">Submit Application</button>
        </div>
      </form>

      {/* ANNOYING MODAL - Intercepts the form */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>We Value Your Privacy</h3>
            <p>
              We use cookies and similar technologies to enhance your experience, analyze our traffic, and personalize content and ads. By continuing to use our website, you consent to our use of cookies.
            </p>
            <div className="modal-actions">
              <button 
                className="btn-secondary" 
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(false);
                }}
                id="rejectCookiesBtn"
              >
                Reject Non-Essential
              </button>
              <button 
                className="btn-primary" 
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(false);
                }}
                id="acceptCookiesBtn"
              >
                Accept All Cookies
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Apply;
