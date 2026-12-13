import React from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from './Button';

type IllustrationKind = 'search' | 'inbox' | 'welcome' | 'complete' | 'error';

export const StormyIllustration: React.FC<{ kind: IllustrationKind; size?: number }> = ({
  kind,
  size = 128,
}) => {
  if (kind === 'welcome') {
    return (
      <svg width={size * 1.4} height={size} viewBox="0 0 210 150" fill="none" aria-hidden="true">
        <rect x="20" y="22" width="170" height="106" rx="22" fill="#FFFFFF" stroke="#DCE3E8" strokeWidth="2" />
        <circle cx="62" cy="64" r="18" fill="#EDF1F5" stroke="#607D94" strokeWidth="2" />
        <path d="M54 64 L60 70 L71 58" stroke="#34495E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="92" y="52" width="76" height="10" rx="5" fill="#34495E" />
        <rect x="92" y="69" width="54" height="7" rx="3.5" fill="#8299AA" />
        <rect x="38" y="96" width="134" height="16" rx="8" fill="#F3F5F7" />
        <rect x="44" y="100" width="92" height="8" rx="4" fill="#607D94" />
        <circle cx="176" cy="28" r="14" fill="#34495E" />
        <path d="M170 28 H182 M176 22 V34" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'complete') {
    return (
      <svg width={size} height={size} viewBox="0 0 140 140" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r="56" fill="#EDF1F5" />
        <circle cx="70" cy="70" r="40" fill="#FFFFFF" stroke="#DCE3E8" strokeWidth="2" />
        <circle cx="70" cy="70" r="28" fill="#34495E" />
        <path d="M58 70 L66 78 L83 61" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="114" cy="32" r="5" fill="#607D94" />
        <circle cx="28" cy="102" r="4" fill="#8299AA" />
      </svg>
    );
  }

  if (kind === 'error') {
    return (
      <svg width={size} height={size} viewBox="0 0 140 140" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r="54" fill="#F5ECEC" />
        <rect x="40" y="42" width="60" height="56" rx="14" fill="#FFFFFF" stroke="#E0CACA" strokeWidth="2" />
        <path d="M70 57 V73" stroke="#7A4444" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="70" cy="83" r="2.2" fill="#7A4444" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <circle cx="70" cy="70" r="54" fill="#EDF1F5" />
      <rect x="34" y="42" width="72" height="54" rx="12" fill="#FFFFFF" stroke="#DCE3E8" strokeWidth="2" />
      <rect x="46" y="56" width="38" height="7" rx="3.5" fill="#8299AA" />
      <rect x="46" y="69" width="48" height="6" rx="3" fill="#DCE3E8" />
      <rect x="46" y="80" width="28" height="6" rx="3" fill="#DCE3E8" />
      {kind === 'search' && (
        <>
          <circle cx="92" cy="86" r="14" fill="#F3F5F7" stroke="#34495E" strokeWidth="2.5" />
          <path d="M102 96 L112 106" stroke="#34495E" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  kind?: 'search' | 'inbox';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  kind = 'search',
}) => (
  <div
    className="card-surface animate-fade"
    style={{
      padding: '28px 20px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
    }}
  >
    <StormyIllustration kind={kind} size={110} />
    <h4 className="font-heading" style={{ fontSize: '16px', color: 'var(--charcoal)' }}>
      {title}
    </h4>
    <p style={{ fontSize: '13px', color: 'var(--soft-gray)', maxWidth: '270px', lineHeight: 1.5 }}>
      {description}
    </p>
    {actionLabel && onAction && (
      <Button variant="secondary" size="sm" onClick={onAction} style={{ marginTop: '4px' }}>
        {actionLabel}
      </Button>
    )}
  </div>
);

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to Load Latest Updates',
  message = 'We encountered a temporary connection issue while syncing internship listings. Your saved items remain safe.',
  onRetry,
}) => (
  <div
    className="card-surface animate-fade"
    role="alert"
    style={{
      padding: '26px 20px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
      borderColor: 'var(--status-negative-border)',
    }}
  >
    <StormyIllustration kind="error" size={102} />
    <h4 className="font-heading" style={{ fontSize: '16px', color: 'var(--charcoal)' }}>
      {title}
    </h4>
    <p style={{ fontSize: '13px', color: 'var(--soft-gray)', maxWidth: '280px', lineHeight: 1.5 }}>
      {message}
    </p>
    <Button
      variant="primary"
      size="sm"
      leftIcon={<RefreshCw size={14} />}
      onClick={onRetry}
      style={{ marginTop: '6px' }}
    >
      Retry Connection
    </Button>
  </div>
);
