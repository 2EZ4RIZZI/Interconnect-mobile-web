import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Battery,
  ChevronDown,
  Layers,
  Loader2,
  Signal,
  Smartphone,
  Sparkles,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { BottomNav, OfflineBanner, ToastContainer } from './components/ui/Navigation';
import { AppProvider, useApp } from './context/AppContext';
import { ApplicationsScreen, ApplicationTimelineScreen } from './screens/ApplicationsScreen';
import { AuthFlow } from './screens/AuthFlow';
import { AiMatcherScreen } from './screens/AiMatcherScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { DesignSystemScreen } from './screens/DesignSystemScreen';
import { InternshipDetailsScreen } from './screens/InternshipDetailsScreen';
import { MatchAnalysisScreen } from './screens/MatchAnalysisScreen';
import { MessagesScreen, MessageThreadScreen } from './screens/MessagesScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { PublicProfileScreen } from './screens/PublicProfileScreen';
import { SearchScreen } from './screens/SearchScreen';
import { SelfAssessmentScreen } from './screens/SelfAssessmentScreen';
import { SettingsScreen } from './screens/SettingsScreen';

const MobileAppShell: React.FC = () => {
  const {
    isAuthenticated,
    authScreen,
    activeTab,
    subView,
    unreadMessageCount,
    navVisible,
    setNavVisible,
    isOffline,
    isLoadingSkeleton,
    hasError,
    toasts,
    setAuthScreen,
    loginUser,
    logoutUser,
    setActiveTab,
    openSubView,
    toggleOffline,
    triggerSkeletonDemo,
    triggerErrorDemo,
    dismissToast,
  } = useApp();

  const [showControls, setShowControls] = useState(false);
  const lastScrollTopRef = useRef(0);

  useEffect(() => {
    lastScrollTopRef.current = 0;
    setNavVisible(true);
  }, [activeTab, subView.type, setNavVisible]);

  const handleViewportScrollCapture = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target || !target.classList.contains('scroll-area')) return;

    const currentTop = target.scrollTop;
    const delta = currentTop - lastScrollTopRef.current;

    if (currentTop <= 24) {
      setNavVisible(true);
    } else if (delta > 6 && currentTop > 40) {
      setNavVisible(false);
    } else if (delta < -6) {
      setNavVisible(true);
    }

    lastScrollTopRef.current = currentTop;
  };

  const hasDarkTop =
    (!isAuthenticated && authScreen === 'splash') ||
    (isAuthenticated &&
      subView.type === 'none' &&
      (activeTab === 'home' || activeTab === 'profile'));

  const renderSubView = () => {
    switch (subView.type) {
      case 'notifications':
        return <NotificationsScreen />;
      case 'ai-matcher':
        return <AiMatcherScreen focusInternshipId={subView.internshipId} />;
      case 'internship-details':
        return <InternshipDetailsScreen internshipId={subView.internshipId} />;
      case 'match-analysis':
        return <MatchAnalysisScreen internshipId={subView.internshipId} />;
      case 'self-assessment':
        return <SelfAssessmentScreen />;
      case 'application-timeline':
        return <ApplicationTimelineScreen applicationId={subView.applicationId} />;
      case 'message-thread':
        return <MessageThreadScreen profileId={subView.profileId} />;
      case 'public-profile':
        return <PublicProfileScreen profileId={subView.profileId} />;
      case 'settings':
        return <SettingsScreen />;
      case 'design-system':
        return <DesignSystemScreen />;
      default:
        return null;
    }
  };

  const renderMainTab = () => {
    switch (activeTab) {
      case 'home':
        return <DashboardScreen />;
      case 'search':
        return <SearchScreen />;
      case 'applications':
        return <ApplicationsScreen />;
      case 'messages':
        return <MessagesScreen />;
      case 'profile':
        return <ProfileScreen />;
    }
  };

  return (
    <div className="studio-shell">
      {/* Quiet Collapsible Desktop Presentation Toolbar (hidden on mobile widths) */}
      <div className="studio-toolbar" role="region" aria-label="Interactive prototype controls">
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div className="studio-toolbar-brand">
            <Smartphone size={14} />
            <span>INTERCONNECT</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {!isAuthenticated && (
              <button
                type="button"
                className="studio-chip active"
                onClick={() => loginUser()}
              >
                Demo Student
              </button>
            )}
            <button
              type="button"
              className="studio-chip"
              onClick={() => setShowControls((s) => !s)}
              aria-expanded={showControls}
            >
              <span>Preview Tools</span>
              <ChevronDown
                size={12}
                style={{
                  transform: showControls ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.16s ease',
                }}
              />
            </button>
          </div>
        </div>

        {showControls && (
          <div className="studio-toolbar-actions" style={{ marginTop: '6px', width: '100%' }}>
            <button
              type="button"
              className={`studio-chip ${!isAuthenticated ? 'active' : ''}`}
              onClick={() => {
                if (isAuthenticated) logoutUser();
                else setAuthScreen('splash');
              }}
            >
              Auth Flow
            </button>
            <button
              type="button"
              className={`studio-chip ${isAuthenticated && subView.type === 'none' ? 'active' : ''}`}
              onClick={() => {
                if (!isAuthenticated) loginUser();
                else setActiveTab('home');
              }}
            >
              Dashboard
            </button>
            <button
              type="button"
              className={`studio-chip ${subView.type === 'match-analysis' ? 'active' : ''}`}
              onClick={() => {
                if (!isAuthenticated) loginUser();
                openSubView({ type: 'match-analysis', internshipId: 'int-1' });
              }}
            >
              <Sparkles size={11} />
              Match Fit
            </button>
            <button
              type="button"
              className={`studio-chip ${isOffline ? 'active' : ''}`}
              onClick={() => toggleOffline()}
            >
              <WifiOff size={11} />
              Offline
            </button>
            <button
              type="button"
              className={`studio-chip ${isLoadingSkeleton ? 'active' : ''}`}
              onClick={() => {
                if (!isAuthenticated) loginUser();
                triggerSkeletonDemo();
              }}
            >
              <Loader2 size={11} />
              Skeleton
            </button>
            <button
              type="button"
              className={`studio-chip ${hasError ? 'active' : ''}`}
              onClick={() => {
                if (!isAuthenticated) loginUser();
                triggerErrorDemo();
              }}
            >
              <AlertTriangle size={11} />
              Error
            </button>
            <button
              type="button"
              className={`studio-chip ${subView.type === 'design-system' ? 'active' : ''}`}
              onClick={() => {
                if (!isAuthenticated) loginUser();
                openSubView({ type: 'design-system' });
              }}
            >
              <Layers size={11} />
              UI Kit
            </button>
          </div>
        )}
      </div>

      {/* Mobile Device Frame */}
      <main className="device-frame" aria-label="INTERCONNECT Mobile Application">
        <div className="device-notch" aria-hidden="true" />
        <div
          className={`device-status-bar ${hasDarkTop ? 'dark' : ''}`}
          style={{
            backgroundColor: hasDarkTop ? 'var(--deep-storm-blue)' : 'var(--pure-white)',
            transition: 'background-color 0.2s ease, color 0.2s ease',
          }}
        >
          <span>9:41</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Signal size={12} />
            {isOffline ? <WifiOff size={12} /> : <Wifi size={12} />}
            <Battery size={14} />
          </div>
        </div>

        <OfflineBanner isOffline={isOffline} onReconnect={() => toggleOffline(false)} />

        <div className="app-viewport">
          <ToastContainer toasts={toasts} onDismiss={dismissToast} />

          {!isAuthenticated ? (
            <AuthFlow />
          ) : subView.type !== 'none' ? (
            renderSubView()
          ) : (
            <>
              <div
                onScrollCapture={handleViewportScrollCapture}
                style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
              >
                {renderMainTab()}
              </div>
              <BottomNav
                activeTab={activeTab}
                unreadCount={unreadMessageCount}
                visible={navVisible}
                onSelect={setActiveTab}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MobileAppShell />
    </AppProvider>
  );
}

export default App;
