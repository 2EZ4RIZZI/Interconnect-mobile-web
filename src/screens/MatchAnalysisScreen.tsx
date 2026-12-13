import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Lightbulb,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CompanyLogo } from '../components/ui/InternshipCard';
import { CompatibilityRadar, RadialMatch } from '../components/ui/MatchCharts';
import { TopHeader } from '../components/ui/Navigation';
import { ProgressBar } from '../components/ui/ProgressBar';
import { InfoTooltip } from '../components/ui/Tooltip';
import { useApp } from '../context/AppContext';
import { buildSingleRoleAiSummary } from '../utils/aiMatcher';

export const MatchAnalysisScreen: React.FC<{ internshipId: string }> = ({ internshipId }) => {
  const { internships, companies, matchMap, profile, goBack, openSubView } = useApp();
  const [selectedId, setSelectedId] = useState(internshipId);

  const internship = internships.find((i) => i.id === selectedId) ?? internships[0];
  const company = companies[internship.companyId];
  const breakdown = matchMap[internship.id];

  const radarMetrics = [
    { label: 'Skills', studentScore: breakdown.skillsCompatibility, benchmarkScore: 84 },
    { label: 'Academics', studentScore: breakdown.qualificationAlignment, benchmarkScore: 80 },
    { label: 'Experience', studentScore: breakdown.experienceRelevance, benchmarkScore: 76 },
    { label: 'Soft Skills', studentScore: breakdown.softSkillsFit, benchmarkScore: 82 },
    { label: 'Industry', studentScore: breakdown.industryFit, benchmarkScore: 78 },
  ];

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader
        title="Qualification Match"
        subtitle="Personalized compatibility analysis"
        onBack={goBack}
        rightSlot={
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<SlidersHorizontal size={14} />}
            onClick={() => openSubView({ type: 'self-assessment' })}
          >
            Assess
          </Button>
        }
      />

      <div className="scroll-area" style={{ padding: '14px 16px 34px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {/* Tactile Role Switcher Strip */}
          <div className="hide-scrollbar" style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '2px 2px 4px' }}>
            {internships.map((item) => {
              const active = item.id === internship.id;
              const score = matchMap[item.id]?.overall ?? 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={active ? undefined : 'neu-raised'}
                  style={{
                    padding: '7px 12px',
                    borderRadius: 'var(--radius-full)',
                    border: `1px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.9)'}`,
                    backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                    color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                    boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
                    fontSize: '12px',
                    fontWeight: active ? 600 : 500,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {companies[item.companyId].monogram} · {score}%
                </button>
              );
            })}
          </div>

          {/* Hero Frosted Glass + Neumorphic Ring Match Card */}
          <section
            className="glass-panel animate-slide-up"
            style={{
              borderRadius: 'var(--radius-xl)',
              padding: '20px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted-blue)', letterSpacing: '0.04em' }}>
                COMPATIBILITY SUMMARY
              </span>
              <InfoTooltip
                title="Reading Your Match Score"
                content="85%+ is a strong match. 70–84% is solid with 1–2 learnable gaps. Updating your Self-Assessment recalculates this score live."
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <RadialMatch percentage={breakdown.overall} size={114} strokeWidth={9} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <CompanyLogo company={company} size={22} />
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)' }}>
                    {company.name}
                  </span>
                </div>
                <h1 className="font-brand" style={{ fontSize: '17px', lineHeight: 1.25, color: 'var(--charcoal)' }}>
                  {internship.title}
                </h1>
                <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--deep-storm-blue)', marginTop: '6px' }}>
                  "{breakdown.label}"
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '9px' }}>
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => openSubView({ type: 'internship-details', internshipId: internship.id })}
                rightIcon={<ArrowRight size={14} />}
              >
                View Role & Apply
              </Button>
              <Button
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => openSubView({ type: 'self-assessment' })}
              >
                Refine Skills
              </Button>
            </div>
          </section>

          {/* AI OJT Fit Summary */}
          <section className="glass-card" style={{ padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted-blue)', letterSpacing: '0.04em' }}>
                AI OJT INSIGHT
              </span>
              <button
                type="button"
                onClick={() => openSubView({ type: 'ai-matcher', internshipId: internship.id })}
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--deep-storm-blue)' }}
              >
                Ask AI Matcher →
              </button>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--charcoal)', lineHeight: 1.5 }}>
              {buildSingleRoleAiSummary(internship, company, profile)}
            </p>
          </section>

          {/* Visual Compatibility Radar Chart */}
          <section className="glass-card" style={{ padding: '18px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Sparkles size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                5-Dimension Compatibility
              </h2>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--soft-gray)', marginBottom: '10px' }}>
              Comparing your student profile against {company.name}’s target intern benchmark.
            </p>
            <CompatibilityRadar metrics={radarMetrics} />
          </section>

          {/* Skills & Factor Progress Bars */}
          <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
              Compatibility Breakdown
            </h2>
            <ProgressBar label="Skills Compatibility" value={breakdown.skillsCompatibility} showValue tone="primary" />
            <ProgressBar label="Academic & Qualification Alignment" value={breakdown.qualificationAlignment} showValue tone="primary" />
            <ProgressBar label="Relevant Experience" value={breakdown.experienceRelevance} showValue tone="muted" />
            <ProgressBar label="Soft Skills & Collaboration" value={breakdown.softSkillsFit} showValue tone="muted" />
            <ProgressBar label="Preferred Industry & Arrangement" value={breakdown.industryFit} showValue tone="slate" />
          </section>

          {/* Qualification Comparison */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '12px' }}>
              <UserCheck size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Qualification Comparison
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {breakdown.comparisonItems.map((row) => (
                <div
                  key={row.criterion}
                  className="neu-inset"
                  style={{
                    padding: '12px',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--charcoal)' }}>
                      {row.criterion}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor:
                          row.status === 'met'
                            ? 'var(--status-positive-bg)'
                            : row.status === 'partial'
                            ? 'var(--status-warn-bg)'
                            : 'var(--status-negative-bg)',
                        color:
                          row.status === 'met'
                            ? 'var(--status-positive-fg)'
                            : row.status === 'partial'
                            ? 'var(--status-warn-fg)'
                            : 'var(--status-negative-fg)',
                      }}
                    >
                      {row.status === 'met' ? 'Aligned' : row.status === 'partial' ? 'Partial' : 'Gap'}
                    </span>
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                    <strong>Role asks:</strong> {row.required}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--deep-storm-blue)', marginTop: '2px' }}>
                    <strong>Your profile:</strong> {row.student}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Relevant Experience & Preferred Industry */}
          <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <Building2 size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Experience & Industry Fit
              </h2>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--charcoal)', lineHeight: 1.5 }}>
              <strong>Preferred Industry:</strong> {internship.preferredIndustry}{' '}
              <span style={{ color: 'var(--muted-blue)', fontWeight: 500 }}>
                ({profile.preferredIndustries.includes(internship.preferredIndustry) ? 'Matches your top interests' : 'Adjacent exploration'})
              </span>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--soft-gray)', lineHeight: 1.5 }}>
              Your experience as <strong>{profile.experiences[0]?.role ?? 'Student Builder'}</strong> demonstrates practical delivery aligned with this role’s day-to-day responsibilities.
            </div>
          </section>

          {/* Missing Qualifications */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '10px' }}>
              <AlertCircle size={16} color="var(--muted-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Missing Qualifications
              </h2>
            </div>
            {breakdown.missingQualifications.length === 0 ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--status-positive-bg)',
                  color: 'var(--status-positive-fg)',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={16} />
                You meet all listed required & preferred qualifications!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {breakdown.missingQualifications.map((gap) => (
                  <div
                    key={gap}
                    style={{
                      padding: '9px 12px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--status-warn-bg)',
                      border: '1px solid var(--status-warn-border)',
                      color: 'var(--status-warn-fg)',
                      fontSize: '12.5px',
                      fontWeight: 500,
                    }}
                  >
                    {gap}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Suggested Improvements */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '10px' }}>
              <Lightbulb size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Suggested Improvements
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {breakdown.suggestedImprovements.map((imp) => (
                <div
                  key={imp.id}
                  style={{
                    padding: '12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(243, 245, 247, 0.8)',
                    border: '1px solid var(--glass-border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--charcoal)' }}>
                      {imp.title}
                    </div>
                    <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--deep-storm-blue)', marginTop: '2px' }}>
                      {imp.impact}
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      imp.actionType === 'assessment'
                        ? openSubView({ type: 'self-assessment' })
                        : goBack()
                    }
                  >
                    Act
                  </Button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
