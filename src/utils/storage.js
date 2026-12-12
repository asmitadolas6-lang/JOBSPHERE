import { STORAGE_KEYS } from './constants';
import defaultUsers from '../data/users.json';
import defaultCompanies from '../data/companies.json';
import defaultJobs from '../data/jobs.json';
import defaultStudents from '../data/students.json';
import defaultApplications from '../data/applications.json';
import defaultInterviews from '../data/interviews.json';
import defaultNotifications from '../data/notifications.json';

/**
 * Safely retrieve JSON data from localStorage
 */
export const getStorageData = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultValue;
  }
};

/**
 * Safely store JSON data into localStorage
 */
export const setStorageData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
    return false;
  }
};

/**
 * Remove key from localStorage
 */
export const removeStorageData = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
  }
};

/**
 * Initialize localStorage with default JSON datasets if not initialized
 */
export const initializeData = (forceReset = false) => {
  const isInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);

  if (!isInitialized || forceReset) {
    console.log('Hydrating JobSphere database with realistic JSON datasets...');
    setStorageData(STORAGE_KEYS.USERS, defaultUsers);
    setStorageData(STORAGE_KEYS.COMPANIES, defaultCompanies);
    setStorageData(STORAGE_KEYS.JOBS, defaultJobs);
    setStorageData(STORAGE_KEYS.STUDENTS, defaultStudents);
    setStorageData(STORAGE_KEYS.APPLICATIONS, defaultApplications);
    setStorageData(STORAGE_KEYS.INTERVIEWS, defaultInterviews);
    setStorageData(STORAGE_KEYS.NOTIFICATIONS, defaultNotifications);
    
    // Default saved jobs for Demo Student
    if (!getStorageData(STORAGE_KEYS.SAVED_JOBS)) {
      setStorageData(STORAGE_KEYS.SAVED_JOBS, ['job_1', 'job_3', 'job_9']);
    }

    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  }
};

/**
 * Factory reset demo data back to clean JSON initial state
 */
export const resetDemoData = () => {
  initializeData(true);
  window.location.reload();
};
