import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, APPLICATION_STATUSES } from '../utils/constants';
import { getStorageData, setStorageData } from '../utils/storage';
import { generateId } from '../utils/helpers';

const JobContext = createContext(null);

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(() => getStorageData(STORAGE_KEYS.JOBS, []));
  const [companies, setCompanies] = useState(() => getStorageData(STORAGE_KEYS.COMPANIES, []));
  const [applications, setApplications] = useState(() => getStorageData(STORAGE_KEYS.APPLICATIONS, []));
  const [savedJobs, setSavedJobs] = useState(() => getStorageData(STORAGE_KEYS.SAVED_JOBS, []));
  const [interviews, setInterviews] = useState(() => getStorageData(STORAGE_KEYS.INTERVIEWS, []));
  const [students, setStudents] = useState(() => getStorageData(STORAGE_KEYS.STUDENTS, []));

  // Sync state changes with localStorage
  useEffect(() => { setStorageData(STORAGE_KEYS.JOBS, jobs); }, [jobs]);
  useEffect(() => { setStorageData(STORAGE_KEYS.COMPANIES, companies); }, [companies]);
  useEffect(() => { setStorageData(STORAGE_KEYS.APPLICATIONS, applications); }, [applications]);
  useEffect(() => { setStorageData(STORAGE_KEYS.SAVED_JOBS, savedJobs); }, [savedJobs]);
  useEffect(() => { setStorageData(STORAGE_KEYS.INTERVIEWS, interviews); }, [interviews]);
  useEffect(() => { setStorageData(STORAGE_KEYS.STUDENTS, students); }, [students]);

  // Lookup helpers
  const getJobById = (id) => jobs.find((j) => String(j.id) === String(id));
  const getCompanyById = (id) => companies.find((c) => String(c.id) === String(id));
  const getStudentById = (id) => students.find((s) => String(s.id) === String(id));

  // Save/Bookmark Job
  const toggleSaveJob = (jobId) => {
    let updated;
    if (savedJobs.includes(jobId)) {
      updated = savedJobs.filter((id) => id !== jobId);
    } else {
      updated = [...savedJobs, jobId];
    }
    setSavedJobs(updated);
    setStorageData(STORAGE_KEYS.SAVED_JOBS, updated);
  };

  const isJobSaved = (jobId) => savedJobs.includes(jobId);

  // Student: Apply for a job
  const applyForJob = (jobId, studentInfo, coverNote = '', customResumeUrl = null) => {
    const job = getJobById(jobId);
    if (!job) return { success: false, message: 'Job posting not found.' };

    // Check if already applied
    const existing = applications.find(
      (a) => a.jobId === jobId && (a.studentEmail === studentInfo.email || a.studentId === studentInfo.studentId)
    );
    if (existing) {
      return { success: false, message: 'You have already applied for this position.' };
    }

    const todayStr = new Date().toISOString().split('T')[0];

    const newApplication = {
      id: generateId('app'),
      jobId: job.id,
      jobTitle: job.title,
      companyId: job.companyId,
      company: job.company,
      studentId: studentInfo.studentId || studentInfo.id,
      studentName: studentInfo.name,
      studentEmail: studentInfo.email,
      studentCollege: studentInfo.college || 'Engineering Institute of Technology',
      studentBranch: studentInfo.branch || 'Computer Science & Engineering',
      studentCgpa: studentInfo.cgpa || 8.5,
      studentPhoto: studentInfo.avatar || studentInfo.photo || '/images/students/student1.jpg',
      resumeUrl: customResumeUrl || studentInfo.resumeUrl || students.find(s => s.id === (studentInfo.studentId || studentInfo.id) || s.email === studentInfo.email)?.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf',
      coverNote: coverNote.trim(),
      appliedDate: todayStr,
      status: APPLICATION_STATUSES.APPLIED,
      timeline: [
        {
          status: APPLICATION_STATUSES.APPLIED,
          date: todayStr,
          note: 'Application submitted successfully on JobSphere.'
        }
      ]
    };

    const updated = [newApplication, ...applications];
    setApplications(updated);
    setStorageData(STORAGE_KEYS.APPLICATIONS, updated);

    return { success: true, application: newApplication };
  };

  // Recruiter: Create new job posting
  const createJob = (jobData) => {
    const newJob = {
      id: generateId('job'),
      postedDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      logo: jobData.logo || '/images/companies/technova.svg',
      ...jobData
    };

    const updated = [newJob, ...jobs];
    setJobs(updated);
    setStorageData(STORAGE_KEYS.JOBS, updated);
    return newJob;
  };

  // Recruiter: Update existing job
  const updateJob = (jobId, updatedFields) => {
    const updated = jobs.map((j) => (String(j.id) === String(jobId) ? { ...j, ...updatedFields } : j));
    setJobs(updated);
    setStorageData(STORAGE_KEYS.JOBS, updated);
  };

  // Recruiter / Admin: Delete job
  const deleteJob = (jobId) => {
    const updated = jobs.filter((j) => String(j.id) !== String(jobId));
    setJobs(updated);
    setStorageData(STORAGE_KEYS.JOBS, updated);
  };

  // Toggle Active / Closed status for a job
  const toggleJobStatus = (jobId) => {
    const updated = jobs.map((j) => {
      if (String(j.id) === String(jobId)) {
        return { ...j, status: j.status === 'Active' ? 'Closed' : 'Active' };
      }
      return j;
    });
    setJobs(updated);
    setStorageData(STORAGE_KEYS.JOBS, updated);
  };

  // Recruiter: Update application status (Shortlist, Reject, Select)
  const updateApplicationStatus = (applicationId, newStatus, note = '') => {
    const todayStr = new Date().toISOString().split('T')[0];

    const updated = applications.map((app) => {
      if (app.id === applicationId) {
        const timelineItem = {
          status: newStatus,
          date: todayStr,
          note: note || `Candidate moved to ${newStatus}.`
        };
        return {
          ...app,
          status: newStatus,
          timeline: [...(app.timeline || []), timelineItem]
        };
      }
      return app;
    });

    setApplications(updated);
    setStorageData(STORAGE_KEYS.APPLICATIONS, updated);

    // If selected, update student placement status
    if (newStatus === APPLICATION_STATUSES.SELECTED) {
      const app = applications.find((a) => a.id === applicationId);
      if (app) {
        const job = getJobById(app.jobId);
        const updatedStudents = students.map((s) => {
          if (s.id === app.studentId || s.email === app.studentEmail) {
            return {
              ...s,
              placementStatus: 'Placed',
              placedCompany: app.company,
              placedPackage: job ? job.salary : '₹8.5 LPA'
            };
          }
          return s;
        });
        setStudents(updatedStudents);
        setStorageData(STORAGE_KEYS.STUDENTS, updatedStudents);
      }
    }
  };

  // Recruiter: Schedule an Interview
  const scheduleInterview = (interviewDetails) => {
    const newInterview = {
      id: generateId('int'),
      status: 'Scheduled',
      ...interviewDetails
    };

    const updatedInterviews = [newInterview, ...interviews];
    setInterviews(updatedInterviews);
    setStorageData(STORAGE_KEYS.INTERVIEWS, updatedInterviews);

    // Also update application status to 'Interview Scheduled'
    if (interviewDetails.applicationId) {
      updateApplicationStatus(
        interviewDetails.applicationId,
        APPLICATION_STATUSES.INTERVIEW_SCHEDULED,
        `${interviewDetails.round} scheduled for ${interviewDetails.date} at ${interviewDetails.time}.`
      );
    }

    return newInterview;
  };

  // Admin: Update Company status (Verified / Rejected / Blocked)
  const updateCompanyStatus = (companyId, newStatus) => {
    const updated = companies.map((c) => (c.id === companyId ? { ...c, status: newStatus } : c));
    setCompanies(updated);
    setStorageData(STORAGE_KEYS.COMPANIES, updated);
  };

  // Admin: Update Student status
  const toggleStudentStatus = (studentId) => {
    const updated = students.map((s) => {
      if (s.id === studentId) {
        return { ...s, status: s.status === 'Active' ? 'Blocked' : 'Active' };
      }
      return s;
    });
    setStudents(updated);
    setStorageData(STORAGE_KEYS.STUDENTS, updated);
  };

  // Student: Update profile in students list
  const updateStudent = (studentId, fields) => {
    const existing = students.find((s) => s.id === studentId);
    const oldEmail = existing?.email;

    const updated = students.map((s) => (s.id === studentId ? { ...s, ...fields } : s));
    setStudents(updated);
    setStorageData(STORAGE_KEYS.STUDENTS, updated);

    // If student email changed, cascade to applications and interviews
    if (fields.email && oldEmail && fields.email.trim().toLowerCase() !== oldEmail.trim().toLowerCase()) {
      const newEmail = fields.email.trim();
      const updatedApplications = applications.map((a) => {
        if (a.studentId === studentId || (a.studentEmail && a.studentEmail.toLowerCase() === oldEmail.toLowerCase())) {
          return { ...a, studentEmail: newEmail };
        }
        return a;
      });
      setApplications(updatedApplications);
      setStorageData(STORAGE_KEYS.APPLICATIONS, updatedApplications);

      const updatedInterviews = interviews.map((i) => {
        if (i.studentId === studentId || (i.studentEmail && i.studentEmail.toLowerCase() === oldEmail.toLowerCase())) {
          return { ...i, studentEmail: newEmail };
        }
        return i;
      });
      setInterviews(updatedInterviews);
      setStorageData(STORAGE_KEYS.INTERVIEWS, updatedInterviews);
    }
  };

  // Recruiter: Update company profile
  const updateCompany = (companyId, fields) => {
    const updated = companies.map((c) => (c.id === companyId ? { ...c, ...fields } : c));
    setCompanies(updated);
    setStorageData(STORAGE_KEYS.COMPANIES, updated);
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        companies,
        applications,
        savedJobs,
        interviews,
        students,
        getJobById,
        getCompanyById,
        getStudentById,
        toggleSaveJob,
        isJobSaved,
        applyForJob,
        createJob,
        updateJob,
        deleteJob,
        toggleJobStatus,
        updateApplicationStatus,
        scheduleInterview,
        updateCompanyStatus,
        toggleStudentStatus,
        updateStudent,
        updateCompany
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};
