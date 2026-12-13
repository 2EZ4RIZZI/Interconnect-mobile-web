import React, { useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Trash2,
  UserCheck,
  Video,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Dialog } from '../components/ui/Dialog';
import { EmptyState } from '../components/ui/EmptyState';
import { CompanyLogo } from '../components/ui/InternshipCard';
import { TopHeader } from '../components/ui/Navigation';
import { ProgressBar } from '../components/ui/ProgressBar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useApp } from '../context/AppContext';
import { ApplicationStatus } from '../types';

const STATUS_FILTERS: ('All' | ApplicationStatus)[] = [
  'All',
  'Interview Scheduled',
  'Interviewed',
  'OJT Eligible',
  'Under Review',
  'Shortlisted',
  'Submitted',
  'Accepted',
  'Rejected',
];

const STATUS_PROGRESS: Record<ApplicationStatus, number> = {
  Submitted: 20,
  'Under Review': 40,
  Shortlisted: 58,
  'Interview Scheduled': 74,
  Interviewed: 86,
  'OJT Eligible': 100,
  Accepted: 100,
  Rejected: 100,
};

export const ApplicationsScreen: React.FC = () => {
  const {
    applications,
    internships,
    companies,
    profile,
    profileCompletion,
    openSubView,
    setActiveTab,
  } = useApp();
  const [filter, setFilter] = useState<'All' | ApplicationStatus>('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return applications;
    return applications.filter((a) => a.status === filter);
  }, [applications, filter]);

  const upcomingCount = applications.filter((a) => a.status === 'Interview Scheduled').length;
  const interviewedCount = applications.filter((a) => a.status === 'Interviewed').length;
  const ojtEligibleCount = applications.filter(
    (a) => a.status === 'OJT Eligible' || a.status === 'Accepted'
  ).length;

  const studentOjtReady = profile.yearNumber >= 2 && profileCompletion >= 70;

  return (
    <div className="scroll-area">
      <div
        className="glass-panel"
        style={{
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderBottom: '1px solid var(--glass-border-subtle)',
          padding: '16px 16px 12px',
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <div>
            <h1 className="font-brand" style={{ fontSize: '20px', color: 'var(--charcoal)' }}>
              Applications
            </h1>
            <p style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>
              Interviews (where & when) and OJT eligibility
            </p>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '5px 10px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: studentOjtReady ? 'var(--status-positive-bg)' : 'var(--status-warn-bg)',
              border: `1px solid ${
                studentOjtReady ? 'var(--status-positive-border)' : 'var(--status-warn-border)'
              }`,
              color: studentOjtReady ? 'var(--status-positive-fg)' : 'var(--status-warn-fg)',
              fontSize: '11px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <Award size={12.5} />
            {studentOjtReady ? 'OJT Eligible' : 'Complete Profile'}
          </span>
        </div>

        {/* Filter Chips */}
        <div className="hide-scrollbar" style={{ display: 'flex', gap: '7px', overflowX: 'auto', paddingBottom: '2px' }}>
          {STATUS_FILTERS.map((st) => {
            const active = filter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                style={{
                  padding: '6px 11px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.78)',
                  color: active ? 'var(--pure-white)' : 'var(--muted-blue)',
                  border: `1px solid ${active ? 'var(--deep-storm-blue)' : 'var(--mist-gray)'}`,
                  fontSize: '11.5px',
                  fontWeight: active ? 600 : 500,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>

      <div className="screen-pad" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Calm 3-Tile OJT Milestone Quick Filter */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {[
            {
              label: 'Upcoming',
              count: upcomingCount,
              target: 'Interview Scheduled' as ApplicationStatus,
            },
            {
              label: 'Interviewed',
              count: interviewedCount,
              target: 'Interviewed' as ApplicationStatus,
            },
            {
              label: 'OJT Eligible',
              count: ojtEligibleCount,
              target: 'OJT Eligible' as ApplicationStatus,
            },
          ].map((tile) => {
            const active = filter === tile.target;
            return (
              <button
                key={tile.label}
                type="button"
                onClick={() => setFilter(active ? 'All' : tile.target)}
                className="glass-card card-interactive"
                style={{
                  padding: '11px 10px',
                  textAlign: 'left',
                  borderColor: active ? 'var(--deep-storm-blue)' : undefined,
                  backgroundColor: active ? 'rgba(52, 73, 94, 0.08)' : undefined,
                }}
              >
                <div className="font-brand" style={{ fontSize: '19px', color: 'var(--deep-storm-blue)' }}>
                  {tile.count}
                </div>
                <div style={{ fontSize: '11.5px', fontWeight: 500, color: 'var(--charcoal)', marginTop: '2px' }}>
                  {tile.label}
                </div>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            kind="inbox"
            title={`No ${filter === 'All' ? '' : filter} Applications`}
            description="Search matched OJT roles and submit your profile when you're ready."
            actionLabel={filter === 'All' ? 'Search OJT Roles' : 'Show All Applications'}
            onAction={() => (filter === 'All' ? setActiveTab('search') : setFilter('All'))}
          />
        ) : (
          filtered.map((app) => {
            const role = internships.find((i) => i.id === app.internshipId);
            const company = role ? companies[role.companyId] : undefined;
            if (!role || !company) return null;

            return (
              <button
                key={app.id}
                type="button"
                onClick={() => openSubView({ type: 'application-timeline', applicationId: app.id })}
                className="glass-card card-interactive"
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '15px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '11px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <CompanyLogo company={company} size={42} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)' }}>
                      {company.name}
                    </div>
                    <div className="font-heading" style={{ fontSize: '14.5px', color: 'var(--charcoal)', marginTop: '1px' }}>
                      {role.title}
                    </div>
                  </div>
                  <ChevronRight size={17} color="var(--soft-gray)" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <StatusBadge status={app.status} />
                  <span style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                    Updated {app.lastUpdated}
                  </span>
                </div>

                <ProgressBar
                  value={STATUS_PROGRESS[app.status]}
                  height={6}
                  tone={app.status === 'Rejected' ? 'slate' : 'primary'}
                />

                {/* Going to be interviewed OR Already interviewed: clear Where & When */}
                {app.interviewDetails &&
                  (app.status === 'Interview Scheduled' || app.status === 'Interviewed') && (
                    <div
                      className="neu-inset"
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        fontSize: '12px',
                        color: 'var(--deep-storm-blue)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <Calendar size={13.5} style={{ flexShrink: 0 }} />
                        <span>
                          <strong>
                            {app.status === 'Interviewed' ? 'Interviewed:' : 'When:'}
                          </strong>{' '}
                          {app.interviewDetails.date} · {app.interviewDetails.time}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: 'var(--charcoal)' }}>
                        <MapPin size={13.5} color="var(--muted-blue)" style={{ flexShrink: 0 }} />
                        <span>
                          <strong>Where:</strong> {app.interviewDetails.where}
                        </span>
                      </div>
                    </div>
                  )}

                {/* Eligible for OJT: clear OJT site, start date & hours */}
                {app.ojtPlacement && app.status === 'OJT Eligible' && (
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--status-positive-bg)',
                      border: '1px solid var(--status-positive-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      fontSize: '12px',
                      color: 'var(--status-positive-fg)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <CheckCircle2 size={13.5} style={{ flexShrink: 0 }} />
                      <span>
                        <strong>{app.ojtPlacement.startDate}</strong> · {app.ojtPlacement.requiredHours}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <MapPin size={13.5} style={{ flexShrink: 0 }} />
                      <span>
                        <strong>Where:</strong> {app.ojtPlacement.site}
                      </span>
                    </div>
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

export const ApplicationTimelineScreen: React.FC<{ applicationId: string }> = ({ applicationId }) => {
  const { applications, internships, companies, profile, goBack, openSubView, withdrawApplication } =
    useApp();
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  const app = applications.find((a) => a.id === applicationId);
  const role = app ? internships.find((i) => i.id === app.internshipId) : undefined;
  const company = role ? companies[role.companyId] : undefined;

  if (!app || !role || !company) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <TopHeader title="Application Timeline" onBack={goBack} />
        <div style={{ padding: '20px' }}>
          <EmptyState
            kind="inbox"
            title="Application Not Found"
            description="This application may have been withdrawn."
            actionLabel="Go Back"
            onAction={goBack}
          />
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader title="Application Timeline" subtitle={company.name} onBack={goBack} />

      <div className="scroll-area" style={{ padding: '16px 16px 36px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Glass Summary Card */}
          <div className="glass-panel" style={{ borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <CompanyLogo company={company} size={46} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)' }}>
                  {company.name}
                </div>
                <h1 className="font-heading" style={{ fontSize: '16px', color: 'var(--charcoal)' }}>
                  {role.title}
                </h1>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              <StatusBadge status={app.status} size="md" />
              <span style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>
                Applied {app.appliedDate} · {app.matchAtApply}% Match
              </span>
            </div>

            <ProgressBar value={STATUS_PROGRESS[app.status]} label="OJT Stage Progress" showValue />

            <div style={{ display: 'flex', gap: '9px', marginTop: '14px' }}>
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={() => openSubView({ type: 'internship-details', internshipId: role.id })}
              >
                View Posting
              </Button>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => openSubView({ type: 'match-analysis', internshipId: role.id })}
              >
                Match Fit
              </Button>
            </div>
          </div>

          {/* Where & When Interview Callout (Upcoming OR Completed) */}
          {app.interviewDetails && (
            <div
              className="glass-card"
              style={{
                padding: '15px 16px',
                borderColor: app.interviewDetails.completed
                  ? 'var(--glass-border)'
                  : 'rgba(52, 73, 94, 0.35)',
                background: 'rgba(237, 241, 245, 0.85)',
              }}
            >
              <div
                style={{
                  fontSize: '11.5px',
                  fontWeight: 600,
                  color: 'var(--deep-storm-blue)',
                  marginBottom: '8px',
                  letterSpacing: '0.04em',
                }}
              >
                {app.interviewDetails.completed
                  ? 'INTERVIEW COMPLETED'
                  : 'UPCOMING INTERVIEW (WHERE & WHEN)'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '13px', color: 'var(--charcoal)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={14} color="var(--muted-blue)" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>When:</strong> {app.interviewDetails.date} at {app.interviewDetails.time}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} color="var(--muted-blue)" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Where:</strong> {app.interviewDetails.where}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Video size={14} color="var(--muted-blue)" style={{ flexShrink: 0 }} />
                  <span>{app.interviewDetails.format}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={14} color="var(--muted-blue)" style={{ flexShrink: 0 }} />
                  <span>With {app.interviewDetails.interviewer}</span>
                </div>
              </div>
            </div>
          )}

          {/* OJT Eligibility & Deployment Card */}
          {app.ojtPlacement && (
            <div
              className="glass-card"
              style={{
                padding: '15px 16px',
                backgroundColor: 'var(--status-positive-bg)',
                borderColor: 'var(--status-positive-border)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}
              >
                <span
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 600,
                    color: 'var(--status-positive-fg)',
                    letterSpacing: '0.04em',
                  }}
                >
                  ELIGIBLE FOR OJT DEPLOYMENT
                </span>
                <Award size={16} color="var(--status-positive-fg)" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: 'var(--charcoal)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} color="var(--status-positive-fg)" />
                  <span>
                    <strong>Where:</strong> {app.ojtPlacement.site}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={14} color="var(--status-positive-fg)" />
                  <span>
                    <strong>When:</strong> {app.ojtPlacement.startDate} ({app.ojtPlacement.requiredHours})
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <UserCheck size={14} color="var(--status-positive-fg)" />
                  <span>
                    <strong>Supervisor:</strong> {app.ojtPlacement.supervisor}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: '4px',
                    paddingTop: '8px',
                    borderTop: '1px solid var(--status-positive-border)',
                    fontSize: '12px',
                    color: 'var(--status-positive-fg)',
                    fontWeight: 600,
                  }}
                >
                  ✓ {profile.yearLevel} Standing Verified · University OJT Endorsement Ready
                </div>
              </div>
            </div>
          )}

          {/* Vertical Timeline */}
          <section className="glass-card" style={{ padding: '18px 16px' }}>
            <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)', marginBottom: '16px' }}>
              Progress History
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {app.timeline.map((event, index) => {
                const isLast = index === app.timeline.length - 1;
                return (
                  <div key={event.id} style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div
                        className={event.current ? undefined : 'neu-raised'}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          background: event.current
                            ? 'linear-gradient(145deg, #34495E, #2C3E50)'
                            : 'var(--neu-surface)',
                          color: event.current ? 'var(--pure-white)' : 'var(--deep-storm-blue)',
                          boxShadow: event.current
                            ? '0 0 0 4px rgba(52, 73, 94, 0.14)'
                            : undefined,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Check size={13} strokeWidth={2.6} />
                      </div>
                      {!isLast && (
                        <div
                          style={{
                            width: 2,
                            flex: 1,
                            minHeight: '28px',
                            backgroundColor: 'var(--mist-gray)',
                            margin: '5px 0',
                          }}
                        />
                      )}
                    </div>

                    <div style={{ paddingBottom: isLast ? 0 : '18px', flex: 1 }}>
                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: event.current
                            ? 'rgba(255, 255, 255, 0.85)'
                            : 'rgba(243, 245, 247, 0.65)',
                          border: `1px solid ${
                            event.current ? 'rgba(52, 73, 94, 0.22)' : 'rgba(220, 227, 232, 0.65)'
                          }`,
                        }}
                      >
                        <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--charcoal)' }}>
                          {event.title}
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--muted-blue)', marginTop: '1px' }}>
                          {event.date}
                        </div>
                        <p style={{ fontSize: '12.5px', color: 'var(--soft-gray)', marginTop: '4px', lineHeight: 1.45 }}>
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Submitted Note */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <h3 className="font-heading" style={{ fontSize: '14px', color: 'var(--charcoal)', marginBottom: '6px' }}>
              Submitted Cover Note
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--soft-gray)', lineHeight: 1.55 }}>
              {app.coverNote}
            </p>
          </section>

          {app.status !== 'Accepted' &&
            app.status !== 'OJT Eligible' &&
            app.status !== 'Rejected' && (
              <Button
                variant="danger"
                fullWidth
                leftIcon={<Trash2 size={15} />}
                onClick={() => setWithdrawOpen(true)}
              >
                Withdraw Application
              </Button>
            )}
        </div>
      </div>

      <Dialog
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        title="Withdraw Application?"
        description={`Are you sure you want to withdraw your application for ${role.title} at ${company.name}? This action cannot be undone.`}
        confirmLabel="Withdraw"
        confirmVariant="danger"
        icon={<Trash2 size={20} />}
        onConfirm={() => withdrawApplication(app.id)}
      />
    </div>
  );
};
