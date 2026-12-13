import React from 'react';
import { Bookmark, MapPin } from 'lucide-react';
import { Company, Internship } from '../../types';
import { MatchPill } from './StatusBadge';

interface InternshipCardProps {
  internship: Internship;
  company: Company;
  matchPercentage: number;
  saved: boolean;
  applied?: boolean;
  onToggleSave: (e: React.MouseEvent) => void;
  onPress: () => void;
  onPressMatch?: (e: React.MouseEvent) => void;
  compact?: boolean;
}

export const CompanyLogo: React.FC<{ company: Company; size?: number }> = ({
  company,
  size = 42,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.28),
      background: `linear-gradient(145deg, ${company.accentTone}, #283A4B)`,
      color: 'var(--pure-white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: Math.round(size * 0.34),
      letterSpacing: '0.02em',
      flexShrink: 0,
      boxShadow: '0 3px 8px rgba(52, 73, 94, 0.14)',
    }}
    aria-hidden="true"
  >
    {company.monogram}
  </div>
);

export const InternshipCard: React.FC<InternshipCardProps> = ({
  internship,
  company,
  matchPercentage,
  saved,
  applied,
  onToggleSave,
  onPress,
  onPressMatch,
  compact = false,
}) => {
  return (
    <article
      onClick={onPress}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPress();
        }
      }}
      className="glass-card card-interactive"
      style={{
        padding: compact ? '14px' : '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '11px',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      {/* Row 1: Identity + Quiet Bookmark */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
        <CompanyLogo company={company} size={42} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--muted-blue)' }}>
              {company.name}
            </span>
            {applied && (
              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 600,
                  color: 'var(--status-positive-fg)',
                }}
              >
                · Applied
              </span>
            )}
          </div>
          <h3
            className="font-heading"
            style={{
              fontSize: '15px',
              lineHeight: 1.3,
              color: 'var(--charcoal)',
            }}
          >
            {internship.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(e);
          }}
          aria-label={saved ? `Unsave ${internship.title}` : `Save ${internship.title}`}
          style={{
            width: 34,
            height: 34,
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: saved ? 'var(--deep-storm-blue)' : 'var(--soft-gray)',
            flexShrink: 0,
          }}
        >
          <Bookmark size={18} fill={saved ? 'var(--deep-storm-blue)' : 'none'} />
        </button>
      </div>

      {/* Row 2: Calm Location + Work Style + Match Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '12px',
            color: 'var(--soft-gray)',
          }}
        >
          <MapPin size={13} color="var(--muted-blue)" />
          {internship.location} · {internship.arrangement}
        </span>

        <MatchPill
          percentage={matchPercentage}
          onClick={
            onPressMatch
              ? (e) => {
                  e.stopPropagation();
                  onPressMatch(e);
                }
              : undefined
          }
        />
      </div>

      {/* Row 3: Up to 3 quiet skill tags + Pay/Deadline */}
      {!compact && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            paddingTop: '10px',
            borderTop: '1px solid rgba(220, 227, 232, 0.55)',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {internship.requiredSkills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                style={{
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-xs)',
                  backgroundColor: 'rgba(243, 245, 247, 0.9)',
                  color: 'var(--charcoal)',
                  fontSize: '11px',
                  fontWeight: 500,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
          <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--deep-storm-blue)' }}>
            {internship.stipend} · <span style={{ fontWeight: 400, color: 'var(--soft-gray)' }}>Due {internship.deadline}</span>
          </span>
        </div>
      )}
    </article>
  );
};
