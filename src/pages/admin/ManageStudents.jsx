import React, { useState, useMemo } from 'react';
import { useJobs } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import SearchBar from '../../components/common/SearchBar';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { 
  Users, 
  UserPlus, 
  ShieldAlert, 
  ShieldCheck, 
  Edit, 
  Trash2, 
  Eye, 
  FileText,
  CheckCircle 
} from 'lucide-react';

const ManageStudents = () => {
  const { students, updateStudent, toggleStudentStatus } = useJobs();
  const { showToast } = useNotifications();

  const [searchTerm, setSearchTerm] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Selected student for detail viewing / editing
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newStudentData, setNewStudentData] = useState({
    name: '',
    email: '',
    phone: '',
    college: 'Government College of Engineering',
    course: 'B.Tech',
    branch: 'Computer Science & Engineering',
    cgpa: 8.5,
    skills: ['Java', 'Python', 'SQL'],
    placementStatus: 'Seeking Opportunity'
  });

  const branches = useMemo(() => {
    const set = new Set();
    students.forEach((s) => { if (s.branch) set.add(s.branch); });
    return Array.from(set);
  }, [students]);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchesName = s.name.toLowerCase().includes(q);
        const matchesEmail = s.email.toLowerCase().includes(q);
        if (!matchesName && !matchesEmail) return false;
      }
      if (branchFilter && s.branch !== branchFilter) return false;
      if (statusFilter && s.placementStatus !== statusFilter) return false;
      return true;
    });
  }, [students, searchTerm, branchFilter, statusFilter]);

  const handleToggleBlock = (studentId, currentStatus) => {
    toggleStudentStatus(studentId);
    showToast(currentStatus === 'Active' ? 'Student account blocked.' : 'Student account activated.');
  };

  const handleCreateStudent = (e) => {
    e.preventDefault();
    if (!newStudentData.name || !newStudentData.email) return;

    updateStudent(`stu_${Date.now()}`, {
      ...newStudentData,
      id: `stu_${Date.now()}`,
      photo: '/images/students/student1.jpg',
      status: 'Active'
    });

    setIsAddModalOpen(false);
    showToast(`Student ${newStudentData.name} enrolled successfully!`);
    setNewStudentData({
      name: '',
      email: '',
      phone: '',
      college: 'Government College of Engineering',
      course: 'B.Tech',
      branch: 'Computer Science & Engineering',
      cgpa: 8.5,
      skills: ['Java', 'Python', 'SQL'],
      placementStatus: 'Seeking Opportunity'
    });
  };

  return (
    <div className="manage-students-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Student Administration Directory</h1>
          <p>Verify candidate eligibility, review resumes, monitor placement status, and manage access</p>
        </div>
        <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
          <UserPlus size={16} />
          <span>Enroll New Student</span>
        </Button>
      </div>

      {/* Filter Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
        background: '#FFFFFF',
        padding: '1.25rem',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by student name or email..."
        />

        <select
          className="form-control"
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
        >
          <option value="">All Engineering Branches</option>
          {branches.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        <select
          className="form-control"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Placement Statuses</option>
          <option value="Placed">Placed Candidates</option>
          <option value="In Process">In Active Process</option>
          <option value="Seeking Opportunity">Seeking Opportunity</option>
        </select>
      </div>

      {/* Students Table */}
      {filteredStudents.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Students Found"
          description="No student candidate records match your current filter parameters."
          actionLabel="Clear Filters"
          onAction={() => { setSearchTerm(''); setBranchFilter(''); setStatusFilter(''); }}
        />
      ) : (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Student Candidate</th>
                <th>Branch & College</th>
                <th>CGPA / Percentage</th>
                <th>Placement Status</th>
                <th>Account Access</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s) => {
                const isBlocked = s.status === 'Blocked';

                return (
                  <tr key={s.id} style={{ opacity: isBlocked ? 0.6 : 1 }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img
                          src={s.photo || '/images/students/student1.jpg'}
                          alt={s.name}
                          style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                          onError={(e) => { e.target.src = '/images/students/student1.svg'; }}
                        />
                        <div>
                          <strong style={{ color: 'var(--primary-navy)', fontSize: '0.925rem' }}>{s.name}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {s.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.85rem' }}>
                        <strong>{s.branch}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {s.college || 'Engineering Institute'}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-navy)' }}>
                        {s.cgpa ? `${s.cgpa} CGPA` : '8.5 CGPA'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${
                        s.placementStatus === 'Placed' ? 'badge-success' :
                        s.placementStatus === 'In Process' ? 'badge-warning' : 'badge-secondary'
                      }`}>
                        {s.placementStatus || 'Seeking'}
                      </span>
                      {s.placedCompany && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-success-dark)', fontWeight: 600 }}>
                          @ {s.placedCompany}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${isBlocked ? 'badge-danger' : 'badge-success'}`}>
                        {s.status || 'Active'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => setSelectedStudent(s)}
                          title="View Student Dossier"
                        >
                          <Eye size={14} /> View
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${isBlocked ? 'btn-success' : 'btn-danger'}`}
                          onClick={() => handleToggleBlock(s.id, s.status || 'Active')}
                          title={isBlocked ? "Activate Student Account" : "Block Student Access"}
                        >
                          {isBlocked ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* View Student Modal */}
      <Modal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        title="Student Academic Dossier"
      >
        {selectedStudent && (
          <div>
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              <img
                src={selectedStudent.photo || '/images/students/student1.jpg'}
                alt={selectedStudent.name}
                style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>{selectedStudent.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{selectedStudent.email} • {selectedStudent.phone}</p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
                  <span className="badge badge-primary">{selectedStudent.branch}</span>
                  <span className="badge badge-success">CGPA: {selectedStudent.cgpa}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>College</span>
                <p style={{ fontWeight: 600, color: 'var(--primary-navy)' }}>{selectedStudent.college}</p>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Graduation Batch</span>
                <p style={{ fontWeight: 600, color: 'var(--primary-navy)' }}>{selectedStudent.graduationYear || 2026}</p>
              </div>
            </div>

            {selectedStudent.skills && (
              <div style={{ marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Skills</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                  {selectedStudent.skills.map((sk, i) => (
                    <span key={i} className="skill-tag">{sk}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
              <a
                href={selectedStudent.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf'}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <FileText size={16} />
                <span>Download Resume</span>
              </a>
              <Button variant="secondary" onClick={() => setSelectedStudent(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Enroll New Student Candidate"
      >
        <form onSubmit={handleCreateStudent}>
          <div className="form-group">
            <label className="form-label">Full Name <span className="required-star">*</span></label>
            <input
              type="text"
              className="form-control"
              required
              value={newStudentData.name}
              onChange={(e) => setNewStudentData({ ...newStudentData, name: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Email <span className="required-star">*</span></label>
              <input
                type="email"
                className="form-control"
                required
                value={newStudentData.email}
                onChange={(e) => setNewStudentData({ ...newStudentData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Phone</label>
              <input
                type="text"
                className="form-control"
                value={newStudentData.phone}
                onChange={(e) => setNewStudentData({ ...newStudentData, phone: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Branch</label>
              <select
                className="form-control"
                value={newStudentData.branch}
                onChange={(e) => setNewStudentData({ ...newStudentData, branch: e.target.value })}
              >
                <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics & Telecommunication">Electronics & Telecommunication</option>
                <option value="AI & Data Science">AI & Data Science</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">CGPA</label>
              <input
                type="number"
                step="0.1"
                className="form-control"
                value={newStudentData.cgpa}
                onChange={(e) => setNewStudentData({ ...newStudentData, cgpa: Number(e.target.value) })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Enroll Student
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageStudents;
