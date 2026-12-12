import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import statisticsData from '../../data/statistics.json';
import JobCard from '../../components/jobs/JobCard';
import CompanyCard from '../../components/companies/CompanyCard';
import Button from '../../components/common/Button';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  Users, 
  CalendarCheck,
  BookOpen,
  Quote
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { jobs, companies } = useJobs();

  // Search form states
  const [roleQuery, setRoleQuery] = useState('');
  const [companyQuery, setCompanyQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (roleQuery) params.set('role', roleQuery);
    if (companyQuery) params.set('company', companyQuery);
    if (locationQuery) params.set('location', locationQuery);
    navigate(`/jobs?${params.toString()}`);
  };

  const featuredJobs = jobs.slice(0, 6);
  const featuredCompanies = companies.filter((c) => c.status === 'Verified').slice(0, 6);

  const steps = [
    {
      num: '01',
      title: 'Create Profile',
      desc: 'Set up your academic credentials, technical skills, certifications, and upload verified resume.'
    },
    {
      num: '02',
      title: 'Explore Jobs',
      desc: 'Browse verified campus opportunities from Fortune 500 enterprises and high-growth startups.'
    },
    {
      num: '03',
      title: 'Apply Seamlessly',
      desc: 'Submit job applications with one click and track eligibility criteria transparently.'
    },
    {
      num: '04',
      title: 'Get Shortlisted',
      desc: 'Receive instant alerts when corporate talent acquisition teams review and shortlist your profile.'
    },
    {
      num: '05',
      title: 'Attend Interviews',
      desc: 'Attend aptitude assessments, live technical interviews, and HR rounds via calendar schedules.'
    },
    {
      num: '06',
      title: 'Get Placed!',
      desc: 'Receive formal pre-placement offers and embark on your professional engineering journey.'
    }
  ];

  const testimonials = [
    {
      name: 'Ananya Patel',
      role: 'Software Engineer @ Microsoft',
      package: '₹21.5 LPA',
      quote: 'JobSphere made tracking interview rounds and Codility tests effortless. The recruitment timelines were completely transparent!',
      photo: '/images/students/student2.svg',
      branch: 'IT, Batch of 2026'
    },
    {
      name: 'Karthik Nair',
      role: 'Software Engineer @ Google',
      package: '₹28.0 LPA',
      quote: 'From aptitude preparation to the final offer letter release, JobSphere consolidated everything our college placement cell needed.',
      photo: '/images/students/student5.svg',
      branch: 'CSE, Batch of 2026'
    },
    {
      name: 'Sneha Kulkarni',
      role: 'Digital Engineer @ TCS',
      package: '₹7.2 LPA',
      quote: 'The placement preparation section with mock interview questions and STAR method tips helped me crack the TCS Digital interview with confidence.',
      photo: '/images/students/student4.svg',
      branch: 'E&TC, Batch of 2026'
    }
  ];

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section style={{
        background: 'linear-gradient(135deg, #0A1F44 0%, #11295D 50%, #1E4ED8 100%)',
        color: '#FFFFFF',
        padding: '5rem 0 6rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background ambient spheres */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(30, 78, 216, 0.3) 0%, rgba(10, 31, 68, 0) 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(230, 57, 70, 0.2) 0%, rgba(10, 31, 68, 0) 70%)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              backdropFilter: 'blur(8px)',
              padding: '0.4rem 1rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#93C5FD',
              marginBottom: '1.5rem',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <Award size={16} color="#E63946" />
              Official Campus Recruitment Portal 2026
            </span>

            <h1 style={{
              fontSize: '3.25rem',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.15,
              marginBottom: '1.25rem',
              letterSpacing: '-0.03em'
            }}>
              Your Career Journey <br />
              <span style={{ color: '#60A5FA' }}>Starts Here.</span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: '#CBD5E1',
              lineHeight: 1.6,
              marginBottom: '2.5rem',
              maxWidth: '680px',
              margin: '0 auto 2.5rem auto'
            }}>
              Connect with leading companies, explore career opportunities, apply for jobs, and build your professional future.
            </p>

            {/* 3-in-1 Multi-field Search Bar */}
            <form onSubmit={handleHeroSearch} style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              padding: '0.65rem',
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr 1fr auto',
              gap: '0.5rem',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
              alignItems: 'center'
            }}>
              {/* Field 1: Role / Title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.5rem 0.75rem', borderRight: '1px solid var(--border-color)' }}>
                <Search size={18} color="var(--primary-blue)" />
                <input
                  type="text"
                  placeholder="Job role or keywords..."
                  value={roleQuery}
                  onChange={(e) => setRoleQuery(e.target.value)}
                  style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.9rem', color: 'var(--text-dark)' }}
                />
              </div>

              {/* Field 2: Company */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.5rem 0.75rem', borderRight: '1px solid var(--border-color)' }}>
                <Building2 size={18} color="var(--primary-blue)" />
                <input
                  type="text"
                  placeholder="Company name..."
                  value={companyQuery}
                  onChange={(e) => setCompanyQuery(e.target.value)}
                  style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.9rem', color: 'var(--text-dark)' }}
                />
              </div>

              {/* Field 3: Location */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.5rem 0.75rem' }}>
                <MapPin size={18} color="var(--primary-blue)" />
                <input
                  type="text"
                  placeholder="Location (e.g. Pune)..."
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.9rem', color: 'var(--text-dark)' }}
                />
              </div>

              {/* Search Button */}
              <Button type="submit" variant="primary" size="md">
                Search Jobs
              </Button>
            </form>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem', fontSize: '0.85rem', color: '#94A3B8', flexWrap: 'wrap' }}>
              <span>Popular Roles:</span>
              <button type="button" onClick={() => navigate('/jobs?role=React')} style={{ color: '#93C5FD', textDecoration: 'underline' }}>Frontend (React)</button>
              <button type="button" onClick={() => navigate('/jobs?role=Backend')} style={{ color: '#93C5FD', textDecoration: 'underline' }}>Backend (Java/Node)</button>
              <button type="button" onClick={() => navigate('/jobs?role=Cloud')} style={{ color: '#93C5FD', textDecoration: 'underline' }}>Cloud & DevOps</button>
              <button type="button" onClick={() => navigate('/jobs?role=Data')} style={{ color: '#93C5FD', textDecoration: 'underline' }}>Data Analyst</button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PLACEMENT STATISTICS BANNER */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '3.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                500+
              </h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.25rem' }}>
                Registered Students
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-blue)' }}>
                50+
              </h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.25rem' }}>
                Hiring Companies
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-red)' }}>
                200+
              </h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.25rem' }}>
                Campus Jobs Posted
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-success)' }}>
                150+
              </h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.25rem' }}>
                Students Placed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED COMPANIES */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Top Recruiters
              </span>
              <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>
                Featured Hiring Partners
              </h2>
            </div>
            <Link to="/companies" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <span>View All 50+ Companies</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem'
          }}>
            {featuredCompanies.map((comp) => (
              <CompanyCard key={comp.id} company={comp} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. LATEST JOBS */}
      <section style={{ padding: '5rem 0', backgroundColor: '#FFFFFF', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-red)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Active Opportunities
              </span>
              <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>
                Latest Campus Openings
              </h2>
            </div>
            <Link to="/jobs" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <span>Browse All Jobs</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="jobs-grid">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/jobs" className="btn btn-primary btn-lg">
              Explore All Available Openings
            </Link>
          </div>
        </div>
      </section>

      {/* 5. HOW JOBSPHERE WORKS */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem auto' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Structured Recruitment Journey
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem' }}>
              How JobSphere Works
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              A seamless, transparent, multi-stage placement process connecting students with verified corporate partners.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {steps.map((step, index) => (
              <div key={index} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                <span style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: 'var(--primary-blue)',
                  opacity: 0.25,
                  lineHeight: 1
                }}>
                  {step.num}
                </span>
                <h4 style={{ fontSize: '1.2rem', color: 'var(--primary-navy)' }}>
                  {step.title}
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STUDENT SUCCESS STORIES */}
      <section style={{ padding: '5rem 0', backgroundColor: '#FFFFFF', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem auto' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-success-dark)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Placed Candidates
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem' }}>
              Student Success Stories
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Hear from graduates who secured dream roles at leading tech giants through JobSphere.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {testimonials.map((t, index) => (
              <div key={index} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
                <div>
                  <Quote size={28} color="var(--primary-blue)" style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-dark)', lineHeight: '1.6', fontStyle: 'italic' }}>
                    "{t.quote}"
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                  <img
                    src={t.photo}
                    alt={t.name}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h5 style={{ fontSize: '0.95rem', color: 'var(--primary-navy)' }}>{t.name}</h5>
                    <p style={{ fontSize: '0.8rem', color: 'var(--primary-blue)', fontWeight: 600 }}>{t.role}</p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-success-dark)', fontWeight: 700 }}>
                      Package: {t.package}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PLACEMENT PREPARATION HIGHLIGHT */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--primary-navy)', color: '#FFFFFF' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div>
              <span style={{
                color: '#E63946',
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Campus Readiness Hub
              </span>
              <h2 style={{ color: '#FFFFFF', fontSize: '2.25rem', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
                Master Your Placement Tests & Interviews
              </h2>
              <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.75rem' }}>
                Access curated Quantitative Aptitude, Technical Fundamentals (DSA, DBMS, OOP), HR Behavioral questions with the STAR framework, and ATS-compliant resume tips.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <CheckCircle2 size={18} color="#10B981" />
                  <span style={{ color: '#F1F5F9', fontSize: '0.925rem' }}>Company-specific Aptitude Practice Questions</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <CheckCircle2 size={18} color="#10B981" />
                  <span style={{ color: '#F1F5F9', fontSize: '0.925rem' }}>Technical Deep-Dives in Algorithms, System Design & SQL</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <CheckCircle2 size={18} color="#10B981" />
                  <span style={{ color: '#F1F5F9', fontSize: '0.925rem' }}>STAR Method Framework for Product & HR Rounds</span>
                </div>
              </div>

              <Link to="/placement-preparation" className="btn btn-accent btn-lg">
                Explore Preparation Hub →
              </Link>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              backdropFilter: 'blur(8px)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <BookOpen size={24} color="#60A5FA" />
                <h3 style={{ color: '#FFFFFF', fontSize: '1.3rem' }}>Preparation Modules</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-md)' }}>
                  <h4 style={{ color: '#FFFFFF', fontSize: '1rem' }}>Aptitude (Quant & Logical)</h4>
                  <p style={{ color: '#94A3B8', fontSize: '0.85rem' }}>Speed-math shortcuts, seating puzzles, and syllogisms.</p>
                </div>
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-md)' }}>
                  <h4 style={{ color: '#FFFFFF', fontSize: '1rem' }}>Technical CS Core</h4>
                  <p style={{ color: '#94A3B8', fontSize: '0.85rem' }}>DSA arrays, trees, dynamic programming, and SQL joins.</p>
                </div>
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-md)' }}>
                  <h4 style={{ color: '#FFFFFF', fontSize: '1rem' }}>HR Behavioral & STAR</h4>
                  <p style={{ color: '#94A3B8', fontSize: '0.85rem' }}>Crafting structured answers with quantified results.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, #1E4ED8 0%, #0A1F44 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: '3.5rem 2.5rem',
            textAlign: 'center',
            color: '#FFFFFF',
            boxShadow: 'var(--shadow-xl)'
          }}>
            <h2 style={{ color: '#FFFFFF', fontSize: '2.5rem', marginBottom: '1rem' }}>
              Ready to Accelerate Your Placement Season?
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
              Join 500+ students and 50+ leading companies on JobSphere. Create your profile or post career openings today.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-accent btn-lg">
                Register as Student
              </Link>
              <Link to="/register?role=recruiter" className="btn btn-secondary btn-lg">
                Hire Talent as Recruiter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
