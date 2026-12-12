import React, { useState } from 'react';
import preparationData from '../../data/preparation.json';
import { 
  Calculator, 
  Code, 
  Users, 
  FileText, 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  ChevronDown, 
  ChevronUp, 
  Lightbulb, 
  BookOpen, 
  Award,
  Check
} from 'lucide-react';

const PlacementPreparation = () => {
  const [activeTab, setActiveTab] = useState('aptitude');
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [revealedAnswers, setRevealedAnswers] = useState({});

  const sections = preparationData.sections || [];
  const currentSection = sections.find((s) => s.id === activeTab) || sections[0];

  const handleSelectOption = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option
    }));
  };

  const toggleReveal = (questionId) => {
    setRevealedAnswers((prev) => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const getIcon = (id) => {
    switch (id) {
      case 'aptitude': return <Calculator size={18} />;
      case 'technical': return <Code size={18} />;
      case 'hr': return <Users size={18} />;
      case 'resume': return <FileText size={18} />;
      case 'mock': return <HelpCircle size={18} />;
      default: return <BookOpen size={18} />;
    }
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2.5rem', textAlign: 'center', maxWidth: '750px', margin: '0 auto 2.5rem auto' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Campus Preparation Hub
        </span>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-navy)', marginTop: '0.25rem', marginBottom: '0.75rem' }}>
          Placement Preparation & Study Modules
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
          Structured practice questions, interview frameworks, core CS fundamentals, and resume guidelines to help you ace campus recruitment.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        flexWrap: 'wrap',
        marginBottom: '2.5rem'
      }}>
        {sections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setActiveTab(sec.id)}
            className="btn"
            style={{
              backgroundColor: activeTab === sec.id ? 'var(--primary-navy)' : '#FFFFFF',
              color: activeTab === sec.id ? '#FFFFFF' : 'var(--text-secondary)',
              border: '1px solid',
              borderColor: activeTab === sec.id ? 'var(--primary-navy)' : 'var(--border-color)',
              padding: '0.65rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              boxShadow: activeTab === sec.id ? 'var(--shadow-md)' : 'var(--shadow-sm)'
            }}
          >
            {getIcon(sec.id)}
            <span>{sec.title}</span>
          </button>
        ))}
      </div>

      {/* Section Header */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', background: 'linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)', border: '1px solid var(--primary-blue-light)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-blue)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {getIcon(currentSection.id)}
          </div>
          <h2 style={{ fontSize: '1.65rem', color: 'var(--primary-navy)' }}>
            {currentSection.title}
          </h2>
        </div>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          {currentSection.description}
        </p>
      </div>

      {/* Study Topics & Best Practices */}
      {currentSection.topics && currentSection.topics.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1.35rem', color: 'var(--primary-navy)', marginBottom: '1.25rem' }}>
            Core Syllabus & Strategy Tips
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {currentSection.topics.map((topic, idx) => (
              <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--primary-blue)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  {topic.name}
                </h4>

                {topic.subtopics && (
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Key Topics:</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                      {topic.subtopics.map((sub, sIdx) => (
                        <span key={sIdx} className="skill-tag" style={{ fontSize: '0.8rem' }}>
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {topic.tips && (
                  <div style={{ marginTop: 'auto', background: 'var(--bg-subtle)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 700, fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                      <Lightbulb size={15} /> Pro Tips:
                    </div>
                    <ul style={{ paddingLeft: '1.2rem', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                      {topic.tips.map((tip, tIdx) => (
                        <li key={tIdx} style={{ marginBottom: '0.3rem' }}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Practice Questions */}
      {currentSection.practiceQuestions && currentSection.practiceQuestions.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--primary-navy)' }}>
              Interactive Practice Questions ({currentSection.practiceQuestions.length})
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Click an option to test your understanding
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {currentSection.practiceQuestions.map((q, qIndex) => {
              const selected = selectedAnswers[q.id];
              const isRevealed = revealedAnswers[q.id];
              const isCorrect = selected === q.answer;

              return (
                <div key={q.id} className="card" style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className="badge badge-primary">
                      Question {qIndex + 1} • {q.category}
                    </span>
                    {selected && (
                      <span
                        className={`badge ${isCorrect ? 'badge-success' : 'badge-danger'}`}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                      >
                        {isCorrect ? <CheckCircle size={14} /> : <XCircle size={14} />}
                        {isCorrect ? 'Correct!' : 'Incorrect'}
                      </span>
                    )}
                  </div>

                  <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                    {q.question}
                  </h4>

                  {/* Options List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    {q.options.map((option, optIdx) => {
                      const isOptionSelected = selected === option;
                      let optionBg = '#FFFFFF';
                      let optionBorder = 'var(--border-color)';

                      if (isOptionSelected) {
                        if (isRevealed || selected) {
                          optionBg = isOptionSelected && option === q.answer ? '#ECFDF5' : '#FEF2F2';
                          optionBorder = isOptionSelected && option === q.answer ? '#10B981' : '#EF4444';
                        } else {
                          optionBg = 'var(--primary-blue-subtle)';
                          optionBorder = 'var(--primary-blue)';
                        }
                      } else if (isRevealed && option === q.answer) {
                        optionBg = '#ECFDF5';
                        optionBorder = '#10B981';
                      }

                      return (
                        <div
                          key={optIdx}
                          onClick={() => handleSelectOption(q.id, option)}
                          style={{
                            padding: '0.75rem 1rem',
                            borderRadius: 'var(--radius-md)',
                            border: `1px solid ${optionBorder}`,
                            backgroundColor: optionBg,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '0.9rem',
                            transition: 'all var(--transition-fast)'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span
                              style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                background: isOptionSelected ? 'var(--primary-blue)' : 'var(--bg-subtle)',
                                color: isOptionSelected ? '#FFFFFF' : 'var(--text-dark)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.75rem',
                                fontWeight: 700
                              }}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{option}</span>
                          </div>

                          {isRevealed && option === q.answer && (
                            <Check size={18} color="#10B981" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Toggle Explanation Button */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'var(--primary-blue)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      {isRevealed ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      <span>{isRevealed ? 'Hide Explanation' : 'Show Explanation & Answer'}</span>
                    </button>
                  </div>

                  {/* Detailed Explanation Drawer */}
                  {isRevealed && (
                    <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary-blue)' }}>
                      <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary-navy)', marginBottom: '0.35rem' }}>
                        Correct Answer: {q.answer}
                      </p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlacementPreparation;
