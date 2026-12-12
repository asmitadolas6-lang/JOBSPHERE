import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, ROLES } from '../utils/constants';
import { getStorageData, setStorageData, removeStorageData } from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    return getStorageData(STORAGE_KEYS.CURRENT_USER, null);
  });
  const [users, setUsers] = useState(() => {
    return getStorageData(STORAGE_KEYS.USERS, []);
  });

  useEffect(() => {
    if (currentUser) {
      setStorageData(STORAGE_KEYS.CURRENT_USER, currentUser);
    } else {
      removeStorageData(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    setStorageData(STORAGE_KEYS.USERS, users);
  }, [users]);

  // Login handler
  const login = (email, password) => {
    const currentUsersList = getStorageData(STORAGE_KEYS.USERS, users);
    const foundUser = currentUsersList.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!foundUser) {
      return { success: false, message: 'Invalid email address or password.' };
    }

    if (foundUser.status === 'blocked') {
      return { success: false, message: 'Your account has been deactivated by the Placement Administrator.' };
    }

    setCurrentUser(foundUser);
    return { success: true, user: foundUser };
  };

  // Quick Demo Login
  const loginAs = (role) => {
    const currentUsersList = getStorageData(STORAGE_KEYS.USERS, users);
    const foundUser = currentUsersList.find((u) => u.role === role);

    if (foundUser) {
      if (foundUser.status === 'blocked') {
        return { success: false, message: 'Your account has been deactivated by the Placement Administrator.' };
      }
      setCurrentUser(foundUser);
      setStorageData(STORAGE_KEYS.CURRENT_USER, foundUser);
      return { success: true, user: foundUser };
    }

    let targetEmail = 'student@jobsphere.com';
    let targetPass = 'student123';

    if (role === ROLES.RECRUITER) {
      targetEmail = 'recruiter@jobsphere.com';
      targetPass = 'recruiter123';
    } else if (role === ROLES.ADMIN) {
      targetEmail = 'admin@jobsphere.com';
      targetPass = 'admin123';
    }

    return login(targetEmail, targetPass);
  };

  // Reset user password
  const resetPassword = (email, newPassword) => {
    const currentUsersList = getStorageData(STORAGE_KEYS.USERS, users);
    const targetEmail = email.trim().toLowerCase();
    const userIndex = currentUsersList.findIndex(
      (u) => u.email.toLowerCase() === targetEmail
    );

    if (userIndex === -1) {
      return { success: false, message: 'No registered account found with this email address.' };
    }

    const updatedUser = { ...currentUsersList[userIndex], password: newPassword };
    const updatedUsers = [...currentUsersList];
    updatedUsers[userIndex] = updatedUser;

    setUsers(updatedUsers);
    setStorageData(STORAGE_KEYS.USERS, updatedUsers);

    if (currentUser?.id === updatedUser.id) {
      setCurrentUser(updatedUser);
      setStorageData(STORAGE_KEYS.CURRENT_USER, updatedUser);
    }

    return { success: true, user: updatedUser };
  };

  // Register new user
  const register = (newUserData) => {
    const currentUsersList = getStorageData(STORAGE_KEYS.USERS, users);
    
    // Check if email already registered
    const exists = currentUsersList.some(
      (u) => u.email.toLowerCase() === newUserData.email.trim().toLowerCase()
    );

    if (exists) {
      return { success: false, message: 'An account with this email address already exists.' };
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      name: newUserData.name,
      email: newUserData.email.trim(),
      password: newUserData.password,
      role: newUserData.role,
      phone: newUserData.phone || '',
      status: 'active',
      avatar: newUserData.role === ROLES.STUDENT ? '/images/students/student1.jpg' : '/images/companies/technova.png',
      createdAt: new Date().toISOString().split('T')[0]
    };

    // If student, create student profile link
    if (newUserData.role === ROLES.STUDENT) {
      const studentId = `stu_${Date.now()}`;
      newUser.studentId = studentId;

      const currentStudents = getStorageData(STORAGE_KEYS.STUDENTS, []);
      const newStudent = {
        id: studentId,
        name: newUserData.name,
        email: newUserData.email.trim(),
        phone: newUserData.phone || '',
        photo: '/images/students/student1.jpg',
        college: newUserData.college || 'Engineering Institute of Technology',
        course: newUserData.course || 'B.Tech',
        branch: newUserData.branch || 'Computer Science & Engineering',
        graduationYear: 2026,
        cgpa: 8.0,
        percentage: 76.0,
        skills: ['JavaScript', 'HTML5', 'CSS3', 'React'],
        experience: 'Fresher seeking campus placement opportunities',
        projects: [],
        certifications: [],
        resumeFileName: null,
        resumeUrl: null,
        placementStatus: 'Seeking Opportunity',
        status: 'Active'
      };
      setStorageData(STORAGE_KEYS.STUDENTS, [newStudent, ...currentStudents]);
    } else if (newUserData.role === ROLES.RECRUITER) {
      newUser.companyName = newUserData.companyName || 'Enterprise Partner';
      newUser.companyId = `comp_${Date.now()}`;
      newUser.designation = newUserData.designation || 'Talent Acquisition Partner';
    }

    const updatedUsers = [newUser, ...currentUsersList];
    setUsers(updatedUsers);
    setStorageData(STORAGE_KEYS.USERS, updatedUsers);
    setCurrentUser(newUser);

    return { success: true, user: newUser };
  };

  // Logout handler
  const logout = () => {
    setCurrentUser(null);
    removeStorageData(STORAGE_KEYS.CURRENT_USER);
  };

  // Update Profile
  const updateProfile = (updatedFields) => {
    if (!currentUser) return { success: false, message: 'No authenticated user found.' };

    const oldEmail = currentUser.email;
    const currentUsersList = getStorageData(STORAGE_KEYS.USERS, users);

    // If updating email, verify uniqueness
    if (updatedFields.email && updatedFields.email.trim().toLowerCase() !== oldEmail.toLowerCase()) {
      const targetEmail = updatedFields.email.trim().toLowerCase();
      const exists = currentUsersList.some(
        (u) => u.id !== currentUser.id && u.email.toLowerCase() === targetEmail
      );
      if (exists) {
        return { success: false, message: 'This email address is already registered by another account.' };
      }
    }

    const updatedUser = {
      ...currentUser,
      ...updatedFields,
      ...(updatedFields.email ? { email: updatedFields.email.trim() } : {})
    };

    setCurrentUser(updatedUser);
    setStorageData(STORAGE_KEYS.CURRENT_USER, updatedUser);

    const updatedUsers = currentUsersList.map((u) => (u.id === currentUser.id ? updatedUser : u));
    setUsers(updatedUsers);
    setStorageData(STORAGE_KEYS.USERS, updatedUsers);

    // If student, sync students table
    if (currentUser.role === ROLES.STUDENT) {
      const currentStudents = getStorageData(STORAGE_KEYS.STUDENTS, []);
      const updatedStudents = currentStudents.map((s) => {
        if (s.id === currentUser.studentId || (oldEmail && s.email.toLowerCase() === oldEmail.toLowerCase())) {
          return {
            ...s,
            ...updatedFields,
            ...(updatedFields.email ? { email: updatedFields.email.trim() } : {})
          };
        }
        return s;
      });
      setStorageData(STORAGE_KEYS.STUDENTS, updatedStudents);
    }

    return { success: true, user: updatedUser };
  };

  // Admin: Toggle user status (active/blocked)
  const toggleUserStatus = (userId) => {
    const updated = users.map((u) => {
      if (u.id === userId) {
        const nextStatus = u.status === 'active' ? 'blocked' : 'active';
        return { ...u, status: nextStatus };
      }
      return u;
    });
    setUsers(updated);
    setStorageData(STORAGE_KEYS.USERS, updated);
  };

  // Admin: Delete user
  const deleteUser = (userId) => {
    const updated = users.filter((u) => u.id !== userId);
    setUsers(updated);
    setStorageData(STORAGE_KEYS.USERS, updated);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role: currentUser?.role || null,
        isAuthenticated: !!currentUser,
        login,
        loginAs,
        register,
        logout,
        updateProfile,
        resetPassword,
        users,
        toggleUserStatus,
        deleteUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
