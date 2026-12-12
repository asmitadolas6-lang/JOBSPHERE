import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { calculateProfileCompletion } from '../../utils/helpers';
import StatCard from '../../components/dashboard/StatCard';
import JobCard from '../../components/jobs/JobCard';
import { 
  Send, 
  Bookmark, 
  Calendar, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Building2, 
  Clock,
  Sparkles
} from 'lucide-react';
import Button from '../../components/common/Button';

const StudentDashboard = () => {
  const { currentUser } = useAuth();
  const { applications, savedJobs, interviews, jobs, students } = useJobs();
  const navigate = useNavigate();

  // Find linked student record
  const studentRecord = students.find((s) => s.email === currentUser?.email || s.id === currentUser?.studentId) || {
    name: currentUser?.name || 'Aarav Sharma',
    college: 'Government College of Engineering',
    branch: 'Computer Science & Engineering',
    cgpa: 8.85,
    placementStatus: 'In Process',
    skills: ['React', 'JavaScript', 'Node.js', 'SQL'],
    resumeFileName: 'Aarav_Sharma_Resume.pdf'
  };

  const studentApplications = applications.filter((a) => a.studentEmail === currentUser?.email || a.studentId === currentUser?.studentId || a.studentId === studentRecord?.id);
  const studentInterviews = interviews.filter((i) => (i.studentEmail === currentUser?.email || i.studentId === currentUser?.studentId || i.studentId === studentRecord?.id) && i.status === 'Scheduled');
  const profilePercent = calculateProfileCompletion(studentRecord);

  // Recommended jobs based on student's skills
  const recommendedJobs = jobs.filter((j) => {
    return j.status === 'Active' && !studentApplications.some((a) => a.jobId === j.id);
  }).slice(0, 3);

  return (
    <div className="student-dashboard">
      {/* Profile Welcome Hero Banner */}
      <div className="profile-hero">
        <div className="profile-hero-info">
          <img
            src={currentUser?.avatar || '/images/students/student1.jpg'}
            alt={studentRecord.name}
            className="profile-avatar-lg"
            onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
          />
          <div className="profile-hero-text">
            <h2>Welcome back, {studentRecord.name}!</h2>
            <p>
              {studentRecord.branch} • {studentRecord.college}
            </p>
            <div className="profile-stats-pill">
              <span className="profile-pill-item">
                <Award size={15} color="#FDE047" />
                <span>CGPA: <strong>{studentRecord.cgpa || '8.85'}</strong></span>
              </span>
              <span className="profile-pill-item">
                <CheckCircle2 size={15} color="#38BDF8" />
                <span>Status: <strong>{studentRecord.placementStatus || 'In Process'}</strong></span>
              </span>
            </div>
          </div>
        </div>

        {/* Profile Completion Meter */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.12)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem',
          minWidth: '240px',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Profile Strength</span>
            <span style={{ fontSize: '1rem', fontWeight: 800, color: '#38BDF8' }}>{profilePercent}%</span>
          </div>
          <div className="progress-bar-container" style={{ margin: '0.65rem 0' }}>
            <div className="progress-bar-fill" style={{ width: `${profilePercent}%` }} />
          </div>
          <Link to="/student/profile" style={{ fontSize: '0.8rem', color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <span>Complete missing details →</span>
          </Link>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="stat-cards-grid">
        <StatCard
          icon={Send}
          label="Jobs Applied"
          value={studentApplications.length}
          trend="+2 applied"
          theme="blue"
          subtext="this week"
        />
        <StatCard
          icon={Bookmark}
          label="Saved Jobs"
          value={savedJobs.length}
          trend="Saved"
          theme="amber"
          subtext="in bookmarks"
        />
        <StatCard
          icon={Calendar}
          label="Upcoming Interviews"
          value={studentInterviews.length}
          trend={studentInterviews.length > 0 ? "Next: Sep 15" : "No pending"}
          theme="red"
          subtext="scheduled rounds"
        />
        <StatCard
          icon={FileText}
          label="Verified Resume"
          value="Active"
          trend="100% ATS"
          theme="green"
          subtext={studentRecord.resumeFileName || 'Default Resume'}
        />
      </div>

      {/* Upcoming Interview Alert (if scheduled) */}
      {studentInterviews.length > 0 && (
        <div className="card" style={{
          marginBottom: '2rem',
          borderLeft: '4px solid var(--primary-blue)',
          backgroundColor: '#F8FAFC',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              background: 'var(--primary-blue-subtle)',
              color: 'var(--primary-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Calendar size={22} />
            </div>
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '0.25rem' }}>Next Upcoming Round</span>
              <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)' }}>
                {studentInterviews[0].round} with {studentInterviews[0].company}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {studentInterviews[0].date} • {studentInterviews[0].time} • {studentInterviews[0].type}
              </p>
            </div>
          </div>
          <a
            href={studentInterviews[0].meetingLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
          >
            Join Meeting Link
          </a>
        </div>
      )}

      {/* Two Column Layout: Applications Activity + Recommended Jobs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
        {/* Recent Applications Status */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>
              Recent Applications ({studentApplications.length})
            </h3>
            <Link to="/student/applications" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
              View Tracking →
            </Link>
          </div>

          {studentApplications.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '1.5rem 0' }}>
              You haven't submitted any job applications yet.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {studentApplications.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h5 style={{ fontSize: '0.925rem', color: 'var(--primary-navy)' }}>{app.jobTitle}</h5>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {app.company} • Applied: {app.appliedDate}
                    </p>
                  </div>
                  <span className={`badge ${
                    app.status === 'Selected' ? 'badge-success' :
                    app.status === 'Interview Scheduled' ? 'badge-primary' :
                    app.status === 'Shortlisted' ? 'badge-warning' : 'badge-secondary'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recommended Jobs */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={18} color="var(--primary-blue)" />
              <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>
                Recommended Openings
              </h3>
            </div>
            <Link to="/student/jobs" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
              All Openings →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recommendedJobs.map((j) => (
              <div
                key={j.id}
                style={{
                  padding: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h5 style={{ fontSize: '0.925rem', color: 'var(--primary-navy)' }}>{j.title}</h5>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {j.company} • {j.salary}
                  </p>
                </div>
                <Link to={`/jobs/${j.id}`} className="btn btn-outline btn-sm">
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
