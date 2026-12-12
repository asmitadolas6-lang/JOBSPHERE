import React, { useState } from 'react';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import { Briefcase, Trash2, Power, Eye, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminManageJobs = () => {
  const { jobs, applications, toggleJobStatus, deleteJob } = useJobs();
  const { showToast } = useNotifications();

  const [searchTerm, setSearchTerm] = useState('');

  const filteredJobs = jobs.filter((j) => {
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchesTitle = j.title.toLowerCase().includes(q);
      const matchesCompany = j.company.toLowerCase().includes(q);
      if (!matchesTitle && !matchesCompany) return false;
    }
    return true;
  });

  const handleToggle = (jobId) => {
    toggleJobStatus(jobId);
    showToast('Job status toggled.');
  };

  const handleDelete = (jobId, title) => {
    if (window.confirm(`Are you sure you want to remove the job listing "${title}" from campus portal?`)) {
      deleteJob(jobId);
      showToast(`Removed job "${title}".`);
    }
  };

  return (
    <div className="admin-manage-jobs-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Campus Job Postings Compliance</h1>
          <p>Institutional oversight of job descriptions, compensation packages, and application deadlines</p>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Filter jobs by title or recruiting company..."
        />
      </div>

      {filteredJobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No Job Postings Found"
          description="No job postings match your search term."
        />
      ) : (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Job Role & Company</th>
                <th>Workplace & Type</th>
                <th>Salary Package</th>
                <th>Applicants</th>
                <th>Deadline</th>
                <th>Listing Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => {
                const jobApps = applications.filter((a) => a.jobId === job.id);
                const isActive = job.status === 'Active';

                return (
                  <tr key={job.id}>
                    <td>
                      <div>
                        <strong style={{ color: 'var(--primary-navy)', fontSize: '0.95rem' }}>{job.title}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--primary-blue)', fontWeight: 600 }}>
                          {job.company}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.85rem' }}>
                        {job.location} <br />
                        <span className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>
                          {job.type}
                        </span>
                      </div>
                    </td>
                    <td>
                      <strong style={{ color: 'var(--color-success-dark)', fontSize: '0.85rem' }}>
                        {job.salary}
                      </strong>
                    </td>
                    <td>
                      <span className="badge badge-primary">
                        {jobApps.length} Submissions
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.85rem', color: '#D97706' }}>
                        {job.deadline}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${isActive ? 'badge-success' : 'badge-danger'}`}>
                        {job.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
                        <Link
                          to={`/jobs/${job.id}`}
                          className="btn btn-sm btn-secondary"
                          title="View Public Post"
                        >
                          <Eye size={14} />
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => handleToggle(job.id)}
                          title={isActive ? "Close Post" : "Activate Post"}
                        >
                          <Power size={14} color={isActive ? '#DC2626' : '#10B981'} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(job.id, job.title)}
                          title="Delete Job Post"
                        >
                          <Trash2 size={14} />
                        </button>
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

export default AdminManageJobs;
