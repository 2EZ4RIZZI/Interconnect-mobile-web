import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  User,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { StormyIllustration } from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useApp } from '../context/AppContext';
import { WorkArrangement } from '../types';

export const BrandMark: React.FC<{ inverse?: boolean; size?: number }> = ({
  inverse = false,
  size = 44,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.28),
      background: inverse
        ? 'rgba(255, 255, 255, 0.94)'
        : 'linear-gradient(145deg, #3A5168, #2C3E50)',
      color: inverse ? 'var(--deep-storm-blue)' : 'var(--pure-white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: inverse
        ? '0 10px 26px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.9)'
        : '0 6px 14px rgba(52, 73, 94, 0.22)',
    }}
    aria-hidden="true"
  >
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 28 28" fill="none">
      <circle cx="8" cy="14" r="4" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="20" cy="8" r="3.5" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="20" cy="20" r="3.5" stroke="currentColor" strokeWidth="2.4" />
      <path d="M11.6 12.4 L16.8 9.6 M11.6 15.6 L16.8 18.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  </div>
);

export const AuthFlow: React.FC = () => {
  const { authScreen, setAuthScreen, loginUser, registerUser, completeOnboarding, profile, updateProfile } =
    useApp();

  useEffect(() => {
    if (authScreen !== 'splash') return;
    const t = window.setTimeout(() => setAuthScreen('welcome'), 1800);
    return () => window.clearTimeout(t);
  }, [authScreen, setAuthScreen]);

  const [loginEmail, setLoginEmail] = useState(profile.email);
  const [loginPassword, setLoginPassword] = useState('••••••••••');
  const [loginErrors, setLoginErrors] = useState<{ email?: string; password?: string }>({});

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regUniversity, setRegUniversity] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const [setupStep, setSetupStep] = useState(1);
  const [setupCourse, setSetupCourse] = useState(profile.course);
  const [setupYear, setSetupYear] = useState(profile.yearLevel);
  const [setupSkills, setSetupSkills] = useState<string[]>(profile.skills);
  const [setupArrangement, setSetupArrangement] = useState<WorkArrangement | 'Any'>(
    profile.preferredArrangement
  );
  const [setupError, setSetupError] = useState('');

  const SKILL_POOL = [
    'React',
    'TypeScript',
    'Figma',
    'UI/UX Design',
    'Python',
    'SQL',
    'Git',
    'Mobile UI',
    'Data Visualization',
    'Product Strategy',
    'Content Strategy',
    'Accessibility',
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { email?: string; password?: string } = {};
    if (!loginEmail.trim() || !loginEmail.includes('@')) {
      errs.email = 'Enter a valid student email address.';
    }
    if (!loginPassword || loginPassword.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    setLoginErrors(errs);
    if (Object.keys(errs).length === 0) {
      loginUser(loginEmail.trim());
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (regName.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!regEmail.includes('@') || !regEmail.includes('.')) {
      errs.email = 'Enter a valid university email (e.g. name@university.edu).';
    }
    if (regUniversity.trim().length < 3) errs.university = 'Enter your college or university.';
    if (regPassword.length < 8) errs.password = 'Use at least 8 characters for account security.';
    setRegErrors(errs);
    if (Object.keys(errs).length === 0) {
      registerUser({
        fullName: regName.trim(),
        email: regEmail.trim(),
        university: regUniversity.trim(),
      });
      setSetupStep(1);
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim() || !resetEmail.includes('@')) {
      setResetError('Enter the email address associated with your student account.');
      return;
    }
    setResetError('');
    setResetSent(true);
  };

  const handleSetupNext = () => {
    if (setupStep === 1 && setupCourse.trim().length < 3) {
      setSetupError('Please enter your degree or program.');
      return;
    }
    if (setupStep === 2 && setupSkills.length < 2) {
      setSetupError('Select at least 2 skills to generate accurate matches.');
      return;
    }
    setSetupError('');
    if (setupStep < 3) {
      setSetupStep((s) => s + 1);
    } else {
      updateProfile({
        course: setupCourse.trim(),
        yearLevel: setupYear,
        skills: setupSkills,
        preferredArrangement: setupArrangement,
      });
      setAuthScreen('onboarding-complete');
    }
  };

  /* 1. SPLASH SCREEN */
  if (authScreen === 'splash') {
    return (
      <div
        onClick={() => setAuthScreen('welcome')}
        style={{
          flex: 1,
          background: 'linear-gradient(165deg, #34495E 0%, #273849 100%)',
          color: 'var(--pure-white)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '56px 28px 42px',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '22%',
            width: 240,
            height: 240,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.09) 0%, transparent 70%)',
          }}
        />
        <div />
        <div
          className="animate-fade"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '16px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div style={{ animation: 'pulseGentle 2s infinite ease-in-out' }}>
            <BrandMark inverse size={70} />
          </div>
          <div>
            <h1
              className="font-brand"
              style={{ fontSize: '26px', letterSpacing: '0.08em', color: 'var(--pure-white)' }}
            >
              INTERCONNECT
            </h1>
            <p
              style={{
                fontSize: '13.5px',
                color: 'var(--mist-gray)',
                marginTop: '6px',
                letterSpacing: '0.01em',
              }}
            >
              Connecting Potential to Opportunity.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: 28,
              height: 3,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,0.35)',
            }}
          />
          <span style={{ fontSize: '11.5px', color: 'var(--slate-blue)' }}>
            Tap anywhere to continue
          </span>
        </div>
      </div>
    );
  }

  /* 2. WELCOME SCREEN */
  if (authScreen === 'welcome') {
    return (
      <div
        className="scroll-area animate-fade"
        style={{
          padding: '26px 20px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BrandMark size={36} />
          <span className="font-brand" style={{ fontSize: '15px', color: 'var(--deep-storm-blue)', letterSpacing: '0.06em' }}>
            INTERCONNECT
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
          <StormyIllustration kind="welcome" size={136} />
          <div>
            <h1 className="font-brand" style={{ fontSize: '24px', lineHeight: 1.2, color: 'var(--charcoal)' }}>
              Internships Matched to Your Potential
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--soft-gray)', marginTop: '9px', lineHeight: 1.55 }}>
              Discover vetted college internships, evaluate your qualification fit, and track every application in one calm workspace.
            </p>
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
            {[
              { icon: <Sparkles size={15} />, text: 'Transparent skill & qualification match scores' },
              { icon: <Compass size={15} />, text: 'Guided self-assessment to close skill gaps' },
              { icon: <ShieldCheck size={15} />, text: 'Verified university-friendly employers' },
            ].map((item) => (
              <div
                key={item.text}
                className="glass-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  color: 'var(--charcoal)',
                }}
              >
                <span
                  className="neu-raised"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '8px',
                    color: 'var(--deep-storm-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            rightIcon={<ArrowRight size={17} />}
            onClick={() => setAuthScreen('register')}
          >
            Get Started
          </Button>
          <Button variant="secondary" size="lg" fullWidth onClick={() => setAuthScreen('login')}>
            I Already Have an Account
          </Button>
          <button
            type="button"
            onClick={() => loginUser()}
            style={{
              padding: '8px',
              fontSize: '12.5px',
              fontWeight: 600,
              color: 'var(--muted-blue)',
            }}
          >
            Preview Demo Student Account (Maya Lin) →
          </button>
        </div>
      </div>
    );
  }

  /* 3. LOGIN SCREEN */
  if (authScreen === 'login') {
    return (
      <div className="scroll-area animate-slide-up" style={{ padding: '20px 20px 28px' }}>
        <button
          type="button"
          onClick={() => setAuthScreen('welcome')}
          aria-label="Back to welcome"
          className="neu-raised"
          style={{
            width: 38,
            height: 38,
            borderRadius: 'var(--radius-sm)',
            color: 'var(--deep-storm-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
        >
          <ArrowLeft size={18} />
        </button>

        <div style={{ marginBottom: '20px' }}>
          <h1 className="font-brand" style={{ fontSize: '24px', color: 'var(--charcoal)' }}>
            Welcome Back
          </h1>
          <p style={{ fontSize: '13.5px', color: 'var(--soft-gray)', marginTop: '5px' }}>
            Sign in with your university email to view your matches and interviews.
          </p>
        </div>

        <form
          onSubmit={handleLoginSubmit}
          className="glass-card"
          style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          <Input
            label="Student Email"
            type="email"
            placeholder="name@university.edu"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            error={loginErrors.email}
            leftIcon={<Mail size={16} />}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            error={loginErrors.password}
            leftIcon={<Lock size={16} />}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                setResetEmail(loginEmail);
                setResetSent(false);
                setAuthScreen('forgot-password');
              }}
              style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--muted-blue)' }}
            >
              Forgot Password?
            </button>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Sign In
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px', color: 'var(--soft-gray)' }}>
          New to INTERCONNECT?{' '}
          <button
            type="button"
            onClick={() => setAuthScreen('register')}
            style={{ fontWeight: 600, color: 'var(--deep-storm-blue)' }}
          >
            Create Account
          </button>
        </div>
      </div>
    );
  }

  /* 4. REGISTRATION SCREEN */
  if (authScreen === 'register') {
    return (
      <div className="scroll-area animate-slide-up" style={{ padding: '20px 20px 28px' }}>
        <button
          type="button"
          onClick={() => setAuthScreen('welcome')}
          aria-label="Back to welcome"
          className="neu-raised"
          style={{
            width: 38,
            height: 38,
            borderRadius: 'var(--radius-sm)',
            color: 'var(--deep-storm-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '18px',
          }}
        >
          <ArrowLeft size={18} />
        </button>

        <div style={{ marginBottom: '18px' }}>
          <h1 className="font-brand" style={{ fontSize: '23px', color: 'var(--charcoal)' }}>
            Create Student Account
          </h1>
          <p style={{ fontSize: '13.5px', color: 'var(--soft-gray)', marginTop: '4px' }}>
            Takes less than 2 minutes to personalize your internship feed.
          </p>
        </div>

        <form
          onSubmit={handleRegisterSubmit}
          className="glass-card"
          style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '13px' }}
        >
          <Input
            label="Full Name"
            placeholder="e.g., Maya Lin"
            value={regName}
            onChange={(e) => setRegName(e.target.value)}
            error={regErrors.name}
            leftIcon={<User size={16} />}
          />
          <Input
            label="University Email"
            type="email"
            placeholder="maya.lin@university.edu"
            value={regEmail}
            onChange={(e) => setRegEmail(e.target.value)}
            error={regErrors.email}
            leftIcon={<Mail size={16} />}
          />
          <Input
            label="College / University"
            placeholder="e.g., Pacific State University"
            value={regUniversity}
            onChange={(e) => setRegUniversity(e.target.value)}
            error={regErrors.university}
            leftIcon={<GraduationCap size={16} />}
          />
          <Input
            label="Create Password"
            type="password"
            placeholder="Minimum 8 characters"
            value={regPassword}
            onChange={(e) => setRegPassword(e.target.value)}
            error={regErrors.password}
            helperText="Use letters and numbers for stronger protection."
            leftIcon={<Lock size={16} />}
          />

          <Button type="submit" variant="primary" size="lg" fullWidth rightIcon={<ArrowRight size={17} />}>
            Continue to Profile Setup
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '13px', color: 'var(--soft-gray)' }}>
          Already registered?{' '}
          <button
            type="button"
            onClick={() => setAuthScreen('login')}
            style={{ fontWeight: 600, color: 'var(--deep-storm-blue)' }}
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  /* 5. FORGOT PASSWORD SCREEN */
  if (authScreen === 'forgot-password') {
    return (
      <div className="scroll-area animate-slide-up" style={{ padding: '20px 20px 28px' }}>
        <button
          type="button"
          onClick={() => setAuthScreen('login')}
          aria-label="Back to login"
          className="neu-raised"
          style={{
            width: 38,
            height: 38,
            borderRadius: 'var(--radius-sm)',
            color: 'var(--deep-storm-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
        >
          <ArrowLeft size={18} />
        </button>

        <h1 className="font-brand" style={{ fontSize: '23px', color: 'var(--charcoal)' }}>
          Reset Password
        </h1>
        <p style={{ fontSize: '13.5px', color: 'var(--soft-gray)', marginTop: '5px', marginBottom: '20px' }}>
          Enter your university email and we will send a secure verification link.
        </p>

        {resetSent ? (
          <div className="glass-card animate-fade" style={{ padding: '22px 18px', textAlign: 'center' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                backgroundColor: 'var(--status-positive-bg)',
                color: 'var(--status-positive-fg)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px',
              }}
            >
              <CheckCircle2 size={24} />
            </div>
            <h3 className="font-heading" style={{ fontSize: '16px', color: 'var(--charcoal)' }}>
              Reset Link Sent
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--soft-gray)', marginTop: '6px', marginBottom: '18px' }}>
              Check <strong>{resetEmail}</strong> for instructions to create a new password.
            </p>
            <Button variant="primary" fullWidth onClick={() => setAuthScreen('login')}>
              Return to Sign In
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleForgotSubmit}
            className="glass-card"
            style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <Input
              label="University Email"
              type="email"
              placeholder="name@university.edu"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              error={resetError}
              leftIcon={<Mail size={16} />}
            />
            <Button type="submit" variant="primary" size="lg" fullWidth>
              Send Reset Link
            </Button>
          </form>
        )}
      </div>
    );
  }

  /* 6. STUDENT PROFILE SETUP */
  if (authScreen === 'profile-setup') {
    const progress = Math.round((setupStep / 3) * 100);
    return (
      <div className="scroll-area animate-slide-up" style={{ padding: '20px 20px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <button
            type="button"
            onClick={() => (setupStep > 1 ? setSetupStep((s) => s - 1) : setAuthScreen('register'))}
            aria-label="Previous step"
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
            <ArrowLeft size={17} />
          </button>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted-blue)' }}>
            Step {setupStep} of 3
          </span>
        </div>

        <ProgressBar value={progress} />

        <div style={{ marginTop: '18px', marginBottom: '16px' }}>
          <h1 className="font-brand" style={{ fontSize: '21px', color: 'var(--charcoal)' }}>
            {setupStep === 1 && 'Academic Background'}
            {setupStep === 2 && 'Your Core Skills'}
            {setupStep === 3 && 'Work Preference & CV'}
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--soft-gray)', marginTop: '4px' }}>
            {setupStep === 1 && 'Helps us match you with year-appropriate internships.'}
            {setupStep === 2 && 'Select the skills you want reflected in your match percentages.'}
            {setupStep === 3 && 'Choose your ideal environment and confirm your resume.'}
          </p>
        </div>

        <div className="glass-card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {setupStep === 1 && (
            <>
              <Input
                label="Degree / Course"
                value={setupCourse}
                onChange={(e) => setSetupCourse(e.target.value)}
                placeholder="e.g., B.S. Computer Science"
              />
              <div>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 500, marginBottom: '8px' }}>
                  Current Year Level
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {['1st Year', '2nd Year', '3rd Year (Junior)', '4th Year (Senior)'].map((yr) => {
                    const active = setupYear === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setSetupYear(yr)}
                        className={active ? undefined : 'neu-raised'}
                        style={{
                          padding: '10px 8px',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.88)'}`,
                          backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                          color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                          boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
                          fontSize: '12.5px',
                          fontWeight: active ? 600 : 500,
                        }}
                      >
                        {yr}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {setupStep === 2 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {SKILL_POOL.map((skill) => {
                const selected = setupSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() =>
                      setSetupSkills((prev) =>
                        prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
                      )
                    }
                    className={selected ? undefined : 'neu-raised'}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-full)',
                      border: `1.5px solid ${selected ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.88)'}`,
                      backgroundColor: selected ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                      color: selected ? 'var(--pure-white)' : 'var(--charcoal)',
                      boxShadow: selected ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
                      fontSize: '12.5px',
                      fontWeight: 500,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    {selected && <Check size={13} />}
                    {skill}
                  </button>
                );
              })}
            </div>
          )}

          {setupStep === 3 && (
            <>
              <div>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 500, marginBottom: '8px' }}>
                  Preferred Work Arrangement
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {(['Remote', 'Hybrid', 'On-site', 'Any'] as const).map((arr) => {
                    const active = setupArrangement === arr;
                    return (
                      <button
                        key={arr}
                        type="button"
                        onClick={() => setSetupArrangement(arr)}
                        className={active ? undefined : 'neu-raised'}
                        style={{
                          padding: '10px',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${active ? 'var(--deep-storm-blue)' : 'rgba(255,255,255,0.88)'}`,
                          backgroundColor: active ? 'var(--deep-storm-blue)' : 'var(--neu-surface)',
                          color: active ? 'var(--pure-white)' : 'var(--charcoal)',
                          boxShadow: active ? '0 4px 12px rgba(52, 73, 94, 0.22)' : undefined,
                          fontSize: '13px',
                          fontWeight: active ? 600 : 500,
                        }}
                      >
                        {arr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="neu-inset"
                style={{
                  borderRadius: 'var(--radius-md)',
                  padding: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  className="neu-raised"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--deep-storm-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <UploadCloud size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--charcoal)' }}>
                    {profile.resumeName}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--soft-gray)' }}>
                    PDF ready · You can update this anytime in Profile
                  </div>
                </div>
              </div>
            </>
          )}

          {setupError && (
            <div style={{ fontSize: '12px', color: 'var(--status-negative-fg)' }}>{setupError}</div>
          )}

          <Button variant="primary" size="lg" fullWidth onClick={handleSetupNext} rightIcon={<ArrowRight size={17} />}>
            {setupStep === 3 ? 'Finish Setup' : 'Continue'}
          </Button>
        </div>
      </div>
    );
  }

  /* 7. ONBOARDING COMPLETION */
  return (
    <div
      className="scroll-area animate-fade"
      style={{
        padding: '36px 20px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <div />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        <StormyIllustration kind="complete" size={126} />
        <div>
          <span
            style={{
              display: 'inline-block',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--deep-storm-10)',
              color: 'var(--deep-storm-blue)',
              fontSize: '11.5px',
              fontWeight: 600,
              marginBottom: '10px',
            }}
          >
            ONBOARDING COMPLETE
          </span>
          <h1 className="font-brand" style={{ fontSize: '24px', color: 'var(--charcoal)' }}>
            You’re Ready to Connect
          </h1>
          <p style={{ fontSize: '13.5px', color: 'var(--soft-gray)', marginTop: '8px', lineHeight: 1.55 }}>
            We’ve calibrated your initial internship matches based on your coursework, skills, and preferred work style.
          </p>
        </div>

        <div
          className="glass-card"
          style={{
            width: '100%',
            padding: '14px 16px',
            display: 'flex',
            justifyContent: 'space-around',
            textAlign: 'center',
          }}
        >
          <div>
            <div className="font-brand" style={{ fontSize: '18px', color: 'var(--deep-storm-blue)' }}>
              90%
            </div>
            <div style={{ fontSize: '11px', color: 'var(--soft-gray)' }}>Top Role Match</div>
          </div>
          <div style={{ width: 1, backgroundColor: 'var(--mist-gray)' }} />
          <div>
            <div className="font-brand" style={{ fontSize: '18px', color: 'var(--deep-storm-blue)' }}>
              {setupSkills.length}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--soft-gray)' }}>Verified Skills</div>
          </div>
          <div style={{ width: 1, backgroundColor: 'var(--mist-gray)' }} />
          <div>
            <div className="font-brand" style={{ fontSize: '18px', color: 'var(--deep-storm-blue)' }}>
              6
            </div>
            <div style={{ fontSize: '11px', color: 'var(--soft-gray)' }}>Live Matches</div>
          </div>
        </div>
      </div>

      <Button variant="primary" size="lg" fullWidth onClick={completeOnboarding} rightIcon={<ArrowRight size={17} />}>
        Go to Student Dashboard
      </Button>
    </div>
  );
};
