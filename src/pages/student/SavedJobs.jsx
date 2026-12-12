import React from 'react';
import { useJobs } from '../../context/JobContext';
import JobCard from '../../components/jobs/JobCard';
import EmptyState from '../../components/common/EmptyState';
import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const SavedJobs = () => {
  const { savedJobs, jobs } = useJobs();

  const savedList = jobs.filter((j) => savedJobs.includes(j.id));

  return (
    <div className="saved-jobs-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Saved Job Bookmarks</h1>
          <p>Review jobs you have bookmarked for easy application before deadlines expire</p>
        </div>
      </div>

      {savedList.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No Saved Jobs Yet"
          description="Click the bookmark icon on any job card to save opportunities you want to apply to later."
          actionLabel="Explore Campus Jobs"
          onAction={() => window.location.href = '/student/jobs'}
        />
      ) : (
        <div className="jobs-grid">
          {savedList.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
