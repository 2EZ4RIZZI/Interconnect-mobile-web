import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  Clock,
  Heart,
  MapPin,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { InternshipCard } from '../components/ui/InternshipCard';
import { VerifiedBadge } from '../components/ui/VerifiedBadge';
import { useApp } from '../context/AppContext';

type ProfileTab = 'posts' | 'opportunities' | 'about';

export const PublicProfileScreen: React.FC<{ profileId: string }> = ({ profileId }) => {
  const {
    tempProfiles,
    internships,
    companies,
    matchMap,
    savedIds,
    applications,
    followingIds,
    likedPostIds,
    goBack,
    toggleFollow,
    toggleLikePost,
    toggleSave,
    openChatWithProfile,
    openSubView,
    pushToast,
  } = useApp();

  const [tab, setTab] = useState<ProfileTab>('posts');

  const person = tempProfiles.find((p) => p.id === profileId) ?? tempProfiles[0];
  const isFollowing = followingIds.includes(person.id);
  const appliedIds = useMemo(() => new Set(applications.map((a) => a.internshipId)), [applications]);

  const relatedInternships = useMemo(
    () =>
      internships.filter(
        (i) => companies[i.companyId]?.name.toLowerCase() === person.organization.toLowerCase()
      ),
    [companies, internships, person.organization]
  );

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <div className="scroll-area" style={{ paddingBottom: '36px' }}>
        {/* Twitter-Style Cover Banner */}
        <div
          style={{
            height: '122px',
            background: person.bannerGradient,
            position: 'relative',
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
          }}
        >
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: 'rgba(39, 49, 59, 0.45)',
              backdropFilter: 'blur(8px)',
              color: 'var(--pure-white)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => pushToast('Profile Link Copied', `interconnect.app/${person.handle.slice(1)}`)}
            aria-label="Share profile"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: 'rgba(39, 49, 59, 0.45)',
              backdropFilter: 'blur(8px)',
              color: 'var(--pure-white)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Share2 size={16} />
          </button>
        </div>

        {/* Profile Identity Section (Overlapping Avatar + Action Row) */}
        <div style={{ padding: '0 16px 14px', backgroundColor: 'rgba(255, 255, 255, 0.72)', backdropFilter: 'blur(16px)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginTop: '-38px',
              marginBottom: '10px',
            }}
          >
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: '50%',
                  background: `linear-gradient(145deg, ${person.tone}, #273849)`,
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
                {person.initials}
              </div>
              {person.online && (
                <span
                  aria-label="Online"
                  style={{
                    position: 'absolute',
                    bottom: 4,
                    right: 4,
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: '#4E7A65',
                    border: '2.5px solid var(--pure-white)',
                  }}
                />
              )}
            </div>

            {/* Right-aligned Twitter Action Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingBottom: '2px' }}>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<MessageCircle size={14} />}
                onClick={() => openChatWithProfile(person.id)}
                style={{ borderRadius: 'var(--radius-full)', minHeight: '36px' }}
              >
                Message
              </Button>
              <Button
                variant={isFollowing ? 'outline' : 'primary'}
                size="sm"
                onClick={() => toggleFollow(person.id)}
                style={{ borderRadius: 'var(--radius-full)', minHeight: '36px', minWidth: '88px' }}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            </div>
          </div>

          {/* Name + Twitter Verified Checkmark + @handle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <h1 className="font-brand" style={{ fontSize: '19px', color: 'var(--charcoal)' }}>
              {person.name}
            </h1>
            {person.verified && <VerifiedBadge size={18} />}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--soft-gray)', marginBottom: '10px' }}>
            {person.handle}
          </div>

          {/* Bio */}
          <p style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.5, marginBottom: '10px' }}>
            {person.bio}
          </p>

          {/* Twitter Metadata Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 14px',
              fontSize: '12px',
              color: 'var(--soft-gray)',
              marginBottom: '11px',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Briefcase size={13} color="var(--muted-blue)" />
              {person.role} · {person.organization}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={13} color="var(--muted-blue)" />
              {person.location}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={13} color="var(--muted-blue)" />
              {person.joined}
            </span>
          </div>

          {/* Following / Followers Counts */}
          <div style={{ display: 'flex', gap: '16px', fontSize: '13px' }}>
            <span>
              <strong style={{ color: 'var(--charcoal)' }}>{person.following}</strong>{' '}
              <span style={{ color: 'var(--soft-gray)' }}>Following</span>
            </span>
            <span>
              <strong style={{ color: 'var(--charcoal)' }}>{person.followers}</strong>{' '}
              <span style={{ color: 'var(--soft-gray)' }}>Followers</span>
            </span>
          </div>
        </div>

        {/* Twitter-Style Underline Segmented Tabs */}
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
            { id: 'posts', label: 'Posts' },
            { id: 'opportunities', label: `Roles (${relatedInternships.length})` },
            { id: 'about', label: 'About' },
          ].map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as ProfileTab)}
                style={{
                  padding: '12px 6px',
                  fontSize: '13px',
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
                      left: '22%',
                      right: '22%',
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

        {/* Tab Body */}
        <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {tab === 'posts' &&
            person.posts.map((post) => {
              const liked = likedPostIds.includes(post.id);
              return (
                <article key={post.id} className="glass-card" style={{ padding: '14px 15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--charcoal)' }}>
                        {person.name}
                      </span>
                      {person.verified && <VerifiedBadge size={14} />}
                      <span style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>
                        {person.handle} · {post.timestamp}
                      </span>
                    </div>
                    {post.tag && (
                      <span
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 600,
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'var(--deep-storm-10)',
                          color: 'var(--deep-storm-blue)',
                        }}
                      >
                        {post.tag}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: '13.5px', color: 'var(--charcoal)', lineHeight: 1.5 }}>
                    {post.text}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '11px' }}>
                    <button
                      type="button"
                      onClick={() => openChatWithProfile(person.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '12px',
                        color: 'var(--muted-blue)',
                      }}
                    >
                      <MessageCircle size={14} />
                      {post.replies}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '12px',
                        fontWeight: liked ? 600 : 400,
                        color: liked ? 'var(--deep-storm-blue)' : 'var(--soft-gray)',
                      }}
                    >
                      <Heart size={14} fill={liked ? 'var(--deep-storm-blue)' : 'none'} />
                      {post.likes + (liked ? 1 : 0)}
                    </button>
                  </div>
                </article>
              );
            })}

          {tab === 'opportunities' &&
            (relatedInternships.length === 0 ? (
              <div className="glass-card" style={{ padding: '20px', textAlign: 'center', fontSize: '13px', color: 'var(--soft-gray)' }}>
                No open postings directly listed under {person.organization} right now—send them a message to inquire!
              </div>
            ) : (
              relatedInternships.map((item) => (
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
              ))
            ))}

          {tab === 'about' && (
            <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                <Clock size={15} color="var(--muted-blue)" />
                <span>{person.responseTime}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                <Briefcase size={15} color="var(--muted-blue)" />
                <span>
                  Verified {person.role} at {person.organization}
                </span>
              </div>
              <Button
                variant="primary"
                fullWidth
                leftIcon={<MessageCircle size={16} />}
                onClick={() => openChatWithProfile(person.id)}
                style={{ marginTop: '6px' }}
              >
                Start Direct Message
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
