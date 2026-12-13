import React from 'react';

export const InternshipCardSkeleton: React.FC = () => (
  <div
    className="card-surface"
    style={{
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}
    aria-hidden="true"
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div className="skeleton-box" style={{ width: 44, height: 44, borderRadius: 12 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '7px' }}>
        <div className="skeleton-box" style={{ width: '42%', height: 11 }} />
        <div className="skeleton-box" style={{ width: '78%', height: 15 }} />
      </div>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div className="skeleton-box" style={{ width: '48%', height: 18, borderRadius: 999 }} />
      <div className="skeleton-box" style={{ width: 74, height: 22, borderRadius: 999 }} />
    </div>
    <div style={{ display: 'flex', gap: '6px' }}>
      <div className="skeleton-box" style={{ width: 64, height: 24 }} />
      <div className="skeleton-box" style={{ width: 76, height: 24 }} />
      <div className="skeleton-box" style={{ width: 58, height: 24 }} />
    </div>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        paddingTop: '10px',
        borderTop: '1px solid var(--mist-gray-50)',
      }}
    >
      <div className="skeleton-box" style={{ width: '40%', height: 12 }} />
      <div className="skeleton-box" style={{ width: '28%', height: 12 }} />
    </div>
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} aria-label="Loading dashboard">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
      {[1, 2, 3, 4].map((k) => (
        <div key={k} className="card-surface" style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="skeleton-box" style={{ width: '50%', height: 11 }} />
          <div className="skeleton-box" style={{ width: '35%', height: 22 }} />
        </div>
      ))}
    </div>
    <div className="card-surface" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div className="skeleton-box" style={{ width: '55%', height: 14 }} />
      <div className="skeleton-box" style={{ width: '100%', height: 8, borderRadius: 999 }} />
    </div>
    <InternshipCardSkeleton />
    <InternshipCardSkeleton />
  </div>
);
