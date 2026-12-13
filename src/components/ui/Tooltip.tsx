import React, { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';

interface InfoTooltipProps {
  title: string;
  content: string;
  align?: 'left' | 'right' | 'center';
  inverse?: boolean;
}

export const InfoTooltip: React.FC<InfoTooltipProps> = ({
  title,
  content,
  align = 'right',
  inverse = false,
}) => {
  const [open, setOpen] = useState(false);

  const posStyle: React.CSSProperties =
    align === 'left'
      ? { left: 0 }
      : align === 'center'
      ? { left: '50%', transform: 'translateX(-50%)' }
      : { right: 0 };

  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-label={`Explain ${title}`}
        aria-expanded={open}
        style={{
          width: 24,
          height: 24,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: inverse ? 'rgba(255,255,255,0.86)' : 'var(--muted-blue)',
          backgroundColor: inverse ? 'rgba(255,255,255,0.14)' : 'var(--neu-surface)',
          boxShadow: inverse ? 'none' : 'var(--neu-raised-sm)',
          transition: 'transform 0.14s ease',
        }}
      >
        <HelpCircle size={13.5} />
      </button>

      {open && (
        <>
          <div
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            style={{ position: 'fixed', inset: 0, zIndex: 70 }}
            aria-hidden="true"
          />
          <div
            role="tooltip"
            onClick={(e) => e.stopPropagation()}
            className="glass-panel animate-fade"
            style={{
              position: 'absolute',
              top: '30px',
              width: '232px',
              padding: '11px 12px',
              borderRadius: 'var(--radius-md)',
              zIndex: 75,
              textAlign: 'left',
              color: 'var(--charcoal)',
              ...posStyle,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--deep-storm-blue)' }}>
                {title}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close tooltip"
                style={{ color: 'var(--soft-gray)', display: 'flex', padding: '2px' }}
              >
                <X size={12} />
              </button>
            </div>
            <p style={{ fontSize: '11.5px', lineHeight: 1.45, color: 'var(--soft-gray)' }}>{content}</p>
          </div>
        </>
      )}
    </span>
  );
};
