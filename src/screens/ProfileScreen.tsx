import React, { useState } from 'react';
import {
  Briefcase,
  Calendar,
  Check,
  Edit3,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Plus,
  Settings,
  SlidersHorizontal,
  UploadCloud,
  X,
} from 'lucide-react';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { Input, TextArea } from '../components/ui/Input';
import { ProgressBar } from '../components/ui/ProgressBar';
import { VerifiedBadge } from '../components/ui/VerifiedBadge';
import { useApp } from '../context/AppContext';

type StudentProfileTab = 'overview' | 'experience' | 'resume';

export const ProfileScreen: React.FC = () => {
  const { profile, profileCompletion, followingIds, updateProfile, openSubView, pushToast } = useApp();

  const [tab, setTab] = useState<StudentProfileTab>('overview');
  const [editOpen, setEditOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const [fullName, setFullName] = useState(profile.fullName);
  const [university, setUniversity] = useState(profile.university);
  const [course, setCourse] = useState(profile.course);
  const [yearLevel, setYearLevel] = useState(profile.yearLevel);
  const [aboutMe, setAboutMe] = useState(profile.aboutMe);
  const [portfolioUrl, setPortfolioUrl] = useState(profile.portfolioLinks.portfolio ?? '');
  const [githubUrl, setGithubUrl] = useState(profile.portfolioLinks.github ?? '');

  const [expRole, setExpRole] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expDesc, setExpDesc] = useState('');
  const [expError, setExpError] = useState('');

  const initials = profile.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleHandle = `@${profile.fullName.toLowerCase().replace(/\s+/g, '')}_psu`;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) return;
    updateProfile({
      fullName: fullName.trim(),
      university: university.trim(),
      course: course.trim(),
      yearLevel: yearLevel.trim(),
      aboutMe: aboutMe.trim(),
      portfolioLinks: {
        ...profile.portfolioLinks,
        portfolio: portfolioUrl.trim(),
        github: githubUrl.trim(),
      },
    });
    setEditOpen(false);
    pushToast('Profile Updated', 'Your student profile changes are saved.', 'success');
  };

  const handleAddSkill = () => {
    const clean = newSkill.trim();
    if (!clean) return;
    if (profile.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      setNewSkill('');
      return;
    }
    updateProfile({ skills: [...profile.skills, clean] });
    setNewSkill('');
    pushToast('Skill Added', `${clean} added to your match profile.`);
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (expRole.trim().length < 2 || expOrg.trim().length < 2) {
      setExpError('Enter both a role title and organization.');
      return;
    }
    setExpError('');
    updateProfile({
      experiences: [
        {
          id: `exp-${Date.now()}`,
          role: expRole.trim(),
          organization: expOrg.trim(),
          period: expPeriod.trim() || '2026',
          description: expDesc.trim() || 'Contributed to project deliverables and team collaboration.',
        },
        ...profile.experiences,
      ],
    });
    setExpRole('');
    setExpOrg('');
    setExpPeriod('');
    setExpDesc('');
    setExpOpen(false);
    pushToast('Experience Added', 'Your profile & match relevance have been updated.', 'success');
  };

  return (
    <div className="scroll-area">
      {/* Twitter-Style Cover Banner */}
      <div
        style={{
          height: '116px',
          background: 'linear-gradient(135deg, #34495E 0%, #607D94 100%)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}
      >
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: 'rgba(255,255,255,0.88)',
            backgroundColor: 'rgba(39, 49, 59, 0.35)',
            backdropFilter: 'blur(8px)',
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
          }}
        >
          STUDENT PROFILE
        </span>
        <button
          type="button"
          onClick={() => openSubView({ type: 'settings' })}
          aria-label="Settings and support"
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: 'rgba(39, 49, 59, 0.38)',
            backdropFilter: 'blur(8px)',
            color: 'var(--pure-white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Settings size={17} />
        </button>
      </div>

      {/* Twitter-Style Profile Header Block */}
      <div
        style={{
          padding: '0 16px 14px',
          backgroundColor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginTop: '-38px',
            marginBottom: '10px',
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: '50%',
              background: 'linear-gradient(145deg, #34495E, #273849)',
              color: 'var(--pure-white)',
              border: '4px solid var(--pure-white)',
              boxShadow: '0 6px 18px rgba(39, 49, 59, 0.16)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {initials}
          </div>

          <div style={{ display: 'flex', gap: '8px', paddingBottom: '2px' }}>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<SlidersHorizontal size={13} />}
              onClick={() => openSubView({ type: 'self-assessment' })}
              style={{ borderRadius: 'var(--radius-full)', minHeight: '35px' }}
            >
              Assess
            </Button>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Edit3 size={13} />}
              onClick={() => setEditOpen(true)}
              style={{ borderRadius: 'var(--radius-full)', minHeight: '35px' }}
            >
              Edit profile
            </Button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <h1 className="font-brand" style={{ fontSize: '19px', color: 'var(--charcoal)' }}>
            {profile.fullName}
          </h1>
          <VerifiedBadge size={18} label="Verified student profile" />
        </div>
        <div style={{ fontSize: '13px', color: 'var(--soft-gray)', marginBottom: '9px' }}>
          {handleHandle}
        </div>

        <p style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.5, marginBottom: '10px' }}>
          {profile.aboutMe}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px 14px',
            fontSize: '12px',
            color: 'var(--soft-gray)',
            marginBottom: '10px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <GraduationCap size={13} color="var(--muted-blue)" />
            {profile.university}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={13} color="var(--muted-blue)" />
            {profile.location}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={13} color="var(--muted-blue)" />
            Class of {profile.graduationYear.split(' ').pop()}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '16px', fontSize: '13px' }}>
          <span>
            <strong style={{ color: 'var(--charcoal)' }}>{followingIds.length}</strong>{' '}
            <span style={{ color: 'var(--soft-gray)' }}>Following</span>
          </span>
          <span>
            <strong style={{ color: 'var(--charcoal)' }}>{profile.skills.length}</strong>{' '}
            <span style={{ color: 'var(--soft-gray)' }}>Verified Skills</span>
          </span>
          <span>
            <strong style={{ color: 'var(--deep-storm-blue)' }}>{profileCompletion}%</strong>{' '}
            <span style={{ color: 'var(--soft-gray)' }}>Ready</span>
          </span>
        </div>
      </div>

      {/* Twitter-Style Underline Tabs */}
      <div
        className="glass-panel"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          borderLeft: 'none',
          borderRight: 'none',
          borderBottom: '1px solid var(--mist-gray)',
          position: 'sticky',
          top: 0,
          zIndex: 15,
        }}
      >
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'experience', label: `Experience (${profile.experiences.length})` },
          { id: 'resume', label: 'Resume & Links' },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as StudentProfileTab)}
              style={{
                padding: '12px 6px',
                fontSize: '12.5px',
                fontWeight: active ? 600 : 500,
                color: active ? 'var(--deep-storm-blue)' : 'var(--soft-gray)',
                position: 'relative',
              }}
            >
              {t.label}
              {active && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '20%',
                    right: '20%',
                    height: 3,
                    borderRadius: '999px',
                    backgroundColor: 'var(--deep-storm-blue)',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="screen-pad" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {tab === 'overview' && (
          <>
            <section className="glass-card" style={{ padding: '15px 16px' }}>
              <ProgressBar value={profileCompletion} label="Profile Completion" showValue />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '11px', gap: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>
                  {profile.selfAssessmentCompleted ? 'Self-Assessment complete' : 'Complete Self-Assessment'}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<SlidersHorizontal size={13} />}
                  onClick={() => openSubView({ type: 'self-assessment' })}
                >
                  Self-Assessment
                </Button>
              </div>
            </section>

            <section className="glass-card" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <GraduationCap size={17} color="var(--deep-storm-blue)" />
                <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                  Education
                </h2>
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--charcoal)' }}>
                {profile.university}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--muted-blue)', marginTop: '2px' }}>
                {profile.course}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--soft-gray)', marginTop: '5px' }}>
                {profile.yearLevel} · GPA {profile.gpa} · Expected {profile.graduationYear}
              </div>
            </section>

            <section className="glass-card" style={{ padding: '16px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '10px' }}>
                Skills
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="neu-raised"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 11px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: 'var(--deep-storm-blue)',
                    }}
                  >
                    {skill}
                    <button
                      type="button"
                      aria-label={`Remove ${skill}`}
                      onClick={() =>
                        updateProfile({ skills: profile.skills.filter((s) => s !== skill) })
                      }
                      style={{ color: 'var(--soft-gray)', display: 'flex' }}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Input
                  placeholder="Add skill (e.g., Node.js)"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                />
                <Button variant="secondary" onClick={handleAddSkill} aria-label="Add skill">
                  <Plus size={16} />
                </Button>
              </div>
            </section>
          </>
        )}

        {tab === 'experience' && (
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={16} color="var(--deep-storm-blue)" />
                <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                  Experience
                </h2>
              </div>
              <Button variant="secondary" size="sm" leftIcon={<Plus size={14} />} onClick={() => setExpOpen(true)}>
                Add
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
              {profile.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="neu-inset"
                  style={{
                    padding: '12px',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--charcoal)' }}>
                    {exp.role}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--muted-blue)', fontWeight: 500 }}>
                    {exp.organization} · {exp.period}
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--soft-gray)', marginTop: '5px', lineHeight: 1.45 }}>
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'resume' && (
          <>
            <section className="glass-card" style={{ padding: '16px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '10px' }}>
                Resume / CV
              </h2>
              <div
                className="neu-inset"
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '11px',
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 'var(--radius-xs)',
                    background: 'linear-gradient(145deg, #3A5168, #2F4356)',
                    color: 'var(--pure-white)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <FileText size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--charcoal)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {profile.resumeName}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                    {profile.resumeUpdated} · Verified PDF
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<UploadCloud size={14} />}
                  onClick={() => {
                    updateProfile({ resumeUpdated: 'Updated just now' });
                    pushToast('Resume Synced', `${profile.resumeName} is up to date.`, 'success');
                  }}
                >
                  Replace
                </Button>
              </div>
            </section>

            <section className="glass-card" style={{ padding: '16px' }}>
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '10px' }}>
                Portfolio & Links
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { label: 'Portfolio Website', value: profile.portfolioLinks.portfolio },
                  { label: 'GitHub', value: profile.portfolioLinks.github },
                  { label: 'LinkedIn', value: profile.portfolioLinks.linkedin },
                ]
                  .filter((x) => Boolean(x.value))
                  .map((link) => (
                    <div
                      key={link.label}
                      className="neu-inset"
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '13px',
                      }}
                    >
                      <div>
                        <span style={{ fontSize: '11px', color: 'var(--soft-gray)', display: 'block' }}>
                          {link.label}
                        </span>
                        <span style={{ fontWeight: 500, color: 'var(--deep-storm-blue)' }}>{link.value}</span>
                      </div>
                      <ExternalLink size={15} color="var(--muted-blue)" />
                    </div>
                  ))}
              </div>
            </section>
          </>
        )}
      </div>

      {/* Edit Profile Sheet */}
      <BottomSheet open={editOpen} onClose={() => setEditOpen(false)} title="Edit Student Profile">
        <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <Input label="University" value={university} onChange={(e) => setUniversity(e.target.value)} />
          <Input label="Course / Degree" value={course} onChange={(e) => setCourse(e.target.value)} />
          <Input label="Year Level" value={yearLevel} onChange={(e) => setYearLevel(e.target.value)} />
          <TextArea label="About Me" value={aboutMe} onChange={(e) => setAboutMe(e.target.value)} />
          <Input label="Portfolio URL" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} />
          <Input label="GitHub Handle" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
          <Button type="submit" variant="primary" size="lg" fullWidth leftIcon={<Check size={16} />}>
            Save Changes
          </Button>
        </form>
      </BottomSheet>

      {/* Add Experience Sheet */}
      <BottomSheet open={expOpen} onClose={() => setExpOpen(false)} title="Add Experience">
        <form onSubmit={handleAddExperience} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input label="Role / Title" placeholder="e.g., Teaching Assistant" value={expRole} onChange={(e) => setExpRole(e.target.value)} error={expError} />
          <Input label="Organization / Club" placeholder="e.g., CS Department" value={expOrg} onChange={(e) => setExpOrg(e.target.value)} />
          <Input label="Time Period" placeholder="e.g., Jan 2026 – May 2026" value={expPeriod} onChange={(e) => setExpPeriod(e.target.value)} />
          <TextArea label="Key Contribution" placeholder="Describe what you built or led..." value={expDesc} onChange={(e) => setExpDesc(e.target.value)} />
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Add Experience
          </Button>
        </form>
      </BottomSheet>
    </div>
  );
};
