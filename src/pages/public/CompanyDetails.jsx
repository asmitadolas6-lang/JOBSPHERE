import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import JobCard from '../../components/jobs/JobCard';
import EmptyState from '../../components/common/EmptyState';
import { 
  Building2, 
  MapPin, 
  Globe, 
  Mail, 
  Users, 
  Calendar, 
  Star, 
  CheckCircle, 
  ArrowLeft,
  Briefcase,
  Gift
} from 'lucide-react';

const CompanyDetails = () => {
  const { id } = useParams();
  const { getCompanyById, jobs } = useJobs();
  const navigate = useNavigate();

  const company = getCompanyById(id);

  if (!company) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem' }}>
        <EmptyState
          icon={Building2}
          title="Company Not Found"
          description="The company profile you are searching for does not exist or has been modified."
          actionLabel="Back to All Companies"
          onAction={() => navigate('/companies')}
        />
      </div>
    );
  }

  // Active jobs for this company
  const companyJobs = jobs.filter((j) => j.companyId === company.id || j.company === company.name);

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link
          to="/companies"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-secondary)',
            fontWeight: 600,
            fontSize: '0.9rem'
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to All Companies</span>
        </Link>
      </div>

      {/* Hero Card */}
      <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem', borderRadius: 'var(--radius-xl)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <div className="company-logo-box" style={{ width: '80px', height: '80px' }}>
              <img
                src={company.logo || '/images/companies/technova.svg'}
                alt={company.name}
                onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
              />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <h1 style={{ fontSize: '1.85rem' }}>{company.name}</h1>
                {company.status === 'Verified' && (
                  <span title="Verified Campus Recruiter" style={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle size={20} color="var(--primary-blue)" fill="#DBEAFE" />
                  </span>
                )}
              </div>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {company.industry} • Founded {company.established || '2015'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <Globe size={16} />
                <span>Visit Corporate Website</span>
              </a>
            )}
          </div>
        </div>

        {/* Specs bar */}
        <div className="job-details-specs-grid" style={{ marginTop: '1.75rem', paddingTop: '1.75rem' }}>
          <div className="spec-item">
            <span className="spec-label">Headquarters</span>
            <span className="spec-val" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <MapPin size={15} color="var(--primary-blue)" /> {company.location}
            </span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Company Size</span>
            <span className="spec-val" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Users size={15} color="var(--primary-blue)" /> {company.employees || '1,000+'}
            </span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Employee Rating</span>
            <span className="spec-val" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#D97706' }}>
              <Star size={15} fill="#F59E0B" stroke="#F59E0B" /> {company.rating || '4.3'} / 5.0
            </span>
          </div>
          <div className="spec-item">
            <span className="spec-label">HR Talent Contact</span>
            <span className="spec-val">{company.hrContactPerson || 'Campus Recruitment Cell'}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Contact Email</span>
            <span className="spec-val" style={{ color: 'var(--primary-blue)', fontSize: '0.85rem' }}>
              {company.contactEmail || 'careers@company.com'}
            </span>
          </div>
        </div>
      </div>

      {/* About Company */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', borderRadius: 'var(--radius-xl)' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary-navy)' }}>
          About {company.name}
        </h3>
        <p style={{ fontSize: '1rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
          {company.description}
        </p>
      </div>

      {/* Perks & Benefits */}
      {company.benefits && company.benefits.length > 0 && (
        <div className="card" style={{ padding: '2rem', marginBottom: '2rem', borderRadius: 'var(--radius-xl)' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--primary-navy)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Gift size={20} color="var(--accent-red)" />
            <span>Perks & Employee Benefits</span>
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {company.benefits.map((benefit, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.85rem 1rem',
                  background: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--text-dark)'
                }}
              >
                <CheckCircle size={16} color="var(--color-success-dark)" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Campus Openings */}
      <div style={{ marginTop: '3rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.65rem', color: 'var(--primary-navy)' }}>
            Active Campus Job Openings ({companyJobs.length})
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Current roles open for application by eligible students.
          </p>
        </div>

        {companyJobs.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No Active Job Openings Currently"
            description="This company currently does not have active openings, but new drives are scheduled soon."
          />
        ) : (
          <div className="jobs-grid">
            {companyJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDetails;
