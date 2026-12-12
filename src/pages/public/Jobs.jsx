import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import JobCard from '../../components/jobs/JobCard';
import JobFilters from '../../components/jobs/JobFilters';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import { Briefcase, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

const Jobs = () => {
  const { jobs } = useJobs();
  const [searchParams, setSearchParams] = useSearchParams();

  // Keyword search state
  const [searchTerm, setSearchTerm] = useState(searchParams.get('role') || '');
  const [sortBy, setSortBy] = useState('latest');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Multi-facet filters
  const [filters, setFilters] = useState({
    jobTypes: [],
    workModes: [],
    experience: '',
    minSalary: 0,
    location: searchParams.get('location') || '',
    skills: []
  });

  // Keep state in sync with URL search params if updated from Home page
  useEffect(() => {
    const roleParam = searchParams.get('role');
    const locParam = searchParams.get('location');
    const compParam = searchParams.get('company');

    if (roleParam) setSearchTerm(roleParam);
    if (locParam) setFilters((prev) => ({ ...prev, location: locParam }));
    if (compParam) setSearchTerm(compParam);
  }, [searchParams]);

  // Derive unique locations and skills from dataset
  const availableLocations = useMemo(() => {
    const locs = new Set();
    jobs.forEach((j) => { if (j.location) locs.add(j.location); });
    return Array.from(locs);
  }, [jobs]);

  const availableSkills = useMemo(() => {
    const skills = new Set();
    jobs.forEach((j) => {
      if (Array.isArray(j.skills)) {
        j.skills.forEach((s) => skills.add(s));
      }
    });
    return Array.from(skills);
  }, [jobs]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      jobTypes: [],
      workModes: [],
      experience: '',
      minSalary: 0,
      location: '',
      skills: []
    });
    setSearchTerm('');
    setSearchParams({});
  };

  // Filter and sort computation
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Keyword search (title, company, description, skills)
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(query);
        const matchesCompany = job.company.toLowerCase().includes(query);
        const matchesSkills = job.skills?.some((s) => s.toLowerCase().includes(query));
        const matchesLocation = job.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCompany && !matchesSkills && !matchesLocation) {
          return false;
        }
      }

      // Job Types
      if (filters.jobTypes.length > 0 && !filters.jobTypes.includes(job.type)) {
        return false;
      }

      // Workplace Mode
      if (filters.workModes.length > 0 && !filters.workModes.includes(job.workMode)) {
        return false;
      }

      // Experience Level
      if (filters.experience && job.experience !== filters.experience) {
        return false;
      }

      // Minimum Salary
      if (filters.minSalary > 0) {
        const minVal = job.salaryMin || 0;
        if (minVal < filters.minSalary) {
          return false;
        }
      }

      // Location
      if (filters.location && job.location !== filters.location) {
        return false;
      }

      // Skills
      if (filters.skills.length > 0) {
        const hasAnySkill = filters.skills.some((s) => job.skills?.includes(s));
        if (!hasAnySkill) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'salaryHigh') {
        return (b.salaryMax || 0) - (a.salaryMax || 0);
      }
      if (sortBy === 'salaryLow') {
        return (a.salaryMin || 0) - (b.salaryMin || 0);
      }
      if (sortBy === 'deadline') {
        return new Date(a.deadline) - new Date(b.deadline);
      }
      // 'latest' default
      return new Date(b.postedDate) - new Date(a.postedDate);
    });
  }, [jobs, searchTerm, filters, sortBy]);

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      {/* Header Banner */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.25rem', color: 'var(--primary-navy)' }}>
          Explore Campus Job Openings
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '0.25rem' }}>
          Discover verified recruitment drives from top multinational corporations and innovative startups.
        </p>
      </div>

      {/* Search Bar Bar */}
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by job title, skill (e.g. React, Java, Cloud), or company..."
          />
        </div>
        <button
          type="button"
          className="btn btn-secondary mobile-only"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          style={{ display: 'none' }}
        >
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </button>
      </div>

      {/* Main Jobs Layout: Filter Sidebar + Job Cards Grid */}
      <div className="jobs-page-layout">
        {/* Left Filter Sidebar */}
        <JobFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          availableLocations={availableLocations}
          availableSkills={availableSkills}
        />

        {/* Right Job Cards List */}
        <div>
          <div className="jobs-list-header">
            <div className="jobs-count-text">
              Showing <strong>{filteredJobs.length}</strong> available opportunit{filteredJobs.length === 1 ? 'y' : 'ies'}
            </div>

            <div className="jobs-sort-wrapper">
              <span style={{ color: 'var(--text-muted)' }}>Sort by:</span>
              <select
                className="form-control"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ width: 'auto', padding: '0.45rem 2rem 0.45rem 0.85rem', fontSize: '0.85rem' }}
              >
                <option value="latest">Latest Posted</option>
                <option value="salaryHigh">Salary: High to Low</option>
                <option value="salaryLow">Salary: Low to High</option>
                <option value="deadline">Application Deadline</option>
              </select>
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title="No jobs match your filters"
              description="Try adjusting your keywords, broadening your salary range, or removing selected filters."
              actionLabel="Reset All Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
