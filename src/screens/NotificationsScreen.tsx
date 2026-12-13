import React, { useMemo, useState } from 'react';
import { CheckCheck } from 'lucide-react';
import { EmptyState } from '../components/ui/EmptyState';
import { TopHeader } from '../components/ui/Navigation';
import { NotificationCard } from '../components/ui/NotificationCard';
import { useApp } from '../context/AppContext';
import { NotificationCategory } from '../types';

const CATEGORIES: NotificationCategory[] = [
  'All',
  'Applications',
  'Interviews',
  'Recommendations',
  'Deadlines',
];

export const NotificationsScreen: React.FC = () => {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    openSubView,
    goBack,
  } = useApp();
  const [category, setCategory] = useState<NotificationCategory>('All');

  const filtered = useMemo(() => {
    if (category === 'All') return notifications;
    return notifications.filter((n) => n.category === category);
  }, [category, notifications]);

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread updates` : 'All caught up'}
        onBack={goBack}
        rightSlot={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="neu-raised"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '7px 11px',
                borderRadius: 'var(--radius-full)',
                fontSize: '11.5px',
                fontWeight: 600,
                color: 'var(--deep-storm-blue)',
              }}
            >
              <CheckCheck size={13} />
              Read all
            </button>
          ) : undefined
        }
      />

      <div
        className="glass-panel"
        style={{
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderBottom: '1px solid var(--glass-border-subtle)',
          padding: '10px 16px',
        }}
      >
        <div className="hide-scrollbar" style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '2px' }}>
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={active ? undefined : 'neu-raised'}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                  color: active ? 'var(--pure-white)' : 'var(--muted-blue)',
                  border: `1px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.88)'}`,
                  fontSize: '12px',
                  fontWeight: active ? 600 : 500,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="scroll-area" style={{ padding: '14px 16px 32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filtered.length === 0 ? (
            <EmptyState
              kind="inbox"
              title={`No ${category} Notifications`}
              description="When interviews, new match recommendations, or deadline alerts arrive, they will appear here."
              actionLabel="View All Notifications"
              onAction={() => setCategory('All')}
            />
          ) : (
            filtered.map((n) => (
              <NotificationCard
                key={n.id}
                notification={n}
                onPress={() => {
                  markNotificationRead(n.id);
                  if (n.target?.type === 'internship') {
                    openSubView({ type: 'internship-details', internshipId: n.target.id });
                  } else if (n.target?.type === 'application') {
                    openSubView({ type: 'application-timeline', applicationId: n.target.id });
                  } else if (n.target?.type === 'assessment') {
                    openSubView({ type: 'self-assessment' });
                  }
                }}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
