import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'linear-gradient(145deg, #3A5168, #2F4356)',
    color: 'var(--pure-white)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    boxShadow: '0 6px 16px rgba(52, 73, 94, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
  },
  secondary: {
    backgroundColor: 'var(--neu-surface)',
    color: 'var(--deep-storm-blue)',
    border: '1px solid rgba(255, 255, 255, 0.85)',
    boxShadow: 'var(--neu-raised-sm)',
  },
  outline: {
    backgroundColor: 'var(--glass-bg)',
    backdropFilter: 'var(--glass-blur)',
    WebkitBackdropFilter: 'var(--glass-blur)',
    color: 'var(--deep-storm-blue)',
    border: '1px solid var(--glass-border-subtle)',
    boxShadow: 'var(--shadow-xs), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--muted-blue)',
    border: '1px solid transparent',
  },
  danger: {
    backgroundColor: 'var(--status-negative-bg)',
    color: 'var(--status-negative-fg)',
    border: '1px solid var(--status-negative-border)',
    boxShadow: 'var(--shadow-xs)',
  },
};

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { minHeight: '38px', padding: '7px 13px', fontSize: '12.5px', borderRadius: 'var(--radius-sm)' },
  md: { minHeight: '44px', padding: '10px 16px', fontSize: '14px', borderRadius: 'var(--radius-md)' },
  lg: { minHeight: '50px', padding: '12px 20px', fontSize: '14.5px', borderRadius: 'var(--radius-md)' },
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  loading = false,
  disabled,
  children,
  style,
  ...rest
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={!isDisabled && variant === 'secondary' ? 'neu-raised' : undefined}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        fontFamily: 'var(--font-body)',
        fontWeight: 500,
        letterSpacing: '-0.005em',
        transition: 'transform 0.14s ease, opacity 0.16s ease, box-shadow 0.16s ease',
        width: fullWidth ? '100%' : undefined,
        opacity: isDisabled ? 0.56 : 1,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
      {...rest}
    >
      {loading ? (
        <span
          style={{
            width: 15,
            height: 15,
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spinSlow 0.7s linear infinite',
            display: 'inline-block',
          }}
        />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  );
};
