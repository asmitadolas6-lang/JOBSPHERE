import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { APPLICATION_STATUSES } from '../../utils/constants';
import { 
  Send, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Calendar, 
  Building2, 
  ChevronRight,
  FileText
} from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';
import { Link } from 'react-router-dom';

const Applications = () => {
  const { currentUser } = useAuth();
  const { applications } = useJobs();

  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');

  // Filter student's applications
  const myApplications = applications.filter(
    (a) => a.studentEmail === currentUser?.email || a.studentId === currentUser?.studentId
  );

  const filteredApps = myApplications.filter((app) => {
    if (selectedStatusFilter === 'All') return true;
    return app.status === selectedStatusFilter;
  });

  const timelineSteps = [
    { key: APPLICATION_STATUSES.APPLIED, label: 'Applied' },
    { key: APPLICATION_STATUSES.UNDER_REVIEW, label: 'Under Review' },
    { key: APPLICATION_STATUSES.SHORTLISTED, label: 'Shortlisted' },
    { key: APPLICATION_STATUSES.INTERVIEW_SCHEDULED, label: 'Interview' },
    { key: APPLICATION_STATUSES.SELECTED, label: 'Selected' }
  ];

  const getStepIndex = (status) => {
    switch (status) {
      case APPLICATION_STATUSES.APPLIED: return 0;
      case APPLICATION_STATUSES.UNDER_REVIEW: return 1;
      case APPLICATION_STATUSES.SHORTLISTED: return 2;
      case APPLICATION_STATUSES.INTERVIEW_SCHEDULED: return 3;
      case APPLICATION_STATUSES.SELECTED: return 4;
      case APPLICATION_STATUSES.REJECTED: return -1;
      default: return 0;
    }
  };

  return (
    <div className="applications-tracking-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Application Tracking Portal</h1>
          <p>Real-time status updates and recruitment pipeline progress for your submissions</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {['All', 'Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected'].map((status) => (
          <button
            key={status}
            type="button"
            className="btn btn-sm"
            onClick={() => setSelectedStatusFilter(status)}
            style={{
              backgroundColor: selectedStatusFilter === status ? 'var(--primary-navy)' : '#FFFFFF',
              color: selectedStatusFilter === status ? '#FFFFFF' : 'var(--text-secondary)',
              border: '1px solid',
              borderColor: selectedStatusFilter === status ? 'var(--primary-navy)' : 'var(--border-color)',
              borderRadius: 'var(--radius-full)'
            }}
          >
            {status}
          </button>
        ))}
      </div>

      {filteredApps.length === 0 ? (
        <EmptyState
          icon={Send}
          title="No Applications Found"
          description={selectedStatusFilter === 'All'
            ? "You haven't applied to any campus drives yet. Check open positions now."
            : `You have no applications currently in "${selectedStatusFilter}" status.`}
          actionLabel={selectedStatusFilter === 'All' ? 'Browse Openings' : null}
          onAction={() => window.location.href = '/student/jobs'}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {filteredApps.map((app) => {
            const currentStepIdx = getStepIndex(app.status);
            const isRejected = app.status === APPLICATION_STATUSES.REJECTED;

            return (
              <div key={app.id} className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <span className="badge badge-secondary" style={{ marginBottom: '0.35rem' }}>
                      Application ID: #{app.id}
                    </span>
                    <h3 style={{ fontSize: '1.35rem', color: 'var(--primary-navy)' }}>
                      {app.jobTitle}
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {app.company} • Submitted: {app.appliedDate}
                    </p>
                  </div>

                  <span className={`badge ${
                    app.status === 'Selected' ? 'badge-success' :
                    app.status === 'Interview Scheduled' ? 'badge-primary' :
                    app.status === 'Shortlisted' ? 'badge-warning' :
                    app.status === 'Rejected' ? 'badge-danger' : 'badge-navy'
                  }`} style={{ fontSize: '0.85rem', padding: '0.4rem 0.85rem' }}>
                    {app.status}
                  </span>
                </div>

                {/* Visual Progress Timeline */}
                {!isRejected ? (
                  <div className="progress-timeline">
                    {timelineSteps.map((step, idx) => {
                      let stepState = '';
                      if (idx < currentStepIdx) stepState = 'completed';
                      else if (idx === currentStepIdx) stepState = 'active';

                      return (
                        <div key={step.key} className={`timeline-step ${stepState}`}>
                          <div className="timeline-dot">
                            {idx < currentStepIdx ? (
                              <CheckCircle2 size={18} />
                            ) : (
                              <span>{idx + 1}</span>
                            )}
                          </div>
                          <span className="timeline-label">{step.label}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{
                    margin: '1.5rem 0',
                    padding: '1rem 1.25rem',
                    background: 'var(--accent-red-light)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid #FECACA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    color: '#B91C1C'
                  }}>
                    <XCircle size={22} />
                    <div>
                      <h5 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Application Discontinued</h5>
                      <p style={{ fontSize: '0.85rem', marginTop: '0.1rem' }}>
                        Thank you for your interest. Unfortunately, the hiring panel decided not to proceed with your application at this stage.
                      </p>
                    </div>
                  </div>
                )}

                {/* Detailed Timeline Audit Log */}
                {app.timeline && app.timeline.length > 0 && (
                  <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
                    <h5 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.04em' }}>
                      Status History & Notes
                    </h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {app.timeline.map((item, tIdx) => (
                        <div key={tIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.85rem' }}>
                          <span style={{ color: 'var(--primary-blue)', fontWeight: 700, minWidth: '85px' }}>
                            {item.date}
                          </span>
                          <span style={{ color: 'var(--text-secondary)' }}>
                            <strong>[{item.status}]:</strong> {item.note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Actions */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Attached Resume: {app.resumeUrl?.split('/').pop() || 'Verified_Resume.pdf'}
                  </span>
                  <Link to={`/jobs/${app.jobId}`} className="btn btn-secondary btn-sm">
                    View Job Requirements
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Applications;
