import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { JOB_TYPES, WORK_MODES, EXPERIENCE_LEVELS } from '../../utils/constants';
import { Briefcase, ArrowLeft, Plus, X, Save } from 'lucide-react';
import Button from '../../components/common/Button';

const CreateJob = () => {
  const { currentUser } = useAuth();
  const { createJob, companies } = useJobs();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const company = companies.find((c) => c.name === currentUser?.companyName || c.id === currentUser?.companyId) || {
    name: currentUser?.companyName || 'TechNova Solutions',
    id: currentUser?.companyId || 'comp_1',
    logo: '/images/companies/technova.svg',
    location: 'Pune, Maharashtra'
  };

  const [formData, setFormData] = useState({
    title: '',
    department: 'Engineering',
    location: company.location || 'Pune, Maharashtra',
    type: 'Full Time',
    workMode: 'Hybrid',
    experience: 'Fresher',
    salary: '₹6.0 LPA - ₹8.5 LPA',
    salaryMin: 6.0,
    salaryMax: 8.5,
    deadline: '2026-10-30',
    eligibility: 'B.Tech/B.E. (CSE, IT, ECE) with minimum 65% / 6.5 CGPA and no active backlogs.',
    description: '',
    responsibilitiesText: 'Develop and maintain software modules.\nParticipate in code reviews and agile standups.\nWrite unit tests and documentation.',
    skills: ['React', 'JavaScript', 'SQL', 'Git'],
    roundsText: 'Round 1: Online Technical Assessment\nRound 2: Technical Interview 1\nRound 3: HR Discussion'
  });

  const [skillInput, setSkillInput] = useState('');
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData((prev) => ({ ...prev, skills: [...prev.skills, skillInput.trim()] }));
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skillToRemove) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Job Title is required.';
    if (!formData.description.trim()) newErrors.description = 'Job Description is required.';
    if (!formData.salary.trim()) newErrors.salary = 'Salary Package is required.';
    if (!formData.deadline) newErrors.deadline = 'Application Deadline is required.';
    if (formData.skills.length === 0) newErrors.skills = 'Add at least one required skill.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const responsibilities = formData.responsibilitiesText
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);

    const rounds = formData.roundsText
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);

    createJob({
      title: formData.title,
      company: company.name,
      companyId: company.id,
      logo: company.logo || '/images/companies/technova.svg',
      department: formData.department,
      location: formData.location,
      type: formData.type,
      workMode: formData.workMode,
      experience: formData.experience,
      salary: formData.salary,
      salaryMin: Number(formData.salaryMin) || 5.0,
      salaryMax: Number(formData.salaryMax) || 8.0,
      deadline: formData.deadline,
      eligibility: formData.eligibility,
      description: formData.description,
      responsibilities,
      skills: formData.skills,
      rounds
    });

    showToast(`Job posting "${formData.title}" published successfully!`);
    navigate('/recruiter/jobs');
  };

  return (
    <div className="create-job-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Publish New Campus Job Opening</h1>
          <p>Post an opportunity for students with eligibility criteria and interview rounds</p>
        </div>
        <Button variant="secondary" onClick={() => navigate('/recruiter/jobs')}>
          <ArrowLeft size={16} />
          <span>Cancel</span>
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Briefcase size={20} color="var(--primary-blue)" />
            <span>Role Basics</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">
                Job Title <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${errors.title ? 'input-error' : ''}`}
                placeholder="e.g. Graduate Software Engineer"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
              />
              {errors.title && <span className="form-error-msg">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Department / Domain</label>
              <input
                type="text"
                className="form-control"
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select
                className="form-control"
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
              >
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Workplace Arrangement</label>
              <select
                className="form-control"
                value={formData.workMode}
                onChange={(e) => handleInputChange('workMode', e.target.value)}
              >
                {WORK_MODES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Job Location</label>
              <input
                type="text"
                className="form-control"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Experience Requirement</label>
              <select
                className="form-control"
                value={formData.experience}
                onChange={(e) => handleInputChange('experience', e.target.value)}
              >
                {EXPERIENCE_LEVELS.map((exp) => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Compensation & Timeline Card */}
        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1.5rem' }}>
            Compensation & Deadlines
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">
                Salary Display Package <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${errors.salary ? 'input-error' : ''}`}
                placeholder="e.g. ₹6.5 LPA - ₹9.0 LPA"
                value={formData.salary}
                onChange={(e) => handleInputChange('salary', e.target.value)}
              />
              {errors.salary && <span className="form-error-msg">{errors.salary}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Min Salary (LPA for filtering)</label>
              <input
                type="number"
                step="0.5"
                className="form-control"
                value={formData.salaryMin}
                onChange={(e) => handleInputChange('salaryMin', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Max Salary (LPA for filtering)</label>
              <input
                type="number"
                step="0.5"
                className="form-control"
                value={formData.salaryMax}
                onChange={(e) => handleInputChange('salaryMax', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Application Deadline <span className="required-star">*</span>
              </label>
              <input
                type="date"
                className={`form-control ${errors.deadline ? 'input-error' : ''}`}
                value={formData.deadline}
                onChange={(e) => handleInputChange('deadline', e.target.value)}
              />
              {errors.deadline && <span className="form-error-msg">{errors.deadline}</span>}
            </div>
          </div>
        </div>

        {/* Requirements & Skills */}
        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1.5rem' }}>
            Job Description & Qualifications
          </h3>

          <div className="form-group">
            <label className="form-label">
              Detailed Description <span className="required-star">*</span>
            </label>
            <textarea
              className={`form-control ${errors.description ? 'input-error' : ''}`}
              rows={4}
              placeholder="Describe the role mission, team environment, and expectations..."
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
            />
            {errors.description && <span className="form-error-msg">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Eligibility Criteria</label>
            <input
              type="text"
              className="form-control"
              value={formData.eligibility}
              onChange={(e) => handleInputChange('eligibility', e.target.value)}
            />
          </div>

          {/* Required Skills Chips */}
          <div className="form-group">
            <label className="form-label">
              Required Skills <span className="required-star">*</span>
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {formData.skills.map((skill, index) => (
                <span key={index} className="chip">
                  <span>{skill}</span>
                  <button type="button" className="chip-remove-btn" onClick={() => handleRemoveSkill(skill)}>
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', maxWidth: '400px' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Add skill (e.g. Python, SQL)"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(e); } }}
              />
              <Button variant="secondary" size="md" onClick={handleAddSkill}>
                <Plus size={16} /> Add
              </Button>
            </div>
            {errors.skills && <span className="form-error-msg">{errors.skills}</span>}
          </div>

          {/* Key Responsibilities */}
          <div className="form-group">
            <label className="form-label">Key Responsibilities (One per line)</label>
            <textarea
              className="form-control"
              rows={3}
              value={formData.responsibilitiesText}
              onChange={(e) => handleInputChange('responsibilitiesText', e.target.value)}
            />
          </div>

          {/* Interview Rounds */}
          <div className="form-group">
            <label className="form-label">Recruitment & Interview Rounds (One per line)</label>
            <textarea
              className="form-control"
              rows={3}
              value={formData.roundsText}
              onChange={(e) => handleInputChange('roundsText', e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <Button type="button" variant="secondary" onClick={() => navigate('/recruiter/jobs')}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="lg">
            <Save size={18} />
            <span>Publish Job Post</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateJob;
