import React from 'react';
import { BadgeCheck, Building2, MapPin, Users } from 'lucide-react';
import { Company } from '../../types';
import { CompanyLogo } from './InternshipCard';

interface CompanyCardProps {
  company: Company;
  compact?: boolean;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company, compact = false }) => {
  return (
    <div
      className="card-surface"
      style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <CompanyLogo company={company} size={46} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <h4 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
              {company.name}
            </h4>
            {company.verified && (
              <BadgeCheck size={15} color="var(--deep-storm-blue)" aria-label="Verified employer" />
            )}
          </div>
          <p style={{ fontSize: '12.5px', color: 'var(--muted-blue)', fontWeight: 500 }}>
            {company.industry}
          </p>
        </div>
      </div>

      {!compact && (
        <p style={{ fontSize: '13px', color: 'var(--soft-gray)', lineHeight: 1.55 }}>
          {company.overview}
        </p>
      )}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          paddingTop: '10px',
          borderTop: '1px solid var(--mist-gray-50)',
          fontSize: '12px',
          color: 'var(--soft-gray)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <MapPin size={13} color="var(--muted-blue)" />
          {company.headquarters}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <Users size={13} color="var(--muted-blue)" />
          {company.size}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <Building2 size={13} color="var(--muted-blue)" />
          Verified Partner
        </span>
      </div>
    </div>
  );
};
