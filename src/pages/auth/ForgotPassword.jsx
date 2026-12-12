import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { validateEmail } from '../../utils/helpers';
import { resetDemoData } from '../../utils/storage';
import { 
  Mail, 
  ArrowLeft, 
  CheckCircle2, 
  KeyRound, 
  Lock, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  RefreshCw, 
  AlertCircle, 
  User,
  GraduationCap
} from 'lucide-react';
import Button from '../../components/common/Button';

const ForgotPassword = () => {
  const { users, resetPassword, login } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: find account, 2: set password, 3: success
  const [email, setEmail] = useState('');
  const [verifiedUser, setVerifiedUser] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Step 1: Verify Email
  const handleVerifyEmail = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setError('');

    const targetEmail = email.trim();
    if (!targetEmail) {
      setError('Please enter your registered email address.');
      return;
    }
    if (!validateEmail(targetEmail)) {
      setError('Please enter a valid email address format.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const found = (users || []).find(
        (u) => u.email.toLowerCase() === targetEmail.toLowerCase()
      );

      setIsLoading(false);
      if (!found) {
        setError(`No account found registered under "${targetEmail}". Please check your email or select an account below.`);
        return;
      }

      setVerifiedUser(found);
      setStep(2);
      showToast(`Account identified: ${found.name}`);
    }, 300);
  };

  // Step 2: Submit New Password
  const handleUpdatePassword = (e) => {
    e.preventDefault();
    setError('');

    if (!newPassword) {
      setError('Please enter a new password.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please re-enter both fields.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = resetPassword(verifiedUser.email, newPassword);
      setIsLoading(false);

      if (res.success) {
        setStep(3);
        showToast('Password updated successfully!');
      } else {
        setError(res.message || 'Failed to update password.');
      }
    }, 350);
  };

  // Quick 1-Click Login with new password
  const handleDirectLogin = () => {
    const res = login(verifiedUser.email, newPassword);
    if (res.success) {
      showToast(`Welcome back, ${res.user.name}!`);
      if (res.user.role === 'student') navigate('/student/dashboard');
      else if (res.user.role === 'recruiter') navigate('/recruiter/dashboard');
      else if (res.user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/');
    } else {
      navigate('/login');
    }
  };

  // Emergency Factory Reset
  const handleFactoryReset = () => {
    if (window.confirm('Reset all portal demo data and accounts back to original factory defaults? (Student login: student@jobsphere.com / student123)')) {
      resetDemoData();
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" style={{ maxWidth: '480px' }}>
        <div className="auth-header">
          <Link to="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
            <img src="/images/logo/jobsphere-logo.svg" alt="JobSphere Logo" style={{ height: '42px', margin: '0 auto' }} />
          </Link>
          <h2>Account Password Recovery</h2>
          <p>
            {step === 1 && 'Enter your registered email to locate your JobSphere account'}
            {step === 2 && 'Set a new password for your verified account'}
            {step === 3 && 'Password successfully updated!'}
          </p>
        </div>

        {/* STEP 1: FIND ACCOUNT */}
        {step === 1 && (
          <div>
            <form onSubmit={handleVerifyEmail}>
              <div className="form-group">
                <label className="form-label">
                  Registered Email Address <span className="required-star">*</span>
                </label>
                <div className="input-with-icon">
                  <Mail size={18} className="input-icon-left" />
                  <input
                    type="email"
                    className={`form-control has-left-icon ${error ? 'input-error' : ''}`}
                    placeholder="e.g. student@jobsphere.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    autoFocus
                  />
                </div>
                {error && <span className="form-error-msg">{error}</span>}
              </div>

              <Button
                type="submit"
                variant="primary"
                block
                size="lg"
                disabled={isLoading}
                style={{ marginTop: '1.25rem' }}
              >
                <KeyRound size={18} />
                <span>{isLoading ? 'Checking Account...' : 'Locate Account & Reset'}</span>
              </Button>
            </form>

            {/* Quick detected accounts list */}
            <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="var(--primary-blue)" />
                <span>Detected Registered Accounts in Portal:</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {(users || []).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      setEmail(u.email);
                      setError('');
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.65rem 0.85rem',
                      background: email.toLowerCase() === u.email.toLowerCase() ? 'var(--primary-blue-subtle)' : 'var(--bg-subtle)',
                      border: `1px solid ${email.toLowerCase() === u.email.toLowerCase() ? 'var(--primary-blue)' : 'var(--border-color)'}`,
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.85rem',
                      color: 'var(--primary-navy)'
                    }}
                  >
                    <div>
                      <strong style={{ display: 'block' }}>{u.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{u.email}</span>
                    </div>
                    <span className="badge badge-primary" style={{ fontSize: '0.7rem', textTransform: 'capitalize' }}>
                      {u.role}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: SET NEW PASSWORD */}
        {step === 2 && verifiedUser && (
          <div>
            {/* Account Details Banner */}
            <div style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--primary-blue-subtle)',
                  color: 'var(--primary-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <User size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--primary-navy)', fontSize: '0.95rem' }}>
                    {verifiedUser.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {verifiedUser.email}
                  </div>
                </div>
              </div>
              <span className="badge badge-success" style={{ textTransform: 'capitalize' }}>
                {verifiedUser.role}
              </span>
            </div>

            {/* Current password helper */}
            <div style={{
              background: '#FFFBEB',
              border: '1px solid #FDE68A',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 1rem',
              marginBottom: '1.25rem',
              fontSize: '0.85rem',
              color: '#92400E',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                Current Password:{' '}
                <strong>
                  {showCurrentPass ? verifiedUser.password : '••••••••'}
                </strong>
              </div>
              <button
                type="button"
                onClick={() => setShowCurrentPass(!showCurrentPass)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#B45309',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  textDecoration: 'underline'
                }}
              >
                {showCurrentPass ? 'Hide' : 'Reveal'}
              </button>
            </div>

            <form onSubmit={handleUpdatePassword}>
              <div className="form-group">
                <label className="form-label">
                  New Password <span className="required-star">*</span>
                </label>
                <div className="input-with-icon">
                  <Lock size={18} className="input-icon-left" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    className={`form-control has-left-icon ${error ? 'input-error' : ''}`}
                    placeholder="Enter new password (min. 6 characters)"
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      if (error) setError('');
                    }}
                    autoFocus
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Confirm New Password <span className="required-star">*</span>
                </label>
                <div className="input-with-icon">
                  <Lock size={18} className="input-icon-left" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    className={`form-control has-left-icon ${error ? 'input-error' : ''}`}
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (error) setError('');
                    }}
                  />
                </div>
                {error && <span className="form-error-msg">{error}</span>}
              </div>

              {/* Quick default preset */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.78rem' }}
                  onClick={() => {
                    setNewPassword('student123');
                    setConfirmPassword('student123');
                    setError('');
                  }}
                >
                  Quick Fill: "student123"
                </button>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => setStep(1)}
                  style={{ flex: 1 }}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isLoading}
                  style={{ flex: 2 }}
                >
                  <KeyRound size={18} />
                  <span>{isLoading ? 'Saving...' : 'Save New Password'}</span>
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: SUCCESS */}
        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: '#ECFDF5',
              color: '#10B981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto'
            }}>
              <CheckCircle2 size={36} />
            </div>

            <h4 style={{ fontSize: '1.2rem', color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>
              Password Reset Complete!
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
              Your password for <strong>{verifiedUser?.email}</strong> has been updated. You can now access your account with the new password.
            </p>

            <Button
              variant="primary"
              block
              size="lg"
              onClick={handleDirectLogin}
              style={{ marginBottom: '0.75rem' }}
            >
              <GraduationCap size={18} />
              <span>Log In Directly to Portal</span>
            </Button>

            <Button
              variant="secondary"
              block
              size="md"
              onClick={() => navigate('/login')}
            >
              Go to Login Screen
            </Button>
          </div>
        )}

        {/* Navigation & Emergency Data Reset */}
        <div style={{ textAlign: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
                fontWeight: 600
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Login</span>
            </Link>

            <button
              type="button"
              onClick={handleFactoryReset}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-red)',
                fontSize: '0.825rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 600
              }}
              title="Restores original sample accounts (student123)"
            >
              <RefreshCw size={13} />
              <span>Reset Portal to Default Demo Data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
