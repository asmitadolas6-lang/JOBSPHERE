import React, { useEffect } from 'react';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ROLES } from './utils/constants';
import { initializeData } from './utils/storage';

// Common Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Sidebar from './components/common/Sidebar';

// Public Pages
import Home from './pages/public/Home';
import Jobs from './pages/public/Jobs';
import JobDetails from './pages/public/JobDetails';
import Companies from './pages/public/Companies';
import CompanyDetails from './pages/public/CompanyDetails';
import PlacementPreparation from './pages/public/PlacementPreparation';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import NotFound from './pages/public/NotFound';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import StudentJobs from './pages/student/StudentJobs';
import SavedJobs from './pages/student/SavedJobs';
import Applications from './pages/student/Applications';
import Resume from './pages/student/Resume';
import StudentInterviews from './pages/student/Interviews';
import StudentNotifications from './pages/student/Notifications';
import StudentPreparation from './pages/student/Preparation';

// Recruiter Pages
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard';
import CompanyProfile from './pages/recruiter/CompanyProfile';
import ManageJobs from './pages/recruiter/ManageJobs';
import CreateJob from './pages/recruiter/CreateJob';
import EditJob from './pages/recruiter/EditJob';
import Applicants from './pages/recruiter/Applicants';
import RecruiterInterviews from './pages/recruiter/Interviews';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageStudents from './pages/admin/ManageStudents';
import ManageCompanies from './pages/admin/ManageCompanies';
import AdminManageJobs from './pages/admin/ManageJobs';
import ManageApplications from './pages/admin/ManageApplications';
import Analytics from './pages/admin/Analytics';
import Reports from './pages/admin/Reports';

// Public Layout Wrapper (Navbar + Page Content + Footer)
const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

// Portal Layout Wrapper with Sidebar
const PortalLayout = () => {
  return (
    <>
      <Navbar />
      <div className="dashboard-wrapper">
        <Sidebar />
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </>
  );
};

// Role-Based Protected Route
const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    // If wrong role, redirect to appropriate role dashboard
    if (role === ROLES.STUDENT) return <Navigate to="/student/dashboard" replace />;
    if (role === ROLES.RECRUITER) return <Navigate to="/recruiter/dashboard" replace />;
    if (role === ROLES.ADMIN) return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return <PortalLayout />;
};

function App() {
  useEffect(() => {
    // Auto hydrate demo data into localStorage on initial application mount
    initializeData();
  }, []);

  return (
    <Routes>
      {/* Public Routes with Navbar and Footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:id" element={<CompanyDetails />} />
        <Route path="/placement-preparation" element={<PlacementPreparation />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Student Portal Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/jobs" element={<StudentJobs />} />
        <Route path="/student/saved-jobs" element={<SavedJobs />} />
        <Route path="/student/applications" element={<Applications />} />
        <Route path="/student/resume" element={<Resume />} />
        <Route path="/student/interviews" element={<StudentInterviews />} />
        <Route path="/student/notifications" element={<StudentNotifications />} />
        <Route path="/student/preparation" element={<StudentPreparation />} />
      </Route>

      {/* Recruiter Portal Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={[ROLES.RECRUITER]} />}>
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/profile" element={<CompanyProfile />} />
        <Route path="/recruiter/jobs" element={<ManageJobs />} />
        <Route path="/recruiter/jobs/create" element={<CreateJob />} />
        <Route path="/recruiter/jobs/edit/:id" element={<EditJob />} />
        <Route path="/recruiter/applicants" element={<Applicants />} />
        <Route path="/recruiter/interviews" element={<RecruiterInterviews />} />
      </Route>

      {/* Admin Portal Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<ManageStudents />} />
        <Route path="/admin/companies" element={<ManageCompanies />} />
        <Route path="/admin/jobs" element={<AdminManageJobs />} />
        <Route path="/admin/applications" element={<ManageApplications />} />
        <Route path="/admin/analytics" element={<Analytics />} />
        <Route path="/admin/reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}

export default App;
