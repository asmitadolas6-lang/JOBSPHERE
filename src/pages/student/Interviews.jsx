import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { 
  Calendar, 
  Clock, 
  Video, 
  Building2, 
  ExternalLink, 
  CheckCircle, 
  Info,
  CalendarCheck2
} from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const Interviews = () => {
  const { currentUser } = useAuth();
  const { interviews } = useJobs();

  const [activeTab, setActiveTab] = useState('upcoming');

  const myInterviews = interviews.filter(
    (i) => i.studentEmail === currentUser?.email || i.studentId === currentUser?.studentId
  );

  const upcomingInterviews = myInterviews.filter((i) => i.status === 'Scheduled');
  const pastInterviews = myInterviews.filter((i) => i.status !== 'Scheduled');

  const displayedList = activeTab === 'upcoming' ? upcomingInterviews : pastInterviews;

  return (
    <div className="student-interviews-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Interview Calendar & Schedules</h1>
          <p>Upcoming online video assessments, technical interviews, and HR rounds</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
        <button
          type="button"
          className="btn"
          onClick={() => setActiveTab('upcoming')}
          style={{
            backgroundColor: activeTab === 'upcoming' ? 'var(--primary-navy)' : '#FFFFFF',
            color: activeTab === 'upcoming' ? '#FFFFFF' : 'var(--text-secondary)',
            border: '1px solid',
            borderColor: activeTab === 'upcoming' ? 'var(--primary-navy)' : 'var(--border-color)',
            borderRadius: 'var(--radius-full)',
            padding: '0.55rem 1.25rem'
          }}
        >
          Upcoming Rounds ({upcomingInterviews.length})
        </button>

        <button
          type="button"
          className="btn"
          onClick={() => setActiveTab('past')}
          style={{
            backgroundColor: activeTab === 'past' ? 'var(--primary-navy)' : '#FFFFFF',
            color: activeTab === 'past' ? '#FFFFFF' : 'var(--text-secondary)',
            border: '1px solid',
            borderColor: activeTab === 'past' ? 'var(--primary-navy)' : 'var(--border-color)',
            borderRadius: 'var(--radius-full)',
            padding: '0.55rem 1.25rem'
          }}
        >
          Completed & Past Rounds ({pastInterviews.length})
        </button>
      </div>

      {displayedList.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={activeTab === 'upcoming' ? "No Upcoming Interviews" : "No Past Interviews Recorded"}
          description={activeTab === 'upcoming'
            ? "When recruiters shortlist your profile and dispatch an interview invite, it will appear here."
            : "No previous rounds logged."}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {displayedList.map((intItem) => (
            <div key={intItem.id} className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div className="company-logo-box" style={{ width: '56px', height: '56px' }}>
                    <img
                      src={intItem.companyLogo || '/images/companies/technova.svg'}
                      alt={intItem.company}
                      onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
                    />
                  </div>
                  <div>
                    <span className="badge badge-primary" style={{ marginBottom: '0.25rem' }}>
                      {intItem.round}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                      {intItem.jobTitle}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {intItem.company} • Interview ID: #{intItem.id}
                    </p>
                  </div>
                </div>

                <span className={`badge ${intItem.status === 'Scheduled' ? 'badge-warning' : 'badge-success'}`}>
                  {intItem.status}
                </span>
              </div>

              {/* Time and Logistics Bar */}
              <div style={{
                background: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
                marginBottom: '1.25rem'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date & Schedule</span>
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary-navy)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
                    <Calendar size={15} color="var(--primary-blue)" />
                    {intItem.date}
                  </p>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Time Window</span>
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary-navy)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
                    <Clock size={15} color="var(--primary-blue)" />
                    {intItem.time}
                  </p>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Format</span>
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary-navy)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
                    <Video size={15} color="var(--primary-blue)" />
                    {intItem.type}
                  </p>
                </div>
              </div>

              {/* Interviewer & Instructions */}
              {intItem.instructions && (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', background: '#EFF6FF', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--primary-blue)' }}>
                  <Info size={18} color="var(--primary-blue)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>Instructions:</strong> {intItem.instructions}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                {intItem.meetingLink && (
                  <a
                    href={intItem.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-md"
                  >
                    <Video size={16} />
                    <span>Join Online Meeting</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Interviews;
