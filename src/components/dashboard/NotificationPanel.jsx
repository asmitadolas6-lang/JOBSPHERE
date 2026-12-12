import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { Bell, Check, Trash2, Calendar, Briefcase, Building2, Info } from 'lucide-react';

const NotificationPanel = ({ limit = null }) => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification } = useNotifications();

  const displayedNotifications = limit ? notifications.slice(0, limit) : notifications;

  const getIcon = (type) => {
    switch (type) {
      case 'interview':
        return <Calendar size={18} color="var(--primary-blue)" />;
      case 'job':
        return <Briefcase size={18} color="var(--color-success-dark)" />;
      case 'company':
        return <Building2 size={18} color="var(--color-warning-dark)" />;
      case 'application':
      default:
        return <Info size={18} color="var(--accent-red)" />;
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Bell size={20} color="var(--primary-navy)" />
          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)' }}>Notifications</h3>
          {unreadCount > 0 && (
            <span className="badge badge-primary">{unreadCount} new</span>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllAsRead}
            style={{ fontSize: '0.8rem', color: 'var(--primary-blue)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}
          >
            <Check size={14} /> Mark all as read
          </button>
        )}
      </div>

      {displayedNotifications.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'center', padding: '1.5rem 0' }}>
          You have no notifications right now.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {displayedNotifications.map((notif) => (
            <div
              key={notif.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.85rem',
                padding: '0.85rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: notif.isRead ? '#FFFFFF' : 'var(--primary-blue-subtle)',
                border: '1px solid',
                borderColor: notif.isRead ? 'var(--border-color)' : 'var(--primary-blue-light)',
                transition: 'all var(--transition-fast)'
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {getIcon(notif.type)}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h5 style={{ fontSize: '0.9rem', color: 'var(--primary-navy)', fontWeight: 600 }}>
                    {notif.title}
                  </h5>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notif.timestamp}</span>
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: '1.4' }}>
                  {notif.message}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
                {!notif.isRead && (
                  <button
                    type="button"
                    onClick={() => markAsRead(notif.id)}
                    title="Mark as read"
                    style={{ color: 'var(--primary-blue)', padding: '4px' }}
                  >
                    <Check size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => clearNotification(notif.id)}
                  title="Remove notification"
                  style={{ color: 'var(--text-muted)', padding: '4px' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;
