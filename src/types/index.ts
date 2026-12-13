export type AuthScreen =
  | 'splash'
  | 'welcome'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'profile-setup'
  | 'onboarding-complete';

export type MainTab = 'home' | 'search' | 'applications' | 'messages' | 'profile';

export type SubView =
  | { type: 'none' }
  | { type: 'notifications' }
  | { type: 'ai-matcher'; internshipId?: string }
  | { type: 'internship-details'; internshipId: string }
  | { type: 'match-analysis'; internshipId: string }
  | { type: 'self-assessment' }
  | { type: 'application-timeline'; applicationId: string }
  | { type: 'message-thread'; profileId: string }
  | { type: 'public-profile'; profileId: string }
  | { type: 'settings' }
  | { type: 'design-system' };

export type WorkArrangement = 'Remote' | 'Hybrid' | 'On-site';

export type InternshipCategory =
  | 'All'
  | 'Software & Tech'
  | 'Product & Design'
  | 'Data & AI'
  | 'Business & Finance'
  | 'Marketing';

export type ApplicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Shortlisted'
  | 'Interview Scheduled'
  | 'Interviewed'
  | 'OJT Eligible'
  | 'Accepted'
  | 'Rejected';

export type NotificationCategory =
  | 'All'
  | 'Applications'
  | 'Interviews'
  | 'Recommendations'
  | 'Deadlines'
  | 'System';

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: string;
  headquarters: string;
  overview: string;
  monogram: string;
  accentTone: string;
  verified: boolean;
}

export interface Internship {
  id: string;
  companyId: string;
  title: string;
  category: Exclude<InternshipCategory, 'All'>;
  location: string;
  arrangement: WorkArrangement;
  duration: string;
  stipend: string;
  postedAt: string;
  deadline: string;
  daysLeft: number;
  requiredSkills: string[];
  preferredSkills: string[];
  softSkills: string[];
  preferredIndustry: string;
  minYearLevel: number;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  preferredQualifications: string[];
  benefits: string[];
  isRecent?: boolean;
}

export interface MatchBreakdown {
  overall: number;
  label: string;
  skillsCompatibility: number;
  qualificationAlignment: number;
  experienceRelevance: number;
  industryFit: number;
  softSkillsFit: number;
  matchedSkills: string[];
  missingQualifications: string[];
  suggestedImprovements: {
    id: string;
    title: string;
    impact: string;
    actionType: 'assessment' | 'profile';
  }[];
  comparisonItems: {
    criterion: string;
    required: string;
    student: string;
    status: 'met' | 'partial' | 'missing';
  }[];
}

export interface TimelineEvent {
  id: string;
  status: ApplicationStatus;
  title: string;
  description: string;
  date: string;
  completed: boolean;
  current?: boolean;
}

export interface ApplicationItem {
  id: string;
  internshipId: string;
  status: ApplicationStatus;
  appliedDate: string;
  lastUpdated: string;
  matchAtApply: number;
  coverNote: string;
  interviewDetails?: {
    date: string;
    time: string;
    where: string;
    format: string;
    interviewer: string;
    completed?: boolean;
  };
  ojtPlacement?: {
    site: string;
    startDate: string;
    requiredHours: string;
    supervisor: string;
    endorsementReady: boolean;
  };
  timeline: TimelineEvent[];
}

export interface AppNotification {
  id: string;
  category: Exclude<NotificationCategory, 'All'>;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  target?:
    | { type: 'internship'; id: string }
    | { type: 'application'; id: string }
    | { type: 'assessment' };
}

export interface StudentExperience {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface StudentProfile {
  fullName: string;
  email: string;
  university: string;
  course: string;
  yearLevel: string;
  yearNumber: number;
  gpa: string;
  graduationYear: string;
  location: string;
  aboutMe: string;
  skills: string[];
  softSkills: string[];
  careerInterests: string[];
  preferredIndustries: string[];
  preferredArrangement: WorkArrangement | 'Any';
  strengths: string[];
  areasForImprovement: string[];
  experiences: StudentExperience[];
  resumeName: string;
  resumeUpdated: string;
  portfolioLinks: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  selfAssessmentCompleted: boolean;
  technicalRatings: Record<string, number>; // 1..5
  softSkillRatings: Record<string, number>; // 1..5
}

export interface CareerTip {
  id: string;
  tag: string;
  title: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
}

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  tone?: 'default' | 'success' | 'warning' | 'error';
}

export interface ExploreFilters {
  category: InternshipCategory;
  arrangement: WorkArrangement | 'All';
  minMatch: number;
  sortBy: 'match' | 'deadline' | 'recent';
  savedOnly: boolean;
}

export interface ProfilePost {
  id: string;
  text: string;
  timestamp: string;
  likes: number;
  replies: number;
  tag?: string;
}

export interface TempProfile {
  id: string;
  name: string;
  handle: string;
  verified: boolean;
  role: string;
  organization: string;
  initials: string;
  tone: string;
  bannerGradient: string;
  location: string;
  joined: string;
  followers: string;
  following: string;
  bio: string;
  online: boolean;
  responseTime: string;
  quickReplies: string[];
  posts: ProfilePost[];
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

export interface MessageThread {
  profileId: string;
  unreadCount: number;
  messages: ChatMessage[];
}

