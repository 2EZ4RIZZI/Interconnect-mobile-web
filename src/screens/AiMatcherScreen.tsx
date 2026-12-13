import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Plus,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CompanyLogo } from '../components/ui/InternshipCard';
import { TopHeader } from '../components/ui/Navigation';
import { ProgressBar } from '../components/ui/ProgressBar';
import { InternshipCardSkeleton } from '../components/ui/Skeleton';
import { MatchPill } from '../components/ui/StatusBadge';
import { useApp } from '../context/AppContext';
import { runAiOjtMatcher } from '../utils/aiMatcher';

const STARTER_PROMPTS = [
  'React, TypeScript & Figma · Remote OJT',
  'Python, SQL & Data Visualization',
  'Mobile UI, Accessibility & Hybrid OJT',
];

export const AiMatcherScreen: React.FC<{ focusInternshipId?: string }> = ({
  focusInternshipId,
}) => {
  const {
    profile,
    internships,
    companies,
    updateProfile,
    openSubView,
    goBack,
    pushToast,
  } = useApp();

  const [promptInput, setPromptInput] = useState('');
  const [submittedPrompt, setSubmittedPrompt] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const analysis = useMemo(
    () => runAiOjtMatcher(submittedPrompt, profile, internships, companies, focusInternshipId),
    [companies, focusInternshipId, internships, profile, submittedPrompt]
  );

  const profileSkillSet = useMemo(
    () => new Set(profile.skills.map((s) => s.toLowerCase())),
    [profile.skills]
  );

  const newlyDetectedSkills = useMemo(
    () => analysis.extractedSkills.filter((s) => !profileSkillSet.has(s.toLowerCase())),
    [analysis.extractedSkills, profileSkillSet]
  );

  const handleAnalyze = (customPrompt?: string) => {
    const nextPrompt = (customPrompt ?? promptInput).trim();
    if (customPrompt !== undefined) setPromptInput(customPrompt);
    setAnalyzing(true);
    window.setTimeout(() => {
      setSubmittedPrompt(nextPrompt);
      setAnalyzing(false);
    }, 480);
  };

  const handleSyncSkills = () => {
    if (newlyDetectedSkills.length === 0) return;
    updateProfile({ skills: [...profile.skills, ...newlyDetectedSkills] });
    pushToast(
      'Profile Skills Updated',
      `Added ${newlyDetectedSkills.join(', ')} to your student profile.`,
      'success'
    );
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader
        title="AI OJT Skill Matcher"
        subtitle="Matches student skills to OJT companies"
        onBack={goBack}
      />

      <div className="scroll-area" style={{ padding: '16px 16px 40px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Calm Prompt Card */}
          <section className="glass-panel" style={{ borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '8px' }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 'var(--radius-sm)',
                  background: 'linear-gradient(145deg, #34495E, #2C3E50)',
                  color: 'var(--pure-white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Bot size={18} />
              </div>
              <div>
                <h1 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                  INTERCONNECT AI
                </h1>
                <p style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                  Describe your skills, coursework, or OJT goals
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAnalyze();
              }}
              style={{ display: 'flex', gap: '8px', marginTop: '10px' }}
            >
              <div
                className="neu-inset"
                style={{
                  flex: 1,
                  minHeight: '44px',
                  padding: '0 12px',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="e.g., React, HTML/CSS, Python, remote..."
                  aria-label="Describe your skills for OJT matching"
                  style={{
                    width: '100%',
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontSize: '13px',
                    color: 'var(--charcoal)',
                  }}
                />
              </div>
              <Button type="submit" variant="primary" size="md" leftIcon={<Sparkles size={15} />}>
                Match
              </Button>
            </form>

            {/* Starter Prompt Chips */}
            <div
              className="hide-scrollbar"
              style={{ display: 'flex', gap: '7px', overflowX: 'auto', marginTop: '10px', paddingBottom: '2px' }}
            >
              {STARTER_PROMPTS.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => handleAnalyze(sp)}
                  className="neu-raised"
                  style={{
                    padding: '6px 11px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '11.5px',
                    fontWeight: 500,
                    color: 'var(--deep-storm-blue)',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {sp}
                </button>
              ))}
            </div>
          </section>

          {analyzing ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                className="glass-card"
                style={{
                  padding: '13px 15px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--deep-storm-blue)',
                }}
              >
                <Sparkles size={16} style={{ animation: 'spinSlow 1.4s linear infinite' }} />
                <span>Matching your skills against OJT partner companies...</span>
              </div>
              <InternshipCardSkeleton />
              <InternshipCardSkeleton />
            </div>
          ) : (
            <>
              {/* AI Summary & Detected Skills */}
              <section className="glass-card animate-fade" style={{ padding: '15px 16px' }}>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted-blue)', letterSpacing: '0.04em', marginBottom: '5px' }}>
                  AI MATCH ANALYSIS
                </div>
                <p style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.55 }}>
                  {analysis.summary}
                </p>

                {newlyDetectedSkills.length > 0 && (
                  <div
                    className="neu-inset"
                    style={{
                      marginTop: '12px',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <div style={{ fontSize: '12px', color: 'var(--charcoal)' }}>
                      Detected new skills: <strong>{newlyDetectedSkills.join(', ')}</strong>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<Plus size={13} />}
                      onClick={handleSyncSkills}
                      style={{ minHeight: '32px', fontSize: '11.5px', flexShrink: 0 }}
                    >
                      Save
                    </Button>
                  </div>
                )}
              </section>

              {/* Top Ranked OJT Companies */}
              <section style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                  Top OJT Company Matches
                </h2>

                {analysis.matches.slice(0, 4).map((item, idx) => (
                  <div
                    key={item.internship.id}
                    className="glass-card animate-slide-up"
                    style={{
                      padding: '15px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '11px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '11px' }}>
                      <CompanyLogo company={item.company} size={42} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)' }}>
                            #{idx + 1} · {item.company.name}
                          </span>
                          <MatchPill percentage={item.score} />
                        </div>
                        <h3 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginTop: '2px' }}>
                          {item.internship.title}
                        </h3>
                      </div>
                    </div>

                    <ProgressBar value={item.score} height={6} />

                    <p style={{ fontSize: '12.5px', color: 'var(--charcoal)', lineHeight: 1.48 }}>
                      {item.rationale}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {item.matchedSkills.slice(0, 3).map((sk) => (
                        <span
                          key={sk}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '3px 8px',
                            borderRadius: 'var(--radius-xs)',
                            backgroundColor: 'var(--status-positive-bg)',
                            color: 'var(--status-positive-fg)',
                            fontSize: '11px',
                            fontWeight: 500,
                          }}
                        >
                          <Check size={11} />
                          {sk}
                        </span>
                      ))}
                      {item.missingSkills.slice(0, 1).map((gap) => (
                        <span
                          key={gap}
                          style={{
                            padding: '3px 8px',
                            borderRadius: 'var(--radius-xs)',
                            backgroundColor: 'var(--status-warn-bg)',
                            color: 'var(--status-warn-fg)',
                            fontSize: '11px',
                            fontWeight: 500,
                          }}
                        >
                          Learn: {gap}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: '8px', paddingTop: '4px' }}>
                      <Button
                        variant="secondary"
                        size="sm"
                        fullWidth
                        onClick={() =>
                          openSubView({ type: 'match-analysis', internshipId: item.internship.id })
                        }
                      >
                        Inspect Fit
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        rightIcon={<ArrowRight size={13} />}
                        onClick={() =>
                          openSubView({
                            type: 'internship-details',
                            internshipId: item.internship.id,
                          })
                        }
                      >
                        View OJT
                      </Button>
                    </div>
                  </div>
                ))}
              </section>

              {/* Actionable Prep Plan */}
              <section className="glass-card" style={{ padding: '15px 16px' }}>
                <h2 className="font-heading" style={{ fontSize: '14.5px', color: 'var(--charcoal)', marginBottom: '10px' }}>
                  AI Next Steps for Your OJT
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {analysis.prepPlan.map((step) => (
                    <div
                      key={step}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '12.5px',
                        color: 'var(--charcoal)',
                        lineHeight: 1.45,
                      }}
                    >
                      <CheckCircle2 size={15} color="var(--deep-storm-blue)" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
