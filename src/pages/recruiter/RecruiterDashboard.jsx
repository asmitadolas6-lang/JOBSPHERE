import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { APPLICATION_STATUSES } from '../../utils/constants';
import StatCard from '../../components/dashboard/StatCard';
import { 
  Briefcase, 
  Users, 
  CheckCircle, 
  Calendar, 
  Award, 
  PlusCircle, 
  Building2, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import Button from '../../components/common/Button';

const RecruiterDashboard = () => {
  const { currentUser } = useAuth();
  const { jobs, applications, interviews, companies } = useJobs();
  const navigate = useNavigate();

  // Find company
  const company = companies.find((c) => c.name === currentUser?.companyName || c.id === currentUser?.companyId) || {
    name: currentUser?.companyName || 'TechNova Solutions',
    industry: 'Enterprise Software & SaaS',
    location: 'Pune, Maharashtra',
    logo: '/images/companies/technova.svg'
  };

  // Filter company's jobs and applications
  const companyJobs = jobs.filter((j) => j.company === company.name || j.companyId === company.id);
  const activeJobs = companyJobs.filter((j) => j.status === 'Active');

  const companyJobIds = companyJobs.map((j) => j.id);
  const companyApps = applications.filter((a) => companyJobIds.includes(a.jobId) || a.company === company.name);

  const shortlistedCount = companyApps.filter((a) => a.status === APPLICATION_STATUSES.SHORTLISTED).length;
  const interviewsCount = companyApps.filter((a) => a.status === APPLICATION_STATUSES.INTERVIEW_SCHEDULED).length;
  const selectedCount = companyApps.filter((a) => a.status === APPLICATION_STATUSES.SELECTED).length;

  return (
    <div className="recruiter-dashboard">
      {/* Recruiter Header Hero */}
      <div className="profile-hero" style={{ background: 'linear-gradient(135deg, #0A1F44 0%, #1E4ED8 100%)' }}>
        <div className="profile-hero-info">
          <div className="company-logo-box" style={{ width: '80px', height: '80px', background: '#FFFFFF', borderRadius: '16px' }}>
            <img
              src={company.logo || '/images/companies/technova.svg'}
              alt={company.name}
              onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
            />
          </div>
          <div className="profile-hero-text">
            <h2>{company.name} Recruiting Console</h2>
            <p>
              Lead Talent Acquisition: <strong>{currentUser?.name || 'Priya Deshmukh'}</strong> ({currentUser?.email})
            </p>
            <div className="profile-stats-pill">
              <span className="profile-pill-item">
                <Building2 size={15} color="#60A5FA" />
                <span>{company.industry}</span>
              </span>
              <span className="profile-pill-item">
                <Briefcase size={15} color="#34D399" />
                <span>{activeJobs.length} Active Positions Open</span>
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/recruiter/jobs/create" className="btn btn-accent btn-md">
            <PlusCircle size={16} />
            <span>Post New Job</span>
          </Link>
          <Link to="/recruiter/profile" className="btn btn-secondary btn-md">
            Edit Company Bio
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stat-cards-grid">
        <StatCard
          icon={Briefcase}
          label="Total Job Postings"
          value={companyJobs.length}
          trend={`${activeJobs.length} active`}
          theme="blue"
          subtext="campus listings"
        />
        <StatCard
          icon={Users}
          label="Total Applicants"
          value={companyApps.length}
          trend="+8 this week"
          theme="navy"
          subtext="candidates"
        />
        <StatCard
          icon={CheckCircle}
          label="Shortlisted Profiles"
          value={shortlistedCount}
          trend="Screened"
          theme="amber"
          subtext="for interviews"
        />
        <StatCard
          icon={Calendar}
          label="Interviews Scheduled"
          value={interviewsCount}
          trend="In Progress"
          theme="blue"
          subtext="active rounds"
        />
        <StatCard
          icon={Award}
          label="Final Selections"
          value={selectedCount}
          trend="PPO Offered"
          theme="green"
          subtext="accepted offers"
        />
      </div>

      {/* Quick Action Grid: Recent Applicants + Active Job Posts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
        {/* Recent Applicants */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>
              Recent Applicants Pipeline ({companyApps.length})
            </h3>
            <Link to="/recruiter/applicants" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
              Manage Pipeline →
            </Link>
          </div>

          {companyApps.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '1.5rem 0' }}>
              No applications submitted yet for your positions.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {companyApps.slice(0, 5).map((app) => (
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={app.studentPhoto || '/images/students/student1.jpg'}
                      alt={app.studentName}
                      style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = '/images/students/student1.svg'; }}
                    />
                    <div>
                      <h5 style={{ fontSize: '0.925rem', color: 'var(--primary-navy)' }}>{app.studentName}</h5>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {app.jobTitle} • CGPA: {app.studentCgpa || '8.85'}
                      </p>
                    </div>
                  </div>

                  <span className={`badge ${
                    app.status === 'Selected' ? 'badge-success' :
                    app.status === 'Interview Scheduled' ? 'badge-primary' :
                    app.status === 'Shortlisted' ? 'badge-warning' :
                    app.status === 'Rejected' ? 'badge-danger' : 'badge-navy'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Current Job Postings */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>
              Active Campus Listings ({activeJobs.length})
            </h3>
            <Link to="/recruiter/jobs" style={{ fontSize: '0.825rem', fontWeight: 600 }}>
              Manage All Jobs →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {companyJobs.slice(0, 4).map((job) => {
              const applicantsForThisJob = companyApps.filter((a) => a.jobId === job.id).length;
              return (
                <div
                  key={job.id}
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
                    <h5 style={{ fontSize: '0.925rem', color: 'var(--primary-navy)' }}>{job.title}</h5>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {job.salary} • {job.location} • {applicantsForThisJob} Applicants
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <Link to={`/recruiter/jobs/edit/${job.id}`} className="btn btn-secondary btn-sm">
                      Edit
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
