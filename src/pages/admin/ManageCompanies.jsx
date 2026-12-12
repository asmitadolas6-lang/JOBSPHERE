import React, { useState } from 'react';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import { 
  Building2, 
  CheckCircle, 
  XCircle, 
  ShieldAlert, 
  ShieldCheck, 
  Globe, 
  ExternalLink 
} from 'lucide-react';
import Button from '../../components/common/Button';

const ManageCompanies = () => {
  const { companies, updateCompanyStatus } = useJobs();
  const { showToast } = useNotifications();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredCompanies = companies.filter((c) => {
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchesName = c.name.toLowerCase().includes(q);
      const matchesInd = c.industry?.toLowerCase().includes(q);
      if (!matchesName && !matchesInd) return false;
    }
    if (statusFilter && c.status !== statusFilter) return false;
    return true;
  });

  const handleAction = (companyId, newStatus, message) => {
    updateCompanyStatus(companyId, newStatus);
    showToast(message);
  };

  return (
    <div className="manage-companies-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Manage Corporate Recruiting Partners</h1>
          <p>Approve company registrations, verify campus recruiting credentials, and oversee compliance</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 240px',
        gap: '1rem',
        marginBottom: '2rem',
        background: '#FFFFFF',
        padding: '1.25rem',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by company name or industry..."
        />

        <select
          className="form-control"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Verification Statuses</option>
          <option value="Verified">Verified Partners</option>
          <option value="Pending">Pending Approval</option>
          <option value="Rejected">Rejected</option>
          <option value="Blocked">Blocked</option>
        </select>
      </div>

      {/* Companies Table */}
      {filteredCompanies.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No Companies Found"
          description="No recruiting partners match the specified query."
          actionLabel="Clear Filters"
          onAction={() => { setSearchTerm(''); setStatusFilter(''); }}
        />
      ) : (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Company Partner</th>
                <th>Industry & Location</th>
                <th>HR Contact Person</th>
                <th>Status</th>
                <th>Active Jobs</th>
                <th style={{ textAlign: 'right' }}>Admin Controls</th>
              </tr>
            </thead>
            <tbody>
              {filteredCompanies.map((comp) => {
                const isPending = comp.status === 'Pending';
                const isVerified = comp.status === 'Verified';
                const isBlocked = comp.status === 'Blocked';

                return (
                  <tr key={comp.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="company-logo-box" style={{ width: '40px', height: '40px' }}>
                          <img
                            src={comp.logo || '/images/companies/technova.svg'}
                            alt={comp.name}
                            onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
                          />
                        </div>
                        <div>
                          <strong style={{ color: 'var(--primary-navy)', fontSize: '0.95rem' }}>{comp.name}</strong>
                          {comp.website && (
                            <div style={{ fontSize: '0.75rem' }}>
                              <a href={comp.website} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                                {comp.website.replace('https://', '')}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.85rem' }}>
                        <strong>{comp.industry}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {comp.location}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.85rem' }}>
                        <div>{comp.hrContactPerson || 'Campus Recruitment'}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {comp.contactEmail}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${
                        isVerified ? 'badge-success' :
                        isPending ? 'badge-warning' : 'badge-danger'
                      }`}>
                        {comp.status}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-primary">
                        {comp.activeJobsCount || 1} Openings
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
                        {isPending && (
                          <>
                            <button
                              type="button"
                              className="btn btn-sm btn-success"
                              onClick={() => handleAction(comp.id, 'Verified', `Approved ${comp.name} for campus drives!`)}
                              title="Approve Company"
                            >
                              <CheckCircle size={14} /> Approve
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-danger"
                              onClick={() => handleAction(comp.id, 'Rejected', `Rejected registration for ${comp.name}.`)}
                              title="Reject Company"
                            >
                              <XCircle size={14} /> Reject
                            </button>
                          </>
                        )}

                        {!isPending && isVerified && (
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => handleAction(comp.id, 'Blocked', `Blocked access for ${comp.name}.`)}
                            title="Block Company"
                          >
                            <ShieldAlert size={14} /> Block
                          </button>
                        )}

                        {!isPending && (comp.status === 'Blocked' || comp.status === 'Rejected') && (
                          <button
                            type="button"
                            className="btn btn-sm btn-success"
                            onClick={() => handleAction(comp.id, 'Verified', `Reinstated & Verified ${comp.name}.`)}
                            title="Reinstate Company"
                          >
                            <ShieldCheck size={14} /> Reinstate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageCompanies;
