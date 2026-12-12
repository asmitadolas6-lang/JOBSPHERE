import React, { useState, useMemo, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { validateEmail, validatePhone, getProfileCompletenessDetails } from '../../utils/helpers';
import { ROLES } from '../../utils/constants';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Award, 
  BookOpen, 
  Briefcase, 
  Plus, 
  X, 
  Save, 
  Edit3, 
  Trash2, 
  FileText, 
  UploadCloud, 
  Download, 
  ExternalLink, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  Camera, 
  Building2, 
  Calendar, 
  FolderGit2, 
  CheckCircle2, 
  Eye, 
  Share2, 
  ShieldCheck, 
  ArrowRight,
  Globe,
  Clock,
  Send
} from 'lucide-react';

const StudentProfile = () => {
  const { currentUser, updateProfile, users } = useAuth();
  const { students, updateStudent, applications } = useJobs();
  const { showToast } = useNotifications();


  // Find linked student record
  const student = useMemo(() => {
    return students.find((s) => s.email === currentUser?.email || s.id === currentUser?.studentId) || {
      id: currentUser?.studentId || 'stu_1',
      name: currentUser?.name || 'Aarav Sharma',
      email: currentUser?.email || 'student@jobsphere.com',
      phone: currentUser?.phone || '+91 98765 43210',
      photo: currentUser?.avatar || '/images/students/student1.jpg',
      headline: "Aspiring Full Stack Engineer | React, Node.js & Cloud | B.Tech CSE '26",
      location: 'Pune, Maharashtra, India',
      college: 'Government College of Engineering',
      course: 'B.Tech',
      branch: 'Computer Science & Engineering',
      graduationYear: 2026,
      cgpa: 8.85,
      percentage: 84.5,
      placementStatus: 'In Process',
      about: 'Passionate and results-driven Computer Science undergraduate with hands-on experience building full-stack applications with React, Node.js, and SQL. Actively seeking graduate campus placement opportunities where I can solve scalable system engineering problems.',
      skills: ['React', 'JavaScript', 'Node.js', 'Python', 'SQL', 'Git', 'HTML5', 'CSS3', 'REST APIs', 'Docker'],
      resumeFileName: 'Aarav_Sharma_Resume.pdf',
      resumeUrl: '/documents/sample-resumes/Aarav_Sharma_Resume.pdf',
      resumeFileSize: '184 KB',
      resumeUpdated: '2026-08-20'
    };
  }, [students, currentUser]);

  // Structured Section States
  const [profileData, setProfileData] = useState({
    id: student.id || 'stu_1',
    name: student.name || 'Aarav Sharma',
    email: student.email || 'student@jobsphere.com',
    phone: student.phone || '+91 98765 43210',
    photo: student.photo || currentUser?.avatar || '/images/students/student1.jpg',
    headline: student.headline || "Aspiring Full Stack Engineer | React, Node.js & Cloud | B.Tech CSE '26",
    location: student.location || 'Pune, Maharashtra, India',
    college: student.college || 'Government College of Engineering',
    course: student.course || 'B.Tech',
    branch: student.branch || 'Computer Science & Engineering',
    graduationYear: student.graduationYear || 2026,
    cgpa: student.cgpa || 8.85,
    percentage: student.percentage || 84.5,
    placementStatus: student.placementStatus || 'In Process',
    about: student.about || 'Passionate and results-driven Computer Science undergraduate with hands-on experience building full-stack applications with React, Node.js, and SQL. Actively seeking campus placement opportunities.',
    skills: Array.isArray(student.skills) && student.skills.length > 0 
      ? student.skills 
      : ['React', 'JavaScript', 'Node.js', 'Python', 'SQL', 'Git'],
    experience: Array.isArray(student.experience) && student.experience.length > 0
      ? student.experience
      : [
          {
            id: 'exp_1',
            title: 'Frontend Development Intern',
            company: 'AlphaTech Innovations',
            location: 'Pune, India (Hybrid)',
            startDate: 'June 2025',
            endDate: 'August 2025',
            current: false,
            description: 'Developed responsive dashboard interfaces using React and Chart.js. Optimized client-side bundle rendering speed by 25% and implemented role-based authorization components.'
          }
        ],
    education: Array.isArray(student.education) && student.education.length > 0
      ? student.education
      : [
          {
            id: 'edu_1',
            degree: `${student.course || 'B.Tech'} in ${student.branch || 'Computer Science & Engineering'}`,
            institution: student.college || 'Government College of Engineering',
            startYear: '2022',
            endYear: String(student.graduationYear || 2026),
            score: `CGPA: ${student.cgpa || 8.85} / 10.0 (${student.percentage || 84.5}%)`,
            details: 'Core Coursework: Data Structures & Algorithms, Object-Oriented Software Design, Database Systems, Cloud Computing.'
          },
          {
            id: 'edu_2',
            degree: 'Higher Secondary Certificate (HSC) - Science',
            institution: 'Fergusson Junior College',
            startYear: '2020',
            endYear: '2022',
            score: '91.4%',
            details: 'Majors: Physics, Chemistry, Mathematics, Computer Science.'
          }
        ],
    projects: Array.isArray(student.projects) && student.projects.length > 0
      ? student.projects
      : [
          {
            id: 'proj_1',
            title: 'Decentralized Voting DApp',
            description: 'Secure digital voting portal built with React, Web3 smart contracts, and Ethereum testnet. Facilitated transparent poll auditing.',
            technologies: ['React', 'Solidity', 'Node.js', 'Ethers.js'],
            link: 'https://github.com/aaravsharma/voting-dapp'
          },
          {
            id: 'proj_2',
            title: 'Campus Resource Manager',
            description: 'Full-stack equipment and laboratory booking portal used by 2,000+ university students with automated slot reservations.',
            technologies: ['React', 'Express.js', 'PostgreSQL', 'TailwindCSS'],
            link: 'https://github.com/aaravsharma/campus-manager'
          }
        ],
    certifications: Array.isArray(student.certifications) && student.certifications.length > 0
      ? student.certifications
      : [
          {
            id: 'cert_1',
            name: 'Meta Front-End Developer Professional',
            issuer: 'Coursera / Meta',
            year: '2025',
            credentialUrl: 'https://coursera.org/verify/meta-frontend'
          },
          {
            id: 'cert_2',
            name: 'AWS Certified Cloud Practitioner',
            issuer: 'Amazon Web Services',
            year: '2025',
            credentialUrl: 'https://aws.amazon.com/verification'
          }
        ],
    resumeFileName: student.resumeFileName || 'Aarav_Sharma_Resume.pdf',
    resumeUrl: student.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf',
    resumeFileSize: student.resumeFileSize || '184 KB',
    resumeUpdated: student.resumeUpdated || '2026-08-20',
    privacy: student.privacy || { hidePhone: false, hideEmail: false }
  });

  // Calculate dynamic completeness
  const completeness = useMemo(() => {
    return getProfileCompletenessDetails(profileData);
  }, [profileData]);

  // Real Applications Activity for this student
  const studentApplications = useMemo(() => {
    return (applications || []).filter(
      (a) => a.studentEmail === profileData.email || a.studentId === profileData.id
    );
  }, [applications, profileData.email, profileData.id]);

  // Modals state
  const [modalState, setModalState] = useState({
    editIntro: false,
    editAbout: false,
    editExperience: false,
    experienceItem: null,
    editEducation: false,
    educationItem: null,
    editProject: false,
    projectItem: null,
    editCert: false,
    certItem: null,
    previewResume: false,
    changePhoto: false
  });

  // Inline Skill input
  const [skillInput, setSkillInput] = useState('');
  const [isUploadingResume, setIsUploadingResume] = useState(false);

  // Synchronize profileData if student in JobContext or currentUser changes externally
  useEffect(() => {
    if (student) {
      setProfileData((prev) => ({
        ...prev,
        ...student,
        photo: student.photo || currentUser?.avatar || prev.photo,
        name: student.name || currentUser?.name || prev.name,
        email: student.email || currentUser?.email || prev.email,
        phone: student.phone || currentUser?.phone || prev.phone,
        skills: Array.isArray(student.skills) && student.skills.length > 0 ? student.skills : prev.skills,
        experience: Array.isArray(student.experience) && student.experience.length > 0 ? student.experience : prev.experience,
        education: Array.isArray(student.education) && student.education.length > 0 ? student.education : prev.education,
        projects: Array.isArray(student.projects) && student.projects.length > 0 ? student.projects : prev.projects,
        certifications: Array.isArray(student.certifications) && student.certifications.length > 0 ? student.certifications : prev.certifications
      }));
    }
  }, [student, currentUser]);

  // Unified save function that syncs state, AuthContext, JobContext, and LocalStorage
  const persistProfileUpdates = (updatedData) => {
    setProfileData(updatedData);

    // Sync AuthContext & user record (including avatar, skills, experience, projects, education, certifications, etc.)
    updateProfile({
      ...updatedData,
      avatar: updatedData.photo
    });

    // Sync JobContext students list
    updateStudent(profileData.id, updatedData);
  };

  // Direct action trigger for completeness tips
  const handleCompletenessAction = (targetSection) => {
    switch (targetSection) {
      case 'intro':
        handleOpenIntroModal();
        break;
      case 'about':
        handleOpenAboutModal();
        break;
      case 'experience':
        handleOpenExperienceModal(null);
        break;
      case 'education':
        handleOpenEducationModal(null);
        break;
      case 'projects':
        handleOpenProjectModal(null);
        break;
      case 'certifications':
        handleOpenCertModal(null);
        break;
      case 'skills': {
        const el = document.getElementById('section-skills');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        break;
      }
      case 'resume': {
        const el = document.getElementById('section-resume');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        break;
      }
      default:
        break;
    }
  };

  // ----------------------------------------------------
  // SECTION: INTRO
  // ----------------------------------------------------
  const [introForm, setIntroForm] = useState({
    name: profileData.name,
    headline: profileData.headline,
    email: profileData.email,
    phone: profileData.phone,
    location: profileData.location,
    college: profileData.college,
    course: profileData.course,
    branch: profileData.branch,
    graduationYear: profileData.graduationYear,
    cgpa: profileData.cgpa,
    percentage: profileData.percentage,
    placementStatus: profileData.placementStatus
  });

  const handleOpenIntroModal = () => {
    setIntroForm({
      name: profileData.name,
      headline: profileData.headline,
      email: profileData.email,
      phone: profileData.phone,
      location: profileData.location,
      college: profileData.college,
      course: profileData.course,
      branch: profileData.branch,
      graduationYear: profileData.graduationYear,
      cgpa: profileData.cgpa,
      percentage: profileData.percentage,
      placementStatus: profileData.placementStatus
    });
    setModalState((prev) => ({ ...prev, editIntro: true }));
  };

  const handleSaveIntro = (e) => {
    e.preventDefault();

    if (!introForm.name.trim()) {
      showToast('Please enter your full name.', 'error');
      return;
    }

    const trimmedEmail = introForm.email.trim();
    if (!trimmedEmail || !validateEmail(trimmedEmail)) {
      showToast('Please enter a valid registered email address.', 'error');
      return;
    }

    // Verify email conflict with other users
    const emailConflict = (users || []).some(
      (u) => u.id !== currentUser?.id && u.email.toLowerCase() === trimmedEmail.toLowerCase()
    );
    if (emailConflict) {
      showToast('This email address is already registered by another account.', 'error');
      return;
    }

    const updated = {
      ...profileData,
      ...introForm,
      email: trimmedEmail,
      cgpa: Number(introForm.cgpa) || profileData.cgpa,
      percentage: Number(introForm.percentage) || profileData.percentage,
      graduationYear: Number(introForm.graduationYear) || profileData.graduationYear
    };

    persistProfileUpdates(updated);
    setModalState((prev) => ({ ...prev, editIntro: false }));
    showToast('Student introduction & headline updated successfully!');
  };

  // ----------------------------------------------------
  // SECTION: ABOUT
  // ----------------------------------------------------
  const [aboutText, setAboutText] = useState(profileData.about);

  const handleOpenAboutModal = () => {
    setAboutText(profileData.about);
    setModalState((prev) => ({ ...prev, editAbout: true }));
  };

  const handleSaveAbout = (e) => {
    e.preventDefault();
    const updated = { ...profileData, about: aboutText.trim() };
    persistProfileUpdates(updated);
    setModalState((prev) => ({ ...prev, editAbout: false }));
    showToast('Professional summary updated!');
  };

  // ----------------------------------------------------
  // SECTION: SKILLS
  // ----------------------------------------------------
  const handleAddSkill = (e) => {
    e.preventDefault();
    const trimmed = skillInput.trim();
    if (!trimmed) return;

    if (profileData.skills.includes(trimmed)) {
      showToast(`Skill "${trimmed}" is already added.`, 'error');
      return;
    }

    const updated = {
      ...profileData,
      skills: [...profileData.skills, trimmed]
    };
    persistProfileUpdates(updated);
    setSkillInput('');
    showToast(`Added skill: ${trimmed}`);
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updated = {
      ...profileData,
      skills: profileData.skills.filter((s) => s !== skillToRemove)
    };
    persistProfileUpdates(updated);
    showToast(`Removed skill: ${skillToRemove}`);
  };

  // ----------------------------------------------------
  // SECTION: EXPERIENCE
  // ----------------------------------------------------
  const [expForm, setExpForm] = useState({
    title: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  });

  const handleOpenExperienceModal = (item = null) => {
    if (item) {
      setExpForm(item);
    } else {
      setExpForm({
        id: `exp_${Date.now()}`,
        title: '',
        company: '',
        location: 'Pune, India (Hybrid)',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      });
    }
    setModalState((prev) => ({ ...prev, editExperience: true, experienceItem: item }));
  };

  const handleSaveExperience = (e) => {
    e.preventDefault();
    if (!expForm.title.trim() || !expForm.company.trim()) {
      showToast('Role title and company name are required.', 'error');
      return;
    }

    let updatedExpList;
    if (modalState.experienceItem) {
      // Edit existing
      updatedExpList = profileData.experience.map((item) =>
        item.id === modalState.experienceItem.id ? expForm : item
      );
    } else {
      // Add new
      updatedExpList = [expForm, ...profileData.experience];
    }

    const updated = { ...profileData, experience: updatedExpList };
    persistProfileUpdates(updated);
    setModalState((prev) => ({ ...prev, editExperience: false, experienceItem: null }));
    showToast(modalState.experienceItem ? 'Experience updated!' : 'New internship/experience added!');
  };

  const handleDeleteExperience = (id) => {
    if (window.confirm('Are you sure you want to delete this experience entry?')) {
      const updated = {
        ...profileData,
        experience: profileData.experience.filter((item) => item.id !== id)
      };
      persistProfileUpdates(updated);
      showToast('Experience entry deleted.');
    }
  };

  // ----------------------------------------------------
  // SECTION: EDUCATION
  // ----------------------------------------------------
  const [eduForm, setEduForm] = useState({
    degree: '',
    institution: '',
    startYear: '',
    endYear: '',
    score: '',
    details: ''
  });

  const handleOpenEducationModal = (item = null) => {
    if (item) {
      setEduForm(item);
    } else {
      setEduForm({
        id: `edu_${Date.now()}`,
        degree: '',
        institution: '',
        startYear: '2022',
        endYear: '2026',
        score: '',
        details: ''
      });
    }
    setModalState((prev) => ({ ...prev, editEducation: true, educationItem: item }));
  };

  const handleSaveEducation = (e) => {
    e.preventDefault();
    if (!eduForm.degree.trim() || !eduForm.institution.trim()) {
      showToast('Degree and institution name are required.', 'error');
      return;
    }

    let updatedEduList;
    if (modalState.educationItem) {
      updatedEduList = profileData.education.map((item) =>
        item.id === modalState.educationItem.id ? eduForm : item
      );
    } else {
      updatedEduList = [...profileData.education, eduForm];
    }

    const updated = { ...profileData, education: updatedEduList };
    persistProfileUpdates(updated);
    setModalState((prev) => ({ ...prev, editEducation: false, educationItem: null }));
    showToast('Education record updated!');
  };

  const handleDeleteEducation = (id) => {
    if (window.confirm('Delete this education entry?')) {
      const updated = {
        ...profileData,
        education: profileData.education.filter((item) => item.id !== id)
      };
      persistProfileUpdates(updated);
      showToast('Education record deleted.');
    }
  };

  // ----------------------------------------------------
  // SECTION: PROJECTS
  // ----------------------------------------------------
  const [projForm, setProjForm] = useState({
    title: '',
    description: '',
    technologies: '',
    link: ''
  });

  const handleOpenProjectModal = (item = null) => {
    if (item) {
      setProjForm({
        ...item,
        technologies: Array.isArray(item.technologies) ? item.technologies.join(', ') : item.technologies || ''
      });
    } else {
      setProjForm({
        id: `proj_${Date.now()}`,
        title: '',
        description: '',
        technologies: 'React, Node.js, SQL',
        link: 'https://github.com/my-project'
      });
    }
    setModalState((prev) => ({ ...prev, editProject: true, projectItem: item }));
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    if (!projForm.title.trim()) {
      showToast('Project title is required.', 'error');
      return;
    }

    const techArray = projForm.technologies
      ? projForm.technologies.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    const projectPayload = {
      ...projForm,
      technologies: techArray
    };

    let updatedList;
    if (modalState.projectItem) {
      updatedList = profileData.projects.map((p) =>
        p.id === modalState.projectItem.id ? projectPayload : p
      );
    } else {
      updatedList = [projectPayload, ...profileData.projects];
    }

    const updated = { ...profileData, projects: updatedList };
    persistProfileUpdates(updated);
    setModalState((prev) => ({ ...prev, editProject: false, projectItem: null }));
    showToast('Project portfolio updated!');
  };

  const handleDeleteProject = (id) => {
    if (window.confirm('Delete this project from your profile?')) {
      const updated = {
        ...profileData,
        projects: profileData.projects.filter((p) => p.id !== id)
      };
      persistProfileUpdates(updated);
      showToast('Project deleted.');
    }
  };

  // ----------------------------------------------------
  // SECTION: CERTIFICATIONS
  // ----------------------------------------------------
  const [certForm, setCertForm] = useState({
    name: '',
    issuer: '',
    year: '',
    credentialUrl: ''
  });

  const handleOpenCertModal = (item = null) => {
    if (item) {
      setCertForm(item);
    } else {
      setCertForm({
        id: `cert_${Date.now()}`,
        name: '',
        issuer: 'Coursera / Industry Provider',
        year: String(new Date().getFullYear()),
        credentialUrl: 'https://verify.credential.org'
      });
    }
    setModalState((prev) => ({ ...prev, editCert: true, certItem: item }));
  };

  const handleSaveCert = (e) => {
    e.preventDefault();
    if (!certForm.name.trim()) {
      showToast('Certification title is required.', 'error');
      return;
    }

    let updatedList;
    if (modalState.certItem) {
      updatedList = profileData.certifications.map((c) =>
        c.id === modalState.certItem.id ? certForm : c
      );
    } else {
      updatedList = [...profileData.certifications, certForm];
    }

    const updated = { ...profileData, certifications: updatedList };
    persistProfileUpdates(updated);
    setModalState((prev) => ({ ...prev, editCert: false, certItem: null }));
    showToast('Certification added!');
  };

  const handleDeleteCert = (id) => {
    if (window.confirm('Delete this certification?')) {
      const updated = {
        ...profileData,
        certifications: profileData.certifications.filter((c) => c.id !== id)
      };
      persistProfileUpdates(updated);
      showToast('Certification removed.');
    }
  };

  // ----------------------------------------------------
  // SECTION: RESUME UPLOAD & PREVIEW
  // ----------------------------------------------------
  const handleResumeFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Only PDF documents are supported for campus placement resumes.', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('File size exceeds the 5 MB limit.', 'error');
      return;
    }

    setIsUploadingResume(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      const updatedResume = {
        ...profileData,
        resumeFileName: file.name,
        resumeUrl: dataUrl,
        resumeFileSize: `${(file.size / 1024).toFixed(0)} KB`,
        resumeUpdated: new Date().toISOString().split('T')[0]
      };
      persistProfileUpdates(updatedResume);
      setIsUploadingResume(false);
      showToast(`Resume "${file.name}" uploaded and verified successfully!`);
    };

    reader.onerror = () => {
      const updatedResume = {
        ...profileData,
        resumeFileName: file.name,
        resumeUrl: URL.createObjectURL(file),
        resumeFileSize: `${(file.size / 1024).toFixed(0)} KB`,
        resumeUpdated: new Date().toISOString().split('T')[0]
      };
      persistProfileUpdates(updatedResume);
      setIsUploadingResume(false);
      showToast(`Resume "${file.name}" uploaded successfully!`);
    };

    reader.readAsDataURL(file);
  };

  const handleRemoveResume = () => {
    if (window.confirm('Remove your active placement resume?')) {
      const updated = {
        ...profileData,
        resumeFileName: null,
        resumeUrl: null,
        resumeFileSize: null,
        resumeUpdated: null
      };
      persistProfileUpdates(updated);
      showToast('Placement resume removed.');
    }
  };

  // Photo change handler
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const handleSavePhoto = (e) => {
    e.preventDefault();
    if (!photoUrlInput.trim()) return;
    const updated = { ...profileData, photo: photoUrlInput.trim() };
    persistProfileUpdates(updated);
    setModalState((prev) => ({ ...prev, changePhoto: false }));
    showToast('Profile photo updated!');
  };

  const handleShareProfile = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Profile URL copied to clipboard!');
    } else {
      showToast('Profile link ready for recruiters!');
    }
  };

  // Restrict recruiter access: protect private student profile data
  if (currentUser?.role === ROLES.RECRUITER) {
    return <Navigate to="/recruiter/dashboard" replace />;
  }

  return (
    <div className="profile-page-wrapper">
      {/* 2-COLUMN GRID (MAIN CONTENT & SIDEBAR INSIGHTS) */}
      <div className="profile-grid-layout">
        
        {/* ===================================================
            LEFT / MAIN COLUMN (PORTFOLIO CONTENT)
            =================================================== */}
        <div className="profile-main-col">
          
          {/* 1. INTRODUCTION HERO CARD (LINKEDIN INSPIRED) */}
          <div className="profile-intro-card">
            <div className="profile-cover-banner">
              <div className="profile-cover-pattern" />
              <div className="profile-cover-badge">
                <ShieldCheck size={14} color="#10B981" />
                <span>JobSphere Verified Campus Candidate</span>
              </div>
            </div>

            <div className="profile-intro-header">
              <div className="profile-avatar-wrapper">
                <img
                  src={profileData.photo}
                  alt={profileData.name}
                  className="profile-avatar-img"
                  onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
                />
                <button
                  type="button"
                  className="profile-avatar-change-btn"
                  title="Change Profile Photo"
                  onClick={() => {
                    setPhotoUrlInput(profileData.photo);
                    setModalState((prev) => ({ ...prev, changePhoto: true }));
                  }}
                >
                  <Camera size={16} />
                </button>
              </div>

              <div className="profile-intro-actions">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleOpenIntroModal}
                >
                  <Edit3 size={15} />
                  <span>Edit Profile</span>
                </Button>

                {profileData.resumeUrl && (
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setModalState((prev) => ({ ...prev, previewResume: true }))}
                  >
                    <FileText size={15} />
                    <span>View Resume</span>
                  </Button>
                )}

                <button
                  type="button"
                  className="btn btn-secondary btn-md"
                  onClick={handleShareProfile}
                  title="Copy Profile Link"
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            <div className="profile-intro-content">
              <div className="profile-name-row">
                <h1 className="profile-student-name">{profileData.name}</h1>
                <span className="profile-verified-badge">
                  <CheckCircle size={13} />
                  <span>College Verified</span>
                </span>

                <span className={profileData.placementStatus === 'Placed' ? 'status-pill-placed' : 'status-pill-seeking'}>
                  {profileData.placementStatus === 'Placed' ? '🎉 Placed' : '🎯 Open to Placements'}
                </span>
              </div>

              <p className="profile-career-headline">{profileData.headline}</p>

              <div className="profile-meta-pills">
                <div className="profile-meta-item">
                  <Building2 size={16} />
                  <span><strong>{profileData.college}</strong></span>
                </div>
                <div className="profile-meta-item">
                  <GraduationCap size={16} />
                  <span>{profileData.course} in {profileData.branch} (Class of {profileData.graduationYear})</span>
                </div>
                <div className="profile-meta-item">
                  <MapPin size={16} />
                  <span>{profileData.location}</span>
                </div>
                <div className="profile-meta-item" style={{ color: '#1E4ED8', fontWeight: 600 }}>
                  <Award size={16} />
                  <span>CGPA: {profileData.cgpa} / 10 ({profileData.percentage}%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. ABOUT / PROFESSIONAL SUMMARY */}
          <div className="profile-card" id="section-about">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <User size={18} />
                <span>About & Professional Objective</span>
              </h3>
              <Button variant="secondary" size="sm" onClick={handleOpenAboutModal}>
                <Edit3 size={14} />
                <span>Edit</span>
              </Button>
            </div>
            <div className="profile-card-body">
              {profileData.about ? (
                <p style={{ fontSize: '0.95rem', color: '#374151', lineHeight: '1.65', margin: 0, whiteSpace: 'pre-line' }}>
                  {profileData.about}
                </p>
              ) : (
                <div className="profile-empty-state-box">
                  <p>Add a professional summary highlighting your strengths, career goals, and campus achievements.</p>
                  <Button variant="primary" size="sm" onClick={handleOpenAboutModal}>
                    <Plus size={14} /> Add Summary
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* 3. INTERNSHIPS & WORK EXPERIENCE */}
          <div className="profile-card" id="section-experience">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <Briefcase size={18} />
                <span>Work Experience & Internships</span>
              </h3>
              <Button variant="secondary" size="sm" onClick={() => handleOpenExperienceModal(null)}>
                <Plus size={14} />
                <span>Add Experience</span>
              </Button>
            </div>
            <div className="profile-card-body">
              {profileData.experience && profileData.experience.length > 0 ? (
                <div className="timeline-item-list">
                  {profileData.experience.map((item) => (
                    <div key={item.id} className="timeline-item">
                      <div className="timeline-icon-box">
                        <Briefcase size={22} />
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-title-row">
                          <div>
                            <h4 className="timeline-heading">{item.title}</h4>
                            <div className="timeline-subheading">{item.company}</div>
                          </div>
                          <div className="timeline-actions">
                            <button
                              type="button"
                              className="item-action-btn"
                              title="Edit Experience"
                              onClick={() => handleOpenExperienceModal(item)}
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              type="button"
                              className="item-action-btn delete-btn"
                              title="Delete"
                              onClick={() => handleDeleteExperience(item.id)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <div className="timeline-date-meta">
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Calendar size={13} /> {item.startDate} – {item.current ? 'Present' : item.endDate}
                          </span>
                          <span>•</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <MapPin size={13} /> {item.location}
                          </span>
                        </div>

                        {item.description && (
                          <div className="timeline-description">
                            {item.description}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="profile-empty-state-box">
                  <p>No internships or work experiences listed yet. Showcase your practical engineering roles.</p>
                  <Button variant="secondary" size="sm" onClick={() => handleOpenExperienceModal(null)}>
                    <Plus size={14} /> Add Internship
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* 4. KEY PROJECTS */}
          <div className="profile-card" id="section-projects">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <FolderGit2 size={18} />
                <span>Projects & Portfolio</span>
              </h3>
              <Button variant="secondary" size="sm" onClick={() => handleOpenProjectModal(null)}>
                <Plus size={14} />
                <span>Add Project</span>
              </Button>
            </div>
            <div className="profile-card-body">
              {profileData.projects && profileData.projects.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                  {profileData.projects.map((proj) => (
                    <div
                      key={proj.id}
                      style={{
                        padding: '1.25rem',
                        border: '1px solid #E2E8F0',
                        borderRadius: 'var(--radius-md)',
                        background: '#F8FAFC',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0A1F44', margin: 0 }}>
                            {proj.title}
                          </h4>
                          <div style={{ display: 'flex', gap: '0.2rem' }}>
                            <button
                              type="button"
                              className="item-action-btn"
                              title="Edit Project"
                              onClick={() => handleOpenProjectModal(proj)}
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              type="button"
                              className="item-action-btn delete-btn"
                              title="Delete Project"
                              onClick={() => handleDeleteProject(proj.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        <p style={{ fontSize: '0.85rem', color: '#4B5563', lineHeight: '1.5', marginTop: '0.4rem', marginBottom: '0.75rem' }}>
                          {proj.description}
                        </p>

                        {/* Tech tags */}
                        {Array.isArray(proj.technologies) && proj.technologies.length > 0 && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                            {proj.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                style={{
                                  background: '#EFF6FF',
                                  color: '#1E4ED8',
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                  padding: '0.15rem 0.5rem',
                                  borderRadius: 'var(--radius-xs)',
                                  border: '1px solid #BFDBFE'
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {proj.link && (
                        <div style={{ paddingTop: '0.5rem', borderTop: '1px solid #E2E8F0' }}>
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              fontSize: '0.825rem',
                              color: '#1E4ED8',
                              fontWeight: 600,
                              textDecoration: 'none'
                            }}
                          >
                            <ExternalLink size={13} />
                            <span>View Source / Demo</span>
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="profile-empty-state-box">
                  <p>Add your capstone, hackathon, and open-source software projects.</p>
                  <Button variant="secondary" size="sm" onClick={() => handleOpenProjectModal(null)}>
                    <Plus size={14} /> Add Project
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* 5. ACADEMIC QUALIFICATIONS / EDUCATION */}
          <div className="profile-card" id="section-education">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <GraduationCap size={18} />
                <span>Education & Qualifications</span>
              </h3>
              <Button variant="secondary" size="sm" onClick={() => handleOpenEducationModal(null)}>
                <Plus size={14} />
                <span>Add Education</span>
              </Button>
            </div>
            <div className="profile-card-body">
              {profileData.education && profileData.education.length > 0 ? (
                <div className="timeline-item-list">
                  {profileData.education.map((edu) => (
                    <div key={edu.id} className="timeline-item">
                      <div className="timeline-icon-box">
                        <GraduationCap size={22} />
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-title-row">
                          <div>
                            <h4 className="timeline-heading">{edu.degree}</h4>
                            <div className="timeline-subheading">{edu.institution}</div>
                          </div>
                          <div className="timeline-actions">
                            <button
                              type="button"
                              className="item-action-btn"
                              title="Edit Education"
                              onClick={() => handleOpenEducationModal(edu)}
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              type="button"
                              className="item-action-btn delete-btn"
                              title="Delete"
                              onClick={() => handleDeleteEducation(edu.id)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <div className="timeline-date-meta">
                          <span>{edu.startYear} – {edu.endYear}</span>
                          {edu.score && (
                            <>
                              <span>•</span>
                              <span style={{ fontWeight: 700, color: '#047857' }}>{edu.score}</span>
                            </>
                          )}
                        </div>

                        {edu.details && (
                          <div className="timeline-description">
                            {edu.details}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="profile-empty-state-box">
                  <p>No education history listed. Add your engineering degree and previous academic records.</p>
                  <Button variant="secondary" size="sm" onClick={() => handleOpenEducationModal(null)}>
                    <Plus size={14} /> Add Education
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* 6. TECHNICAL SKILLS & PROFICIENCIES */}
          <div className="profile-card" id="section-skills">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <Award size={18} />
                <span>Technical Skills & Competencies</span>
              </h3>
              <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                {profileData.skills.length} skills listed
              </span>
            </div>
            <div className="profile-card-body">
              <div className="skills-tags-container">
                {profileData.skills.map((skill, index) => (
                  <span key={index} className="skill-tag-chip">
                    <span>{skill}</span>
                    <button
                      type="button"
                      className="skill-tag-remove-btn"
                      onClick={() => handleRemoveSkill(skill)}
                      title={`Remove ${skill}`}
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>

              {/* Quick Add Form */}
              <form onSubmit={handleAddSkill} className="skill-quick-add-form">
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. TypeScript, GraphQL, AWS, Docker"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                />
                <Button type="submit" variant="primary" size="md">
                  <Plus size={16} />
                  <span>Add Skill</span>
                </Button>
              </form>
            </div>
          </div>

          {/* 7. CERTIFICATIONS & LICENSES */}
          <div className="profile-card" id="section-certifications">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <CheckCircle2 size={18} />
                <span>Certifications & Accreditations</span>
              </h3>
              <Button variant="secondary" size="sm" onClick={() => handleOpenCertModal(null)}>
                <Plus size={14} />
                <span>Add Certification</span>
              </Button>
            </div>
            <div className="profile-card-body">
              {profileData.certifications && profileData.certifications.length > 0 ? (
                <div className="timeline-item-list">
                  {profileData.certifications.map((cert) => (
                    <div key={cert.id} className="timeline-item">
                      <div className="timeline-icon-box" style={{ background: '#ECFDF5', color: '#047857' }}>
                        <Award size={22} />
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-title-row">
                          <div>
                            <h4 className="timeline-heading">{cert.name}</h4>
                            <div className="timeline-subheading" style={{ color: '#0A1F44' }}>{cert.issuer}</div>
                          </div>
                          <div className="timeline-actions">
                            <button
                              type="button"
                              className="item-action-btn"
                              title="Edit"
                              onClick={() => handleOpenCertModal(cert)}
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              type="button"
                              className="item-action-btn delete-btn"
                              title="Delete"
                              onClick={() => handleDeleteCert(cert.id)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <div className="timeline-date-meta">
                          <span>Issued: {cert.year}</span>
                          {cert.credentialUrl && (
                            <>
                              <span>•</span>
                              <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: '#1E4ED8', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', textDecoration: 'none' }}
                              >
                                <ExternalLink size={12} />
                                <span>Verify Certificate</span>
                              </a>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="profile-empty-state-box">
                  <p>Add industry certifications from AWS, Meta, Google Cloud, Oracle, or Coursera.</p>
                  <Button variant="secondary" size="sm" onClick={() => handleOpenCertModal(null)}>
                    <Plus size={14} /> Add Certification
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* 8. PLACEMENT RESUME SECTION */}
          <div className="profile-card" id="section-resume">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <FileText size={18} />
                <span>Campus Placement Resume</span>
              </h3>
              <Link to="/student/resume" className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ExternalLink size={14} />
                <span>Open Resume Hub</span>
              </Link>
            </div>
            <div className="profile-card-body">
              {profileData.resumeFileName ? (
                <div className="resume-display-box">
                  <div className="resume-file-info">
                    <div className="resume-pdf-icon-badge">
                      <FileText size={26} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.975rem', fontWeight: 700, color: '#0A1F44', margin: 0 }}>
                        {profileData.resumeFileName}
                      </h4>
                      <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', color: '#64748B', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                        <span>{profileData.resumeFileSize || 'PDF'}</span>
                        <span>•</span>
                        <span>Updated: {profileData.resumeUpdated || 'Recently'}</span>
                        <span>•</span>
                        <span style={{ color: '#047857', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <CheckCircle size={13} /> Attached to Applications
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setModalState((prev) => ({ ...prev, previewResume: true }))}
                    >
                      <Eye size={14} />
                      <span>Preview</span>
                    </button>

                    {profileData.resumeUrl && (
                      <a
                        href={profileData.resumeUrl}
                        download={profileData.resumeFileName}
                        className="btn btn-secondary btn-sm"
                      >
                        <Download size={14} />
                        <span>Download</span>
                      </a>
                    )}

                    <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                      <UploadCloud size={14} />
                      <span>{isUploadingResume ? 'Uploading...' : 'Replace Resume'}</span>
                      <input
                        type="file"
                        accept=".pdf"
                        disabled={isUploadingResume}
                        onChange={handleResumeFileSelect}
                        style={{ display: 'none' }}
                      />
                    </label>

                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={handleRemoveResume}
                      title="Remove"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="profile-empty-state-box">
                  <UploadCloud size={36} color="#1E4ED8" style={{ margin: '0 auto 0.5rem auto' }} />
                  <p>You must upload an approved PDF resume before applying to campus recruitment postings.</p>
                  <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                    <UploadCloud size={14} /> Browse PDF Resume
                    <input
                      type="file"
                      accept=".pdf"
                      disabled={isUploadingResume}
                      onChange={handleResumeFileSelect}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ===================================================
            RIGHT / SIDEBAR COLUMN (INSIGHTS & ACTIVITY)
            =================================================== */}
        <div className="profile-sidebar-col">
          
          {/* A. DYNAMIC PROFILE COMPLETENESS WIDGET */}
          <div className="profile-completeness-card">
            <div className="completeness-header">
              <h3 className="completeness-title">Profile Completeness</h3>
              <span className={`completeness-percentage ${completeness.score >= 80 ? 'high' : completeness.score >= 50 ? 'medium' : 'low'}`}>
                {completeness.score}%
              </span>
            </div>

            <div className="completeness-track">
              <div
                className="completeness-fill"
                style={{ width: `${completeness.score}%` }}
              />
            </div>

            <p style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '0.85rem' }}>
              {completeness.score >= 90
                ? '🌟 Outstanding! Your profile is verified and 100% campus-placement ready.'
                : 'Complete remaining fields to rank higher in recruiter candidate searches.'}
            </p>

            <div className="completeness-tips-list">
              {completeness.items.map((item) => (
                <div key={item.id} className="completeness-tip-item">
                  <div className="completeness-tip-left">
                    {item.completed ? (
                      <CheckCircle2 size={16} color="#10B981" />
                    ) : (
                      <AlertCircle size={16} color="#E63946" />
                    )}
                    <span style={{ fontWeight: item.completed ? 500 : 600, color: item.completed ? '#4B5563' : '#0A1F44' }}>
                      {item.label}
                    </span>
                  </div>
                  {!item.completed && (
                    <button
                      type="button"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#1E4ED8',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                      onClick={() => handleCompletenessAction(item.targetSection)}
                    >
                      + Add
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* B. REAL APPLICATION & INTERVIEW ACTIVITY WIDGET */}
          <div className="profile-card">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <Send size={16} />
                <span>Live Placement Activity</span>
              </h3>
              <Link to="/student/applications" style={{ fontSize: '0.78rem', color: '#1E4ED8', fontWeight: 600 }}>
                View All ({studentApplications.length})
              </Link>
            </div>
            <div className="profile-card-body" style={{ padding: '1rem' }}>
              {studentApplications.length > 0 ? (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
                    <div style={{ background: '#F1F5F9', padding: '0.6rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0A1F44' }}>
                        {studentApplications.length}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748B', textTransform: 'uppercase', fontWeight: 600 }}>
                        Applications
                      </div>
                    </div>
                    <div style={{ background: '#ECFDF5', padding: '0.6rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#047857' }}>
                        {studentApplications.filter((a) => a.status === 'Shortlisted' || a.status === 'Interview Scheduled' || a.status === 'Selected').length}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#047857', textTransform: 'uppercase', fontWeight: 600 }}>
                        Shortlisted
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {studentApplications.slice(0, 3).map((app) => (
                      <div key={app.id} className="activity-card-item">
                        <div className="activity-item-header">
                          <h5 className="activity-job-title">{app.jobTitle}</h5>
                          <span
                            className={
                              app.status === 'Selected' ? 'badge badge-success' :
                              app.status === 'Interview Scheduled' ? 'badge badge-primary' :
                              app.status === 'Shortlisted' ? 'badge badge-warning' :
                              'badge badge-secondary'
                            }
                            style={{ fontSize: '0.7rem' }}
                          >
                            {app.status}
                          </span>
                        </div>
                        <div className="activity-company">{app.company}</div>
                        <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.25rem' }}>
                          Applied: {app.appliedDate}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem', color: '#64748B' }}>
                  <Send size={24} style={{ margin: '0 auto 0.5rem auto', color: '#94A3B8' }} />
                  <p style={{ fontSize: '0.825rem', marginBottom: '0.75rem' }}>No job applications submitted yet.</p>
                  <Link to="/student/jobs" className="btn btn-primary btn-sm">
                    Explore Campus Drives
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* C. CONTACT & RECRUITER VISIBILITY SETTINGS */}
          <div className="profile-card">
            <div className="profile-card-header">
              <h3 className="profile-card-title">
                <ShieldCheck size={16} />
                <span>Contact & Privacy Controls</span>
              </h3>
            </div>
            <div className="profile-card-body" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.85rem' }}>
                <div>
                  <div style={{ color: '#64748B', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600 }}>
                    Registered Email
                  </div>
                  <div style={{ fontWeight: 600, color: '#0A1F44', marginTop: '0.15rem' }}>
                    {profileData.email}
                  </div>
                </div>

                <div>
                  <div style={{ color: '#64748B', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600 }}>
                    Contact Phone
                  </div>
                  <div style={{ fontWeight: 600, color: '#0A1F44', marginTop: '0.15rem' }}>
                    {profileData.phone || 'Not provided'}
                  </div>
                </div>

                <div style={{ paddingTop: '0.75rem', borderTop: '1px solid #E2E8F0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ color: '#374151', fontSize: '0.825rem' }}>Allow verified recruiters to view phone</span>
                    <input
                      type="checkbox"
                      checked={!profileData.privacy?.hidePhone}
                      onChange={(e) => {
                        const updated = {
                          ...profileData,
                          privacy: { ...profileData.privacy, hidePhone: !e.target.checked }
                        };
                        persistProfileUpdates(updated);
                        showToast(e.target.checked ? 'Phone visible to recruiters.' : 'Phone masked from recruiters.');
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#374151', fontSize: '0.825rem' }}>Placement alerts notification</span>
                    <input
                      type="checkbox"
                      checked={true}
                      readOnly
                      title="Mandatory for campus drive invites"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================
          MODALS FOR EDITING PROFILE SECTIONS
          =================================================== */}

      {/* 1. EDIT INTRO MODAL */}
      <Modal
        isOpen={modalState.editIntro}
        onClose={() => setModalState((prev) => ({ ...prev, editIntro: false }))}
        title="Edit Introduction & Academic Details"
        size="lg"
      >
        <form onSubmit={handleSaveIntro} className="profile-modal-form">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Full Name <span className="required-star">*</span></label>
              <input
                type="text"
                className="form-control"
                value={introForm.name}
                onChange={(e) => setIntroForm({ ...introForm, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Registered Email <span className="required-star">*</span></label>
              <input
                type="email"
                className="form-control"
                value={introForm.email}
                onChange={(e) => setIntroForm({ ...introForm, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                className="form-control"
                value={introForm.phone}
                onChange={(e) => setIntroForm({ ...introForm, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Current City & Location</label>
              <input
                type="text"
                className="form-control"
                value={introForm.location}
                onChange={(e) => setIntroForm({ ...introForm, location: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Career Headline <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Full Stack Developer | B.Tech CSE '26 | Open for Campus Placements"
              value={introForm.headline}
              onChange={(e) => setIntroForm({ ...introForm, headline: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">College / Institute</label>
              <input
                type="text"
                className="form-control"
                value={introForm.college}
                onChange={(e) => setIntroForm({ ...introForm, college: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Degree Course</label>
              <input
                type="text"
                className="form-control"
                value={introForm.course}
                onChange={(e) => setIntroForm({ ...introForm, course: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Branch of Study</label>
              <input
                type="text"
                className="form-control"
                value={introForm.branch}
                onChange={(e) => setIntroForm({ ...introForm, branch: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <input
                type="number"
                className="form-control"
                value={introForm.graduationYear}
                onChange={(e) => setIntroForm({ ...introForm, graduationYear: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Cumulative CGPA</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                className="form-control"
                value={introForm.cgpa}
                onChange={(e) => setIntroForm({ ...introForm, cgpa: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Placement Status</label>
              <select
                className="form-control"
                value={introForm.placementStatus}
                onChange={(e) => setIntroForm({ ...introForm, placementStatus: e.target.value })}
              >
                <option value="Seeking Opportunity">Seeking Opportunity</option>
                <option value="In Process">In Process</option>
                <option value="Placed">Placed</option>
              </select>
            </div>
          </div>

          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalState((prev) => ({ ...prev, editIntro: false }))}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Save size={16} />
              <span>Save Changes</span>
            </Button>
          </div>
        </form>
      </Modal>

      {/* 2. EDIT ABOUT MODAL */}
      <Modal
        isOpen={modalState.editAbout}
        onClose={() => setModalState((prev) => ({ ...prev, editAbout: false }))}
        title="Edit Professional Summary"
      >
        <form onSubmit={handleSaveAbout} className="profile-modal-form">
          <div className="form-group">
            <label className="form-label">About You / Career Objective</label>
            <textarea
              className="form-control"
              rows={6}
              placeholder="Highlight your academic journey, software development interests, projects, and career goals..."
              value={aboutText}
              onChange={(e) => setAboutText(e.target.value)}
              required
            />
            <span style={{ fontSize: '0.75rem', color: '#64748B', display: 'block', marginTop: '0.35rem' }}>
              {aboutText.length} characters (Recommended: 150 - 500 characters)
            </span>
          </div>

          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalState((prev) => ({ ...prev, editAbout: false }))}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Save size={16} />
              <span>Save Summary</span>
            </Button>
          </div>
        </form>
      </Modal>

      {/* 3. ADD / EDIT EXPERIENCE MODAL */}
      <Modal
        isOpen={modalState.editExperience}
        onClose={() => setModalState((prev) => ({ ...prev, editExperience: false, experienceItem: null }))}
        title={modalState.experienceItem ? 'Edit Experience' : 'Add Internship / Work Experience'}
      >
        <form onSubmit={handleSaveExperience} className="profile-modal-form">
          <div className="form-group">
            <label className="form-label">Role Title <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Frontend Development Intern"
              value={expForm.title}
              onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Company / Organization <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. AlphaTech Innovations"
              value={expForm.company}
              onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Location / Work Type</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Pune, India (Hybrid)"
                value={expForm.location}
                onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. June 2025"
                value={expForm.startDate}
                onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">End Date</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. August 2025"
                disabled={expForm.current}
                value={expForm.current ? 'Present' : expForm.endDate}
                onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Key Responsibilities & Deliverables</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Bullet points describing technologies used, problems solved, and engineering outcomes..."
              value={expForm.description}
              onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
            />
          </div>

          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalState((prev) => ({ ...prev, editExperience: false, experienceItem: null }))}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Save size={16} />
              <span>{modalState.experienceItem ? 'Update Experience' : 'Add Experience'}</span>
            </Button>
          </div>
        </form>
      </Modal>

      {/* 4. ADD / EDIT EDUCATION MODAL */}
      <Modal
        isOpen={modalState.editEducation}
        onClose={() => setModalState((prev) => ({ ...prev, editEducation: false, educationItem: null }))}
        title={modalState.educationItem ? 'Edit Education' : 'Add Education Record'}
      >
        <form onSubmit={handleSaveEducation} className="profile-modal-form">
          <div className="form-group">
            <label className="form-label">Degree / Course <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. B.Tech in Computer Science & Engineering"
              value={eduForm.degree}
              onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">School / College / Institute <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Government College of Engineering"
              value={eduForm.institution}
              onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Start Year</label>
              <input
                type="text"
                className="form-control"
                placeholder="2022"
                value={eduForm.startYear}
                onChange={(e) => setEduForm({ ...eduForm, startYear: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">End Year (Graduation)</label>
              <input
                type="text"
                className="form-control"
                placeholder="2026"
                value={eduForm.endYear}
                onChange={(e) => setEduForm({ ...eduForm, endYear: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Score / CGPA / %</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. CGPA: 8.85 / 10.0"
                value={eduForm.score}
                onChange={(e) => setEduForm({ ...eduForm, score: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Relevant Coursework & Notes</label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="e.g. Data Structures, Cloud Computing, Distributed Systems..."
              value={eduForm.details}
              onChange={(e) => setEduForm({ ...eduForm, details: e.target.value })}
            />
          </div>

          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalState((prev) => ({ ...prev, editEducation: false, educationItem: null }))}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Save size={16} />
              <span>{modalState.educationItem ? 'Update Education' : 'Save Education'}</span>
            </Button>
          </div>
        </form>
      </Modal>

      {/* 5. ADD / EDIT PROJECT MODAL */}
      <Modal
        isOpen={modalState.editProject}
        onClose={() => setModalState((prev) => ({ ...prev, editProject: false, projectItem: null }))}
        title={modalState.projectItem ? 'Edit Project' : 'Add Technical Project'}
      >
        <form onSubmit={handleSaveProject} className="profile-modal-form">
          <div className="form-group">
            <label className="form-label">Project Title <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Decentralized Voting DApp"
              value={projForm.title}
              onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Technologies Used (Comma Separated)</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. React, Node.js, Solidity, Web3"
              value={projForm.technologies}
              onChange={(e) => setProjForm({ ...projForm, technologies: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">GitHub or Live Demo URL</label>
            <input
              type="url"
              className="form-control"
              placeholder="https://github.com/my-profile/repo"
              value={projForm.link}
              onChange={(e) => setProjForm({ ...projForm, link: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Project Description</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Explain the problem solved, system architecture, and technical challenges overcome..."
              value={projForm.description}
              onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
            />
          </div>

          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalState((prev) => ({ ...prev, editProject: false, projectItem: null }))}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Save size={16} />
              <span>{modalState.projectItem ? 'Update Project' : 'Add Project'}</span>
            </Button>
          </div>
        </form>
      </Modal>

      {/* 6. ADD / EDIT CERTIFICATION MODAL */}
      <Modal
        isOpen={modalState.editCert}
        onClose={() => setModalState((prev) => ({ ...prev, editCert: false, certItem: null }))}
        title={modalState.certItem ? 'Edit Certification' : 'Add Professional Certification'}
      >
        <form onSubmit={handleSaveCert} className="profile-modal-form">
          <div className="form-group">
            <label className="form-label">Certification Title <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Meta Front-End Developer Professional"
              value={certForm.name}
              onChange={(e) => setCertForm({ ...certForm, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Issuing Authority <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Coursera / Meta, AWS, Microsoft"
              value={certForm.issuer}
              onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Year of Completion</label>
              <input
                type="text"
                className="form-control"
                placeholder="2025"
                value={certForm.year}
                onChange={(e) => setCertForm({ ...certForm, year: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Verification Credential URL</label>
              <input
                type="url"
                className="form-control"
                placeholder="https://coursera.org/verify/..."
                value={certForm.credentialUrl}
                onChange={(e) => setCertForm({ ...certForm, credentialUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalState((prev) => ({ ...prev, editCert: false, certItem: null }))}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Save size={16} />
              <span>{modalState.certItem ? 'Update Certification' : 'Save Certification'}</span>
            </Button>
          </div>
        </form>
      </Modal>

      {/* 7. PDF RESUME PREVIEW MODAL */}
      <Modal
        isOpen={modalState.previewResume}
        onClose={() => setModalState((prev) => ({ ...prev, previewResume: false }))}
        title={`Resume Preview: ${profileData.resumeFileName || 'Placement Resume'}`}
        size="lg"
      >
        <div>
          <div className="pdf-preview-modal-body">
            {profileData.resumeUrl ? (
              <iframe
                src={`${profileData.resumeUrl}#toolbar=0`}
                title="Resume Preview"
                className="pdf-preview-iframe"
              />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#FFFFFF' }}>
                No preview available.
              </div>
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#64748B' }}>
              File: {profileData.resumeFileName} ({profileData.resumeFileSize || 'PDF'})
            </span>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {profileData.resumeUrl && (
                <>
                  <a
                    href={profileData.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink size={14} /> Open in New Tab
                  </a>
                  <a
                    href={profileData.resumeUrl}
                    download={profileData.resumeFileName}
                    className="btn btn-primary btn-sm"
                  >
                    <Download size={14} /> Download PDF
                  </a>
                </>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setModalState((prev) => ({ ...prev, previewResume: false }))}
              >
                Close Preview
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* 8. CHANGE PHOTO MODAL */}
      <Modal
        isOpen={modalState.changePhoto}
        onClose={() => setModalState((prev) => ({ ...prev, changePhoto: false }))}
        title="Update Profile Photo"
      >
        <form onSubmit={handleSavePhoto} className="profile-modal-form">
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <img
              src={photoUrlInput || profileData.photo}
              alt="Preview"
              style={{ width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #0A1F44' }}
              onError={(e) => { e.target.src = '/images/logo/jobsphere-mark.svg'; }}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Photo Image URL or Preset</label>
            <input
              type="text"
              className="form-control"
              placeholder="/images/students/student1.jpg"
              value={photoUrlInput}
              onChange={(e) => setPhotoUrlInput(e.target.value)}
              required
            />
          </div>

          <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
            Quick Presets:
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setPhotoUrlInput('/images/students/student1.jpg')}
              >
                Avatar 1 (Aarav)
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setPhotoUrlInput('/images/students/student2.jpg')}
              >
                Avatar 2 (Ananya)
              </button>
            </div>
          </div>

          <div className="profile-modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalState((prev) => ({ ...prev, changePhoto: false }))}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Save size={16} />
              <span>Apply Photo</span>
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StudentProfile;
