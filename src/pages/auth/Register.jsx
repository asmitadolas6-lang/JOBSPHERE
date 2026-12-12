import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { ROLES } from '../../utils/constants';
import { validateEmail, validatePhone } from '../../utils/helpers';
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Building2, 
  GraduationCap, 
  Briefcase, 
  CheckCircle, 
  AlertCircle 
} from 'lucide-react';
import Button from '../../components/common/Button';

const Register = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'recruiter' ? ROLES.RECRUITER : ROLES.STUDENT;

  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    college: 'Government College of Engineering',
    branch: 'Computer Science & Engineering',
    companyName: '',
    designation: ''
  });

  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Please fill in your full name.';

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!formData.password) {
      newErrors.password = 'Please enter a password.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must contain at least 6 characters.';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (selectedRole === ROLES.RECRUITER) {
      if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required.';
      if (!formData.designation.trim()) newErrors.designation = 'Designation is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = register({
        ...formData,
        role: selectedRole
      });
      setIsLoading(false);

      if (res.success) {
        showToast('Registration successful! Welcome to JobSphere.');
        if (selectedRole === ROLES.STUDENT) {
          navigate('/student/dashboard', { replace: true });
        } else {
          navigate('/recruiter/dashboard', { replace: true });
        }
      } else {
        setErrorMessage(res.message);
      }
    }, 350);
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" style={{ maxWidth: '540px' }}>
        <div className="auth-header">
          <Link to="/" style={{ display: 'inline-block', marginBottom: '0.75rem' }}>
            <img src="/images/logo/jobsphere-logo.svg" alt="JobSphere Logo" style={{ height: '42px', margin: '0 auto' }} />
          </Link>
          <h2>Create an Account</h2>
          <p>Register as a student candidate or corporate recruiter</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="auth-role-tabs">
          <div
            className={`auth-role-tab ${selectedRole === ROLES.STUDENT ? 'active' : ''}`}
            onClick={() => setSelectedRole(ROLES.STUDENT)}
          >
            🎓 Student Candidate
          </div>
          <div
            className={`auth-role-tab ${selectedRole === ROLES.RECRUITER ? 'active' : ''}`}
            onClick={() => setSelectedRole(ROLES.RECRUITER)}
          >
            🏢 Corporate Recruiter
          </div>
        </div>

        {/* Error message banner */}
        {errorMessage && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'var(--accent-red-light)',
            color: 'var(--accent-red)',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.25rem',
            fontSize: '0.85rem',
            border: '1px solid #FECACA'
          }}>
            <AlertCircle size={18} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="form-group">
            <label className="form-label">
              Full Name <span className="required-star">*</span>
            </label>
            <div className="input-with-icon">
              <User size={18} className="input-icon-left" />
              <input
                type="text"
                className={`form-control has-left-icon ${errors.name ? 'input-error' : ''}`}
                placeholder={selectedRole === ROLES.STUDENT ? 'e.g. Aarav Sharma' : 'e.g. Priya Deshmukh'}
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </div>
            {errors.name && <span className="form-error-msg">{errors.name}</span>}
          </div>

          {/* Email & Phone */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">
                Email Address <span className="required-star">*</span>
              </label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon-left" />
                <input
                  type="email"
                  className={`form-control has-left-icon ${errors.email ? 'input-error' : ''}`}
                  placeholder="name@domain.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              {errors.email && <span className="form-error-msg">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Phone Number <span className="required-star">*</span>
              </label>
              <div className="input-with-icon">
                <Phone size={18} className="input-icon-left" />
                <input
                  type="text"
                  className={`form-control has-left-icon ${errors.phone ? 'input-error' : ''}`}
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
              {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
            </div>
          </div>

          {/* Student Specific Fields */}
          {selectedRole === ROLES.STUDENT && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">College Institution</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.college}
                  onChange={(e) => handleInputChange('college', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Branch / Specialization</label>
                <select
                  className="form-control"
                  value={formData.branch}
                  onChange={(e) => handleInputChange('branch', e.target.value)}
                >
                  <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics & Telecommunication">Electronics & Telecommunication</option>
                  <option value="AI & Data Science">AI & Data Science</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                </select>
              </div>
            </div>
          )}

          {/* Recruiter Specific Fields */}
          {selectedRole === ROLES.RECRUITER && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">
                  Company Name <span className="required-star">*</span>
                </label>
                <div className="input-with-icon">
                  <Building2 size={18} className="input-icon-left" />
                  <input
                    type="text"
                    className={`form-control has-left-icon ${errors.companyName ? 'input-error' : ''}`}
                    placeholder="e.g. TechNova Solutions"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                  />
                </div>
                {errors.companyName && <span className="form-error-msg">{errors.companyName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Your Designation <span className="required-star">*</span>
                </label>
                <div className="input-with-icon">
                  <Briefcase size={18} className="input-icon-left" />
                  <input
                    type="text"
                    className={`form-control has-left-icon ${errors.designation ? 'input-error' : ''}`}
                    placeholder="e.g. Talent Acquisition Lead"
                    value={formData.designation}
                    onChange={(e) => handleInputChange('designation', e.target.value)}
                  />
                </div>
                {errors.designation && <span className="form-error-msg">{errors.designation}</span>}
              </div>
            </div>
          )}

          {/* Password & Confirm Password */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">
                Password <span className="required-star">*</span>
              </label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon-left" />
                <input
                  type="password"
                  className={`form-control has-left-icon ${errors.password ? 'input-error' : ''}`}
                  placeholder="Min 6 characters"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
              </div>
              {errors.password && <span className="form-error-msg">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Confirm Password <span className="required-star">*</span>
              </label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon-left" />
                <input
                  type="password"
                  className={`form-control has-left-icon ${errors.confirmPassword ? 'input-error' : ''}`}
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                />
              </div>
              {errors.confirmPassword && <span className="form-error-msg">{errors.confirmPassword}</span>}
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            block
            size="lg"
            disabled={isLoading}
            style={{ marginTop: '1.25rem' }}
          >
            {isLoading ? 'Creating Account...' : 'Complete Registration'}
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ fontWeight: 600, color: 'var(--primary-blue)' }}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
