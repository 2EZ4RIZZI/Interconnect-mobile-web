import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  COMPANIES,
  INITIAL_APPLICATIONS,
  INITIAL_MESSAGE_THREADS,
  INITIAL_NOTIFICATIONS,
  INITIAL_STUDENT_PROFILE,
  INTERNSHIPS,
  RECENT_SEARCHES_DEFAULT,
  TEMP_PROFILES,
  computeMatchBreakdown,
} from '../data/mockData';
import {
  AppNotification,
  ApplicationItem,
  AuthScreen,
  Company,
  Internship,
  MainTab,
  MatchBreakdown,
  MessageThread,
  StudentProfile,
  SubView,
  TempProfile,
  ToastItem,
} from '../types';

interface AppState {
  isAuthenticated: boolean;
  authScreen: AuthScreen;
  activeTab: MainTab;
  subView: SubView;
  subViewHistory: SubView[];
  profile: StudentProfile;
  savedIds: string[];
  applications: ApplicationItem[];
  notifications: AppNotification[];
  recentSearches: string[];
  isOffline: boolean;
  isLoadingSkeleton: boolean;
  hasError: boolean;
  lastSynced: string;
  toasts: ToastItem[];
  notificationPrefs: {
    push: boolean;
    email: boolean;
    deadlines: boolean;
    matches: boolean;
  };
  privacyPrefs: {
    recruiterVisible: boolean;
    showGpa: boolean;
    shareAnalytics: boolean;
  };
}

interface AppContextValue extends AppState {
  internships: Internship[];
  companies: Record<string, Company>;
  tempProfiles: TempProfile[];
  threads: MessageThread[];
  matchMap: Record<string, MatchBreakdown>;
  unreadCount: number;
  unreadMessageCount: number;
  profileCompletion: number;
  followingIds: string[];
  likedPostIds: string[];
  navVisible: boolean;
  setNavVisible: (val: boolean) => void;
  toggleFollow: (profileId: string) => void;
  toggleLikePost: (postId: string) => void;
  setAuthScreen: (screen: AuthScreen) => void;
  loginUser: (email?: string) => void;
  registerUser: (data: Partial<StudentProfile>) => void;
  completeOnboarding: () => void;
  logoutUser: () => void;
  setActiveTab: (tab: MainTab) => void;
  openSubView: (view: SubView) => void;
  goBack: () => void;
  toggleSave: (internshipId: string) => void;
  applyToInternship: (internshipId: string, coverNote: string) => void;
  withdrawApplication: (applicationId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  openChatWithProfile: (profileId: string) => void;
  markThreadRead: (profileId: string) => void;
  sendDirectMessage: (profileId: string, text: string) => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  addRecentSearch: (term: string) => void;
  removeRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  toggleOffline: (val?: boolean) => void;
  triggerSkeletonDemo: () => void;
  triggerErrorDemo: (val?: boolean) => void;
  refreshData: () => Promise<void>;
  pushToast: (title: string, message?: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  setNotificationPrefs: React.Dispatch<React.SetStateAction<AppState['notificationPrefs']>>;
  setPrivacyPrefs: React.Dispatch<React.SetStateAction<AppState['privacyPrefs']>>;
}

const AppContext = createContext<AppContextValue | null>(null);

const CACHE_KEY = 'interconnect_stormy_morning_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authScreen, setAuthScreen] = useState<AuthScreen>('splash');
  const [activeTab, setActiveTabState] = useState<MainTab>('home');
  const [subView, setSubView] = useState<SubView>({ type: 'none' });
  const [subViewHistory, setSubViewHistory] = useState<SubView[]>([]);

  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.profile) return parsed.profile;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_STUDENT_PROFILE;
  });

  const [savedIds, setSavedIds] = useState<string[]>(['int-1', 'int-4']);
  const [applications, setApplications] = useState<ApplicationItem[]>(INITIAL_APPLICATIONS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [threads, setThreads] = useState<MessageThread[]>(INITIAL_MESSAGE_THREADS);
  const [followingIds, setFollowingIds] = useState<string[]>(['tp-elena', 'tp-priya']);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(['p-elena-1']);
  const [navVisible, setNavVisible] = useState<boolean>(true);
  const [recentSearches, setRecentSearches] = useState<string[]>(RECENT_SEARCHES_DEFAULT);

  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [isLoadingSkeleton, setIsLoadingSkeleton] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [lastSynced, setLastSynced] = useState<string>('Just now');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const [notificationPrefs, setNotificationPrefs] = useState({
    push: true,
    email: true,
    deadlines: true,
    matches: true,
  });

  const [privacyPrefs, setPrivacyPrefs] = useState({
    recruiterVisible: true,
    showGpa: true,
    shareAnalytics: false,
  });

  // Persist cached student data for Offline Mode
  useEffect(() => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ profile, savedIds }));
    } catch {
      // ignore storage quota errors
    }
  }, [profile, savedIds]);

  // Listen to real browser connectivity changes
  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, message?: string, tone: ToastItem['tone'] = 'default') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3400);
    },
    [dismissToast]
  );

  const matchMap = useMemo(() => {
    const map: Record<string, MatchBreakdown> = {};
    for (const item of INTERNSHIPS) {
      map[item.id] = computeMatchBreakdown(item, profile);
    }
    return map;
  }, [profile]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const unreadMessageCount = useMemo(
    () => threads.reduce((sum, t) => sum + t.unreadCount, 0),
    [threads]
  );

  const profileCompletion = useMemo(() => {
    let score = 20; // base account
    if (profile.university && profile.course) score += 15;
    if (profile.aboutMe.trim().length > 20) score += 15;
    if (profile.skills.length >= 4) score += 15;
    if (profile.experiences.length >= 1) score += 15;
    if (profile.resumeName) score += 10;
    if (profile.selfAssessmentCompleted) score += 10;
    return Math.min(100, score);
  }, [profile]);

  const setActiveTab = useCallback((tab: MainTab) => {
    setActiveTabState(tab);
    setSubView({ type: 'none' });
    setSubViewHistory([]);
    setNavVisible(true);
  }, []);

  const openSubView = useCallback(
    (view: SubView) => {
      setSubView((current) => {
        if (current.type !== 'none') {
          setSubViewHistory((h) => [...h, current]);
        }
        return view;
      });
    },
    []
  );

  const goBack = useCallback(() => {
    setSubViewHistory((history) => {
      if (history.length > 0) {
        const previous = history[history.length - 1];
        setSubView(previous);
        return history.slice(0, -1);
      }
      setSubView({ type: 'none' });
      return [];
    });
  }, []);

  const loginUser = useCallback(
    (email?: string) => {
      if (email) {
        setProfile((prev) => ({ ...prev, email }));
      }
      setIsAuthenticated(true);
      setActiveTabState('home');
      setSubView({ type: 'none' });
      pushToast('Welcome back, Maya', 'Your personalized internship matches are ready.', 'success');
    },
    [pushToast]
  );

  const registerUser = useCallback((data: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...data }));
    setAuthScreen('profile-setup');
  }, []);

  const completeOnboarding = useCallback(() => {
    setIsAuthenticated(true);
    setActiveTabState('home');
    setSubView({ type: 'none' });
    pushToast('Profile Activated', 'Your INTERCONNECT dashboard is live.', 'success');
  }, [pushToast]);

  const logoutUser = useCallback(() => {
    setIsAuthenticated(false);
    setAuthScreen('welcome');
    setSubView({ type: 'none' });
    setSubViewHistory([]);
    pushToast('Signed out', 'You have been securely logged out.');
  }, [pushToast]);

  const toggleSave = useCallback(
    (internshipId: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(internshipId);
        const next = exists ? prev.filter((id) => id !== internshipId) : [...prev, internshipId];
        const role = INTERNSHIPS.find((i) => i.id === internshipId);
        pushToast(
          exists ? 'Removed from Saved' : 'Internship Saved',
          role ? `${role.title} ${exists ? 'removed from' : 'added to'} your saved list.` : undefined,
          exists ? 'default' : 'success'
        );
        return next;
      });
    },
    [pushToast]
  );

  const applyToInternship = useCallback(
    (internshipId: string, coverNote: string) => {
      if (isOffline) {
        pushToast(
          'Offline Mode Active',
          'Reconnect to submit new applications. Your draft note is preserved.',
          'warning'
        );
        return;
      }
      const existing = applications.find((a) => a.internshipId === internshipId);
      if (existing) {
        pushToast('Already Applied', 'You already have an active application for this role.', 'warning');
        return;
      }
      const internship = INTERNSHIPS.find((i) => i.id === internshipId);
      const company = internship ? COMPANIES[internship.companyId] : undefined;
      const match = matchMap[internshipId]?.overall ?? 80;
      const newApp: ApplicationItem = {
        id: `app-${Date.now()}`,
        internshipId,
        status: 'Submitted',
        appliedDate: 'Dec 12, 2026',
        lastUpdated: 'Just now',
        matchAtApply: match,
        coverNote:
          coverNote.trim() ||
          `Submitted INTERCONNECT profile and ${profile.resumeName} for ${internship?.title ?? 'this internship'}.`,
        timeline: [
          {
            id: `tl-${Date.now()}`,
            status: 'Submitted',
            title: 'Application Submitted',
            description: `Resume and qualification profile delivered to ${company?.name ?? 'hiring team'}.`,
            date: 'Dec 12, 2026 · Just now',
            completed: true,
            current: true,
          },
        ],
      };
      setApplications((prev) => [newApp, ...prev]);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          category: 'Applications',
          title: `Application Sent · ${company?.name ?? 'Company'}`,
          message: `Your application for ${internship?.title ?? 'Internship'} has been received.`,
          timestamp: 'Just now',
          read: false,
          target: { type: 'application', id: newApp.id },
        },
        ...prev,
      ]);
      pushToast(
        'Application Submitted',
        `Sent to ${company?.name ?? 'employer'} with ${match}% match profile.`,
        'success'
      );
    },
    [applications, isOffline, matchMap, profile.resumeName, pushToast]
  );

  const withdrawApplication = useCallback(
    (applicationId: string) => {
      const target = applications.find((a) => a.id === applicationId);
      const role = target ? INTERNSHIPS.find((i) => i.id === target.internshipId) : undefined;
      setApplications((prev) => prev.filter((a) => a.id !== applicationId));
      setSubView({ type: 'none' });
      pushToast(
        'Application Withdrawn',
        role ? `Withdrew application for ${role.title}.` : undefined,
        'default'
      );
    },
    [applications, pushToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    pushToast('All Caught Up', 'Marked all notifications as read.');
  }, [pushToast]);

  const markThreadRead = useCallback((profileId: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.profileId === profileId ? { ...t, unreadCount: 0 } : t))
    );
  }, []);

  const openChatWithProfile = useCallback(
    (profileId: string) => {
      setThreads((prev) => {
        const exists = prev.some((t) => t.profileId === profileId);
        if (exists) {
          return prev.map((t) => (t.profileId === profileId ? { ...t, unreadCount: 0 } : t));
        }
        return [{ profileId, unreadCount: 0, messages: [] }, ...prev];
      });
      openSubView({ type: 'message-thread', profileId });
    },
    [openSubView]
  );

  const sendDirectMessage = useCallback(
    (profileId: string, text: string) => {
      const clean = text.trim();
      if (!clean) return;
      if (isOffline) {
        pushToast(
          'Offline Mode Active',
          'Reconnect to send direct messages.',
          'warning'
        );
        return;
      }

      const outgoing = {
        id: `msg-${Date.now()}`,
        sender: 'me' as const,
        text: clean,
        timestamp: 'Just now',
      };

      setThreads((prev) => {
        const exists = prev.some((t) => t.profileId === profileId);
        if (!exists) {
          return [{ profileId, unreadCount: 0, messages: [outgoing] }, ...prev];
        }
        return prev.map((t) =>
          t.profileId === profileId
            ? { ...t, unreadCount: 0, messages: [...t.messages, outgoing] }
            : t
        );
      });

      const senderProfile = TEMP_PROFILES.find((p) => p.id === profileId);
      if (senderProfile) {
        window.setTimeout(() => {
          const replyText =
            senderProfile.id === 'tp-elena'
              ? 'Got it, Maya! Looking forward to seeing your walkthrough on Dec 16.'
              : senderProfile.id === 'tp-marcus'
              ? 'Thanks for reaching out! I’ll share calendar options with you shortly.'
              : senderProfile.id === 'tp-priya'
              ? 'Received! I’ll review this and drop notes before your interview.'
              : `Thanks for messaging, Maya! Happy to connect about ${senderProfile.organization}.`;

          setThreads((prev) =>
            prev.map((t) =>
              t.profileId === profileId
                ? {
                    ...t,
                    messages: [
                      ...t.messages,
                      {
                        id: `msg-reply-${Date.now()}`,
                        sender: 'them',
                        text: replyText,
                        timestamp: 'Just now',
                      },
                    ],
                  }
                : t
            )
          );
        }, 850);
      }
    },
    [isOffline, pushToast]
  );

  const toggleLikePost = useCallback((postId: string) => {
    setLikedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  }, []);

  const toggleFollow = useCallback(
    (profileId: string) => {
      setFollowingIds((prev) => {
        const exists = prev.includes(profileId);
        const person = TEMP_PROFILES.find((p) => p.id === profileId);
        pushToast(
          exists ? 'Unfollowed' : 'Following',
          person ? `${exists ? 'Unfollowed' : 'Now following'} ${person.name}` : undefined,
          exists ? 'default' : 'success'
        );
        return exists ? prev.filter((id) => id !== profileId) : [...prev, profileId];
      });
    },
    [pushToast]
  );

  const updateProfile = useCallback((patch: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const addRecentSearch = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  }, []);

  const removeRecentSearch = useCallback((term: string) => {
    setRecentSearches((prev) => prev.filter((t) => t !== term));
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const toggleOffline = useCallback(
    (val?: boolean) => {
      setIsOffline((prev) => {
        const next = typeof val === 'boolean' ? val : !prev;
        pushToast(
          next ? 'Offline Mode Enabled' : 'Back Online',
          next
            ? 'Showing cached internships, matches, and timelines.'
            : 'Live internship sync restored.',
          next ? 'warning' : 'success'
        );
        return next;
      });
    },
    [pushToast]
  );

  const triggerSkeletonDemo = useCallback(() => {
    setHasError(false);
    setIsLoadingSkeleton(true);
    window.setTimeout(() => {
      setIsLoadingSkeleton(false);
    }, 1150);
  }, []);

  const triggerErrorDemo = useCallback((val?: boolean) => {
    setHasError((prev) => (typeof val === 'boolean' ? val : !prev));
  }, []);

  const refreshData = useCallback(async () => {
    if (isOffline) {
      pushToast('Cannot Refresh Offline', 'Viewing cached data from your device.', 'warning');
      return;
    }
    setHasError(false);
    setIsLoadingSkeleton(true);
    await new Promise((r) => window.setTimeout(r, 850));
    setIsLoadingSkeleton(false);
    setLastSynced('Updated just now');
    pushToast('Feed Refreshed', 'Internships and match scores are up to date.', 'success');
  }, [isOffline, pushToast]);

  const value: AppContextValue = {
    isAuthenticated,
    authScreen,
    activeTab,
    subView,
    subViewHistory,
    profile,
    savedIds,
    applications,
    notifications,
    recentSearches,
    isOffline,
    isLoadingSkeleton,
    hasError,
    lastSynced,
    toasts,
    notificationPrefs,
    privacyPrefs,
    internships: INTERNSHIPS,
    companies: COMPANIES,
    tempProfiles: TEMP_PROFILES,
    threads,
    matchMap,
    unreadCount,
    unreadMessageCount,
    profileCompletion,
    followingIds,
    likedPostIds,
    navVisible,
    setNavVisible,
    toggleFollow,
    toggleLikePost,
    setAuthScreen,
    loginUser,
    registerUser,
    completeOnboarding,
    logoutUser,
    setActiveTab,
    openSubView,
    goBack,
    toggleSave,
    applyToInternship,
    withdrawApplication,
    markNotificationRead,
    markAllNotificationsRead,
    openChatWithProfile,
    markThreadRead,
    sendDirectMessage,
    updateProfile,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,
    toggleOffline,
    triggerSkeletonDemo,
    triggerErrorDemo,
    refreshData,
    pushToast,
    dismissToast,
    setNotificationPrefs,
    setPrivacyPrefs,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
