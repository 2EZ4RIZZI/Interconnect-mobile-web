import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronRight,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { ErrorState } from '../components/ui/EmptyState';
import { InternshipCard } from '../components/ui/InternshipCard';
import { PullToRefreshArea } from '../components/ui/Navigation';
import { ProgressBar } from '../components/ui/ProgressBar';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { useApp } from '../context/AppContext';
import { CAREER_TIPS } from '../data/mockData';
import { CareerTip } from '../types';

export const DashboardScreen: React.FC = () => {
  const {
    profile,
    internships,
    companies,
    matchMap,
    savedIds,
    applications,
    unreadCount,
    profileCompletion,
    isLoadingSkeleton,
    hasError,
    setActiveTab,
    openSubView,
    toggleSave,
    refreshData,
    triggerErrorDemo,
  } = useApp();

  const [selectedTip, setSelectedTip] = useState<CareerTip | null>(null);

  const firstName = profile.fullName.split(' ')[0] || 'Student';
  const sortedByMatch = [...internships].sort(
    (a, b) => (matchMap[b.id]?.overall ?? 0) - (matchMap[a.id]?.overall ?? 0)
  );
  const topRecommended = sortedByMatch.slice(0, 2);
  const topMatchRole = topRecommended[0];
  const topMatchScore = matchMap[topMatchRole?.id ?? 'int-1']?.overall ?? 90;

  const interviewCount = applications.filter((a) => a.status === 'Interview Scheduled').length;
  const avgMatch = Math.round(
    topRecommended.reduce((sum, item) => sum + (matchMap[item.id]?.overall ?? 0), 0) /
      Math.max(1, topRecommended.length)
  );

  const appliedIds = new Set(applications.map((a) => a.internshipId));
  const dailyTip = CAREER_TIPS[0];

  return (
    <PullToRefreshArea onRefresh={refreshData}>
      {/* Calm Deep Slate Header with Upper-Right Notification Bell */}
      <div
        style={{
          background: 'linear-gradient(160deg, #34495E 0%, #2C3E50 100%)',
          color: 'var(--pure-white)',
          padding: '18px 16px 20px',
          borderBottomLeftRadius: '26px',
          borderBottomRightRadius: '26px',
          boxShadow: '0 8px 24px rgba(52, 73, 94, 0.14)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              aria-label="Open student profile"
              style={{
                width: 42,
                height: 42,
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                color: 'var(--deep-storm-blue)',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {profile.fullName
                .split(' ')
                .map((p) => p[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </button>
            <div>
              <p style={{ fontSize: '12px', color: 'var(--mist-gray)' }}>Good morning,</p>
              <h1 className="font-brand" style={{ fontSize: '19px', color: 'var(--pure-white)' }}>
                {firstName}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={() => refreshData()}
              aria-label="Refresh dashboard"
              style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(255,255,255,0.12)',
                color: 'var(--pure-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <RefreshCw size={16} />
            </button>
            <button
              type="button"
              onClick={() => openSubView({ type: 'notifications' })}
              aria-label="Notifications"
              style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(255,255,255,0.14)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: 'var(--pure-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span
                  aria-label={`${unreadCount} unread notifications`}
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 7,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid var(--deep-storm-blue)',
                  }}
                />
              )}
            </button>
          </div>
        </div>

        {/* Clean Single Hero Match Card */}
        <button
          type="button"
          onClick={() =>
            openSubView({
              type: 'match-analysis',
              internshipId: topMatchRole?.id ?? 'int-1',
            })
          }
          style={{
            width: '100%',
            textAlign: 'left',
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: 'var(--radius-lg)',
            padding: '13px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                color: 'var(--deep-storm-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '13px',
                flexShrink: 0,
              }}
            >
              {topMatchScore}%
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '13.5px',
                  fontWeight: 600,
                  color: 'var(--pure-white)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {topMatchRole?.title}
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--mist-gray)' }}>
                Top Match · {companies[topMatchRole?.companyId ?? 'veridian']?.name}
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="var(--mist-gray)" style={{ flexShrink: 0 }} />
        </button>
      </div>

      {/* Breathable Main Content */}
      <div className="screen-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {hasError ? (
          <ErrorState
            onRetry={() => {
              triggerErrorDemo(false);
              refreshData();
            }}
          />
        ) : isLoadingSkeleton ? (
          <DashboardSkeleton />
        ) : (
          <>
            {/* Clean 3-Tile Bento Summary */}
            <section aria-label="Overview">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setActiveTab('applications')}
                  className="glass-card card-interactive"
                  style={{ padding: '14px 12px', textAlign: 'left' }}
                >
                  <div className="font-brand" style={{ fontSize: '22px', color: 'var(--deep-storm-blue)' }}>
                    {applications.length}
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--charcoal)', marginTop: '3px' }}>
                    Applied
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('applications')}
                  className="glass-card card-interactive"
                  style={{ padding: '14px 12px', textAlign: 'left' }}
                >
                  <div className="font-brand" style={{ fontSize: '22px', color: 'var(--deep-storm-blue)' }}>
                    {interviewCount}
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--charcoal)', marginTop: '3px' }}>
                    Interviews
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openSubView({
                      type: 'match-analysis',
                      internshipId: topMatchRole?.id ?? 'int-1',
                    })
                  }
                  className="glass-card card-interactive"
                  style={{ padding: '14px 12px', textAlign: 'left' }}
                >
                  <div className="font-brand" style={{ fontSize: '22px', color: 'var(--deep-storm-blue)' }}>
                    {avgMatch}%
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--charcoal)', marginTop: '3px' }}>
                    Top Match
                  </div>
                </button>
              </div>
            </section>

            {/* Compact Profile Readiness Bar */}
            <section className="glass-card" style={{ padding: '14px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="font-heading" style={{ fontSize: '14px', color: 'var(--charcoal)' }}>
                  Profile Readiness · {profileCompletion}%
                </span>
                <button
                  type="button"
                  onClick={() => openSubView({ type: 'self-assessment' })}
                  style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)' }}
                >
                  Self-Assessment →
                </button>
              </div>
              <ProgressBar value={profileCompletion} height={6} />
            </section>

            {/* Clean AI OJT Skill Matcher Entry */}
            <button
              type="button"
              onClick={() => openSubView({ type: 'ai-matcher' })}
              className="glass-card card-interactive"
              style={{
                width: '100%',
                padding: '13px 15px',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
                <div
                  className="neu-raised"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--deep-storm-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Sparkles size={17} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--charcoal)' }}>
                    AI OJT Skill Matcher
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                    Describe your skills to rank matching OJT companies
                  </div>
                </div>
              </div>
              <ChevronRight size={16} color="var(--soft-gray)" style={{ flexShrink: 0 }} />
            </button>

            {/* Recommended Internships (Top 2 for Calm Focus) */}
            <section aria-label="Recommended internships">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                }}
              >
                <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                  Recommended For You
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('search')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    color: 'var(--muted-blue)',
                  }}
                >
                  Search all <ArrowRight size={13} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                {topRecommended.map((item) => (
                  <InternshipCard
                    key={item.id}
                    internship={item}
                    company={companies[item.companyId]}
                    matchPercentage={matchMap[item.id]?.overall ?? 80}
                    saved={savedIds.includes(item.id)}
                    applied={appliedIds.has(item.id)}
                    onToggleSave={() => toggleSave(item.id)}
                    onPress={() => openSubView({ type: 'internship-details', internshipId: item.id })}
                    onPressMatch={() => openSubView({ type: 'match-analysis', internshipId: item.id })}
                  />
                ))}
              </div>
            </section>

            {/* Single Calm Career Tip */}
            <section aria-label="Career tip">
              <button
                type="button"
                onClick={() => setSelectedTip(dailyTip)}
                className="glass-card card-interactive"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  className="neu-raised"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--deep-storm-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <BookOpen size={17} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted-blue)' }}>
                    CAREER TIP · {dailyTip.readTime.toUpperCase()}
                  </div>
                  <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--charcoal)', marginTop: '1px' }}>
                    {dailyTip.title}
                  </div>
                </div>
                <ChevronRight size={16} color="var(--soft-gray)" />
              </button>
            </section>
          </>
        )}
      </div>

      {/* Career Tip Reader Sheet */}
      <BottomSheet
        open={Boolean(selectedTip)}
        onClose={() => setSelectedTip(null)}
        title={selectedTip?.title ?? ''}
        subtitle={selectedTip ? `${selectedTip.tag} · ${selectedTip.readTime}` : undefined}
      >
        {selectedTip && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <p style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.6 }}>
              {selectedTip.summary}
            </p>
            <div className="neu-inset" style={{ borderRadius: 'var(--radius-md)', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--deep-storm-blue)', marginBottom: '8px' }}>
                KEY TAKEAWAYS
              </div>
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {selectedTip.keyTakeaways.map((pt) => (
                  <li key={pt} style={{ fontSize: '13px', color: 'var(--charcoal)', lineHeight: 1.45 }}>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <Button variant="primary" fullWidth onClick={() => setSelectedTip(null)}>
              Got It
            </Button>
          </div>
        )}
      </BottomSheet>
    </PullToRefreshArea>
  );
};
