import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  helperText,
  error,
  leftIcon,
  rightSlot,
  type = 'text',
  id,
  style,
  ...rest
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const inputId = id || (label ? `field-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: '12.5px',
            fontWeight: 500,
            color: 'var(--charcoal)',
          }}
        >
          {label}
        </label>
      )}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          minHeight: '46px',
          padding: '0 13px',
          backgroundColor: focused ? 'var(--pure-white)' : 'var(--neu-surface)',
          borderRadius: 'var(--radius-md)',
          border: `1.5px solid ${
            error
              ? 'var(--status-negative-fg)'
              : focused
              ? 'var(--deep-storm-blue)'
              : 'rgba(220, 227, 232, 0.78)'
          }`,
          boxShadow: focused
            ? '0 0 0 3px rgba(52, 73, 94, 0.08), inset 0 1px 2px rgba(52, 73, 94, 0.04)'
            : 'var(--neu-inset-sm)',
          transition: 'border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease',
        }}
      >
        {leftIcon && (
          <span style={{ color: focused ? 'var(--deep-storm-blue)' : 'var(--soft-gray)', display: 'flex' }}>
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          type={inputType}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          aria-invalid={Boolean(error)}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontSize: '14px',
            color: 'var(--charcoal)',
            minWidth: 0,
            ...style,
          }}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            style={{
              color: 'var(--soft-gray)',
              display: 'flex',
              padding: '4px',
            }}
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
        {!isPassword && rightSlot}
      </div>
      {error ? (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            color: 'var(--status-negative-fg)',
          }}
        >
          <AlertCircle size={13} />
          <span>{error}</span>
        </div>
      ) : helperText ? (
        <div style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>{helperText}</div>
      ) : null}
    </div>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, error, helperText, id, ...rest }) => {
  const [focused, setFocused] = useState(false);
  const inputId = id || (label ? `field-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--charcoal)' }}>
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        onFocus={(e) => {
          setFocused(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          rest.onBlur?.(e);
        }}
        style={{
          width: '100%',
          minHeight: '94px',
          padding: '11px 13px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: focused ? 'var(--pure-white)' : 'var(--neu-surface)',
          border: `1.5px solid ${
            error ? 'var(--status-negative-fg)' : focused ? 'var(--deep-storm-blue)' : 'rgba(220, 227, 232, 0.78)'
          }`,
          boxShadow: focused ? '0 0 0 3px rgba(52, 73, 94, 0.08)' : 'var(--neu-inset-sm)',
          fontSize: '13.5px',
          lineHeight: 1.5,
          color: 'var(--charcoal)',
          resize: 'vertical',
          outline: 'none',
          transition: 'all 0.16s ease',
        }}
        {...rest}
      />
      {error ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--status-negative-fg)' }}>
          <AlertCircle size={13} />
          <span>{error}</span>
        </div>
      ) : helperText ? (
        <div style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>{helperText}</div>
      ) : null}
    </div>
  );
};
