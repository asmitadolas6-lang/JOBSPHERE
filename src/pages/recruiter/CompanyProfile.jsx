import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { Building2, Globe, Mail, MapPin, User, Save, CheckCircle } from 'lucide-react';
import Button from '../../components/common/Button';

const CompanyProfile = () => {
  const { currentUser, updateProfile } = useAuth();
  const { companies, updateCompany } = useJobs();
  const { showToast } = useNotifications();

  // Find linked company record
  const currentComp = companies.find((c) => c.name === currentUser?.companyName || c.id === currentUser?.companyId) || {
    id: currentUser?.companyId || 'comp_1',
    name: 'TechNova Solutions',
    industry: 'Enterprise Software & SaaS',
    website: 'https://technova-solutions.com',
    description: 'TechNova Solutions is an enterprise cloud development product company.',
    location: 'Pune, Maharashtra',
    hrContactPerson: currentUser?.name || 'Priya Deshmukh',
    contactEmail: currentUser?.email || 'recruiter@jobsphere.com',
    logo: '/images/companies/technova.svg'
  };

  const [formData, setFormData] = useState({
    name: currentComp.name || '',
    industry: currentComp.industry || '',
    website: currentComp.website || '',
    description: currentComp.description || '',
    location: currentComp.location || '',
    hrContactPerson: currentComp.hrContactPerson || '',
    contactEmail: currentComp.contactEmail || ''
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      companyName: formData.name,
      name: formData.hrContactPerson,
      email: formData.contactEmail
    });
    updateCompany(currentComp.id, formData);
    showToast('Company branding and HR contact details updated successfully!');
  };

  return (
    <div className="company-profile-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Corporate Recruiter Profile</h1>
          <p>Manage your company presence, domain details, and official recruitment communications</p>
        </div>
        <Button variant="primary" onClick={handleSave}>
          <Save size={16} />
          <span>Save Changes</span>
        </Button>
      </div>

      <form onSubmit={handleSave}>
        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building2 size={20} color="var(--primary-blue)" />
            <span>Company Identity</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Industry & Domain</label>
              <input
                type="text"
                className="form-control"
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Corporate Website URL</label>
              <div className="input-with-icon">
                <Globe size={18} className="input-icon-left" />
                <input
                  type="url"
                  className="form-control has-left-icon"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Headquarters / Location</label>
              <div className="input-with-icon">
                <MapPin size={18} className="input-icon-left" />
                <input
                  type="text"
                  className="form-control has-left-icon"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '0.5rem' }}>
            <label className="form-label">Company Overview / Description</label>
            <textarea
              className="form-control"
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              required
            />
          </div>
        </div>

        <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={20} color="var(--primary-blue)" />
            <span>Campus Talent Acquisition Lead</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">HR Contact Person</label>
              <input
                type="text"
                className="form-control"
                value={formData.hrContactPerson}
                onChange={(e) => handleInputChange('hrContactPerson', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official Hiring Email</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon-left" />
                <input
                  type="email"
                  className="form-control has-left-icon"
                  value={formData.contactEmail}
                  onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit" variant="primary" size="lg">
            <Save size={18} />
            <span>Save Company Profile</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CompanyProfile;
