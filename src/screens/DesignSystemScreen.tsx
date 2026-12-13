import React, { useState } from 'react';
import { Mail, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CompanyCard } from '../components/ui/CompanyCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { InternshipCard } from '../components/ui/InternshipCard';
import { RadialMatch } from '../components/ui/MatchCharts';
import { TopHeader } from '../components/ui/Navigation';
import { NotificationCard } from '../components/ui/NotificationCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SearchBar } from '../components/ui/SearchBar';
import { InternshipCardSkeleton } from '../components/ui/Skeleton';
import { ArrangementBadge, MatchPill, StatusBadge } from '../components/ui/StatusBadge';
import { InfoTooltip } from '../components/ui/Tooltip';
import { useApp } from '../context/AppContext';

const PALETTE = [
  { name: 'Deep Slate', hex: '#34495E', usage: 'Primary branding, nav, headings' },
  { name: 'Steel Blue', hex: '#607D94', usage: 'Secondary elements & icons' },
  { name: 'Dusty Blue', hex: '#8299AA', usage: 'Secondary actions & inactive' },
  { name: 'Mist Gray', hex: '#DCE3E8', usage: 'Borders, dividers, subtle cards' },
  { name: 'Cloud Gray', hex: '#F3F5F7', usage: 'Main app background' },
  { name: 'Pure White', hex: '#FFFFFF', usage: 'Glass highlights & modals' },
  { name: 'Charcoal', hex: '#27313B', usage: 'Primary text' },
  { name: 'Soft Gray', hex: '#87939E', usage: 'Secondary text' },
];

export const DesignSystemScreen: React.FC = () => {
  const { internships, companies, notifications, goBack, pushToast } = useApp();
  const [sampleSearch, setSampleSearch] = useState('');
  const [sampleInput, setSampleInput] = useState('');

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader
        title="Stormy Morning UI Kit"
        subtitle="70% Glassmorphism · 30% Neumorphism"
        onBack={goBack}
      />

      <div className="scroll-area" style={{ padding: '16px 16px 40px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Surface Language Showcase */}
          <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 className="font-heading" style={{ fontSize: '15px' }}>
                Hybrid Surface System
              </h2>
              <InfoTooltip
                title="70 / 30 Balance"
                content="Cards, sheets, and navigation use frosted glassmorphism (70%) while tactile buttons, search wells, and chips use soft neumorphism (30%)."
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div className="glass-panel" style={{ padding: '12px', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--deep-storm-blue)' }}>
                  Glass Surface (70%)
                </div>
                <div style={{ fontSize: '11px', color: 'var(--soft-gray)', marginTop: '3px' }}>
                  16px backdrop blur · crisp highlight border
                </div>
              </div>
              <div className="neu-raised" style={{ padding: '12px', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--deep-storm-blue)' }}>
                  Neu Raised (30%)
                </div>
                <div style={{ fontSize: '11px', color: 'var(--soft-gray)', marginTop: '3px' }}>
                  Soft embossed tactile controls
                </div>
              </div>
            </div>
          </section>

          {/* Color Palette */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <h2 className="font-heading" style={{ fontSize: '15px', marginBottom: '10px' }}>
              Stormy Morning Palette
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {PALETTE.map((c) => (
                <div
                  key={c.hex}
                  className="neu-inset"
                  style={{
                    padding: '9px',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      backgroundColor: c.hex,
                      border: '1px solid rgba(255,255,255,0.8)',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--charcoal)' }}>
                      {c.name}
                    </div>
                    <div style={{ fontSize: '10.5px', color: 'var(--soft-gray)' }}>{c.hex}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Buttons & Status Badges */}
          <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2 className="font-heading" style={{ fontSize: '15px' }}>
              Tactile Buttons & Badges
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <Button variant="primary" size="sm" leftIcon={<Sparkles size={14} />}>
                Primary
              </Button>
              <Button variant="secondary" size="sm">
                Neumorphic
              </Button>
              <Button variant="outline" size="sm">
                Glass Outline
              </Button>
              <Button variant="ghost" size="sm">
                Ghost
              </Button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <StatusBadge status="Submitted" />
              <StatusBadge status="Under Review" />
              <StatusBadge status="Shortlisted" />
              <StatusBadge status="Interview Scheduled" />
              <StatusBadge status="Accepted" />
              <StatusBadge status="Rejected" />
              <ArrangementBadge arrangement="Hybrid" />
              <MatchPill percentage={90} />
            </div>
          </section>

          {/* Inset Inputs & Search Bar */}
          <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2 className="font-heading" style={{ fontSize: '15px' }}>
              Neumorphic Inset Search & Inputs
            </h2>
            <SearchBar
              value={sampleSearch}
              onChange={setSampleSearch}
              suggestedKeywords={['React', 'Figma', 'Remote']}
            />
            <Input
              label="Student Email"
              placeholder="name@university.edu"
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              leftIcon={<Mail size={15} />}
              error={sampleInput && !sampleInput.includes('@') ? 'Include @ in your email' : undefined}
            />
          </section>

          {/* Progress & Match Ring */}
          <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2 className="font-heading" style={{ fontSize: '15px' }}>
              Progress & Match Indicators
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <RadialMatch percentage={90} size={92} strokeWidth={8} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <ProgressBar label="Profile Completion" value={88} showValue />
                <ProgressBar label="Skills Compatibility" value={85} showValue tone="muted" />
              </div>
            </div>
          </section>

          <InternshipCard
            internship={internships[0]}
            company={companies[internships[0].companyId]}
            matchPercentage={90}
            saved
            onToggleSave={() => pushToast('Preview Card', 'Save toggled in UI kit')}
            onPress={() => {}}
          />
          <CompanyCard company={companies.northstar} />
          <NotificationCard notification={notifications[0]} onPress={() => {}} />
          <InternshipCardSkeleton />
          <EmptyState
            title="Empty State Pattern"
            description="Minimalist Stormy Morning SVG illustration with a clear recovery action."
            actionLabel="Reset Demo"
            onAction={() => pushToast('Reset Triggered')}
          />
        </div>
      </div>
    </div>
  );
};
