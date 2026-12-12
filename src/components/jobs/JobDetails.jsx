import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { 
  Building2, 
  MapPin, 
  Briefcase, 
  Clock, 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  FileText, 
  Send,
  Bookmark,
  Share2
} from 'lucide-react';
import Button from '../common/Button';
import Modal from '../common/Modal';

const JobDetails = ({ job, onBack = null }) => {
  const { currentUser, isAuthenticated } = useAuth();
  const { applyForJob, toggleSaveJob, isJobSaved, applications } = useJobs();
  const { showToast } = useNotifications();

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [coverNote, setCoverNote] = useState('');
  const [selectedResume, setSelectedResume] = useState(
    currentUser?.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!job) return <div>Job not found</div>;

  const isSaved = isJobSaved(job.id);
  const hasApplied = applications.some(
    (a) => a.jobId === job.id && (a.studentEmail === currentUser?.email || a.studentId === currentUser?.studentId)
  );

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!currentUser) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const res = applyForJob(job.id, currentUser, coverNote, selectedResume);
      setIsSubmitting(false);
      setIsApplyModalOpen(false);

      if (res.success) {
        showToast('Application submitted successfully!');
      } else {
        showToast(res.message, 'error');
      }
    }, 400);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Job link copied to clipboard!');
  };

  return (
    <div className="job-details-container">
      {/* Top Hero Box */}
      <div className="job-details-hero">
        <div className="job-details-header">
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <div className="company-logo-box" style={{ width: '72px', height: '72px' }}>
              <img
                src={job.logo || '/images/companies/technova.svg'}
                alt={job.company}
                onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
              />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.85rem' }}>{job.title}</h1>
                <span className={`badge ${job.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                  {job.status}
                </span>
              </div>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {job.company} • {job.department || 'Engineering'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button
              type="button"
              className={`job-bookmark-btn ${isSaved ? 'bookmarked' : ''}`}
              onClick={() => {
                toggleSaveJob(job.id);
                showToast(isSaved ? 'Removed from saved jobs.' : 'Saved to bookmarks!');
              }}
              title="Bookmark Job"
            >
              <Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className="job-bookmark-btn"
              onClick={handleCopyLink}
              title="Share Job"
            >
              <Share2 size={20} />
            </button>

            {hasApplied ? (
              <span className="badge badge-success" style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem' }}>
                <CheckCircle2 size={16} /> Applied
              </span>
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={() => setIsApplyModalOpen(true)}
                disabled={job.status === 'Closed'}
              >
                Apply for this Role
              </Button>
            )}
          </div>
        </div>

        {/* Specs Grid */}
        <div className="job-details-specs-grid">
          <div className="spec-item">
            <span className="spec-label">Compensation</span>
            <span className="spec-val" style={{ color: 'var(--color-success-dark)' }}>{job.salary}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Location</span>
            <span className="spec-val">{job.location}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Job Type</span>
            <span className="spec-val">{job.type} ({job.workMode || 'On-Site'})</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Experience</span>
            <span className="spec-val">{job.experience}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Application Deadline</span>
            <span className="spec-val" style={{ color: '#D97706' }}>{job.deadline}</span>
          </div>
        </div>
      </div>

      {/* Description & Overview */}
      <div className="job-details-section">
        <h3>Role Overview</h3>
        <p style={{ fontSize: '1rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
          {job.description}
        </p>
      </div>

      {/* Eligibility Requirements */}
      <div className="job-details-section">
        <h3>Eligibility Criteria</h3>
        <div style={{ background: 'var(--primary-blue-subtle)', border: '1px solid var(--primary-blue-light)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
          <p style={{ color: 'var(--primary-navy)', fontWeight: 600 }}>{job.eligibility}</p>
        </div>
      </div>

      {/* Key Responsibilities */}
      {job.responsibilities && job.responsibilities.length > 0 && (
        <div className="job-details-section">
          <h3>Key Responsibilities</h3>
          <ul className="responsibilities-list">
            {job.responsibilities.map((resp, i) => (
              <li key={i}>
                <CheckCircle2 size={18} className="bullet-icon" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Required Skills */}
      {job.skills && (
        <div className="job-details-section">
          <h3>Required Skills & Competencies</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            {job.skills.map((skill, index) => (
              <span key={index} className="skill-tag" style={{ fontSize: '0.9rem', padding: '0.4rem 0.85rem' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Interview Rounds Process */}
      {job.rounds && job.rounds.length > 0 && (
        <div className="job-details-section">
          <h3>Recruitment & Interview Process</h3>
          <div className="interview-rounds-timeline">
            {job.rounds.map((roundText, index) => (
              <div key={index} className="round-card">
                <div className="round-number">{index + 1}</div>
                <div>
                  <h5 style={{ fontSize: '0.95rem', color: 'var(--primary-navy)' }}>{roundText}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Application Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={`Apply for ${job.title}`}
      >
        <form onSubmit={handleApplySubmit}>
          <div style={{ marginBottom: '1.25rem', padding: '1rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--primary-navy)' }}>{job.company}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{job.location} • {job.salary}</p>
          </div>

          <div className="form-group">
            <label className="form-label">
              Applicant Name
            </label>
            <input
              type="text"
              className="form-control"
              disabled
              value={currentUser?.name || 'Aarav Sharma'}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Registered College & CGPA
            </label>
            <input
              type="text"
              className="form-control"
              disabled
              value={`${currentUser?.college || 'Government College of Engineering'} • CGPA: 8.85`}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Select Placement Resume <span className="required-star">*</span>
            </label>
            <select
              className="form-control"
              value={selectedResume}
              onChange={(e) => setSelectedResume(e.target.value)}
              required
            >
              <option value="/documents/sample-resumes/Aarav_Sharma_Resume.pdf">
                Aarav_Sharma_Resume.pdf (Verified Campus Resume)
              </option>
              <option value="/documents/sample-resumes/Ananya_Patel_Resume.pdf">
                Technical_FullStack_2026.pdf
              </option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              Note for the Recruiter (Optional)
            </label>
            <textarea
              className="form-control"
              placeholder="Briefly state why you are interested in this position and highlight your key relevant projects..."
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button
              variant="secondary"
              onClick={() => setIsApplyModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default JobDetails;
