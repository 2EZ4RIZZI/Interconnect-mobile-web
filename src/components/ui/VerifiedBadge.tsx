import React from 'react';

interface VerifiedBadgeProps {
  size?: number;
  label?: string;
}

/**
 * Twitter/X-style scalloped verified checkmark badge harmonized with Stormy Morning.
 */
export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({
  size = 16,
  label = 'Verified profile',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    role="img"
    aria-label={label}
    style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}
  >
    <path
      d="M12 2L14.39 4.42L17.75 4.02L18.67 7.28L21.66 8.85L20.73 12L21.66 15.15L18.67 16.72L17.75 19.98L14.39 19.58L12 22L9.61 19.58L6.25 19.98L5.33 16.72L2.34 15.15L3.27 12L2.34 8.85L5.33 7.28L6.25 4.02L9.61 4.42L12 2Z"
      fill="#34495E"
    />
    <path
      d="M8.75 12.2L10.95 14.35L15.4 9.75"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
