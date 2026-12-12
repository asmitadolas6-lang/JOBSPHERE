import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { ROLES } from '../../utils/constants';
import { 
  Bell, 
  Menu, 
  X, 
  User, 
  LogOut, 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  Building2, 
  CheckCheck,
  ChevronDown 
} from 'lucide-react';

const Navbar = () => {
  const { currentUser, role, isAuthenticated, logout, loginAs } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const userMenuRef = useRef(null);
  const notifMenuRef = useRef(null);

  // Handle scroll shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target)) {
        setNotifDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (role === ROLES.STUDENT) return '/student/dashboard';
    if (role === ROLES.RECRUITER) return '/recruiter/dashboard';
    if (role === ROLES.ADMIN) return '/admin/dashboard';
    return '/';
  };

  const getProfileLink = () => {
    if (role === ROLES.STUDENT) return '/student/profile';
    if (role === ROLES.RECRUITER) return '/recruiter/profile';
    return '/admin/dashboard';
  };

  return (
    <>
      {/* Portal Switcher Top Bar */}
      <div className="portal-switcher-bar">
        <div className="portal-switcher-actions">
          <button
            type="button"
            className={`portal-btn ${role === ROLES.STUDENT && isAuthenticated ? 'active' : ''}`}
            onClick={() => {
              loginAs(ROLES.STUDENT);
              navigate('/student/dashboard');
            }}
          >
            Student
          </button>
          <span className="portal-separator">|</span>
          <button
            type="button"
            className={`portal-btn ${role === ROLES.RECRUITER && isAuthenticated ? 'active' : ''}`}
            onClick={() => {
              loginAs(ROLES.RECRUITER);
              navigate('/recruiter/dashboard');
            }}
          >
            Recruiter
          </button>
          <span className="portal-separator">|</span>
          <button
            type="button"
            className={`portal-btn ${role === ROLES.ADMIN && isAuthenticated ? 'active' : ''}`}
            onClick={() => {
              loginAs(ROLES.ADMIN);
              navigate('/admin/dashboard');
            }}
          >
            Admin
          </button>
          <span className="portal-separator">|</span>
          <button
            type="button"
            className="portal-btn portal-btn-logout"
            onClick={handleLogout}
          >
            Log Off
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`site-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">
          {/* Brand Logo */}
          <Link to="/" className="navbar-brand">
            <img src="/images/logo/interviewassist-logo.svg" alt="InterviewAssist Logo" className="brand-logo" />
          </Link>

          {/* Public Navigation Links */}
          <nav>
            <ul className="navbar-nav">
              <li>
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/jobs" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Jobs
                </NavLink>
              </li>
              <li>
                <NavLink to="/companies" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Companies
                </NavLink>
              </li>
              <li>
                <NavLink to="/placement-preparation" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Placement Preparation
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Right Action Area */}
          <div className="navbar-actions">
            {isAuthenticated ? (
              <>
                {/* Notification Dropdown */}
                <div className="notif-btn-wrapper" ref={notifMenuRef}>
                  <button
                    type="button"
                    className="notif-icon-btn"
                    onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                    aria-label="View notifications"
                  >
                    <Bell size={20} />
                    {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
                  </button>

                  {notifDropdownOpen && (
                    <div className="dropdown-menu" style={{ width: '320px' }}>
                      <div className="dropdown-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <h5>Notifications</h5>
                          <p>{unreadCount} unread message{unreadCount !== 1 ? 's' : ''}</p>
                        </div>
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={markAllAsRead}
                            style={{ fontSize: '0.75rem', color: 'var(--primary-blue)', fontWeight: 600 }}
                          >
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                        {notifications.length === 0 ? (
                          <p style={{ padding: '1.5rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            No notifications yet
                          </p>
                        ) : (
                          notifications.slice(0, 5).map((n) => (
                            <div
                              key={n.id}
                              onClick={() => {
                                markAsRead(n.id);
                                if (n.link) navigate(n.link);
                                setNotifDropdownOpen(false);
                              }}
                              style={{
                                padding: '0.75rem 1rem',
                                borderBottom: '1px solid var(--border-color)',
                                backgroundColor: n.isRead ? 'transparent' : 'var(--primary-blue-subtle)',
                                cursor: 'pointer'
                              }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary-navy)' }}>
                                <span>{n.title}</span>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{n.timestamp}</span>
                              </div>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: '1.3' }}>
                                {n.message}
                              </p>
                            </div>
                          ))
                        )}
                      </div>
                      {role === ROLES.STUDENT && (
                        <div style={{ padding: '0.5rem', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
                          <Link
                            to="/student/notifications"
                            onClick={() => setNotifDropdownOpen(false)}
                            style={{ fontSize: '0.8rem', fontWeight: 600 }}
                          >
                            View All Notifications →
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* User Menu Trigger */}
                <div className="user-menu-wrapper" ref={userMenuRef}>
                  <button
                    type="button"
                    className="user-menu-trigger"
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  >
                    <img
                      src={currentUser.avatar || '/images/students/student1.jpg'}
                      alt={currentUser.name}
                      className="user-avatar-sm"
                      onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
                    />
                    <div className="user-info-text">
                      <span className="user-name-label">{currentUser.name}</span>
                      <span className="user-role-badge">{role}</span>
                    </div>
                    <ChevronDown size={16} style={{ color: 'var(--text-muted)' }} />
                  </button>

                  {userDropdownOpen && (
                    <div className="dropdown-menu">
                      <div className="dropdown-header">
                        <h5>{currentUser.name}</h5>
                        <p>{currentUser.email}</p>
                      </div>
                      <Link
                        to={getDashboardLink()}
                        className="dropdown-item"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <LayoutDashboard size={16} />
                        <span>Portal Dashboard</span>
                      </Link>
                      {role !== ROLES.ADMIN && (
                        <Link
                          to={getProfileLink()}
                          className="dropdown-item"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          <User size={16} />
                          <span>My Profile</span>
                        </Link>
                      )}
                      <div className="dropdown-divider" />
                      <button
                        type="button"
                        className="dropdown-item danger-text"
                        onClick={handleLogout}
                      >
                        <LogOut size={16} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Link to="/login" className="btn btn-secondary btn-sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setMobileMenuOpen(false)} />
          <div className="mobile-nav-drawer open">
            <div className="mobile-nav-header">
              <img src="/images/logo/jobsphere-logo.svg" alt="JobSphere Logo" style={{ height: '36px' }} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                style={{ color: 'var(--text-muted)' }}
              >
                <X size={24} />
              </button>
            </div>

            <ul className="mobile-nav-links">
              <li>
                <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className="nav-link">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/jobs" onClick={() => setMobileMenuOpen(false)} className="nav-link">
                  Jobs
                </NavLink>
              </li>
              <li>
                <NavLink to="/companies" onClick={() => setMobileMenuOpen(false)} className="nav-link">
                  Companies
                </NavLink>
              </li>
              <li>
                <NavLink to="/placement-preparation" onClick={() => setMobileMenuOpen(false)} className="nav-link">
                  Placement Preparation
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" onClick={() => setMobileMenuOpen(false)} className="nav-link">
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)} className="nav-link">
                  Contact
                </NavLink>
              </li>
            </ul>

            <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
              {isAuthenticated ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <Link
                    to={getDashboardLink()}
                    className="btn btn-primary btn-block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    type="button"
                    className="btn btn-secondary btn-block"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <Link
                    to="/login"
                    className="btn btn-secondary btn-block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-primary btn-block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
