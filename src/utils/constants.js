export const ROLES = {
  STUDENT: 'student',
  RECRUITER: 'recruiter',
  ADMIN: 'admin'
};

export const APPLICATION_STATUSES = {
  APPLIED: 'Applied',
  UNDER_REVIEW: 'Under Review',
  SHORTLISTED: 'Shortlisted',
  INTERVIEW_SCHEDULED: 'Interview Scheduled',
  SELECTED: 'Selected',
  REJECTED: 'Rejected'
};

export const JOB_TYPES = [
  'Full Time',
  'Internship',
  'Part Time',
  'Contract'
];

export const WORK_MODES = [
  'On-Site',
  'Hybrid',
  'Remote'
];

export const EXPERIENCE_LEVELS = [
  'Fresher',
  '0-1 Year',
  '1-2 Years'
];

export const INTERVIEW_ROUNDS = [
  'Online Assessment',
  'Aptitude Round',
  'Technical Round 1',
  'Technical Round 2',
  'Managerial Round',
  'HR Round'
];

export const STORAGE_KEYS = {
  USERS: 'jobsphere_users',
  CURRENT_USER: 'jobsphere_current_user',
  JOBS: 'jobsphere_jobs',
  COMPANIES: 'jobsphere_companies',
  STUDENTS: 'jobsphere_students',
  APPLICATIONS: 'jobsphere_applications',
  INTERVIEWS: 'jobsphere_interviews',
  SAVED_JOBS: 'jobsphere_saved_jobs',
  NOTIFICATIONS: 'jobsphere_notifications',
  RESUME_META: 'jobsphere_resume_metadata',
  INITIALIZED: 'jobsphere_db_initialized'
};
