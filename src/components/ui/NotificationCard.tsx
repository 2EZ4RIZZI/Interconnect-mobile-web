import React from 'react';
import { Bell, Briefcase, CalendarClock, Info, Sparkles } from 'lucide-react';
import { AppNotification } from '../../types';

interface NotificationCardProps {
  notification: AppNotification;
  onPress: () => void;
}

const CATEGORY_ICON: Record<AppNotification['category'], React.ReactNode> = {
  Applications: <Briefcase size={17} />,
  Interviews: <CalendarClock size={17} />,
  Recommendations: <Sparkles size={17} />,
  Deadlines: <Bell size={17} />,
  System: <Info size={17} />,
};

export const NotificationCard: React.FC<NotificationCardProps> = ({ notification, onPress }) => {
  const unread = !notification.read;

  return (
    <button
      type="button"
      onClick={onPress}
      className="card-interactive"
      style={{
        width: '100%',
        textAlign: 'left',
        padding: '14px',
        borderRadius: 'var(--radius-lg)',
        background: unread ? 'var(--glass-bg-strong)' : 'rgba(255, 255, 255, 0.5)',
        backdropFilter: 'var(--glass-blur)',
        WebkitBackdropFilter: 'var(--glass-blur)',
        border: `1px solid ${unread ? 'rgba(255, 255, 255, 0.95)' : 'rgba(220, 227, 232, 0.7)'}`,
        boxShadow: unread ? 'var(--glass-shadow)' : 'none',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-sm)',
          background: unread
            ? 'linear-gradient(145deg, #3A5168, #2F4356)'
            : 'var(--neu-surface)',
          color: unread ? 'var(--pure-white)' : 'var(--muted-blue)',
          boxShadow: unread
            ? '0 4px 10px rgba(52, 73, 94, 0.2)'
            : 'var(--neu-raised-sm)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {CATEGORY_ICON[notification.category]}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '3px',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              color: 'var(--muted-blue)',
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
            }}
          >
            {notification.category}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '11px', color: 'var(--soft-gray)' }}>
              {notification.timestamp}
            </span>
            {unread && (
              <span
                aria-label="Unread notification"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: 'var(--deep-storm-blue)',
                  boxShadow: '0 0 0 3px rgba(52, 73, 94, 0.14)',
                }}
              />
            )}
          </div>
        </div>

        <div
          style={{
            fontSize: '13.5px',
            fontWeight: unread ? 600 : 500,
            color: 'var(--charcoal)',
            marginBottom: '3px',
          }}
        >
          {notification.title}
        </div>
        <p style={{ fontSize: '12.5px', color: 'var(--soft-gray)', lineHeight: 1.45 }}>
          {notification.message}
        </p>
      </div>
    </button>
  );
};
