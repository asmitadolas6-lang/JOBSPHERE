import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Star, CheckCircle, ExternalLink, Briefcase } from 'lucide-react';

const CompanyCard = ({ company }) => {
  return (
    <div className="company-card">
      <div className="company-card-header">
        <div className="company-card-logo">
          <img
            src={company.logo || '/images/companies/technova.svg'}
            alt={company.name}
            onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
          />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <Link to={`/companies/${company.id}`}>
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>{company.name}</h4>
            </Link>
            {company.status === 'Verified' && (
              <span title="Verified Recruiter" style={{ display: 'flex', alignItems: 'center' }}>
                <CheckCircle size={16} color="var(--primary-blue)" fill="#DBEAFE" />
              </span>
            )}
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {company.industry}
          </span>
        </div>
      </div>

      <div className="company-card-body">
        <p>{company.description}</p>
      </div>

      <div className="company-card-meta">
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <MapPin size={14} color="var(--text-muted)" />
          {company.location}
        </span>
        {company.employees && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Users size={14} color="var(--text-muted)" />
            {company.employees}
          </span>
        )}
        {company.rating && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#D97706', fontWeight: 600 }}>
            <Star size={14} fill="#F59E0B" stroke="#F59E0B" />
            {company.rating}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <span className="badge badge-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <Briefcase size={12} />
          {company.activeJobsCount || 1} Openings
        </span>

        <Link to={`/companies/${company.id}`} className="btn btn-outline btn-sm">
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default CompanyCard;
