import React, { useState } from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { Bell, Check, Trash2, Calendar, Briefcase, Building2, Info } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification } = useNotifications();
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.isRead;
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'interview': return <Calendar size={18} color="var(--primary-blue)" />;
      case 'job': return <Briefcase size={18} color="var(--color-success-dark)" />;
      case 'company': return <Building2 size={18} color="var(--color-warning-dark)" />;
      default: return <Info size={18} color="var(--accent-red)" />;
    }
  };

  return (
    <div className="student-notifications-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Notification Center</h1>
          <p>Important placement alerts, interview schedules, and application updates</p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={markAllAsRead}
          >
            <Check size={16} />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
        <button
          type="button"
          className="btn"
          onClick={() => setFilter('all')}
          style={{
            backgroundColor: filter === 'all' ? 'var(--primary-navy)' : '#FFFFFF',
            color: filter === 'all' ? '#FFFFFF' : 'var(--text-secondary)',
            border: '1px solid',
            borderColor: filter === 'all' ? 'var(--primary-navy)' : 'var(--border-color)',
            borderRadius: 'var(--radius-full)',
            padding: '0.45rem 1.25rem',
            fontSize: '0.85rem'
          }}
        >
          All Notifications ({notifications.length})
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => setFilter('unread')}
          style={{
            backgroundColor: filter === 'unread' ? 'var(--primary-navy)' : '#FFFFFF',
            color: filter === 'unread' ? '#FFFFFF' : 'var(--text-secondary)',
            border: '1px solid',
            borderColor: filter === 'unread' ? 'var(--primary-navy)' : 'var(--border-color)',
            borderRadius: 'var(--radius-full)',
            padding: '0.45rem 1.25rem',
            fontSize: '0.85rem'
          }}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {filteredNotifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No Notifications Found"
          description={filter === 'unread' ? "You have read all your alerts!" : "No notifications logged."}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              className="card"
              style={{
                padding: '1.25rem 1.5rem',
                backgroundColor: notif.isRead ? '#FFFFFF' : 'var(--primary-blue-subtle)',
                borderColor: notif.isRead ? 'var(--border-color)' : 'var(--primary-blue-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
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
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <h4 style={{ fontSize: '1rem', color: 'var(--primary-navy)' }}>{notif.title}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notif.timestamp}</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {notif.message}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {notif.link && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      markAsRead(notif.id);
                      navigate(notif.link);
                    }}
                  >
                    View
                  </button>
                )}
                {!notif.isRead && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => markAsRead(notif.id)}
                    title="Mark as read"
                    style={{ color: 'var(--primary-blue)' }}
                  >
                    <Check size={16} />
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => clearNotification(notif.id)}
                  title="Remove alert"
                  style={{ color: 'var(--text-muted)' }}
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

export default Notifications;
