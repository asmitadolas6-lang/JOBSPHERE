import React, { useState, useMemo } from 'react';
import { useJobs } from '../../context/JobContext';
import CompanyCard from '../../components/companies/CompanyCard';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import { Building2 } from 'lucide-react';

const Companies = () => {
  const { companies } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');

  // Extract unique industries
  const industries = useMemo(() => {
    const set = new Set();
    companies.forEach((c) => { if (c.industry) set.add(c.industry); });
    return Array.from(set);
  }, [companies]);

  const filteredCompanies = useMemo(() => {
    return companies.filter((comp) => {
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchesName = comp.name.toLowerCase().includes(q);
        const matchesLocation = comp.location?.toLowerCase().includes(q);
        const matchesDesc = comp.description?.toLowerCase().includes(q);
        if (!matchesName && !matchesLocation && !matchesDesc) return false;
      }

      if (selectedIndustry && comp.industry !== selectedIndustry) {
        return false;
      }

      return true;
    });
  }, [companies, searchTerm, selectedIndustry]);

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', color: 'var(--primary-navy)' }}>
          Campus Recruiting Partners
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '0.25rem' }}>
          Explore 50+ enterprise employers, tech unicorns, and research organizations hiring from JobSphere.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 280px',
        gap: '1rem',
        marginBottom: '2.5rem'
      }}>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by company name, location, or domain..."
        />

        <select
          className="form-control"
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
        >
          <option value="">All Industries & Sectors</option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>

      {filteredCompanies.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No companies found"
          description="We couldn't find any recruiting partners matching your search query."
          actionLabel="Clear Search"
          onAction={() => { setSearchTerm(''); setSelectedIndustry(''); }}
        />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.75rem'
        }}>
          {filteredCompanies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Companies;
