import React from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 75,
        backgroundColor: 'rgba(39, 49, 59, 0.36)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'rgba(248, 250, 252, 0.92)',
          borderTopLeftRadius: 'var(--radius-xl)',
          borderTopRightRadius: 'var(--radius-xl)',
          borderTop: '1px solid rgba(255, 255, 255, 0.95)',
          boxShadow: 'var(--shadow-lg)',
          maxHeight: '86%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Drag Handle */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '10px' }}>
          <div
            style={{
              width: 38,
              height: 4,
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--slate-blue)',
              opacity: 0.45,
            }}
          />
        </div>

        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px 14px',
            borderBottom: '1px solid var(--mist-gray-50)',
          }}
        >
          <div>
            <h3 className="font-heading" style={{ fontSize: '16px', color: 'var(--charcoal)' }}>
              {title}
            </h3>
            {subtitle && (
              <p style={{ fontSize: '12px', color: 'var(--soft-gray)', marginTop: '2px' }}>{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sheet"
            className="neu-raised"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              color: 'var(--deep-storm-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={17} />
          </button>
        </div>

        <div className="scroll-area" style={{ padding: '16px 18px 26px' }}>
          {children}
        </div>
      </div>
    </div>
  );
};
