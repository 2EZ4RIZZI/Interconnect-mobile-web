import React from 'react';
import { Button } from './Button';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  confirmVariant?: 'primary' | 'danger';
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  onClose,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  confirmVariant = 'primary',
  icon,
  children,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 80,
        backgroundColor: 'rgba(39, 49, 59, 0.4)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '344px',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: 'var(--radius-lg)',
          padding: '22px 20px 18px',
        }}
      >
        {icon && (
          <div
            className="neu-raised"
            style={{
              width: 44,
              height: 44,
              borderRadius: 'var(--radius-md)',
              backgroundColor:
                confirmVariant === 'danger' ? 'var(--status-negative-bg)' : 'var(--neu-surface)',
              color:
                confirmVariant === 'danger' ? 'var(--status-negative-fg)' : 'var(--deep-storm-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '12px',
            }}
          >
            {icon}
          </div>
        )}
        <h3
          id="dialog-title"
          className="font-heading"
          style={{ fontSize: '17px', color: 'var(--charcoal)', marginBottom: '6px' }}
        >
          {title}
        </h3>
        <p style={{ fontSize: '13.5px', color: 'var(--soft-gray)', lineHeight: 1.5, marginBottom: '16px' }}>
          {description}
        </p>

        {children && <div style={{ marginBottom: '16px' }}>{children}</div>}

        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="outline" fullWidth onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={confirmVariant}
            fullWidth
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
