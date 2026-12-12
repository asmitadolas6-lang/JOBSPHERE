import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { JOB_TYPES, WORK_MODES, EXPERIENCE_LEVELS } from '../../utils/constants';
import { Briefcase, ArrowLeft, Plus, X, Save } from 'lucide-react';
import Button from '../../components/common/Button';

const EditJob = () => {
  const { id } = useParams();
  const { getJobById, updateJob } = useJobs();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const existingJob = getJobById(id);

  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full Time',
    workMode: 'Hybrid',
    experience: 'Fresher',
    salary: '',
    salaryMin: 5,
    salaryMax: 8,
    deadline: '',
    eligibility: '',
    description: '',
    responsibilitiesText: '',
    skills: [],
    roundsText: ''
  });

  const [skillInput, setSkillInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existingJob) {
      setFormData({
        title: existingJob.title || '',
        department: existingJob.department || '',
        location: existingJob.location || '',
        type: existingJob.type || 'Full Time',
        workMode: existingJob.workMode || 'Hybrid',
        experience: existingJob.experience || 'Fresher',
        salary: existingJob.salary || '',
        salaryMin: existingJob.salaryMin || 5,
        salaryMax: existingJob.salaryMax || 8,
        deadline: existingJob.deadline || '',
        eligibility: existingJob.eligibility || '',
        description: existingJob.description || '',
        responsibilitiesText: (existingJob.responsibilities || []).join('\n'),
        skills: existingJob.skills || [],
        roundsText: (existingJob.rounds || []).join('\n')
      });
    }
  }, [existingJob]);

  if (!existingJob) {
    return (
      <div className="container" style={{ padding: '3rem 1.5rem' }}>
        <p>Job not found.</p>
        <Button variant="secondary" onClick={() => navigate('/recruiter/jobs')}>
          Back to Jobs
        </Button>
      </div>
    );
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData((prev) => ({ ...prev, skills: [...prev.skills, skillInput.trim()] }));
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setFormData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const responsibilities = formData.responsibilitiesText
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);

    const rounds = formData.roundsText
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);

    updateJob(id, {
      ...formData,
      responsibilities,
      rounds
    });

    showToast('Job posting details updated successfully!');
    navigate('/recruiter/jobs');
  };

  return (
    <div className="edit-job-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Edit Job Posting</h1>
          <p>Modify terms, salary package, or deadlines for "{existingJob.title}"</p>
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
            <span>Role Specifications</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Job Title</label>
              <input
                type="text"
                className="form-control"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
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
              <label className="form-label">Salary Package</label>
              <input
                type="text"
                className="form-control"
                value={formData.salary}
                onChange={(e) => handleInputChange('salary', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Application Deadline</label>
              <input
                type="date"
                className="form-control"
                value={formData.deadline}
                onChange={(e) => handleInputChange('deadline', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label className="form-label">Job Description</label>
            <textarea
              className="form-control"
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Required Skills</label>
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
                placeholder="Add skill tag"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
              />
              <Button variant="secondary" size="md" onClick={handleAddSkill}>
                <Plus size={16} /> Add
              </Button>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <Button type="button" variant="secondary" onClick={() => navigate('/recruiter/jobs')}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="lg">
            <Save size={18} />
            <span>Save Job Updates</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditJob;
