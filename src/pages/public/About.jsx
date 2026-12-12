import React from 'react';
import { Target, Compass, Award, Users, Building, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Header */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-navy) 0%, #173DB5 100%)', color: '#FFFFFF', padding: '4.5rem 0', textAlign: 'center' }}>
        <div className="container">
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#93C5FD', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Empowering Higher Education Placements
          </span>
          <h1 style={{ fontSize: '2.75rem', color: '#FFFFFF', marginTop: '0.5rem', marginBottom: '1rem' }}>
            About JobSphere
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#CBD5E1', maxWidth: '650px', margin: '0 auto', lineHeight: '1.6' }}>
            A modern, transparent placement and recruitment management portal designed to connect college talent with forward-thinking employers.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
            <div className="card" style={{ padding: '2.5rem', borderLeft: '4px solid var(--primary-blue)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary-blue-subtle)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <Target size={24} />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>
                Our Mission
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                To digitize and democratize college placements by providing a unified, reliable platform where institutions, students, and recruiters interact seamlessly without administrative friction.
              </p>
            </div>

            <div className="card" style={{ padding: '2.5rem', borderLeft: '4px solid var(--accent-red)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-red-light)', color: 'var(--accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <Compass size={24} />
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>
                Our Vision
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                To become the gold standard campus recruitment management system across national universities, fostering skill-aligned career opportunities with zero information asymmetry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section style={{ padding: '4.5rem 0', backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            <h2 style={{ fontSize: '2rem', color: 'var(--primary-navy)' }}>
              Why Colleges & Recruiters Choose JobSphere
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Built with real-world campus recruitment workflows in mind.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <ShieldCheck size={36} color="var(--primary-blue)" style={{ margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Verified Employers</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Every corporate recruiter is audited and approved by the campus training & placement cell before posting drives.</p>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Award size={36} color="var(--accent-red)" style={{ margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Eligibility Enforcement</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Automated branch, CGPA, and backlog filters prevent disqualified applications from overwhelming HR teams.</p>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Users size={36} color="var(--color-success-dark)" style={{ margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Unified Status Timeline</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Students track their application progress through shortlisting, online tests, and managerial rounds with zero ambiguity.</p>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <Building size={36} color="var(--color-warning-dark)" style={{ margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Direct Interview Schedules</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Seamless Google Meet and Teams interview scheduling integrated into both student and recruiter portals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Placement Cell Advisory */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            <h2 style={{ fontSize: '2rem', color: 'var(--primary-navy)' }}>
              Training & Placement Directorate
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Led by veteran academic directors and corporate relations liaisons.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <img src="/images/logo/admin-avatar.svg" alt="Director" style={{ width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Dr. Rajesh Kulkarni</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--primary-blue)', fontWeight: 600 }}>Dean of Training & Placements</p>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>20+ years steering engineering accreditations and corporate relations with Fortune 500 employers.</p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <img src="/images/students/student2.svg" alt="Placement Officer" style={{ width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Prof. Shalini Varma</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--primary-blue)', fontWeight: 600 }}>Head of Corporate Partnerships</p>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Fostering technology internship pipelines and curriculum co-development programs with industry leaders.</p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <img src="/images/students/student1.svg" alt="Officer" style={{ width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Arun Deshpande</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--primary-blue)', fontWeight: 600 }}>Lead Placement Coordinator</p>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Overseeing online aptitude assessments, interview scheduling operations, and candidate verifications.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
