import React, { useState } from 'react';
import { Check, CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { TopHeader } from '../components/ui/Navigation';
import { ProgressBar } from '../components/ui/ProgressBar';
import { InfoTooltip } from '../components/ui/Tooltip';
import { useApp } from '../context/AppContext';

const TECH_SKILLS = [
  'React',
  'TypeScript',
  'Figma',
  'UI/UX Design',
  'Git',
  'Mobile UI',
  'Accessibility',
  'REST APIs',
  'SQL',
  'Python',
  'Data Visualization',
  'Product Strategy',
];

const SOFT_SKILLS = [
  'Communication',
  'Collaboration',
  'User Empathy',
  'Problem Solving',
  'Leadership',
  'Analytical Thinking',
  'Adaptability',
];

const CAREER_INTERESTS = [
  'Frontend Engineering',
  'Product Design',
  'Mobile UX',
  'Design Systems',
  'Data Analytics',
  'Product Management',
  'Full-Stack Web',
];

export const SelfAssessmentScreen: React.FC = () => {
  const { profile, updateProfile, goBack, pushToast } = useApp();

  const [step, setStep] = useState(1);
  const [techRatings, setTechRatings] = useState<Record<string, number>>(profile.technicalRatings);
  const [softSkills, setSoftSkills] = useState<string[]>(profile.softSkills);
  const [gpa, setGpa] = useState(profile.gpa);
  const [yearLevel, setYearLevel] = useState(profile.yearLevel);
  const [interests, setInterests] = useState<string[]>(profile.careerInterests);
  const [strengths, setStrengths] = useState<string[]>(profile.strengths);
  const [improvements, setImprovements] = useState<string[]>(profile.areasForImprovement);
  const [newStrength, setNewStrength] = useState('');
  const [newImprovement, setNewImprovement] = useState('');

  const activeSkills = Object.entries(techRatings)
    .filter(([, rating]) => rating >= 2)
    .map(([skill]) => skill);

  const completionPct = Math.round((step / 3) * 100);

  const toggleSkillRating = (skill: string, rating: number) => {
    setTechRatings((prev) => ({
      ...prev,
      [skill]: prev[skill] === rating ? 0 : rating,
    }));
  };

  const handleSave = () => {
    const updatedSkills = Array.from(new Set([...activeSkills]));
    updateProfile({
      technicalRatings: techRatings,
      skills: updatedSkills.length > 0 ? updatedSkills : profile.skills,
      softSkills,
      gpa,
      yearLevel,
      careerInterests: interests,
      strengths,
      areasForImprovement: improvements,
      selfAssessmentCompleted: true,
    });
    pushToast(
      'Self-Assessment Saved',
      'Your internship match percentages have been recalculated.',
      'success'
    );
    goBack();
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader
        title="Student Self-Assessment"
        subtitle={`Section ${step} of 3 · Live match calibration`}
        onBack={goBack}
        rightSlot={
          <InfoTooltip
            title="Private Calibration"
            content="Your skill ratings refine internship Match % scores privately. Employers only see your confirmed skills, not areas for improvement."
          />
        }
      />

      {/* Frosted Stepper Panel with Neumorphic Tabs */}
      <div
        className="glass-panel"
        style={{
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          padding: '12px 16px',
          borderBottom: '1px solid var(--glass-border-subtle)',
        }}
      >
        <ProgressBar value={completionPct} label="Assessment Progress" showValue />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginTop: '11px' }}>
          {[
            { id: 1, label: 'Technical' },
            { id: 2, label: 'Soft & Edu' },
            { id: 3, label: 'Growth' },
          ].map((tab) => {
            const active = step === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStep(tab.id)}
                className={active ? undefined : 'neu-raised'}
                style={{
                  padding: '8px 6px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '12px',
                  fontWeight: active ? 600 : 500,
                  backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                  color: active ? 'var(--pure-white)' : 'var(--muted-blue)',
                  boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
                }}
              >
                {tab.id}. {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="scroll-area" style={{ padding: '16px 16px 104px' }}>
        {step === 1 && (
          <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="glass-card" style={{ padding: '15px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Sparkles size={16} color="var(--deep-storm-blue)" />
                <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                  Technical Skills & Proficiency
                </h2>
              </div>
              <p style={{ fontSize: '12.5px', color: 'var(--soft-gray)', lineHeight: 1.45 }}>
                Tap 1–5 to rate confidence (1 = Exploring, 5 = Production Ready). Ratings of 2+ activate matching for that skill.
              </p>
            </div>

            {TECH_SKILLS.map((skill) => {
              const level = techRatings[skill] ?? 0;
              return (
                <div
                  key={skill}
                  className="glass-card"
                  style={{
                    padding: '13px 15px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--charcoal)' }}>
                      {skill}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                      {level === 0
                        ? 'Not added'
                        : level <= 2
                        ? 'Foundational'
                        : level === 3
                        ? 'Intermediate'
                        : level === 4
                        ? 'Proficient'
                        : 'Advanced'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {[1, 2, 3, 4, 5].map((num) => {
                      const filled = num <= level;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => toggleSkillRating(skill, num)}
                          aria-label={`Rate ${skill} ${num} out of 5`}
                          className={filled ? undefined : 'neu-raised'}
                          style={{
                            width: 31,
                            height: 31,
                            borderRadius: 'var(--radius-xs)',
                            border: `1px solid ${filled ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.88)'}`,
                            backgroundColor: filled ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                            color: filled ? 'var(--pure-white)' : 'var(--soft-gray)',
                            boxShadow: filled ? '0 3px 8px rgba(52, 73, 94, 0.22)' : undefined,
                            fontSize: '12px',
                            fontWeight: 600,
                          }}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <section className="glass-card" style={{ padding: '16px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '6px' }}>
                Soft Skills
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--soft-gray)', marginBottom: '12px' }}>
                Select interpersonal strengths demonstrated in team coursework or campus roles.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                {SOFT_SKILLS.map((s) => {
                  const active = softSkills.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() =>
                        setSoftSkills((prev) =>
                          prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
                        )
                      }
                      className={active ? undefined : 'neu-raised'}
                      style={{
                        padding: '8px 13px',
                        borderRadius: 'var(--radius-full)',
                        border: `1px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.9)'}`,
                        backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                        color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                        boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
                        fontSize: '12.5px',
                        fontWeight: 500,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      {active && <Check size={13} />}
                      {s}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Educational Background & Experience
              </h2>
              <Input label="Current Year Level" value={yearLevel} onChange={(e) => setYearLevel(e.target.value)} />
              <Input label="Cumulative GPA" value={gpa} onChange={(e) => setGpa(e.target.value)} />
              <div
                className="neu-inset"
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '12.5px',
                  color: 'var(--charcoal)',
                }}
              >
                <strong>Recorded Experiences:</strong> {profile.experiences.length} verified campus/fellowship roles ({profile.experiences.map((e) => e.role).join(', ')}).
              </div>
            </section>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <section className="glass-card" style={{ padding: '16px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '10px' }}>
                Career Interests
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                {CAREER_INTERESTS.map((item) => {
                  const active = interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setInterests((prev) =>
                          prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
                        )
                      }
                      className={active ? undefined : 'neu-raised'}
                      style={{
                        padding: '8px 13px',
                        borderRadius: 'var(--radius-full)',
                        border: `1px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.9)'}`,
                        backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                        color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                        boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.2)' : undefined,
                        fontSize: '12.5px',
                        fontWeight: active ? 600 : 500,
                      }}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Strengths */}
            <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Key Strengths
              </h2>
              {strengths.map((str, i) => (
                <div
                  key={i}
                  style={{
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--status-positive-bg)',
                    border: '1px solid var(--status-positive-border)',
                    color: 'var(--status-positive-fg)',
                    fontSize: '12.5px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
                  <span>{str}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: '8px' }}>
                <Input
                  placeholder="Add a personal strength..."
                  value={newStrength}
                  onChange={(e) => setNewStrength(e.target.value)}
                />
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (newStrength.trim()) {
                      setStrengths((p) => [...p, newStrength.trim()]);
                      setNewStrength('');
                    }
                  }}
                >
                  <Plus size={16} />
                </Button>
              </div>
            </section>

            {/* Areas for Improvement */}
            <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Areas for Improvement
              </h2>
              {improvements.map((imp, i) => (
                <div
                  key={i}
                  className="neu-inset"
                  style={{
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--charcoal)',
                    fontSize: '12.5px',
                  }}
                >
                  {imp}
                </div>
              ))}
              <div style={{ display: 'flex', gap: '8px' }}>
                <Input
                  placeholder="Add a growth goal..."
                  value={newImprovement}
                  onChange={(e) => setNewImprovement(e.target.value)}
                />
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (newImprovement.trim()) {
                      setImprovements((p) => [...p, newImprovement.trim()]);
                      setNewImprovement('');
                    }
                  }}
                >
                  <Plus size={16} />
                </Button>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Floating Frosted Footer Navigation */}
      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '12px',
          right: '12px',
          zIndex: 35,
        }}
      >
        <div
          className="glass-panel"
          style={{
            borderRadius: '20px',
            padding: '10px 12px',
            display: 'flex',
            gap: '10px',
            boxShadow: '0 10px 28px rgba(39, 49, 59, 0.14)',
          }}
        >
          {step > 1 && (
            <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
              Previous
            </Button>
          )}
          {step < 3 ? (
            <Button variant="primary" fullWidth onClick={() => setStep((s) => s + 1)}>
              Next Section
            </Button>
          ) : (
            <Button variant="primary" fullWidth onClick={handleSave}>
              Save & Recalculate Matches
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
