import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { useJobs } from '../../context/JobContext';
import { ROLES } from '../../utils/constants';
import {
  LayoutDashboard,
  User,
  Briefcase,
  Bookmark,
  Send,
  FileText,
  Calendar,
  Bell,
  BookOpen,
  PlusCircle,
  Users,
  Building2,
  BarChart3,
  FileSpreadsheet,
  LogOut,
  ShieldCheck
} from 'lucide-react';

const Sidebar = () => {
  const { currentUser, role, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const { savedJobs, applications } = useJobs();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Student Navigation Items
  const studentNav = [
    { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { label: 'My Profile', path: '/student/profile', icon: User },
    { label: 'Explore Jobs', path: '/student/jobs', icon: Briefcase },
    { 
      label: 'Saved Jobs', 
      path: '/student/saved-jobs', 
      icon: Bookmark, 
      badge: savedJobs.length > 0 ? savedJobs.length : null 
    },
    { 
      label: 'Applications', 
      path: '/student/applications', 
      icon: Send, 
      badge: applications.filter(a => a.studentEmail === currentUser?.email || a.studentId === currentUser?.studentId).length || null 
    },
    { label: 'Resume Hub', path: '/student/resume', icon: FileText },
    { label: 'Interviews', path: '/student/interviews', icon: Calendar },
    { 
      label: 'Notifications', 
      path: '/student/notifications', 
      icon: Bell, 
      badge: unreadCount > 0 ? unreadCount : null 
    },
    { label: 'Preparation Hub', path: '/student/preparation', icon: BookOpen }
  ];

  // Recruiter Navigation Items
  const recruiterNav = [
    { label: 'Dashboard', path: '/recruiter/dashboard', icon: LayoutDashboard },
    { label: 'Company Profile', path: '/recruiter/profile', icon: Building2 },
    { label: 'Manage Jobs', path: '/recruiter/jobs', icon: Briefcase },
    { label: 'Post New Job', path: '/recruiter/jobs/create', icon: PlusCircle },
    { label: 'Applicants Pipeline', path: '/recruiter/applicants', icon: Users },
    { label: 'Interviews', path: '/recruiter/interviews', icon: Calendar }
  ];

  // Admin Navigation Items
  const adminNav = [
    { label: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Manage Students', path: '/admin/students', icon: Users },
    { label: 'Manage Companies', path: '/admin/companies', icon: Building2 },
    { label: 'Manage Jobs', path: '/admin/jobs', icon: Briefcase },
    { label: 'All Applications', path: '/admin/applications', icon: Send },
    { label: 'Placement Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'Placement Reports', path: '/admin/reports', icon: FileSpreadsheet }
  ];

  const getNavItems = () => {
    if (role === ROLES.STUDENT) return studentNav;
    if (role === ROLES.RECRUITER) return recruiterNav;
    if (role === ROLES.ADMIN) return adminNav;
    return [];
  };

  const navItems = getNavItems();

  return (
    <aside className="dashboard-sidebar">
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-user-pill">
          <img
            src={currentUser?.avatar || '/images/students/student1.jpg'}
            alt={currentUser?.name || 'User'}
            className="sidebar-avatar"
            onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
          />
          <div className="sidebar-user-meta">
            <h4>{currentUser?.name || 'User'}</h4>
            <span>{role === ROLES.ADMIN ? 'Administrator' : role}</span>
          </div>
        </div>
      </div>

      {/* Sidebar Nav Items */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
              {item.badge && <span className="sidebar-badge">{item.badge}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-item"
          style={{ width: '100%', color: 'var(--accent-red)' }}
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
