import React from 'react';
import { Clock, CheckCircle, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ActivityCard = ({
  title = 'Recent Campus Activity',
  activities = [],
  viewAllLink = null
}) => {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Clock size={20} color="var(--primary-navy)" />
          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>{title}</h3>
        </div>
        {viewAllLink && (
          <Link to={viewAllLink} style={{ fontSize: '0.825rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <span>View All</span>
            <ArrowUpRight size={14} />
          </Link>
        )}
      </div>

      {activities.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'center', padding: '1.5rem 0' }}>
          No recent activity to show.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {activities.map((act, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: act.iconBg || 'var(--primary-blue-subtle)',
                  color: act.iconColor || 'var(--primary-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}
              >
                {act.initials || 'JS'}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-dark)', lineHeight: '1.4' }}>
                  <strong>{act.actor}</strong> {act.action}{' '}
                  {act.target && <span style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>{act.target}</span>}
                </p>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{act.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityCard;
