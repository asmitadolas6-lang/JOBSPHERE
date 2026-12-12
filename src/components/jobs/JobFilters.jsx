import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { JOB_TYPES, WORK_MODES, EXPERIENCE_LEVELS } from '../../utils/constants';

const JobFilters = ({
  filters,
  onFilterChange,
  onResetFilters,
  availableLocations = [],
  availableSkills = []
}) => {
  const handleCheckboxChange = (group, value) => {
    const currentList = filters[group] || [];
    let updated;
    if (currentList.includes(value)) {
      updated = currentList.filter((item) => item !== value);
    } else {
      updated = [...currentList, value];
    }
    onFilterChange(group, updated);
  };

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <h3>
          <Filter size={18} color="var(--primary-blue)" />
          <span>Filters</span>
        </h3>
        <button
          type="button"
          className="filter-clear-btn"
          onClick={onResetFilters}
          title="Reset all filters"
        >
          <RotateCcw size={14} style={{ display: 'inline', marginRight: '4px' }} />
          Reset
        </button>
      </div>

      {/* Job Type Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Job Type</h4>
        <div className="filter-checkbox-list">
          {JOB_TYPES.map((type) => (
            <label key={type} className="custom-checkbox-label">
              <input
                type="checkbox"
                checked={(filters.jobTypes || []).includes(type)}
                onChange={() => handleCheckboxChange('jobTypes', type)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Work Mode Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Workplace Mode</h4>
        <div className="filter-checkbox-list">
          {WORK_MODES.map((mode) => (
            <label key={mode} className="custom-checkbox-label">
              <input
                type="checkbox"
                checked={(filters.workModes || []).includes(mode)}
                onChange={() => handleCheckboxChange('workModes', mode)}
              />
              <span>{mode}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div className="filter-group">
        <h4 className="filter-group-title">Experience</h4>
        <div className="filter-checkbox-list">
          <label className="custom-checkbox-label">
            <input
              type="radio"
              name="experience"
              checked={filters.experience === ''}
              onChange={() => onFilterChange('experience', '')}
            />
            <span>All Levels</span>
          </label>
          {EXPERIENCE_LEVELS.map((exp) => (
            <label key={exp} className="custom-checkbox-label">
              <input
                type="radio"
                name="experience"
                checked={filters.experience === exp}
                onChange={() => onFilterChange('experience', exp)}
              />
              <span>{exp}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Minimum Salary Slider */}
      <div className="filter-group">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <h4 className="filter-group-title" style={{ marginBottom: 0 }}>Min Package</h4>
          <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--primary-blue)' }}>
            {filters.minSalary ? `₹${filters.minSalary} LPA` : 'Any'}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="25"
          step="1"
          value={filters.minSalary || 0}
          onChange={(e) => onFilterChange('minSalary', Number(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--primary-blue)', cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          <span>₹0</span>
          <span>₹10 LPA</span>
          <span>₹25+ LPA</span>
        </div>
      </div>

      {/* Location Filter */}
      {availableLocations.length > 0 && (
        <div className="filter-group">
          <h4 className="filter-group-title">Location</h4>
          <select
            className="form-control"
            value={filters.location || ''}
            onChange={(e) => onFilterChange('location', e.target.value)}
            style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}
          >
            <option value="">All Locations</option>
            {availableLocations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
      )}

      {/* Skills Filter */}
      {availableSkills.length > 0 && (
        <div className="filter-group">
          <h4 className="filter-group-title">Required Skills</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {availableSkills.slice(0, 12).map((skill) => {
              const isSelected = (filters.skills || []).includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleCheckboxChange('skills', skill)}
                  className="skill-tag"
                  style={{
                    backgroundColor: isSelected ? 'var(--primary-blue)' : '#F1F5F9',
                    color: isSelected ? '#FFFFFF' : '#334155',
                    borderColor: isSelected ? 'var(--primary-blue)' : '#E2E8F0',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
};

export default JobFilters;
