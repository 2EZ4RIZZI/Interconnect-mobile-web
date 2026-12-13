import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  CheckCheck,
  Clock,
  Info,
  MessageCircle,
  Search,
  Send,
  X,
} from 'lucide-react';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { TopHeader } from '../components/ui/Navigation';
import { VerifiedBadge } from '../components/ui/VerifiedBadge';
import { useApp } from '../context/AppContext';
import { TempProfile } from '../types';

const ProfileAvatar: React.FC<{
  profile: TempProfile;
  size?: number;
}> = ({ profile, size = 46 }) => (
  <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `linear-gradient(145deg, ${profile.tone}, #273849)`,
        color: 'var(--pure-white)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: Math.round(size * 0.33),
        boxShadow: '0 4px 12px rgba(52, 73, 94, 0.18), inset 0 1px 0 rgba(255,255,255,0.2)',
      }}
    >
      {profile.initials}
    </div>
    {profile.online && (
      <span
        aria-label="Online"
        style={{
          position: 'absolute',
          bottom: 1,
          right: 1,
          width: 11,
          height: 11,
          borderRadius: '50%',
          backgroundColor: '#4E7A65',
          border: '2px solid var(--pure-white)',
        }}
      />
    )}
  </div>
);

export const MessagesScreen: React.FC = () => {
  const {
    tempProfiles,
    threads,
    unreadMessageCount,
    openChatWithProfile,
    openSubView,
  } = useApp();

  const [query, setQuery] = useState('');
  const [inspectProfile, setInspectProfile] = useState<TempProfile | null>(null);

  const profileMap = useMemo(() => {
    const map: Record<string, TempProfile> = {};
    for (const p of tempProfiles) map[p.id] = p;
    return map;
  }, [tempProfiles]);

  const filteredProfiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tempProfiles;
    return tempProfiles.filter((p) =>
      [p.name, p.handle, p.role, p.organization].join(' ').toLowerCase().includes(q)
    );
  }, [query, tempProfiles]);

  const filteredThreads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return threads.filter((t) => {
      const p = profileMap[t.profileId];
      if (!p) return false;
      if (!q) return true;
      const lastText = t.messages[t.messages.length - 1]?.text ?? '';
      return [p.name, p.handle, p.organization, p.role, lastText]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [profileMap, query, threads]);

  return (
    <div className="scroll-area">
      {/* Frosted Sticky Messages Header */}
      <div
        className="glass-panel"
        style={{
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderBottom: '1px solid var(--glass-border-subtle)',
          padding: '16px 16px 14px',
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <div style={{ marginBottom: '11px' }}>
          <h1 className="font-brand" style={{ fontSize: '20px', color: 'var(--charcoal)' }}>
            Messages
          </h1>
          <p style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>
            {unreadMessageCount > 0
              ? `${unreadMessageCount} unread · Verified recruiters & mentors`
              : 'Direct chat with verified recruiters & mentors'}
          </p>
        </div>

        {/* Neumorphic Inset Search */}
        <div
          className="neu-inset"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            minHeight: '42px',
            padding: '0 12px',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <Search size={16} color="var(--soft-gray)" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search verified profiles or chats..."
            aria-label="Search messages and profiles"
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '13.5px',
              color: 'var(--charcoal)',
              minWidth: 0,
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              style={{ color: 'var(--soft-gray)', display: 'flex', padding: '4px' }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="screen-pad" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {/* Verified Temp Profiles Horizontal Strip */}
        <section aria-label="Verified temporary profiles">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h2 className="font-heading" style={{ fontSize: '14.5px', color: 'var(--charcoal)' }}>
              Verified Profiles
            </h2>
            <span style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
              Tap to view or message
            </span>
          </div>

          {filteredProfiles.length === 0 ? null : (
            <div
              className="hide-scrollbar"
              style={{ display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '4px' }}
            >
              {filteredProfiles.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => openSubView({ type: 'public-profile', profileId: person.id })}
                  style={{
                    width: '68px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    flexShrink: 0,
                    textAlign: 'center',
                  }}
                >
                  <ProfileAvatar profile={person} size={52} />
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px', maxWidth: '100%' }}>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 600,
                        color: 'var(--charcoal)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {person.name.startsWith('Dr. ') ? 'Priya' : person.name.split(' ')[0]}
                    </span>
                    {person.verified && <VerifiedBadge size={13} />}
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Direct Message Threads */}
        <section aria-label="Conversations">
          <h2 className="font-heading" style={{ fontSize: '14.5px', color: 'var(--charcoal)', marginBottom: '10px' }}>
            Conversations
          </h2>

          {filteredThreads.length === 0 ? (
            <EmptyState
              kind="inbox"
              title="No Matching Conversations"
              description="Try a different name, @handle, or company—or start a chat with any verified profile above."
              actionLabel="Show All Messages"
              onAction={() => setQuery('')}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {filteredThreads.map((thread) => {
                const person = profileMap[thread.profileId];
                if (!person) return null;
                const lastMsg = thread.messages[thread.messages.length - 1];
                const hasUnread = thread.unreadCount > 0;

                return (
                  <button
                    key={thread.profileId}
                    type="button"
                    onClick={() => openChatWithProfile(person.id)}
                    className="card-interactive"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '13px 14px',
                      borderRadius: 'var(--radius-lg)',
                      background: hasUnread ? 'var(--glass-bg-strong)' : 'var(--glass-bg)',
                      backdropFilter: 'var(--glass-blur)',
                      WebkitBackdropFilter: 'var(--glass-blur)',
                      border: `1px solid ${hasUnread ? 'rgba(255, 255, 255, 0.95)' : 'var(--glass-border)'}`,
                      boxShadow: 'var(--glass-shadow)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <ProfileAvatar profile={person} size={46} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: 0 }}>
                          <span
                            style={{
                              fontSize: '14px',
                              fontWeight: hasUnread ? 700 : 600,
                              color: 'var(--charcoal)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {person.name}
                          </span>
                          {person.verified && <VerifiedBadge size={15} />}
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--soft-gray)', flexShrink: 0 }}>
                          {lastMsg?.timestamp ?? 'New'}
                        </span>
                      </div>

                      <div style={{ fontSize: '11.5px', color: 'var(--muted-blue)', marginBottom: '2px' }}>
                        {person.handle} · {person.organization}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                        <p
                          style={{
                            fontSize: '12.5px',
                            color: hasUnread ? 'var(--charcoal)' : 'var(--soft-gray)',
                            fontWeight: hasUnread ? 500 : 400,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {lastMsg
                            ? `${lastMsg.sender === 'me' ? 'You: ' : ''}${lastMsg.text}`
                            : 'Start a conversation...'}
                        </p>
                        {hasUnread && (
                          <span
                            style={{
                              minWidth: 19,
                              height: 19,
                              padding: '0 6px',
                              borderRadius: '999px',
                              backgroundColor: 'var(--deep-storm-blue)',
                              color: 'var(--pure-white)',
                              fontSize: '10.5px',
                              fontWeight: 600,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {thread.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Verified Temp Profile Card Bottom Sheet */}
      <BottomSheet
        open={Boolean(inspectProfile)}
        onClose={() => setInspectProfile(null)}
        title="Verified Profile"
        subtitle={inspectProfile?.organization}
      >
        {inspectProfile && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <ProfileAvatar profile={inspectProfile} size={58} />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <h3 className="font-brand" style={{ fontSize: '18px', color: 'var(--charcoal)' }}>
                    {inspectProfile.name}
                  </h3>
                  {inspectProfile.verified && <VerifiedBadge size={18} />}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--muted-blue)', fontWeight: 500 }}>
                  {inspectProfile.handle}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--soft-gray)', marginTop: '2px' }}>
                  {inspectProfile.role} · {inspectProfile.organization}
                </div>
              </div>
            </div>

            <div className="neu-inset" style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)' }}>
              <p style={{ fontSize: '13px', color: 'var(--charcoal)', lineHeight: 1.55 }}>
                {inspectProfile.bio}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12px', color: 'var(--soft-gray)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Briefcase size={13.5} color="var(--muted-blue)" />
                {inspectProfile.organization}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={13.5} color="var(--muted-blue)" />
                {inspectProfile.responseTime}
              </span>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              leftIcon={<MessageCircle size={17} />}
              onClick={() => {
                const id = inspectProfile.id;
                setInspectProfile(null);
                openChatWithProfile(id);
              }}
            >
              Send Message to {inspectProfile.name.split(' ')[0]}
            </Button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
};

/* Direct Messaging Thread Sub-Screen */
export const MessageThreadScreen: React.FC<{ profileId: string }> = ({ profileId }) => {
  const { tempProfiles, threads, isOffline, goBack, sendDirectMessage, openSubView } = useApp();
  const [draft, setDraft] = useState('');
  const [profileSheetOpen, setProfileSheetOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const person = tempProfiles.find((p) => p.id === profileId) ?? tempProfiles[0];
  const thread = threads.find((t) => t.profileId === person.id);
  const messages = thread?.messages ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content) return;
    sendDirectMessage(person.id, content);
    if (!textToSend) setDraft('');
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader
        title={person.name}
        subtitle={`${person.handle} · ${person.organization}`}
        onBack={goBack}
        rightSlot={
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {person.verified && <VerifiedBadge size={17} />}
            <button
              type="button"
              onClick={() => openSubView({ type: 'public-profile', profileId: person.id })}
              aria-label="View full profile"
              className="neu-raised"
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--radius-sm)',
                color: 'var(--deep-storm-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Info size={16} />
            </button>
          </div>
        }
      />

      {/* Chat Messages Area */}
      <div className="scroll-area" style={{ padding: '14px 16px 16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Verified Identity Banner */}
          <button
            type="button"
            onClick={() => openSubView({ type: 'public-profile', profileId: person.id })}
            className="glass-card"
            style={{
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '11px',
              textAlign: 'left',
              marginBottom: '6px',
            }}
          >
            <ProfileAvatar profile={person} size={42} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--charcoal)' }}>
                  {person.name}
                </span>
                {person.verified && <VerifiedBadge size={15} />}
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--muted-blue)' }}>
                {person.role} · {person.organization}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--soft-gray)' }}>
                {person.responseTime}
              </div>
            </div>
          </button>

          {messages.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '24px 12px',
                fontSize: '12.5px',
                color: 'var(--soft-gray)',
              }}
            >
              Say hello to <strong>{person.name}</strong> or pick a quick starter below.
            </div>
          ) : (
            messages.map((msg) => {
              const isMe = msg.sender === 'me';
              return (
                <div
                  key={msg.id}
                  className="animate-slide-up"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isMe ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    style={{
                      maxWidth: '82%',
                      padding: '10px 13px',
                      borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      background: isMe
                        ? 'linear-gradient(145deg, #34495E, #2C3E50)'
                        : 'var(--glass-bg-strong)',
                      backdropFilter: isMe ? undefined : 'var(--glass-blur)',
                      border: isMe
                        ? '1px solid rgba(255,255,255,0.14)'
                        : '1px solid var(--glass-border)',
                      color: isMe ? 'var(--pure-white)' : 'var(--charcoal)',
                      boxShadow: isMe
                        ? '0 4px 12px rgba(52, 73, 94, 0.18)'
                        : 'var(--glass-shadow)',
                      fontSize: '13px',
                      lineHeight: 1.48,
                    }}
                  >
                    {msg.text}
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '10.5px',
                      color: 'var(--soft-gray)',
                      marginTop: '3px',
                      padding: '0 4px',
                    }}
                  >
                    <span>{msg.timestamp}</span>
                    {isMe && <CheckCheck size={12} color="var(--muted-blue)" />}
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Quick Replies + Frosted Composer */}
      <div
        className="glass-panel"
        style={{
          borderBottom: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderTop: '1px solid var(--glass-border-subtle)',
          padding: '10px 14px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '9px',
          flexShrink: 0,
        }}
      >
        {/* Beginner-Friendly Quick Replies */}
        <div className="hide-scrollbar" style={{ display: 'flex', gap: '7px', overflowX: 'auto', paddingBottom: '2px' }}>
          {person.quickReplies.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => handleSend(qr)}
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
              {qr}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <div
            className="neu-inset"
            style={{
              flex: 1,
              minHeight: '42px',
              padding: '0 13px',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={isOffline ? 'Reconnect to message...' : `Message ${person.name.split(' ')[0]}...`}
              disabled={isOffline}
              aria-label={`Message ${person.name}`}
              style={{
                width: '100%',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '13.5px',
                color: 'var(--charcoal)',
              }}
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            disabled={isOffline || !draft.trim()}
            aria-label="Send message"
            style={{
              width: 42,
              minHeight: 42,
              padding: 0,
              borderRadius: '50%',
              flexShrink: 0,
            }}
          >
            <Send size={16} />
          </Button>
        </form>
      </div>

      {/* Contact Profile Sheet */}
      <BottomSheet
        open={profileSheetOpen}
        onClose={() => setProfileSheetOpen(false)}
        title="Contact Profile"
        subtitle={person.organization}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '13px' }}>
            <ProfileAvatar profile={person} size={56} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <h3 className="font-brand" style={{ fontSize: '17px', color: 'var(--charcoal)' }}>
                  {person.name}
                </h3>
                {person.verified && <VerifiedBadge size={17} />}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--muted-blue)' }}>{person.handle}</div>
              <div style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>{person.role}</div>
            </div>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--charcoal)', lineHeight: 1.55 }}>{person.bio}</p>
        </div>
      </BottomSheet>
    </div>
  );
};
