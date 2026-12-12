import React, { useState } from 'react';
import { useJobs } from '../../context/JobContext';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import { Send, CheckCircle, XCircle, Users, Building2 } from 'lucide-react';

const ManageApplications = () => {
  const { applications } = useJobs();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = applications.filter((app) => {
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchesStudent = app.studentName?.toLowerCase().includes(q);
      const matchesCompany = app.company?.toLowerCase().includes(q);
      const matchesJob = app.jobTitle?.toLowerCase().includes(q);
      if (!matchesStudent && !matchesCompany && !matchesJob) return false;
    }
    if (statusFilter !== 'All' && app.status !== statusFilter) return false;
    return true;
  });

  const selectedCount = applications.filter((a) => a.status === 'Selected').length;
  const interviewCount = applications.filter((a) => a.status === 'Interview Scheduled').length;
  const rejectedCount = applications.filter((a) => a.status === 'Rejected').length;

  return (
    <div className="manage-applications-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Campus Applications Surveillance</h1>
          <p>Campus-wide monitoring of student submissions, company conversion rates, and offers released</p>
        </div>
      </div>

      {/* Metric summary badges */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <div className="card" style={{ padding: '1rem 1.5rem', flex: 1, minWidth: '160px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Submissions</span>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-navy)' }}>{applications.length}</h3>
        </div>
        <div className="card" style={{ padding: '1rem 1.5rem', flex: 1, minWidth: '160px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>In Interview Stage</span>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-blue)' }}>{interviewCount}</h3>
        </div>
        <div className="card" style={{ padding: '1rem 1.5rem', flex: 1, minWidth: '160px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Offers Extended</span>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--color-success-dark)' }}>{selectedCount}</h3>
        </div>
        <div className="card" style={{ padding: '1rem 1.5rem', flex: 1, minWidth: '160px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Discontinued / Rejected</span>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-red)' }}>{rejectedCount}</h3>
        </div>
      </div>

      {/* Toolbar */}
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
          placeholder="Search by student, company, or job title..."
        />

        <select
          className="form-control"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Pipeline Stages</option>
          <option value="Applied">Applied</option>
          <option value="Under Review">Under Review</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interview Scheduled">Interview Scheduled</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Send}
          title="No Applications Found"
          description="No application records match your filter criteria."
          actionLabel="Clear Filters"
          onAction={() => { setSearchTerm(''); setStatusFilter('All'); }}
        />
      ) : (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Student Candidate</th>
                <th>Company & Position</th>
                <th>Date Applied</th>
                <th>Academic Branch</th>
                <th>Current Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <img
                        src={app.studentPhoto || '/images/students/student1.jpg'}
                        alt={app.studentName}
                        style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = '/images/students/student1.svg'; }}
                      />
                      <div>
                        <strong style={{ color: 'var(--primary-navy)', fontSize: '0.9rem' }}>{app.studentName}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {app.studentEmail}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <strong style={{ fontSize: '0.85rem' }}>{app.jobTitle}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--primary-blue)', fontWeight: 600 }}>
                        {app.company}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.85rem' }}>{app.appliedDate}</span>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {app.studentBranch || 'Engineering'}
                    </span>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageApplications;
