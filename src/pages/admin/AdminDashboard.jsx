import React from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { resetDemoData } from '../../utils/storage';
import statisticsData from '../../data/statistics.json';
import StatCard from '../../components/dashboard/StatCard';
import { 
  Users, 
  Building2, 
  Briefcase, 
  Send, 
  Award, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle, 
  TrendingUp, 
  FileSpreadsheet,
  BarChart3
} from 'lucide-react';
import Button from '../../components/common/Button';

const AdminDashboard = () => {
  const { students, companies, jobs, applications } = useJobs();
  const { users } = useAuth();

  const totalStudentsCount = students.length;
  const totalCompaniesCount = companies.length;
  const totalJobsCount = jobs.length;
  const totalApplicationsCount = applications.length;

  const placedStudents = students.filter((s) => s.placementStatus === 'Placed');
  const pendingCompanies = companies.filter((c) => c.status === 'Pending');

  return (
    <div className="admin-dashboard-page">
      {/* Admin Hero */}
      <div className="profile-hero" style={{ background: 'linear-gradient(135deg, #0A1F44 0%, #162C5B 50%, #1E4ED8 100%)' }}>
        <div className="profile-hero-info">
          <img
            src="/images/logo/admin-avatar.svg"
            alt="Admin"
            className="profile-avatar-lg"
          />
          <div className="profile-hero-text">
            <h2>Campus Placement Directorate Console</h2>
            <p>
              Dean of Training & Placement: <strong>Dr. Rajesh Kulkarni</strong> • Institutional Central Administration
            </p>
            <div className="profile-stats-pill">
              <span className="profile-pill-item">
                <ShieldCheck size={15} color="#34D399" />
                <span>Placement Season 2026 Active</span>
              </span>
              <span className="profile-pill-item">
                <Award size={15} color="#FDE047" />
                <span>Institutional Placement Rate: 78.4%</span>
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/admin/analytics" className="btn btn-secondary btn-md">
            <BarChart3 size={16} />
            <span>Placement Analytics</span>
          </Link>
          <button
            type="button"
            className="btn btn-outline-navy btn-md"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', color: '#FFFFFF', borderColor: 'rgba(255, 255, 255, 0.3)' }}
            onClick={resetDemoData}
            title="Reset to initial clean JSON seed data"
          >
            <RotateCcw size={16} />
            <span>Reset Demo DB</span>
          </button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="stat-cards-grid">
        <StatCard
          icon={Users}
          label="Registered Students"
          value={totalStudentsCount}
          trend="+12 verified"
          theme="blue"
          subtext="candidates"
        />
        <StatCard
          icon={Building2}
          label="Corporate Partners"
          value={totalCompaniesCount}
          trend={`${pendingCompanies.length} pending approval`}
          theme="amber"
          subtext="employers"
        />
        <StatCard
          icon={Briefcase}
          label="Campus Jobs Posted"
          value={totalJobsCount}
          trend="Active drives"
          theme="navy"
          subtext="openings"
        />
        <StatCard
          icon={Send}
          label="Total Applications"
          value={totalApplicationsCount}
          trend="Campus-wide"
          theme="blue"
          subtext="submissions"
        />
        <StatCard
          icon={Award}
          label="Students Placed"
          value={placedStudents.length || 158}
          trend="Offers accepted"
          theme="green"
          subtext="graduates placed"
        />
      </div>

      {/* Quick Action Tables & Moderation Alert */}
      {pendingCompanies.length > 0 && (
        <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--color-warning)', background: '#FFFBEB' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h4 style={{ color: '#92400E', fontSize: '1.05rem' }}>
                Pending Employer Verification ({pendingCompanies.length})
              </h4>
              <p style={{ color: '#B45309', fontSize: '0.875rem' }}>
                {pendingCompanies.map(c => c.name).join(', ')} registered recently and require institutional credential review.
              </p>
            </div>
            <Link to="/admin/companies" className="btn btn-primary btn-sm">
              Review Employers →
            </Link>
          </div>
        </div>
      )}

      {/* Navigation Quick Links Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} color="var(--primary-blue)" />
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Student Directory</h3>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Audit candidate profiles, activate or block accounts, view academic percentages and resume links.
          </p>
          <Link to="/admin/students" className="btn btn-secondary btn-sm" style={{ marginTop: 'auto' }}>
            Manage Students →
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building2 size={20} color="var(--primary-blue)" />
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Corporate Partners</h3>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Verify new recruiting companies, inspect hiring history, approve or reject employer access.
          </p>
          <Link to="/admin/companies" className="btn btn-secondary btn-sm" style={{ marginTop: 'auto' }}>
            Manage Companies →
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Briefcase size={20} color="var(--primary-blue)" />
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Job Compliance</h3>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Oversee campus job descriptions, eligibility criteria thresholds, packages, and deadlines.
          </p>
          <Link to="/admin/jobs" className="btn btn-secondary btn-sm" style={{ marginTop: 'auto' }}>
            Manage Jobs →
          </Link>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileSpreadsheet size={20} color="var(--color-success-dark)" />
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Placement Reports</h3>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Generate accreditation-ready summary reports, average package analyses, and printable records.
          </p>
          <Link to="/admin/reports" className="btn btn-secondary btn-sm" style={{ marginTop: 'auto' }}>
            Generate Reports →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
