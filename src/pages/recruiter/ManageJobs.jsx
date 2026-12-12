import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { 
  PlusCircle, 
  Edit3, 
  Trash2, 
  Users, 
  Eye, 
  Power, 
  Calendar, 
  AlertTriangle 
} from 'lucide-react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';

const ManageJobs = () => {
  const { currentUser } = useAuth();
  const { jobs, applications, toggleJobStatus, deleteJob, companies } = useJobs();
  const { showToast } = useNotifications();

  const [deleteCandidateId, setDeleteCandidateId] = useState(null);

  const company = companies.find((c) => c.name === currentUser?.companyName || c.id === currentUser?.companyId) || {
    name: currentUser?.companyName || 'TechNova Solutions'
  };

  const myJobs = jobs.filter((j) => j.company === company.name || j.companyId === company.id);

  const handleToggle = (jobId) => {
    toggleJobStatus(jobId);
    showToast('Job status toggled successfully.');
  };

  const confirmDelete = () => {
    if (!deleteCandidateId) return;
    deleteJob(deleteCandidateId);
    setDeleteCandidateId(null);
    showToast('Job posting removed permanently.');
  };

  return (
    <div className="manage-jobs-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Manage Job Openings</h1>
          <p>Create, update, monitor applicant volume, and manage application deadlines</p>
        </div>
        <Link to="/recruiter/jobs/create" className="btn btn-primary btn-md">
          <PlusCircle size={16} />
          <span>Post New Opening</span>
        </Link>
      </div>

      {myJobs.length === 0 ? (
        <EmptyState
          title="No Jobs Posted Yet"
          description="You haven't posted any campus recruitment opportunities. Click below to create your first opening."
          actionLabel="Create Job Opening"
          onAction={() => window.location.href = '/recruiter/jobs/create'}
        />
      ) : (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Workplace & Type</th>
                <th>Salary Package</th>
                <th>Applicants</th>
                <th>Deadline</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {myJobs.map((job) => {
                const jobApps = applications.filter((a) => a.jobId === job.id);
                const isActive = job.status === 'Active';

                return (
                  <tr key={job.id}>
                    <td>
                      <div>
                        <strong style={{ color: 'var(--primary-navy)', fontSize: '0.95rem' }}>{job.title}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {job.department || 'Engineering'} • {job.experience}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.85rem' }}>
                        {job.location} <br />
                        <span className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>
                          {job.type} ({job.workMode || 'On-Site'})
                        </span>
                      </div>
                    </td>
                    <td>
                      <strong style={{ color: 'var(--color-success-dark)', fontSize: '0.85rem' }}>
                        {job.salary}
                      </strong>
                    </td>
                    <td>
                      <Link
                        to={`/recruiter/applicants?jobId=${job.id}`}
                        className="badge badge-primary"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}
                      >
                        <Users size={12} />
                        <span>{jobApps.length} Candidates</span>
                      </Link>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.825rem', color: '#D97706', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Calendar size={13} /> {job.deadline}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${isActive ? 'badge-success' : 'badge-danger'}`}>
                        {job.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => handleToggle(job.id)}
                          title={isActive ? "Close Job Applications" : "Reopen Job"}
                        >
                          <Power size={14} color={isActive ? '#DC2626' : '#10B981'} />
                        </button>
                        <Link
                          to={`/recruiter/jobs/edit/${job.id}`}
                          className="btn btn-sm btn-secondary"
                          title="Edit Job Posting"
                        >
                          <Edit3 size={14} />
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => setDeleteCandidateId(job.id)}
                          title="Delete Job"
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

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteCandidateId}
        onClose={() => setDeleteCandidateId(null)}
        title="Delete Job Posting?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteCandidateId(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Confirm Delete
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <AlertTriangle size={32} color="#DC2626" />
          <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
            Are you sure you want to permanently delete this job post? Any applications linked to this job will remain in historical archives.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default ManageJobs;
