import React, { useState } from 'react';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  KeyRound,
  Layers,
  LogOut,
  MessageSquare,
  Shield,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { Dialog } from '../components/ui/Dialog';
import { Input, TextArea } from '../components/ui/Input';
import { TopHeader } from '../components/ui/Navigation';
import { useApp } from '../context/AppContext';
import { FAQS } from '../data/mockData';

/* Soft Neumorphic Inset Track + Raised Thumb Toggle Switch */
const ToggleRow: React.FC<{
  label: string;
  description?: string;
  checked: boolean;
  onChange: () => void;
}> = ({ label, description, checked, onChange }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
      padding: '11px 0',
      borderBottom: '1px solid rgba(220, 227, 232, 0.55)',
    }}
  >
    <div>
      <div style={{ fontSize: '13.5px', fontWeight: 500, color: 'var(--charcoal)' }}>{label}</div>
      {description && <div style={{ fontSize: '12px', color: 'var(--soft-gray)' }}>{description}</div>}
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      style={{
        width: 48,
        height: 27,
        borderRadius: '999px',
        backgroundColor: checked ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
        boxShadow: checked
          ? 'inset 0 2px 5px rgba(0,0,0,0.22)'
          : 'var(--neu-inset)',
        border: checked ? '1px solid var(--deep-storm-blue)' : '1px solid rgba(255,255,255,0.8)',
        padding: '3px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: checked ? 'flex-end' : 'flex-start',
        transition: 'all 0.2s ease',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          backgroundColor: 'var(--pure-white)',
          boxShadow: '0 2px 5px rgba(39, 49, 59, 0.2)',
        }}
      />
    </button>
  </div>
);

export const SettingsScreen: React.FC = () => {
  const {
    profile,
    isOffline,
    notificationPrefs,
    privacyPrefs,
    setNotificationPrefs,
    setPrivacyPrefs,
    toggleOffline,
    logoutUser,
    goBack,
    openSubView,
    pushToast,
  } = useApp();

  const [passwordSheet, setPasswordSheet] = useState(false);
  const [supportSheet, setSupportSheet] = useState(false);
  const [logoutDialog, setLogoutDialog] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');

  const [supportTopic, setSupportTopic] = useState('');
  const [supportMsg, setSupportMsg] = useState('');
  const [supportErr, setSupportErr] = useState('');

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPw.length < 4) {
      setPwError('Enter your current password.');
      return;
    }
    if (newPw.length < 8) {
      setPwError('New password must be at least 8 characters.');
      return;
    }
    if (newPw !== confirmPw) {
      setPwError('New passwords do not match.');
      return;
    }
    setPwError('');
    setPasswordSheet(false);
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    pushToast('Password Updated', 'Your account password has been changed securely.', 'success');
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (supportTopic.trim().length < 3 || supportMsg.trim().length < 10) {
      setSupportErr('Please provide a subject and at least 10 characters describing your question.');
      return;
    }
    setSupportErr('');
    setSupportSheet(false);
    setSupportTopic('');
    setSupportMsg('');
    pushToast('Support Request Sent', 'Our student support team typically replies within 1 business day.', 'success');
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <TopHeader title="Settings & Support" subtitle={profile.email} onBack={goBack} />

      <div className="scroll-area" style={{ padding: '16px 16px 38px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Account Settings */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <UserCheck size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Account Settings
              </h2>
            </div>
            <div
              className="neu-inset"
              style={{
                padding: '11px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '13px',
                color: 'var(--charcoal)',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
              }}
            >
              <div>
                <span style={{ color: 'var(--soft-gray)' }}>Verified Email: </span>
                <strong>{profile.email}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--soft-gray)' }}>University: </span>
                <strong>{profile.university}</strong>
              </div>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<KeyRound size={14} />}
                onClick={() => setPasswordSheet(true)}
              >
                Password
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<WifiOff size={14} />}
                onClick={() => toggleOffline()}
              >
                {isOffline ? 'Disable Offline' : 'Offline Mode'}
              </Button>
            </div>
          </section>

          {/* Privacy */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Shield size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Privacy
              </h2>
            </div>
            <ToggleRow
              label="Recruiter Profile Discovery"
              description="Allow verified partners to view your profile"
              checked={privacyPrefs.recruiterVisible}
              onChange={() =>
                setPrivacyPrefs((p) => ({ ...p, recruiterVisible: !p.recruiterVisible }))
              }
            />
            <ToggleRow
              label="Display Cumulative GPA"
              description="Include GPA alongside university coursework"
              checked={privacyPrefs.showGpa}
              onChange={() => setPrivacyPrefs((p) => ({ ...p, showGpa: !p.showGpa }))}
            />
            <ToggleRow
              label="Anonymous Career Insights"
              description="Share anonymized match metrics with campus career center"
              checked={privacyPrefs.shareAnalytics}
              onChange={() =>
                setPrivacyPrefs((p) => ({ ...p, shareAnalytics: !p.shareAnalytics }))
              }
            />
          </section>

          {/* Notification Preferences */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Bell size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Notification Preferences
              </h2>
            </div>
            <ToggleRow
              label="Push Alerts"
              description="Interviews & status changes"
              checked={notificationPrefs.push}
              onChange={() => setNotificationPrefs((p) => ({ ...p, push: !p.push }))}
            />
            <ToggleRow
              label="Email Digests"
              description="Weekly curated internship summary"
              checked={notificationPrefs.email}
              onChange={() => setNotificationPrefs((p) => ({ ...p, email: !p.email }))}
            />
            <ToggleRow
              label="Deadline Reminders"
              description="Notify 7 days before application closes"
              checked={notificationPrefs.deadlines}
              onChange={() => setNotificationPrefs((p) => ({ ...p, deadlines: !p.deadlines }))}
            />
            <ToggleRow
              label="High-Match Alerts (85%+)"
              description="Instant alert when strong matches open"
              checked={notificationPrefs.matches}
              onChange={() => setNotificationPrefs((p) => ({ ...p, matches: !p.matches }))}
            />
          </section>

          {/* Help Center & FAQs */}
          <section className="glass-card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <HelpCircle size={16} color="var(--deep-storm-blue)" />
              <h2 className="font-heading" style={{ fontSize: '15px', color: 'var(--charcoal)' }}>
                Help Center & FAQs
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="neu-inset"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '11px 12px',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: 'var(--charcoal)',
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={16}
                        style={{
                          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.18s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {open && (
                      <div style={{ padding: '0 12px 12px', fontSize: '12.5px', color: 'var(--soft-gray)', lineHeight: 1.5 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              <Button
                variant="primary"
                size="md"
                fullWidth
                leftIcon={<MessageSquare size={14} />}
                onClick={() => setSupportSheet(true)}
              >
                Contact Support
              </Button>
            </div>
          </section>

          {/* Design System Shortcut */}
          <button
            type="button"
            onClick={() => openSubView({ type: 'design-system' })}
            className="glass-card card-interactive"
            style={{
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                className="neu-raised"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--deep-storm-blue)',
                }}
              >
                <Layers size={17} />
              </div>
              <div>
                <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--charcoal)' }}>
                  Stormy Morning UI Kit
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                  70% Glassmorphism · 30% Neumorphism tokens
                </div>
              </div>
            </div>
            <ChevronRight size={17} color="var(--soft-gray)" />
          </button>

          {/* Logout */}
          <Button
            variant="danger"
            size="lg"
            fullWidth
            leftIcon={<LogOut size={17} />}
            onClick={() => setLogoutDialog(true)}
          >
            Log Out
          </Button>
        </div>
      </div>

      <BottomSheet
        open={passwordSheet}
        onClose={() => setPasswordSheet(false)}
        title="Password Management"
        subtitle="Update your INTERCONNECT account password"
      >
        <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input label="Current Password" type="password" value={currentPw} onChange={(e) => setCurrentPw(e.target.value)} />
          <Input label="New Password" type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
          <Input label="Confirm New Password" type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} error={pwError} />
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Update Password
          </Button>
        </form>
      </BottomSheet>

      <BottomSheet
        open={supportSheet}
        onClose={() => setSupportSheet(false)}
        title="Contact Student Support"
        subtitle="Need help with an application or university verification?"
      >
        <form onSubmit={handleSupportSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input
            label="Subject"
            placeholder="e.g., University email verification"
            value={supportTopic}
            onChange={(e) => setSupportTopic(e.target.value)}
          />
          <TextArea
            label="How can we help?"
            placeholder="Describe your issue or question..."
            value={supportMsg}
            onChange={(e) => setSupportMsg(e.target.value)}
            error={supportErr}
          />
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Send Support Message
          </Button>
        </form>
      </BottomSheet>

      <Dialog
        open={logoutDialog}
        onClose={() => setLogoutDialog(false)}
        title="Log Out of INTERCONNECT?"
        description="Your saved internships and cached application timelines will stay safe on this device."
        confirmLabel="Log Out"
        confirmVariant="danger"
        icon={<LogOut size={20} />}
        onConfirm={logoutUser}
      />
    </div>
  );
};
