import React, { useState } from 'react';
import {
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { CompanyCard } from '../components/ui/CompanyCard';
import { Dialog } from '../components/ui/Dialog';
import { TextArea } from '../components/ui/Input';
import { CompanyLogo } from '../components/ui/InternshipCard';
import { TopHeader } from '../components/ui/Navigation';
import { ArrangementBadge, MatchPill } from '../components/ui/StatusBadge';
import { InfoTooltip } from '../components/ui/Tooltip';
import { useApp } from '../context/AppContext';

export const InternshipDetailsScreen: React.FC<{ internshipId: string }> = ({ internshipId }) => {
  const {
    internships,
    companies,
    matchMap,
    savedIds,
    applications,
    profile,
    isOffline,
    goBack,
    toggleSave,
    openSubView,
    applyToInternship,
  } = useApp();

  const internship = internships.find((i) => i.id === internshipId) ?? internships[0];
  const company = companies[internship.companyId];
  const match = matchMap[internship.id];
  const saved = savedIds.includes(internship.id);
  const existingApp = applications.find((a) => a.internshipId === internship.id);

  const [applySheetOpen, setApplySheetOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [coverNote, setCoverNote] = useState(
    `Hi ${company.name} team, I'm excited to apply for the ${internship.title} role. My background in ${profile.skills
      .slice(0, 3)
      .join(', ')} aligns closely with your team's goals.`
  );
  const [noteError, setNoteError] = useState('');

  const studentSkillSet = new Set(profile.skills.map((s) => s.toLowerCase()));

  const handleOpenConfirm = () => {
    if (coverNote.trim().length < 15) {
      setNoteError('Add a brief introduction (at least 15 characters) for the hiring team.');
      return;
    }
    setNoteError('');
    setConfirmDialogOpen(true);
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader
        title="Internship Details"
        subtitle={company.name}
        onBack={goBack}
        rightSlot={
          <button
            type="button"
            onClick={() => toggleSave(internship.id)}
            aria-label={saved ? 'Remove bookmark' : 'Bookmark internship'}
            className="neu-raised"
            style={{
              width: 38,
              height: 38,
              borderRadius: 'var(--radius-sm)',
              backgroundColor: saved ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
              color: saved ? 'var(--pure-white)' : 'var(--deep-storm-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
          </button>
        }
      />

      <div className="scroll-area" style={{ padding: '16px 16px 104px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Hero Frosted Glass Summary Card */}
          <div className="glass-card" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '13px', marginBottom: '14px' }}>
              <CompanyLogo company={company} size={52} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--muted-blue)' }}>
                  {company.name}
                </div>
                <h1 className="font-brand" style={{ fontSize: '19px', lineHeight: 1.25, color: 'var(--charcoal)', marginTop: '2px' }}>
                  {internship.title}
                </h1>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
              <ArrangementBadge arrangement={internship.arrangement} />
              <MatchPill
                percentage={match.overall}
                onClick={() => openSubView({ type: 'match-analysis', internshipId: internship.id })}
              />
              <span
                style={{
                  padding: '4px 9px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(243, 245, 247, 0.85)',
                  border: '1px solid var(--mist-gray)',
                  fontSize: '11.5px',
                  color: 'var(--soft-gray)',
                }}
              >
                Posted {internship.postedAt}
              </span>
            </div>

            {/* Neumorphic Inset Key Facts Grid */}
            <div
              className="neu-inset"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                padding: '13px',
                borderRadius: 'var(--radius-md)',
                fontSize: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <MapPin size={14} color="var(--muted-blue)" />
                <span>{internship.location}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <DollarSign size={14} color="var(--muted-blue)" />
                <span style={{ fontWeight: 600, color: 'var(--deep-storm-blue)' }}>{internship.stipend}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Clock size={14} color="var(--muted-blue)" />
                <span>{internship.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Calendar size={14} color="var(--muted-blue)" />
                <span>Due {internship.deadline}</span>
              </div>
            </div>
          </div>

          {/* Translucent Qualification Match Banner */}
          <button
            type="button"
            onClick={() => openSubView({ type: 'match-analysis', internshipId: internship.id })}
            className="card-interactive"
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '15px 16px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(145deg, rgba(52, 73, 94, 0.94), rgba(44, 62, 80, 0.94))',
              backdropFilter: 'var(--glass-blur)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'var(--pure-white)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 8px 22px rgba(52, 73, 94, 0.2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Sparkles size={19} color="#DCE3E8" />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>
                  {match.overall}% Qualification Match
                </div>
                <div style={{ fontSize: '12px', color: 'var(--mist-gray)' }}>{match.label}</div>
              </div>
            </div>
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 600,
                padding: '6px 11px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(255,255,255,0.18)',
                border: '1px solid rgba(255,255,255,0.22)',
                whiteSpace: 'nowrap',
              }}
            >
              Inspect Fit →
            </span>
          </button>

          {/* Internship Description */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <h3 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '8px' }}>
              About the Role
            </h3>
            <p style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.6 }}>
              {internship.description}
            </p>
          </section>

          {/* Required & Preferred Skills with Contextual Tooltip */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <h3 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Skills & Qualifications
              </h3>
              <InfoTooltip
                title="Required vs Preferred"
                content="Green pills show skills already in your profile. Preferred skills are bonus strengths—you can still apply even if you're learning them."
              />
            </div>

            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)', marginBottom: '7px' }}>
              REQUIRED SKILLS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '14px' }}>
              {internship.requiredSkills.map((skill) => {
                const has = studentSkillSet.has(skill.toLowerCase());
                return (
                  <span
                    key={skill}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '6px 11px',
                      borderRadius: 'var(--radius-xs)',
                      backgroundColor: has ? 'var(--status-positive-bg)' : 'rgba(243, 245, 247, 0.88)',
                      border: `1px solid ${has ? 'var(--status-positive-border)' : 'var(--mist-gray)'}`,
                      color: has ? 'var(--status-positive-fg)' : 'var(--charcoal)',
                      fontSize: '12px',
                      fontWeight: 500,
                    }}
                  >
                    {has && <Check size={12.5} />}
                    {skill}
                  </span>
                );
              })}
            </div>

            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)', marginBottom: '7px' }}>
              PREFERRED SKILLS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {internship.preferredSkills.map((skill) => {
                const has = studentSkillSet.has(skill.toLowerCase());
                return (
                  <span
                    key={skill}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '5px 10px',
                      borderRadius: 'var(--radius-xs)',
                      backgroundColor: has ? 'var(--deep-storm-10)' : 'rgba(243, 245, 247, 0.72)',
                      border: '1px solid var(--mist-gray-50)',
                      color: has ? 'var(--deep-storm-blue)' : 'var(--soft-gray)',
                      fontSize: '12px',
                      fontWeight: 500,
                    }}
                  >
                    {has && <Check size={12} />}
                    {skill}
                  </span>
                );
              })}
            </div>
          </section>

          {/* Responsibilities */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <h3 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '10px' }}>
              Responsibilities
            </h3>
            <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {internship.responsibilities.map((r) => (
                <li key={r} style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.5 }}>
                  {r}
                </li>
              ))}
            </ul>
          </section>

          {/* Qualifications & Preferred Qualifications */}
          <section className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <h3 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '8px' }}>
                Academic & Role Qualifications
              </h3>
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {internship.qualifications.map((q) => (
                  <li key={q} style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.5 }}>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ borderTop: '1px solid var(--mist-gray-50)', paddingTop: '12px' }}>
              <h4 className="font-heading" style={{ fontSize: '13.5px', color: 'var(--muted-blue)', marginBottom: '7px' }}>
                Preferred Qualifications
              </h4>
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {internship.preferredQualifications.map((pq) => (
                  <li key={pq} style={{ fontSize: '13px', color: 'var(--soft-gray)', lineHeight: 1.5 }}>
                    {pq}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Benefits */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <h3 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '10px' }}>
              Internship Benefits
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {internship.benefits.map((b) => (
                <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--charcoal)' }}>
                  <CheckCircle2 size={15} color="var(--deep-storm-blue)" style={{ flexShrink: 0 }} />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Company Overview */}
          <section>
            <h3 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '8px' }}>
              Company Overview
            </h3>
            <CompanyCard company={company} />
          </section>
        </div>
      </div>

      {/* Floating Frosted Glass Apply Now Bar */}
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
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 10px 28px rgba(39, 49, 59, 0.14)',
          }}
        >
          <Button
            variant="secondary"
            onClick={() => openSubView({ type: 'match-analysis', internshipId: internship.id })}
          >
            {match.overall}% Fit
          </Button>
          {existingApp ? (
            <Button
              variant="outline"
              fullWidth
              onClick={() => openSubView({ type: 'application-timeline', applicationId: existingApp.id })}
            >
              Applied · {existingApp.status}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              leftIcon={<Send size={16} />}
              onClick={() => setApplySheetOpen(true)}
            >
              Apply Now
            </Button>
          )}
        </div>
      </div>

      {/* Quick Apply Bottom Sheet */}
      <BottomSheet
        open={applySheetOpen}
        onClose={() => setApplySheetOpen(false)}
        title={`Apply to ${company.name}`}
        subtitle={`${internship.title} · ${match.overall}% Match`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            className="neu-inset"
            style={{
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <FileText size={18} color="var(--deep-storm-blue)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--charcoal)' }}>
                {profile.resumeName}
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                Attached automatically with your student profile
              </div>
            </div>
          </div>

          <TextArea
            label="Brief Cover Note"
            value={coverNote}
            onChange={(e) => setCoverNote(e.target.value)}
            error={noteError}
            helperText="Highlight 1–2 relevant courses or projects for the hiring team."
          />

          {isOffline && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--status-warn-bg)',
                color: 'var(--status-warn-fg)',
                fontSize: '12px',
              }}
            >
              You are currently offline. Reconnect to submit your application.
            </div>
          )}

          <Button variant="primary" size="lg" fullWidth disabled={isOffline} onClick={handleOpenConfirm}>
            Review & Submit Application
          </Button>
        </div>
      </BottomSheet>

      <Dialog
        open={confirmDialogOpen}
        onClose={() => setConfirmDialogOpen(false)}
        title="Confirm Application Submission"
        description={`Submit your profile (${match.overall}% match), ${profile.resumeName}, and cover note to ${company.name} for ${internship.title}?`}
        confirmLabel="Submit Application"
        icon={<Send size={20} />}
        onConfirm={() => {
          applyToInternship(internship.id, coverNote);
          setApplySheetOpen(false);
        }}
      />
    </div>
  );
};
