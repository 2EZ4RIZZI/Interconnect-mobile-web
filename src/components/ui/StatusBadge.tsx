import React from 'react';
import { ApplicationStatus, WorkArrangement } from '../../types';

interface StatusBadgeProps {
  status: ApplicationStatus;
  size?: 'sm' | 'md';
}

const APP_STATUS_STYLES: Record<
  ApplicationStatus,
  { bg: string; fg: string; border: string; dot: string }
> = {
  Submitted: {
    bg: 'rgba(243, 245, 247, 0.88)',
    fg: 'var(--muted-blue)',
    border: 'var(--mist-gray)',
    dot: 'var(--slate-blue)',
  },
  'Under Review': {
    bg: 'var(--status-review-bg)',
    fg: 'var(--deep-storm-blue)',
    border: 'var(--status-review-border)',
    dot: 'var(--muted-blue)',
  },
  Shortlisted: {
    bg: 'rgba(96, 125, 148, 0.14)',
    fg: 'var(--deep-storm-blue)',
    border: 'rgba(96, 125, 148, 0.32)',
    dot: 'var(--deep-storm-blue)',
  },
  'Interview Scheduled': {
    bg: 'var(--deep-storm-blue)',
    fg: 'var(--pure-white)',
    border: 'var(--deep-storm-blue)',
    dot: 'var(--pure-white)',
  },
  Interviewed: {
    bg: 'rgba(96, 125, 148, 0.16)',
    fg: 'var(--deep-storm-blue)',
    border: 'rgba(96, 125, 148, 0.36)',
    dot: 'var(--deep-storm-blue)',
  },
  'OJT Eligible': {
    bg: 'var(--status-positive-bg)',
    fg: 'var(--status-positive-fg)',
    border: 'var(--status-positive-border)',
    dot: 'var(--status-positive-fg)',
  },
  Accepted: {
    bg: 'var(--status-positive-bg)',
    fg: 'var(--status-positive-fg)',
    border: 'var(--status-positive-border)',
    dot: 'var(--status-positive-fg)',
  },
  Rejected: {
    bg: 'var(--status-negative-bg)',
    fg: 'var(--status-negative-fg)',
    border: 'var(--status-negative-border)',
    dot: 'var(--status-negative-fg)',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
  const s = APP_STATUS_STYLES[status];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: size === 'sm' ? '4px 10px' : '5px 12px',
        borderRadius: 'var(--radius-full)',
        backgroundColor: s.bg,
        color: s.fg,
        border: `1px solid ${s.border}`,
        fontSize: size === 'sm' ? '11.5px' : '12.5px',
        fontWeight: 600,
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
        backdropFilter: 'blur(8px)',
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: s.dot,
          flexShrink: 0,
        }}
      />
      {status}
    </span>
  );
};

export const ArrangementBadge: React.FC<{ arrangement: WorkArrangement }> = ({ arrangement }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 9px',
      borderRadius: 'var(--radius-full)',
      backgroundColor: 'var(--neu-surface)',
      border: '1px solid rgba(255, 255, 255, 0.85)',
      boxShadow: 'var(--neu-raised-sm)',
      color: 'var(--muted-blue)',
      fontSize: '11px',
      fontWeight: 500,
    }}
  >
    {arrangement}
  </span>
);

export const MatchPill: React.FC<{ percentage: number; onClick?: (e: React.MouseEvent) => void }> = ({
  percentage,
  onClick,
}) => {
  const strong = percentage >= 82;
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '4px 10px',
        borderRadius: 'var(--radius-full)',
        background: strong
          ? 'linear-gradient(135deg, #34495E, #435D75)'
          : 'rgba(96, 125, 148, 0.14)',
        color: strong ? 'var(--pure-white)' : 'var(--deep-storm-blue)',
        border: strong ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(96,125,148,0.22)',
        boxShadow: strong ? '0 3px 10px rgba(52, 73, 94, 0.2)' : 'none',
        fontSize: '11.5px',
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}
    >
      {percentage}% Match
    </Tag>
  );
};
