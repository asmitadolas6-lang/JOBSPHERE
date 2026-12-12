import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand */}
          <div className="footer-brand">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
              <img src="/images/logo/jobsphere-logo.svg" alt="JobSphere Logo" style={{ height: '40px', filter: 'brightness(0) invert(1)' }} />
            </Link>
            <p>
              JOBSPHERE is a smart, startup-grade placement and campus recruitment management portal bridging the gap between student aspirations and premier enterprise hiring.
            </p>
            <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94A3B8' }}>
                <MapPin size={16} color="#E63946" />
                <span>Central Training & Placement Cell, Campus Hub</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94A3B8' }}>
                <Mail size={16} color="#38BDF8" />
                <span>placements@jobsphere.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94A3B8' }}>
                <Phone size={16} color="#10B981" />
                <span>+91 (020) 2550-7000 / 7001</span>
              </div>
            </div>
          </div>

          {/* Col 2: For Students */}
          <div className="footer-col">
            <h4>For Students</h4>
            <ul className="footer-links">
              <li><Link to="/jobs">Explore Campus Jobs</Link></li>
              <li><Link to="/companies">Partner Companies</Link></li>
              <li><Link to="/placement-preparation">Aptitude & Technical Prep</Link></li>
              <li><Link to="/student/dashboard">Student Portal</Link></li>
              <li><Link to="/student/resume">Resume Management</Link></li>
              <li><Link to="/student/applications">Application Status</Link></li>
            </ul>
          </div>

          {/* Col 3: For Recruiters & Admin */}
          <div className="footer-col">
            <h4>For Recruiters</h4>
            <ul className="footer-links">
              <li><Link to="/recruiter/dashboard">Recruiter Portal</Link></li>
              <li><Link to="/recruiter/jobs/create">Post a Job Opening</Link></li>
              <li><Link to="/recruiter/applicants">Candidate Pipeline</Link></li>
              <li><Link to="/recruiter/interviews">Interview Schedules</Link></li>
              <li><Link to="/admin/dashboard">Institutional Admin</Link></li>
              <li><Link to="/about">Placement Guidelines</Link></li>
            </ul>
          </div>

          {/* Col 4: Platform */}
          <div className="footer-col">
            <h4>About Platform</h4>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1rem', lineHeight: '1.5' }}>
              Designed for institutional campus placement seasons with automated application timelines and transparent recruitment rounds.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span className="badge badge-primary">V 1.0.0 Stable</span>
              <span className="badge badge-success">SaaS Portal</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} JOBSPHERE. All rights reserved. Connecting Talent With Opportunity.</p>
          <div className="footer-bottom-links">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Support</Link>
            <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
