import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { ROLES } from '../../utils/constants';
import { validateEmail } from '../../utils/helpers';
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles, AlertCircle } from 'lucide-react';
import Button from '../../components/common/Button';

const Login = () => {
  const { login, loginAs } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const redirectByRole = (userRole) => {
    const from = location.state?.from?.pathname;
    if (from) {
      navigate(from, { replace: true });
      return;
    }
    if (userRole === ROLES.STUDENT) navigate('/student/dashboard', { replace: true });
    else if (userRole === ROLES.RECRUITER) navigate('/recruiter/dashboard', { replace: true });
    else if (userRole === ROLES.ADMIN) navigate('/admin/dashboard', { replace: true });
    else navigate('/', { replace: true });
  };

  const handleDemoLogin = (role) => {
    setIsLoading(true);
    setTimeout(() => {
      const res = loginAs(role);
      setIsLoading(false);
      if (res.success) {
        showToast(`Welcome back, ${res.user.name}!`);
        redirectByRole(res.user.role);
      } else {
        setErrorMessage(res.message);
      }
    }, 250);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Please fill in your email address.';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      newErrors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must contain at least 6 characters.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = login(email, password);
      setIsLoading(false);

      if (res.success) {
        showToast(`Signed in successfully as ${res.user.name}!`);
        redirectByRole(res.user.role);
      } else {
        setErrorMessage(res.message);
      }
    }, 300);
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <Link to="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
            <img src="/images/logo/jobsphere-logo.svg" alt="JobSphere Logo" style={{ height: '42px', margin: '0 auto' }} />
          </Link>
          <h2>Welcome Back</h2>
          <p>Sign in to your JobSphere portal account</p>
        </div>

        {/* Demo Fast-Fill Bar */}
        <div className="demo-accounts-box">
          <h5>
            <Sparkles size={14} style={{ display: 'inline', marginRight: '4px' }} />
            1-Click Demo Login
          </h5>
          <div className="demo-pills-row">
            <button
              type="button"
              className="demo-account-pill"
              onClick={() => handleDemoLogin(ROLES.STUDENT)}
            >
              🎓 Student (Aarav)
            </button>
            <button
              type="button"
              className="demo-account-pill"
              onClick={() => handleDemoLogin(ROLES.RECRUITER)}
            >
              🏢 Recruiter (TechNova)
            </button>
            <button
              type="button"
              className="demo-account-pill"
              onClick={() => handleDemoLogin(ROLES.ADMIN)}
            >
              ⚙️ Admin (Dr. Rajesh)
            </button>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.5rem', textAlign: 'center' }}>
            Default Student: <strong>student@jobsphere.com</strong> | Password: <strong>student123</strong>
          </div>
        </div>

        {/* General Error Banner */}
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
          {/* Email */}
          <div className="form-group">
            <label className="form-label">
              Email Address <span className="required-star">*</span>
            </label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon-left" />
              <input
                type="email"
                className={`form-control has-left-icon ${errors.email ? 'input-error' : ''}`}
                placeholder="name@jobsphere.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
              />
            </div>
            {errors.email && <span className="form-error-msg">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">
                Password <span className="required-star">*</span>
              </label>
              <Link to="/forgot-password" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                Forgot Password?
              </Link>
            </div>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon-left" />
              <input
                type={showPassword ? 'text' : 'password'}
                className={`form-control has-left-icon ${errors.password ? 'input-error' : ''}`}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <span className="form-error-msg">{errors.password}</span>}
          </div>

          <Button
            type="submit"
            variant="primary"
            block
            size="lg"
            disabled={isLoading}
            style={{ marginTop: '1rem' }}
          >
            <LogIn size={18} />
            <span>{isLoading ? 'Signing In...' : 'Sign In to Portal'}</span>
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ fontWeight: 600, color: 'var(--primary-blue)' }}>
            Register Now
          </Link>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.825rem' }}>
          <Link to="/forgot-password" style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>
            🔑 Forgot or changed your password? Click here to recover
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
