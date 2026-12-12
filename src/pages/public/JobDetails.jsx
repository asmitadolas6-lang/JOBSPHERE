import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import JobDetailsComponent from '../../components/jobs/JobDetails';
import EmptyState from '../../components/common/EmptyState';
import { ArrowLeft, Briefcase } from 'lucide-react';

const JobDetails = () => {
  const { id } = useParams();
  const { getJobById } = useJobs();
  const navigate = useNavigate();

  const job = getJobById(id);

  if (!job) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem' }}>
        <EmptyState
          icon={Briefcase}
          title="Job Posting Not Found"
          description="The job opening you are looking for might have been closed, expired, or removed by the recruiter."
          actionLabel="Back to All Jobs"
          onAction={() => navigate('/jobs')}
        />
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link
          to="/jobs"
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
          <span>Back to All Jobs</span>
        </Link>
      </div>

      <JobDetailsComponent job={job} />
    </div>
  );
};

export default JobDetails;
