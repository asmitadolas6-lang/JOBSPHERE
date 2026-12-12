import React from 'react';
import statisticsData from '../../data/statistics.json';
import { useJobs } from '../../context/JobContext';
import { Printer, Download, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import Button from '../../components/common/Button';

const Reports = () => {
  const { summary, branchWisePlacement, topRecruiters } = statisticsData;
  const { students } = useJobs();

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = ['Branch', 'Total Students', 'Students Placed', 'Placement Rate (%)', 'Average Package (LPA)'];
    const rows = branchWisePlacement.map((b) => [
      `"${b.branch}"`,
      b.total,
      b.placed,
      b.rate,
      b.avgPackage
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `JobSphere_Placement_Report_${new Date().getFullYear()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="reports-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Institutional Campus Placement Report</h1>
          <p>Official accreditation summary, branch conversion statistics, and recruiter audit documentation</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="secondary" onClick={handleExportCSV}>
            <Download size={16} />
            <span>Export CSV</span>
          </Button>
          <Button variant="primary" onClick={handlePrint}>
            <Printer size={16} />
            <span>Print Report Document</span>
          </Button>
        </div>
      </div>

      {/* Printable Report Document Card */}
      <div className="card" style={{ padding: '3rem', background: '#FFFFFF', borderRadius: 'var(--radius-xl)' }}>
        {/* Letterhead */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid var(--primary-navy)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <img src="/images/logo/jobsphere-logo.svg" alt="JobSphere Logo" style={{ height: '40px' }} />
            </div>
            <h4 style={{ fontSize: '1rem', color: 'var(--primary-navy)', marginTop: '0.5rem' }}>
              CENTRAL TRAINING & PLACEMENT DIRECTORATE
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Autonomous Technical Campus • Accreditation Cycle 2026
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span className="badge badge-success" style={{ marginBottom: '0.35rem' }}>OFFICIAL AUDIT REPORT</span>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Report Generated: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Reference: JS-TPO-2026/FINAL-01
            </div>
          </div>
        </div>

        {/* Executive Summary Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem', background: 'var(--bg-subtle)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2.5rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Eligible Students</span>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-navy)', marginTop: '0.2rem' }}>{summary.totalStudents}</h3>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Confirmed Placed</span>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--color-success-dark)', marginTop: '0.2rem' }}>{summary.studentsPlaced}</h3>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Placement Rate</span>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-blue)', marginTop: '0.2rem' }}>{summary.placementRate}%</h3>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average CTC</span>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-navy)', marginTop: '0.2rem' }}>₹{summary.averagePackageLPA} LPA</h3>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Highest CTC</span>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-red)', marginTop: '0.2rem' }}>₹{summary.highestPackageLPA} LPA</h3>
          </div>
        </div>

        {/* Section 1: Department-Wise Breakdown */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1rem' }}>
            1. Branch & Stream-Wise Placement Statistics
          </h3>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Academic Department</th>
                  <th>Registered Batch</th>
                  <th>Candidates Placed</th>
                  <th>Placement Rate (%)</th>
                  <th>Average Package (LPA)</th>
                </tr>
              </thead>
              <tbody>
                {branchWisePlacement.map((b, i) => (
                  <tr key={i}>
                    <td><strong>{b.branch}</strong></td>
                    <td>{b.total}</td>
                    <td><strong style={{ color: 'var(--color-success-dark)' }}>{b.placed}</strong></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '60px', height: '6px', background: '#E2E8F0', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${b.rate}%`, height: '100%', background: 'var(--primary-blue)' }} />
                        </div>
                        <span style={{ fontWeight: 600 }}>{b.rate}%</span>
                      </div>
                    </td>
                    <td>₹{b.avgPackage} LPA</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 2: Top Recruiter Headcounts */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '1rem' }}>
            2. Major Corporate Recruiting Partners
          </h3>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Corporate Employer</th>
                  <th>Offers Extended</th>
                  <th>Cadre & Avg CTC</th>
                </tr>
              </thead>
              <tbody>
                {topRecruiters.map((rec, i) => (
                  <tr key={i}>
                    <td><strong>{rec.company}</strong></td>
                    <td><span className="badge badge-primary">{rec.hired} Offers</span></td>
                    <td>₹{rec.avgLPA} LPA Average</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Signatures & Certification */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '3rem', borderTop: '1px solid var(--border-color)', marginTop: '2rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '180px', borderBottom: '1px solid var(--text-dark)', marginBottom: '0.5rem' }} />
            <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary-navy)' }}>Prof. Shalini Varma</p>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Corporate Relations Officer</span>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '180px', borderBottom: '1px solid var(--text-dark)', marginBottom: '0.5rem' }} />
            <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary-navy)' }}>Dr. Rajesh Kulkarni</p>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Dean, Training & Placement</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
