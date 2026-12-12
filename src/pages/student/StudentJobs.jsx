import React, { useState, useMemo } from 'react';
import { useJobs } from '../../context/JobContext';
import JobCard from '../../components/jobs/JobCard';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import { Briefcase } from 'lucide-react';

const StudentJobs = () => {
  const { jobs } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const filteredJobs = useMemo(() => {
    return jobs.filter((j) => {
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchesTitle = j.title.toLowerCase().includes(q);
        const matchesCompany = j.company.toLowerCase().includes(q);
        const matchesSkills = j.skills?.some((s) => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCompany && !matchesSkills) return false;
      }
      if (typeFilter && j.type !== typeFilter) return false;
      return true;
    });
  }, [jobs, searchTerm, typeFilter]);

  return (
    <div className="student-jobs-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Explore Campus Job Drives</h1>
          <p>Verified placement openings open for your engineering stream</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: '1rem', marginBottom: '2rem' }}>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Filter by role, skills (e.g. React, Python), or company..."
        />
        <select
          className="form-control"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="">All Job Types</option>
          <option value="Full Time">Full Time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No Matching Openings"
          description="Try broadening your search query or reset the job type filter."
          actionLabel="Clear Filters"
          onAction={() => { setSearchTerm(''); setTypeFilter(''); }}
        />
      ) : (
        <div className="jobs-grid">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentJobs;
