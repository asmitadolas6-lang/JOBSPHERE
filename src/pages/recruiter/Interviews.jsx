import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { Calendar, Clock, Video, Users, ExternalLink } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const RecruiterInterviews = () => {
  const { currentUser } = useAuth();
  const { interviews, companies } = useJobs();

  const company = companies.find((c) => c.name === currentUser?.companyName || c.id === currentUser?.companyId) || {
    name: currentUser?.companyName || 'TechNova Solutions'
  };

  const myInterviews = interviews.filter((i) => i.company === company.name || i.companyId === company.id);

  return (
    <div className="recruiter-interviews-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Scheduled Recruitment Rounds</h1>
          <p>Upcoming applicant technical evaluations and culture fit assessments</p>
        </div>
      </div>

      {myInterviews.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No Scheduled Interviews"
          description="Go to your Candidate Pipeline to schedule interviews with shortlisted students."
          actionLabel="View Candidate Pipeline"
          onAction={() => window.location.href = '/recruiter/applicants'}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {myInterviews.map((intItem) => (
            <div key={intItem.id} className="card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <span className="badge badge-primary" style={{ marginBottom: '0.35rem' }}>
                    {intItem.round}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                    Candidate: {intItem.studentName}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {intItem.jobTitle} • Candidate Email: {intItem.studentEmail}
                  </p>
                </div>

                <span className={`badge ${intItem.status === 'Scheduled' ? 'badge-warning' : 'badge-success'}`}>
                  {intItem.status}
                </span>
              </div>

              <div style={{
                background: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.25rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                margin: '1.25rem 0'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date</span>
                  <p style={{ fontWeight: 600, color: 'var(--primary-navy)' }}>{intItem.date}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Time</span>
                  <p style={{ fontWeight: 600, color: 'var(--primary-navy)' }}>{intItem.time}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Platform</span>
                  <p style={{ fontWeight: 600, color: 'var(--primary-navy)' }}>{intItem.type}</p>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <a
                  href={intItem.meetingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <Video size={14} />
                  <span>Launch Interview Room</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterInterviews;
