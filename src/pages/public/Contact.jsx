import React, { useState } from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { validateEmail } from '../../utils/helpers';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  CheckCircle 
} from 'lucide-react';
import Button from '../../components/common/Button';

const Contact = () => {
  const { showToast } = useNotifications();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Student Inquiry',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(0);

  const faqs = [
    {
      q: 'How do students get their profiles verified on JobSphere?',
      a: 'Student academic records, CGPA, and branch details are authenticated against college registrar records during initial enrollment by the institutional administrator.'
    },
    {
      q: 'Can recruiting companies schedule custom on-campus or virtual interview rounds?',
      a: 'Yes. Recruiting partners can schedule multi-round interviews (Aptitude, Technical, HR) and provide video meeting links directly from their recruiter dashboard.'
    },
    {
      q: 'What is the policy regarding multiple job offers?',
      a: 'In accordance with standard campus placement norms, once a candidate receives and formally accepts an offer in Dream Category (>= 15 LPA), their status changes to Placed.'
    },
    {
      q: 'How can our company register for campus recruitment on JobSphere?',
      a: 'Click "Register as Recruiter", provide your corporate details and HR point-of-contact. Your account will be verified by the campus placement cell within 24 hours.'
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Please enter your full name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!formData.message.trim() || formData.message.length < 15) {
      newErrors.message = 'Message must be at least 15 characters long.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
    showToast('Your message has been received! Our placement cell will get back to you shortly.');
    setFormData({
      name: '',
      email: '',
      category: 'Student Inquiry',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page container" style={{ padding: '3.5rem 1.5rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem auto' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>
          Contact Training & Placements
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
          Have questions regarding campus recruitment drives, company invitations, or student registration? Get in touch with our team.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
        {/* Contact Information Cards */}
        <div>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-navy)', marginBottom: '1.5rem' }}>
            Placement Cell Headquarters
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--primary-blue-subtle)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <MapPin size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-navy)' }}>Physical Location</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  Central Placement Directorate, Academic Block 4, Pune Campus, Maharashtra 411005
                </p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--color-success-light)', color: 'var(--color-success-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Mail size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-navy)' }}>Email Inquiries</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  General: placements@jobsphere.com <br />
                  Corporate Relations: recruiter-desk@jobsphere.com
                </p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--color-warning-light)', color: 'var(--color-warning-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Phone size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-navy)' }}>Helpline Desk</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  +91 (020) 2550-7000 / 7001 (Mon - Sat, 9:00 AM - 5:30 PM)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card" style={{ padding: '2.25rem', borderRadius: 'var(--radius-xl)' }}>
          <h3 style={{ fontSize: '1.35rem', color: 'var(--primary-navy)', marginBottom: '1.25rem' }}>
            Send Us a Message
          </h3>

          {submitted && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#ECFDF5', border: '1px solid #A7F3D0', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', color: '#065F46' }}>
              <CheckCircle size={20} color="#10B981" />
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Message dispatched successfully! We will follow up with you.</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">
                Full Name <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${errors.name ? 'input-error' : ''}`}
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
              {errors.name && <span className="form-error-msg">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Email Address <span className="required-star">*</span>
              </label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'input-error' : ''}`}
                placeholder="you@domain.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
              {errors.email && <span className="form-error-msg">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-control"
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
              >
                <option value="Student Inquiry">Student Career Inquiry</option>
                <option value="Corporate Recruiting">Corporate Campus Recruitment Drive</option>
                <option value="Placement Admin">Institutional Admin & Verification</option>
                <option value="Technical Issue">Technical Platform Support</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Subject <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${errors.subject ? 'input-error' : ''}`}
                placeholder="Brief subject summary"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
              />
              {errors.subject && <span className="form-error-msg">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Message <span className="required-star">*</span>
              </label>
              <textarea
                className={`form-control ${errors.message ? 'input-error' : ''}`}
                placeholder="Type your message details here..."
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
              />
              {errors.message && <span className="form-error-msg">{errors.message}</span>}
            </div>

            <Button type="submit" variant="primary" block size="lg">
              <Send size={16} />
              <span>Submit Message</span>
            </Button>
          </form>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div style={{ maxWidth: '850px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.75rem', color: 'var(--primary-navy)', textAlign: 'center', marginBottom: '1.75rem' }}>
          Frequently Asked Questions
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, index) => {
            const isOpen = expandedFaq === index;
            return (
              <div
                key={index}
                className="card"
                style={{ padding: '1.25rem 1.5rem', cursor: 'pointer' }}
                onClick={() => setExpandedFaq(isOpen ? null : index)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)' }}>
                    {faq.q}
                  </h4>
                  {isOpen ? <ChevronUp size={20} color="var(--primary-blue)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
                </div>
                {isOpen && (
                  <p style={{ marginTop: '0.75rem', fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Contact;
