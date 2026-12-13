import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Home,
  MessageCircle,
  RefreshCw,
  Search,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { MainTab, ToastItem } from '../../types';

/* 1. Modern Floating Frosted Glass Bottom Navigation Dock */
interface BottomNavProps {
  activeTab: MainTab;
  unreadCount: number;
  visible?: boolean;
  onSelect: (tab: MainTab) => void;
}

const NAV_ITEMS: {
  id: MainTab;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'applications', label: 'Applied', icon: Briefcase },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'profile', label: 'Profile', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  unreadCount,
  visible = true,
  onSelect,
}) => (
  <div
    style={{
      position: 'absolute',
      bottom: 'calc(10px + var(--safe-bottom))',
      left: '12px',
      right: '12px',
      zIndex: 45,
      pointerEvents: 'none',
      transform: visible ? 'translateY(0)' : 'translateY(112px)',
      opacity: visible ? 1 : 0,
      transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease',
    }}
    aria-hidden={!visible}
  >
    <nav
      aria-label="Main navigation"
      className="glass-panel"
      style={{
        pointerEvents: visible ? 'auto' : 'none',
        height: '62px',
        borderRadius: '22px',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        alignItems: 'center',
        padding: '4px 6px',
        boxShadow: '0 12px 30px rgba(39, 49, 59, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
      }}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={active ? 'page' : undefined}
            aria-label={item.label}
            tabIndex={visible ? 0 : -1}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              minHeight: '48px',
              color: active ? 'var(--deep-storm-blue)' : 'var(--soft-gray)',
              position: 'relative',
              transition: 'color 0.18s ease, transform 0.14s ease',
            }}
          >
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '5px 13px',
                borderRadius: 'var(--radius-full)',
                background: active ? 'var(--neu-surface)' : 'transparent',
                boxShadow: active ? 'var(--neu-raised-sm)' : 'none',
                border: active ? '1px solid rgba(255,255,255,0.9)' : '1px solid transparent',
                transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <Icon size={19} strokeWidth={active ? 2.3 : 1.85} />
              {item.id === 'messages' && unreadCount > 0 && (
                <span
                  aria-label={`${unreadCount} unread messages`}
                  style={{
                    position: 'absolute',
                    top: 1,
                    right: 6,
                    minWidth: 16,
                    height: 16,
                    padding: '0 4px',
                    borderRadius: '999px',
                    backgroundColor: 'var(--deep-storm-blue)',
                    color: 'var(--pure-white)',
                    fontSize: '9.5px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1.5px solid var(--pure-white)',
                    boxShadow: '0 2px 6px rgba(52, 73, 94, 0.25)',
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </div>
            <span
              style={{
                fontSize: '10px',
                fontWeight: active ? 600 : 500,
                letterSpacing: '-0.01em',
              }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  </div>
);

/* 2. Frosted Top Sub-Screen Header */
interface TopHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ title, subtitle, onBack, rightSlot }) => (
  <header
    className="glass-panel"
    style={{
      minHeight: '58px',
      padding: '8px 16px',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      borderBottom: '1px solid var(--glass-border-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '10px',
      flexShrink: 0,
      zIndex: 30,
      boxShadow: '0 4px 16px rgba(52, 73, 94, 0.04)',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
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
          <ArrowLeft size={18} />
        </button>
      )}
      <div style={{ minWidth: 0 }}>
        <h2
          className="font-heading"
          style={{
            fontSize: '16px',
            color: 'var(--charcoal)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>{subtitle}</p>
        )}
      </div>
    </div>
    {rightSlot}
  </header>
);

/* 3. Offline Connectivity Banner */
export const OfflineBanner: React.FC<{ isOffline: boolean; onReconnect?: () => void }> = ({
  isOffline,
  onReconnect,
}) => {
  if (!isOffline) return null;
  return (
    <div
      role="status"
      className="animate-fade"
      style={{
        backgroundColor: 'rgba(52, 73, 94, 0.94)',
        backdropFilter: 'var(--glass-blur)',
        color: 'var(--pure-white)',
        padding: '7px 14px',
        fontSize: '11.5px',
        fontWeight: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        flexShrink: 0,
        zIndex: 35,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
        <WifiOff size={14} />
        <span>Offline Mode · Viewing cached internships & applications</span>
      </div>
      {onReconnect && (
        <button
          type="button"
          onClick={onReconnect}
          style={{
            fontSize: '11px',
            fontWeight: 600,
            padding: '3px 9px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(255,255,255,0.18)',
            border: '1px solid rgba(255,255,255,0.28)',
            color: 'var(--pure-white)',
          }}
        >
          Go Online
        </button>
      )}
    </div>
  );
};

/* 4. Frosted Toast Notification Stack (Floating cleanly above Bottom Nav) */
export const ToastContainer: React.FC<{
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;
  return (
    <div
      aria-live="polite"
      style={{
        position: 'absolute',
        bottom: '84px',
        left: '14px',
        right: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        zIndex: 90,
        pointerEvents: 'none',
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-slide-up"
          style={{
            pointerEvents: 'auto',
            backgroundColor: 'rgba(39, 49, 59, 0.9)',
            backdropFilter: 'var(--glass-blur)',
            WebkitBackdropFilter: 'var(--glass-blur)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: 'var(--pure-white)',
            borderRadius: 'var(--radius-md)',
            padding: '11px 13px',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
          }}
        >
          <span style={{ marginTop: '1px', color: t.tone === 'warning' ? '#D6C4A3' : '#B7D1C2' }}>
            {t.tone === 'warning' ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '13px', fontWeight: 600 }}>{t.title}</div>
            {t.message && (
              <div style={{ fontSize: '11.5px', color: 'var(--mist-gray)', marginTop: '1px' }}>
                {t.message}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss notification"
            style={{ color: 'var(--slate-blue)', padding: '2px' }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

/* 5. Pull-to-Refresh Scroll Container */
export const PullToRefreshArea: React.FC<{
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
}> = ({ onRefresh, children }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const [pullDist, setPullDist] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const handlePointerDown = (y: number) => {
    if (scrollRef.current && scrollRef.current.scrollTop <= 2 && !refreshing) {
      startY.current = y;
    } else {
      startY.current = null;
    }
  };

  const handlePointerMove = (y: number) => {
    if (startY.current === null || refreshing) return;
    const delta = y - startY.current;
    if (delta > 0 && scrollRef.current && scrollRef.current.scrollTop <= 2) {
      setPullDist(Math.min(68, delta * 0.45));
    }
  };

  const handlePointerUp = async () => {
    if (startY.current === null) return;
    startY.current = null;
    if (pullDist >= 44 && !refreshing) {
      setRefreshing(true);
      setPullDist(44);
      await onRefresh();
      setRefreshing(false);
    }
    setPullDist(0);
  };

  return (
    <div
      ref={scrollRef}
      className="scroll-area"
      onTouchStart={(e) => handlePointerDown(e.touches[0].clientY)}
      onTouchMove={(e) => handlePointerMove(e.touches[0].clientY)}
      onTouchEnd={handlePointerUp}
      onMouseDown={(e) => handlePointerDown(e.clientY)}
      onMouseMove={(e) => {
        if (e.buttons === 1) handlePointerMove(e.clientY);
      }}
      onMouseUp={handlePointerUp}
      onMouseLeave={handlePointerUp}
    >
      {(pullDist > 6 || refreshing) && (
        <div
          style={{
            height: `${pullDist}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--deep-storm-blue)',
            overflow: 'hidden',
            transition: refreshing ? 'none' : 'height 0.16s ease',
          }}
        >
          <RefreshCw
            size={15}
            style={{
              animation: refreshing ? 'spinSlow 0.8s linear infinite' : undefined,
              transform: refreshing ? undefined : `rotate(${pullDist * 4}deg)`,
            }}
          />
          <span>
            {refreshing ? 'Refreshing matches...' : pullDist >= 44 ? 'Release to refresh' : 'Pull to refresh'}
          </span>
        </div>
      )}
      {children}
    </div>
  );
};
