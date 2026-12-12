import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useNotifications } from '../../context/NotificationContext';
import { 
  FileText, 
  UploadCloud, 
  Download, 
  Trash2, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle,
  FileCheck2,
  Calendar,
  HardDrive
} from 'lucide-react';
import Button from '../../components/common/Button';

const Resume = () => {
  const { currentUser, updateProfile } = useAuth();
  const { students, updateStudent } = useJobs();
  const { showToast } = useNotifications();

  // Find linked student record
  const student = students.find((s) => s.email === currentUser?.email || s.id === currentUser?.studentId) || {
    id: currentUser?.studentId || 'stu_1',
    resumeFileName: currentUser?.resumeFileName || 'Aarav_Sharma_Resume.pdf',
    resumeUrl: currentUser?.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf',
    resumeFileSize: currentUser?.resumeFileSize || '184 KB',
    resumeUpdated: currentUser?.resumeUpdated || '2026-08-20'
  };

  const [resumeData, setResumeData] = useState({
    fileName: student.resumeFileName || currentUser?.resumeFileName || 'Aarav_Sharma_Resume.pdf',
    url: student.resumeUrl || currentUser?.resumeUrl || '/documents/sample-resumes/Aarav_Sharma_Resume.pdf',
    fileSize: student.resumeFileSize || currentUser?.resumeFileSize || '184 KB',
    updatedDate: student.resumeUpdated || currentUser?.resumeUpdated || '2026-08-20',
    status: 'Verified for Campus Placements'
  });

  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const processUploadedFile = (file) => {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Only PDF files (.pdf) are accepted for campus placement resumes.', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('File size exceeds the 5 MB limit.', 'error');
      return;
    }

    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      const updated = {
        fileName: file.name,
        url: dataUrl,
        fileSize: `${(file.size / 1024).toFixed(0)} KB`,
        updatedDate: new Date().toISOString().split('T')[0],
        status: 'Verified for Campus Placements'
      };

      setResumeData(updated);

      updateStudent(student.id, {
        resumeFileName: updated.fileName,
        resumeUrl: updated.url,
        resumeFileSize: updated.fileSize,
        resumeUpdated: updated.updatedDate
      });

      updateProfile({
        resumeFileName: updated.fileName,
        resumeUrl: updated.url,
        resumeFileSize: updated.fileSize,
        resumeUpdated: updated.updatedDate
      });

      setIsUploading(false);
      showToast(`Resume "${file.name}" uploaded successfully!`);
    };

    reader.onerror = () => {
      const updated = {
        fileName: file.name,
        url: URL.createObjectURL(file),
        fileSize: `${(file.size / 1024).toFixed(0)} KB`,
        updatedDate: new Date().toISOString().split('T')[0],
        status: 'Verified for Campus Placements'
      };

      setResumeData(updated);

      updateStudent(student.id, {
        resumeFileName: updated.fileName,
        resumeUrl: updated.url,
        resumeFileSize: updated.fileSize,
        resumeUpdated: updated.updatedDate
      });

      updateProfile({
        resumeFileName: updated.fileName,
        resumeUrl: updated.url,
        resumeFileSize: updated.fileSize,
        resumeUpdated: updated.updatedDate
      });

      setIsUploading(false);
      showToast(`Resume "${file.name}" uploaded successfully!`);
    };

    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) processUploadedFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processUploadedFile(file);
  };

  const handleRemoveResume = () => {
    setResumeData({
      fileName: null,
      url: null,
      fileSize: null,
      updatedDate: null,
      status: 'Not Uploaded'
    });

    updateStudent(student.id, {
      resumeFileName: null,
      resumeUrl: null,
      resumeFileSize: null,
      resumeUpdated: null
    });

    updateProfile({
      resumeFileName: null,
      resumeUrl: null,
      resumeFileSize: null,
      resumeUpdated: null
    });

    showToast('Placement resume removed.');
  };

  return (
    <div className="resume-hub-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Placement Resume Hub</h1>
          <p>Manage and attach your official campus placement resume for recruiters</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {/* Left: Active Resume Metadata & Preview Card */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={20} color="var(--primary-blue)" />
            <span>Active Placement Resume</span>
          </h3>

          {resumeData.fileName ? (
            <div>
              <div style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: '#FEE2E2',
                  color: '#DC2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <FileText size={28} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {resumeData.fileName}
                  </h4>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.35rem', fontSize: '0.8rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <HardDrive size={13} /> {resumeData.fileSize}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={13} /> Uploaded: {resumeData.updatedDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Pill */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#ECFDF5',
                border: '1px solid #A7F3D0',
                padding: '0.65rem 1rem',
                borderRadius: 'var(--radius-md)',
                color: '#065F46',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '2rem'
              }}>
                <CheckCircle size={18} color="#10B981" />
                <span>{resumeData.status}</span>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={resumeData.url}
                  download={resumeData.fileName}
                  className="btn btn-primary btn-md"
                >
                  <Download size={16} />
                  <span>Download PDF</span>
                </a>

                <label className="btn btn-secondary btn-md" style={{ cursor: 'pointer' }}>
                  <RefreshCw size={16} />
                  <span>Replace Resume</span>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                </label>

                <Button
                  variant="danger"
                  size="md"
                  onClick={handleRemoveResume}
                >
                  <Trash2 size={16} />
                  <span>Remove</span>
                </Button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <AlertCircle size={40} color="var(--accent-red)" style={{ margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.1rem', color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>
                No Resume Uploaded
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                You must upload a verified PDF resume before applying to campus job postings.
              </p>
            </div>
          )}
        </div>

        {/* Right: Upload Dropzone & Instructions Card */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UploadCloud size={20} color="var(--primary-blue)" />
            <span>Upload New Resume</span>
          </h3>

          <label 
            className="file-upload-dropzone" 
            style={{ 
              cursor: 'pointer', 
              marginBottom: '1.5rem',
              borderColor: isDragging ? 'var(--primary-blue)' : undefined,
              backgroundColor: isDragging ? 'var(--primary-blue-subtle)' : undefined
            }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <UploadCloud size={48} className="upload-icon" />
            <div className="upload-text">
              <h4>{isUploading ? 'Uploading & Processing...' : isDragging ? 'Drop your PDF here' : 'Click to Browse or Drag & Drop'}</h4>
              <p>Supports standard single or dual page PDF documents (Max 5 MB)</p>
            </div>
            <input
              type="file"
              accept=".pdf"
              disabled={isUploading}
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </label>

          <div style={{ background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
            <h5 style={{ fontSize: '0.875rem', color: 'var(--primary-navy)', fontWeight: 700, marginBottom: '0.5rem' }}>
              Campus Resume Guidelines:
            </h5>
            <ul style={{ paddingLeft: '1.2rem', fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              <li>Ensure your CGPA and university registration roll number are clearly visible.</li>
              <li>Keep the document strictly to 1 page for undergraduate campus drives.</li>
              <li>Include active GitHub repository links and hosted demo URLs.</li>
              <li>Save files with standard naming: <code>FirstName_LastName_Resume.pdf</code>.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
