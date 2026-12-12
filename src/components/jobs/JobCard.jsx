import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { ROLES } from '../../utils/constants';
import { 
  MapPin, 
  Briefcase, 
  Clock, 
  Bookmark, 
  CheckCircle2, 
  Calendar, 
  ExternalLink 
} from 'lucide-react';
import Button from '../common/Button';

const JobCard = ({
  job,
  onApplyClick = null,
  showApplyButton = true
}) => {
  const { currentUser, role, isAuthenticated } = useAuth();
  const { toggleSaveJob, isJobSaved, applications } = useJobs();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const isSaved = isJobSaved(job.id);
  const hasApplied = applications.some(
    (a) => a.jobId === job.id && (a.studentEmail === currentUser?.email || a.studentId === currentUser?.studentId)
  );

  const handleSaveToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    toggleSaveJob(job.id);
    showToast(isSaved ? 'Job removed from saved list.' : 'Job saved to your bookmarks!');
  };

  const handleApply = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (onApplyClick) {
      onApplyClick(job);
    } else {
      navigate(`/jobs/${job.id}`);
    }
  };

  return (
    <div className="job-card">
      <div className="job-card-top">
        <div className="job-company-identity">
          <div className="company-logo-box">
            <img
              src={job.logo || '/images/companies/technova.svg'}
              alt={job.company}
              onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
            />
          </div>
          <div className="job-headline-meta">
            <Link to={`/jobs/${job.id}`}>
              <h4>{job.title}</h4>
            </Link>
            <div className="job-company-name">
              <span>{job.company}</span>
              {job.workMode && (
                <span className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>
                  {job.workMode}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bookmark heart/save button */}
        <button
          type="button"
          className={`job-bookmark-btn ${isSaved ? 'bookmarked' : ''}`}
          onClick={handleSaveToggle}
          title={isSaved ? 'Remove from saved' : 'Save this job'}
        >
          <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Meta Pills */}
      <div className="job-pills-row">
        <span className="job-meta-pill job-salary-pill">
          {job.salary}
        </span>
        <span className="job-meta-pill">
          <MapPin size={14} />
          {job.location}
        </span>
        <span className="job-meta-pill">
          <Briefcase size={14} />
          {job.type}
        </span>
        <span className="job-meta-pill">
          <Clock size={14} />
          {job.experience}
        </span>
      </div>

      {/* Skills list tags */}
      <div className="job-skills-list">
        {job.skills?.slice(0, 5).map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
        {job.skills?.length > 5 && (
          <span className="skill-tag" style={{ color: 'var(--text-muted)' }}>
            +{job.skills.length - 5} more
          </span>
        )}
      </div>

      {/* Card Bottom: Posted date, Deadline, and Action buttons */}
      <div className="job-card-bottom">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span>Posted: {job.postedDate || 'Recent'}</span>
          {job.deadline && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#D97706' }}>
              <Calendar size={13} />
              Deadline: {job.deadline}
            </span>
          )}
        </div>

        <div className="job-card-actions">
          <Link to={`/jobs/${job.id}`} className="btn btn-secondary btn-sm">
            View Details
          </Link>

          {showApplyButton && (
            hasApplied ? (
              <span className="badge badge-success" style={{ padding: '0.45rem 0.8rem', fontSize: '0.825rem' }}>
                <CheckCircle2 size={15} /> Applied
              </span>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={handleApply}
                disabled={job.status === 'Closed'}
              >
                {job.status === 'Closed' ? 'Closed' : 'Apply Now'}
              </Button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
