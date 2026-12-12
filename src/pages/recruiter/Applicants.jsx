import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { APPLICATION_STATUSES, INTERVIEW_ROUNDS } from '../../utils/constants';
import { 
  Users, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Video, 
  Filter, 
  ExternalLink,
  Award,
  Clock,
  Eye
} from 'lucide-react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';

const Applicants = () => {
  const { currentUser } = useAuth();
  const { jobs, applications, updateApplicationStatus, scheduleInterview, companies } = useJobs();
  const { showToast } = useNotifications();
  const [searchParams] = useSearchParams();

  const company = companies.find((c) => c.name === currentUser?.companyName || c.id === currentUser?.companyId) || {
    name: currentUser?.companyName || 'TechNova Solutions',
    id: currentUser?.companyId || 'comp_1',
    logo: '/images/companies/technova.svg'
  };

  // Preselected job from URL query
  const preselectedJobId = searchParams.get('jobId') || '';

  const [selectedJobId, setSelectedJobId] = useState(preselectedJobId);
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  // Schedule Interview modal state
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [interviewTargetApp, setInterviewTargetApp] = useState(null);
  const [interviewForm, setInterviewForm] = useState({
    round: 'Technical Round 1',
    date: '2026-09-22',
    time: '11:00 AM - 12:00 PM IST',
    type: 'Online Video (Google Meet)',
    meetingLink: 'https://meet.google.com/xyz-interview-panel',
    instructions: 'Live coding problem solving and system design discussion.'
  });

  // Filter company's jobs and applications
  const companyJobs = jobs.filter((j) => j.company === company.name || j.companyId === company.id);
  const companyJobIds = companyJobs.map((j) => j.id);

  const companyApplications = useMemo(() => {
    return applications.filter((app) => {
      const belongsToCompany = companyJobIds.includes(app.jobId) || app.company === company.name;
      if (!belongsToCompany) return false;

      if (selectedJobId && app.jobId !== selectedJobId) {
        return false;
      }

      if (statusFilter !== 'All' && app.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [applications, companyJobIds, company.name, selectedJobId, statusFilter]);

  const handleStatusChange = (appId, newStatus) => {
    updateApplicationStatus(appId, newStatus);
    showToast(`Candidate status updated to "${newStatus}".`);
  };

  const openScheduleModal = (app) => {
    setInterviewTargetApp(app);
    setIsScheduleModalOpen(true);
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    if (!interviewTargetApp) return;

    scheduleInterview({
      applicationId: interviewTargetApp.id,
      jobId: interviewTargetApp.jobId,
      jobTitle: interviewTargetApp.jobTitle,
      companyId: company.id,
      company: company.name,
      companyLogo: company.logo || '/images/companies/technova.svg',
      studentId: interviewTargetApp.studentId,
      studentName: interviewTargetApp.studentName,
      studentEmail: interviewTargetApp.studentEmail,
      date: interviewForm.date,
      time: interviewForm.time,
      round: interviewForm.round,
      type: interviewForm.type,
      meetingLink: interviewForm.meetingLink,
      instructions: interviewForm.instructions
    });

    setIsScheduleModalOpen(false);
    setInterviewTargetApp(null);
    showToast('Interview scheduled! Candidate notified.');
  };

  return (
    <div className="applicants-management-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Candidate Recruitment Pipeline</h1>
          <p>Review submitted candidate resumes, advance application stages, and schedule live interviews</p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
        background: '#FFFFFF',
        padding: '1.25rem',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        <div>
          <label className="form-label" style={{ fontSize: '0.8rem' }}>Filter by Job Role</label>
          <select
            className="form-control"
            value={selectedJobId}
            onChange={(e) => setSelectedJobId(e.target.value)}
          >
            <option value="">All Company Openings</option>
            {companyJobs.map((j) => (
              <option key={j.id} value={j.id}>{j.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '0.8rem' }}>Recruitment Stage</label>
          <select
            className="form-control"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Stages</option>
            <option value={APPLICATION_STATUSES.APPLIED}>Applied (New)</option>
            <option value={APPLICATION_STATUSES.UNDER_REVIEW}>Under Review</option>
            <option value={APPLICATION_STATUSES.SHORTLISTED}>Shortlisted</option>
            <option value={APPLICATION_STATUSES.INTERVIEW_SCHEDULED}>Interview Scheduled</option>
            <option value={APPLICATION_STATUSES.SELECTED}>Selected / PPO</option>
            <option value={APPLICATION_STATUSES.REJECTED}>Rejected</option>
          </select>
        </div>
      </div>

      {/* Pipeline Applicants Table */}
      {companyApplications.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Applicants in this Pipeline"
          description="There are currently no candidates matching the selected job role or recruitment stage."
          actionLabel="Reset Pipeline Filters"
          onAction={() => { setSelectedJobId(''); setStatusFilter('All'); }}
        />
      ) : (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Candidate Profile</th>
                <th>Applied Position</th>
                <th>Academic Credentials</th>
                <th>Resume</th>
                <th>Stage Status</th>
                <th style={{ textAlign: 'right' }}>Recruiter Actions</th>
              </tr>
            </thead>
            <tbody>
              {companyApplications.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img
                        src={app.studentPhoto || '/images/students/student1.jpg'}
                        alt={app.studentName}
                        style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = '/images/students/student1.svg'; }}
                      />
                      <div>
                        <strong style={{ color: 'var(--primary-navy)', fontSize: '0.925rem' }}>{app.studentName}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {app.studentEmail}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <strong style={{ fontSize: '0.875rem', color: 'var(--text-dark)' }}>{app.jobTitle}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Applied: {app.appliedDate}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.85rem' }}>
                      <strong>CGPA: {app.studentCgpa || '8.85'}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {app.studentCollege || 'Govt Engineering College'}
                      </div>
                    </div>
                  </td>
                  <td>
                    <a
                      href={app.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf'}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}
                    >
                      <FileText size={13} />
                      <span>PDF</span>
                    </a>
                  </td>
                  <td>
                    <span className={`badge ${
                      app.status === 'Selected' ? 'badge-success' :
                      app.status === 'Interview Scheduled' ? 'badge-primary' :
                      app.status === 'Shortlisted' ? 'badge-warning' :
                      app.status === 'Rejected' ? 'badge-danger' : 'badge-navy'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() => setSelectedApplicant(app)}
                        title="View Candidate Details"
                      >
                        <Eye size={14} /> Profile
                      </button>

                      {app.status !== APPLICATION_STATUSES.SHORTLISTED && app.status !== APPLICATION_STATUSES.SELECTED && (
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => handleStatusChange(app.id, APPLICATION_STATUSES.SHORTLISTED)}
                          title="Shortlist Candidate"
                        >
                          Shortlist
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => openScheduleModal(app)}
                        title="Schedule Interview Round"
                      >
                        <Video size={13} /> Interview
                      </button>

                      {app.status !== APPLICATION_STATUSES.SELECTED && (
                        <button
                          type="button"
                          className="btn btn-sm btn-success"
                          onClick={() => handleStatusChange(app.id, APPLICATION_STATUSES.SELECTED)}
                          title="Select & Extend Offer"
                        >
                          <CheckCircle size={13} /> Select
                        </button>
                      )}

                      {app.status !== APPLICATION_STATUSES.REJECTED && (
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => handleStatusChange(app.id, APPLICATION_STATUSES.REJECTED)}
                          title="Reject"
                        >
                          <XCircle size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Candidate Profile Details Modal */}
      <Modal
        isOpen={!!selectedApplicant}
        onClose={() => setSelectedApplicant(null)}
        title="Candidate Profile Review"
      >
        {selectedApplicant && (
          <div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              <img
                src={selectedApplicant.studentPhoto || '/images/students/student1.jpg'}
                alt={selectedApplicant.studentName}
                style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>{selectedApplicant.studentName}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{selectedApplicant.studentEmail}</p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
                  <span className="badge badge-primary">{selectedApplicant.studentBranch || 'Computer Science'}</span>
                  <span className="badge badge-success">CGPA: {selectedApplicant.studentCgpa || '8.85'}</span>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <h5 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                Applied Position
              </h5>
              <p style={{ fontWeight: 600, color: 'var(--primary-navy)' }}>
                {selectedApplicant.jobTitle} • Submitted on {selectedApplicant.appliedDate}
              </p>
            </div>

            {selectedApplicant.coverNote && (
              <div style={{ marginBottom: '1.25rem', background: 'var(--bg-subtle)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <h5 style={{ fontSize: '0.85rem', color: 'var(--primary-navy)', marginBottom: '0.35rem' }}>
                  Cover Note from Applicant:
                </h5>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  "{selectedApplicant.coverNote}"
                </p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              <a
                href={selectedApplicant.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf'}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <FileText size={16} />
                <span>Open Full Resume PDF</span>
              </a>
              <Button variant="secondary" onClick={() => setSelectedApplicant(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Schedule Interview Modal */}
      <Modal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        title="Schedule Interview Round"
      >
        {interviewTargetApp && (
          <form onSubmit={handleScheduleSubmit}>
            <div style={{ marginBottom: '1.25rem', padding: '0.85rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Scheduling round for:</p>
              <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)' }}>
                {interviewTargetApp.studentName} ({interviewTargetApp.jobTitle})
              </h4>
            </div>

            <div className="form-group">
              <label className="form-label">Interview Round</label>
              <select
                className="form-control"
                value={interviewForm.round}
                onChange={(e) => setInterviewForm({ ...interviewForm, round: e.target.value })}
              >
                {INTERVIEW_ROUNDS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={interviewForm.date}
                  onChange={(e) => setInterviewForm({ ...interviewForm, date: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Time Window</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 11:00 AM - 12:00 PM IST"
                  value={interviewForm.time}
                  onChange={(e) => setInterviewForm({ ...interviewForm, time: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Format / Platform</label>
              <input
                type="text"
                className="form-control"
                value={interviewForm.type}
                onChange={(e) => setInterviewForm({ ...interviewForm, type: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Video Meeting Link</label>
              <input
                type="url"
                className="form-control"
                placeholder="https://meet.google.com/..."
                value={interviewForm.meetingLink}
                onChange={(e) => setInterviewForm({ ...interviewForm, meetingLink: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Special Instructions for Candidate</label>
              <textarea
                className="form-control"
                rows={2}
                value={interviewForm.instructions}
                onChange={(e) => setInterviewForm({ ...interviewForm, instructions: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <Button variant="secondary" onClick={() => setIsScheduleModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Confirm & Dispatch Invite
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default Applicants;
