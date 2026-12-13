import React from 'react';

interface ProgressBarProps {
  value: number;
  label?: string;
  showValue?: boolean;
  height?: number;
  tone?: 'primary' | 'muted' | 'slate';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  showValue = false,
  height = 8,
  tone = 'primary',
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const fill =
    tone === 'primary'
      ? 'linear-gradient(90deg, #34495E, #46607A)'
      : tone === 'muted'
      ? 'linear-gradient(90deg, #607D94, #728FA6)'
      : 'var(--slate-blue)';

  return (
    <div style={{ width: '100%' }}>
      {(label || showValue) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px',
            fontSize: '12.5px',
          }}
        >
          {label && <span style={{ fontWeight: 500, color: 'var(--charcoal)' }}>{label}</span>}
          {showValue && (
            <span style={{ fontWeight: 600, color: 'var(--deep-storm-blue)' }}>{clamped}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          width: '100%',
          height,
          backgroundColor: 'var(--neu-surface)',
          boxShadow: 'var(--neu-inset-sm)',
          border: '1px solid rgba(255, 255, 255, 0.7)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${clamped}%`,
            height: '100%',
            background: fill,
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </div>
    </div>
  );
};
