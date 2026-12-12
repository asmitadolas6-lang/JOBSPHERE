/**
 * Format date string into human readable 'DD Mon YYYY'
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch (e) {
    return dateStr;
  }
};

/**
 * Validate email format
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

/**
 * Validate phone number (Indian 10-digit format)
 */
export const validatePhone = (phone) => {
  if (!phone) return false;
  const cleaned = phone.replace(/[^\d]/g, '');
  return cleaned.length >= 10;
};

/**
 * Truncate long descriptions
 */
export const truncateText = (text, maxLength = 120) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Generate unique random ID with prefix
 */
export const generateId = (prefix = 'id') => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
};

/**
 * Detailed profile completeness breakdown
 */
export const getProfileCompletenessDetails = (student) => {
  if (!student) {
    return { score: 0, completedCount: 0, totalCount: 8, items: [] };
  }

  const items = [
    {
      id: 'headline',
      label: 'Career Headline & Intro',
      completed: !!(student.headline || (student.name && student.branch)),
      weight: 10,
      targetSection: 'intro'
    },
    {
      id: 'about',
      label: 'Summary / About Me',
      completed: !!(student.about && student.about.trim().length > 15),
      weight: 10,
      targetSection: 'about'
    },
    {
      id: 'education',
      label: 'Education & Academic Scores',
      completed: !!(student.college && student.course && (student.cgpa || student.percentage)),
      weight: 15,
      targetSection: 'education'
    },
    {
      id: 'skills',
      label: 'Technical Skills (min. 3)',
      completed: Array.isArray(student.skills) && student.skills.length >= 3,
      weight: 15,
      targetSection: 'skills'
    },
    {
      id: 'experience',
      label: 'Internships / Experience',
      completed: Array.isArray(student.experience) ? student.experience.length > 0 : !!(student.experience && student.experience.trim().length > 0),
      weight: 15,
      targetSection: 'experience'
    },
    {
      id: 'projects',
      label: 'Projects & Portfolio (min. 1)',
      completed: Array.isArray(student.projects) && student.projects.length > 0,
      weight: 15,
      targetSection: 'projects'
    },
    {
      id: 'certifications',
      label: 'Certifications & Accreditations',
      completed: Array.isArray(student.certifications) && student.certifications.length > 0,
      weight: 10,
      targetSection: 'certifications'
    },
    {
      id: 'resume',
      label: 'Verified Placement Resume (.PDF)',
      completed: !!(student.resumeFileName || student.resumeUrl),
      weight: 10,
      targetSection: 'resume'
    }
  ];

  const score = items.reduce((acc, item) => (item.completed ? acc + item.weight : acc), 0);
  const completedCount = items.filter((i) => i.completed).length;

  return {
    score: Math.min(score, 100),
    completedCount,
    totalCount: items.length,
    items
  };
};

/**
 * Calculate student profile completion score (0 to 100%)
 */
export const calculateProfileCompletion = (student) => {
  return getProfileCompletenessDetails(student).score;
};

/**
 * Get color badge class based on application status
 */
export const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'Selected':
      return 'badge-success';
    case 'Interview Scheduled':
      return 'badge-primary';
    case 'Shortlisted':
      return 'badge-warning';
    case 'Under Review':
      return 'badge-navy';
    case 'Rejected':
      return 'badge-danger';
    case 'Applied':
    default:
      return 'badge-secondary';
  }
};
