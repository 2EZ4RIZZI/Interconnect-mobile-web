import {
  ApplicationItem,
  AppNotification,
  CareerTip,
  Company,
  Internship,
  MatchBreakdown,
  MessageThread,
  StudentProfile,
  TempProfile,
} from '../types';

export const COMPANIES: Record<string, Company> = {
  northstar: {
    id: 'northstar',
    name: 'Northstar Systems',
    industry: 'Cloud & Developer Infrastructure',
    size: '420 employees',
    headquarters: 'Seattle, WA',
    overview:
      'Northstar Systems builds calm, resilient observability and deployment tools trusted by engineering teams worldwide. Our summer cohort pairs interns directly with principal engineers.',
    monogram: 'NS',
    accentTone: '#34495E',
    verified: true,
  },
  veridian: {
    id: 'veridian',
    name: 'Veridian Labs',
    industry: 'Design Systems & Productivity',
    size: '180 employees',
    headquarters: 'Austin, TX',
    overview:
      'Veridian Labs crafts collaborative workspace software focused on clarity and accessibility. Interns ship customer-facing interfaces from week three.',
    monogram: 'VL',
    accentTone: '#607D94',
    verified: true,
  },
  meridian: {
    id: 'meridian',
    name: 'Meridian Analytics',
    industry: 'Data & Applied AI',
    size: '310 employees',
    headquarters: 'Boston, MA',
    overview:
      'Meridian Analytics transforms urban transit and sustainability datasets into actionable forecasts for municipalities and universities.',
    monogram: 'MA',
    accentTone: '#49647A',
    verified: true,
  },
  harbor: {
    id: 'harbor',
    name: 'Harbor Financial',
    industry: 'Fintech & Student Banking',
    size: '650 employees',
    headquarters: 'Chicago, IL',
    overview:
      'Harbor Financial designs transparent savings, tuition planning, and credit-building tools tailored for university graduates and early-career professionals.',
    monogram: 'HF',
    accentTone: '#3D566E',
    verified: true,
  },
  cobalt: {
    id: 'cobalt',
    name: 'Cobalt Studio',
    industry: 'Brand & Growth Strategy',
    size: '95 employees',
    headquarters: 'New York, NY',
    overview:
      'Cobalt Studio partners with mission-led SaaS and climate startups on product launches, editorial research, and digital growth campaigns.',
    monogram: 'CS',
    accentTone: '#526B80',
    verified: true,
  },
  lumen: {
    id: 'lumen',
    name: 'Lumen Health Tech',
    industry: 'Digital Health & Care',
    size: '240 employees',
    headquarters: 'San Diego, CA',
    overview:
      'Lumen Health Tech builds patient-friendly telehealth intake and clinician scheduling systems designed for zero-friction care.',
    monogram: 'LH',
    accentTone: '#34495E',
    verified: true,
  },
};

export const INTERNSHIPS: Internship[] = [
  {
    id: 'int-1',
    companyId: 'veridian',
    title: 'Frontend & Product Design Intern',
    category: 'Product & Design',
    location: 'Austin, TX',
    arrangement: 'Hybrid',
    duration: '12 Weeks · Summer',
    stipend: '$32 / hr',
    postedAt: '2 days ago',
    deadline: 'Jan 18, 2027',
    daysLeft: 14,
    requiredSkills: ['React', 'TypeScript', 'Figma', 'UI/UX Design'],
    preferredSkills: ['Design Systems', 'Accessibility', 'CSS Architecture'],
    softSkills: ['Communication', 'Collaboration', 'User Empathy'],
    preferredIndustry: 'Design Systems & Productivity',
    minYearLevel: 3,
    description:
      'Join Veridian Labs’ Core Experience team to craft modular React components, refine interaction flows in Figma, and partner closely with product managers on our student workspace.',
    responsibilities: [
      'Translate Figma specifications into accessible, responsive React + TypeScript components.',
      'Conduct weekly usability walkthroughs and synthesize student feedback into design refinements.',
      'Maintain documentation and interactive examples inside our component library.',
      'Pair with senior engineers on motion polish and keyboard navigation.',
    ],
    qualifications: [
      'Currently enrolled in Computer Science, HCI, Design, or related undergraduate program.',
      'Solid foundation in React, TypeScript, and modern CSS layout systems.',
      'Portfolio or coursework demonstrating structured UI/UX problem solving.',
    ],
    preferredQualifications: [
      'Familiarity with WCAG 2.1 AA accessibility practices.',
      'Prior contribution to a shared design system or student organization product.',
    ],
    benefits: [
      'Competitive hourly stipend + $1,500 relocation/home-office grant',
      'Dedicated 1-on-1 engineering & design mentorship',
      'Return full-time offer pathway upon graduation',
      'Weekly learning lunches & portfolio review clinic',
    ],
    isRecent: true,
  },
  {
    id: 'int-2',
    companyId: 'northstar',
    title: 'Software Engineering Intern (Web)',
    category: 'Software & Tech',
    location: 'Seattle, WA',
    arrangement: 'Remote',
    duration: '12 Weeks · Summer',
    stipend: '$36 / hr',
    postedAt: '1 day ago',
    deadline: 'Jan 24, 2027',
    daysLeft: 20,
    requiredSkills: ['React', 'TypeScript', 'REST APIs', 'Git'],
    preferredSkills: ['Node.js', 'Testing', 'GraphQL'],
    softSkills: ['Problem Solving', 'Ownership', 'Communication'],
    preferredIndustry: 'Cloud & Developer Infrastructure',
    minYearLevel: 3,
    description:
      'Build real-time telemetry dashboards and developer workflows for Northstar’s cloud console. You will own a scoped feature from RFC to production release.',
    responsibilities: [
      'Develop performant frontend views with TypeScript, React, and streaming API data.',
      'Write unit and integration tests to safeguard mission-critical customer views.',
      'Participate in code reviews, architecture discussions, and sprint demos.',
    ],
    qualifications: [
      'Pursuing a B.S. in Computer Science, Software Engineering, or equivalent.',
      'Experience building web applications with TypeScript/JavaScript and REST APIs.',
      'Comfortable with Git version control and collaborative workflows.',
    ],
    preferredQualifications: [
      'Experience with Node.js backend endpoints or automated testing frameworks.',
      'Interest in developer tooling and observability.',
    ],
    benefits: [
      'Remote-first stipend + workstation equipment',
      'Bi-weekly executive AMA & career coaching',
      'Paid university capstone credit support',
    ],
    isRecent: true,
  },
  {
    id: 'int-3',
    companyId: 'meridian',
    title: 'Data Analytics & ML Intern',
    category: 'Data & AI',
    location: 'Boston, MA',
    arrangement: 'Hybrid',
    duration: '10 Weeks · Summer',
    stipend: '$30 / hr',
    postedAt: '4 days ago',
    deadline: 'Jan 12, 2027',
    daysLeft: 8,
    requiredSkills: ['Python', 'SQL', 'Data Visualization', 'Statistics'],
    preferredSkills: ['Pandas', 'Scikit-learn', 'Tableau'],
    softSkills: ['Analytical Thinking', 'Storytelling', 'Curiosity'],
    preferredIndustry: 'Data & Applied AI',
    minYearLevel: 2,
    description:
      'Analyze city mobility patterns and build clean executive visual reports that help transit planners reduce commuter wait times.',
    responsibilities: [
      'Clean, validate, and query multi-million-row transit datasets using SQL and Python.',
      'Design clear trend dashboards and present findings to partner city analysts.',
      'Prototype lightweight forecasting models with mentor oversight.',
    ],
    qualifications: [
      'Undergraduate student in Data Science, Statistics, CS, or Economics.',
      'Proficiency in Python and relational SQL queries.',
    ],
    preferredQualifications: [
      'Hands-on coursework with Pandas, Jupyter, or BI visualization tools.',
    ],
    benefits: [
      'Transit pass & hybrid commuter allowance',
      'Co-author published civic data briefs',
      'Structured SQL & ML mentorship workshops',
    ],
    isRecent: false,
  },
  {
    id: 'int-4',
    companyId: 'lumen',
    title: 'Mobile UX & React Native Intern',
    category: 'Software & Tech',
    location: 'San Diego, CA',
    arrangement: 'Remote',
    duration: '12 Weeks · Flexible',
    stipend: '$33 / hr',
    postedAt: '3 hours ago',
    deadline: 'Feb 02, 2027',
    daysLeft: 29,
    requiredSkills: ['React', 'TypeScript', 'Mobile UI', 'Figma'],
    preferredSkills: ['React Native', 'Accessibility', 'REST APIs'],
    softSkills: ['User Empathy', 'Communication', 'Adaptability'],
    preferredIndustry: 'Digital Health & Care',
    minYearLevel: 2,
    description:
      'Help patients navigate appointment check-ins effortlessly. Work alongside mobile architects to polish accessible mobile flows and offline-resilient screens.',
    responsibilities: [
      'Prototype and implement patient-facing mobile screens with clean typography and touch targets.',
      'Verify offline caching and graceful error recovery states on mobile viewports.',
      'Collaborate with clinical UX researchers during weekly testing sessions.',
    ],
    qualifications: [
      'Enrolled in BS CS, Information Systems, or Interactive Media.',
      'Demonstrated skill in React or React Native and responsive UI implementation.',
    ],
    preferredQualifications: [
      'Passion for healthcare accessibility and calm, intuitive design.',
    ],
    benefits: [
      'Flexible academic schedule alignment',
      'Wellness & ergonomic setup stipend',
      'Direct mentorship from Staff Mobile Engineers',
    ],
    isRecent: true,
  },
  {
    id: 'int-5',
    companyId: 'harbor',
    title: 'Product Management Intern',
    category: 'Business & Finance',
    location: 'Chicago, IL',
    arrangement: 'On-site',
    duration: '12 Weeks · Summer',
    stipend: '$31 / hr',
    postedAt: '6 days ago',
    deadline: 'Jan 15, 2027',
    daysLeft: 11,
    requiredSkills: ['Product Strategy', 'User Research', 'SQL', 'Figma'],
    preferredSkills: ['A/B Testing', 'Financial Modeling', 'Agile'],
    softSkills: ['Leadership', 'Communication', 'Prioritization'],
    preferredIndustry: 'Fintech & Student Banking',
    minYearLevel: 3,
    description:
      'Shape Harbor’s next-generation student budgeting assistant by synthesizing customer interviews, defining specs, and coordinating engineering & design sprints.',
    responsibilities: [
      'Author clear product requirement briefs and user journey maps.',
      'Analyze funnel conversion metrics and propose onboarding experiments.',
      'Facilitate weekly student advisory panels.',
    ],
    qualifications: [
      'Junior or Senior standing in Business, CS, Economics, or Engineering.',
      'Strong analytical storytelling and cross-functional communication.',
    ],
    preferredQualifications: [
      'Experience leading a campus club, hackathon project, or product case competition.',
    ],
    benefits: [
      'Housing assistance in downtown Chicago',
      'Executive shadow week & fintech speaker series',
      'Full-time APM program consideration',
    ],
    isRecent: false,
  },
  {
    id: 'int-6',
    companyId: 'cobalt',
    title: 'Digital Growth & Content Intern',
    category: 'Marketing',
    location: 'New York, NY',
    arrangement: 'Hybrid',
    duration: '10 Weeks · Spring/Summer',
    stipend: '$26 / hr',
    postedAt: '5 days ago',
    deadline: 'Jan 29, 2027',
    daysLeft: 25,
    requiredSkills: ['Content Strategy', 'Analytics', 'Copywriting', 'Figma'],
    preferredSkills: ['SEO', 'Email Lifecycle', 'Webflow'],
    softSkills: ['Creativity', 'Communication', 'Time Management'],
    preferredIndustry: 'Brand & Growth Strategy',
    minYearLevel: 2,
    description:
      'Craft clear launch narratives, design campaign assets, and measure organic acquisition experiments for climate and B2B software startups.',
    responsibilities: [
      'Write concise product launch stories, landing copy, and case studies.',
      'Build campaign performance summaries and test messaging variants.',
      'Assist brand designers with lightweight social and deck templates in Figma.',
    ],
    qualifications: [
      'Enrolled in Marketing, Communications, Business, or Design.',
      'Strong writing portfolio and comfort interpreting campaign metrics.',
    ],
    preferredQualifications: [
      'Experience running campus newsletter or club brand channels.',
    ],
    benefits: [
      'Hybrid Manhattan studio access',
      'Portfolio-ready client case studies',
      '1-on-1 creative director reviews',
    ],
    isRecent: false,
  },
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  fullName: 'Maya Lin',
  email: 'maya.lin@pacificstate.edu',
  university: 'Pacific State University',
  course: 'B.S. Computer Science & Human-Centered Design',
  yearLevel: '3rd Year (Junior)',
  yearNumber: 3,
  gpa: '3.82 / 4.00',
  graduationYear: 'May 2028',
  location: 'Seattle, WA',
  aboutMe:
    'Junior CS & Design student passionate about building calm, accessible web and mobile interfaces that simplify complex workflows for everyday users.',
  skills: ['React', 'TypeScript', 'Figma', 'UI/UX Design', 'Git', 'Mobile UI', 'Accessibility'],
  softSkills: ['Communication', 'Collaboration', 'User Empathy', 'Problem Solving'],
  careerInterests: ['Frontend Engineering', 'Product Design', 'Mobile UX', 'Design Systems'],
  preferredIndustries: ['Design Systems & Productivity', 'Digital Health & Care', 'Cloud & Developer Infrastructure'],
  preferredArrangement: 'Hybrid',
  strengths: [
    'Translating wireframes into clean, accessible React components',
    'Structured visual hierarchy and component-based thinking',
    'Cross-functional collaboration between engineering and design',
  ],
  areasForImprovement: [
    'Deepening automated testing (Vitest/Playwright) and REST API error handling',
    'Building stronger SQL & product analytics fluency',
  ],
  experiences: [
    {
      id: 'exp-1',
      role: 'Lead Student UI Developer',
      organization: 'PSU Campus Transit App',
      period: 'Sep 2025 – Present',
      description:
        'Redesigned live shuttle schedules with React & TypeScript, cutting mobile check-in steps by 40% for 6,000+ weekly student riders.',
    },
    {
      id: 'exp-2',
      role: 'UX Design Fellow',
      organization: 'Civic Hack Northwest',
      period: 'May 2025 – Aug 2025',
      description:
        'Partnered with a 4-person team to prototype an accessible scholarship finder and led 14 student usability interviews.',
    },
  ],
  resumeName: 'Maya_Lin_Resume_2027.pdf',
  resumeUpdated: 'Updated 4 days ago',
  portfolioLinks: {
    github: 'github.com/mayalin-dev',
    linkedin: 'linkedin.com/in/mayalin-psu',
    portfolio: 'mayalin.design',
  },
  selfAssessmentCompleted: true,
  technicalRatings: {
    React: 4,
    TypeScript: 4,
    Figma: 5,
    'UI/UX Design': 4,
    Git: 4,
    'Mobile UI': 4,
    Accessibility: 4,
    'REST APIs': 3,
    SQL: 2,
    Python: 2,
  },
  softSkillRatings: {
    Communication: 5,
    Collaboration: 5,
    'User Empathy': 5,
    'Problem Solving': 4,
    Leadership: 4,
  },
};

export const INITIAL_APPLICATIONS: ApplicationItem[] = [
  {
    id: 'app-1',
    internshipId: 'int-1',
    status: 'Interview Scheduled',
    appliedDate: 'Dec 04, 2026',
    lastUpdated: '2 hours ago',
    matchAtApply: 91,
    coverNote:
      'Excited to bring my experience building accessible campus transit React components to Veridian Labs’ Core Experience team.',
    interviewDetails: {
      date: 'Dec 16, 2026',
      time: '10:30 AM PST',
      where: 'Google Meet · Veridian Design Studio Room B',
      format: 'Video Call · Portfolio + Technical Walkthrough',
      interviewer: 'Elena Vance, Staff Product Designer',
      completed: false,
    },
    timeline: [
      {
        id: 't1',
        status: 'Submitted',
        title: 'Application Submitted',
        description: 'Resume, portfolio link, and qualification profile sent to Veridian Labs.',
        date: 'Dec 04, 2026 · 9:15 AM',
        completed: true,
      },
      {
        id: 't2',
        status: 'Under Review',
        title: 'Recruiter Screening',
        description: 'University Talent team reviewed your React + Figma coursework and project portfolio.',
        date: 'Dec 06, 2026 · 2:40 PM',
        completed: true,
      },
      {
        id: 't3',
        status: 'Shortlisted',
        title: 'Shortlisted by Hiring Team',
        description: 'Selected among top 8% of applicants for the Summer Core Experience cohort.',
        date: 'Dec 09, 2026 · 11:10 AM',
        completed: true,
      },
      {
        id: 't4',
        status: 'Interview Scheduled',
        title: 'Interview Scheduled',
        description: '45-minute portfolio & frontend pairing conversation confirmed for Dec 16.',
        date: 'Dec 12, 2026 · 6:00 PM',
        completed: true,
        current: true,
      },
    ],
  },
  {
    id: 'app-2',
    internshipId: 'int-2',
    status: 'Interviewed',
    appliedDate: 'Dec 07, 2026',
    lastUpdated: 'Yesterday',
    matchAtApply: 85,
    coverNote:
      'Looking forward to contributing TypeScript frontend architecture and resilient UI states to Northstar’s cloud console.',
    interviewDetails: {
      date: 'Dec 11, 2026',
      time: '2:00 PM PST',
      where: 'Northstar Campus Link · Video Panel',
      format: 'Completed Technical & Architecture Interview',
      interviewer: 'Marcus Chen, Engineering Manager',
      completed: true,
    },
    timeline: [
      {
        id: 't2-1',
        status: 'Submitted',
        title: 'Application Submitted',
        description: 'Profile and GitHub links received by Northstar Systems.',
        date: 'Dec 07, 2026 · 4:20 PM',
        completed: true,
      },
      {
        id: 't2-2',
        status: 'Under Review',
        title: 'Engineering Review',
        description: 'Frontend platform lead reviewed your campus transit code sample.',
        date: 'Dec 09, 2026 · 1:05 PM',
        completed: true,
      },
      {
        id: 't2-3',
        status: 'Shortlisted',
        title: 'Shortlisted for Interview',
        description: 'Selected for technical pairing session.',
        date: 'Dec 10, 2026 · 11:00 AM',
        completed: true,
      },
      {
        id: 't2-4',
        status: 'Interviewed',
        title: 'Interview Completed',
        description: 'Completed 45-min technical interview at Northstar Campus Link · Video Panel. Awaiting final OJT placement decision.',
        date: 'Dec 11, 2026 · 2:00 PM PST',
        completed: true,
        current: true,
      },
    ],
  },
  {
    id: 'app-3',
    internshipId: 'int-5',
    status: 'Under Review',
    appliedDate: 'Dec 10, 2026',
    lastUpdated: '2 days ago',
    matchAtApply: 68,
    coverNote: 'Interested in applying human-centered user research to student financial clarity.',
    timeline: [
      {
        id: 't3-1',
        status: 'Submitted',
        title: 'Application Submitted',
        description: 'Application delivered to Harbor Financial campus recruiting.',
        date: 'Dec 10, 2026 · 10:00 AM',
        completed: true,
      },
      {
        id: 't3-2',
        status: 'Under Review',
        title: 'Application Under Review',
        description: 'Currently being evaluated by the Product Management intern committee.',
        date: 'Dec 11, 2026 · 9:30 AM',
        completed: true,
        current: true,
      },
    ],
  },
  {
    id: 'app-4',
    internshipId: 'int-6',
    status: 'OJT Eligible',
    appliedDate: 'Nov 18, 2026',
    lastUpdated: 'Nov 30, 2026',
    matchAtApply: 76,
    coverNote: 'Submitted editorial & brand design samples from Civic Hack Northwest.',
    interviewDetails: {
      date: 'Nov 26, 2026',
      time: '1:00 PM EST',
      where: 'Cobalt Studio · Hybrid (Manhattan / Zoom)',
      format: 'Final Studio Interview (Completed)',
      interviewer: 'Jordan Reyes, Growth Lead',
      completed: true,
    },
    ojtPlacement: {
      site: 'Cobalt Studio · Hybrid (New York / Remote)',
      startDate: 'Starts Jan 19, 2027',
      requiredHours: '480 OJT Hours',
      supervisor: 'Jordan Reyes, Growth Lead',
      endorsementReady: true,
    },
    timeline: [
      {
        id: 't4-1',
        status: 'Submitted',
        title: 'Application Submitted',
        description: 'Submitted initial portfolio & writing sample.',
        date: 'Nov 18, 2026',
        completed: true,
      },
      {
        id: 't4-2',
        status: 'Under Review',
        title: 'Portfolio Review',
        description: 'Creative team reviewed design & copywriting samples.',
        date: 'Nov 21, 2026',
        completed: true,
      },
      {
        id: 't4-3',
        status: 'Interviewed',
        title: 'Final Studio Chat Completed',
        description: 'Completed 30-minute conversation with Growth Lead.',
        date: 'Nov 26, 2026',
        completed: true,
      },
      {
        id: 't4-4',
        status: 'OJT Eligible',
        title: 'Cleared & Eligible for OJT',
        description: 'Approved for OJT deployment (480 hrs). University endorsement & MOA ready for Jan 19 start.',
        date: 'Nov 30, 2026',
        completed: true,
        current: true,
      },
    ],
  },
  {
    id: 'app-5',
    internshipId: 'int-3',
    status: 'Rejected',
    appliedDate: 'Nov 12, 2026',
    lastUpdated: 'Nov 24, 2026',
    matchAtApply: 54,
    coverNote: 'Applied to explore civic transit data storytelling.',
    timeline: [
      {
        id: 't5-1',
        status: 'Submitted',
        title: 'Application Submitted',
        description: 'Sent academic transcript and resume.',
        date: 'Nov 12, 2026',
        completed: true,
      },
      {
        id: 't5-2',
        status: 'Under Review',
        title: 'Technical Screening',
        description: 'Reviewed Python & SQL statistical modeling prerequisites.',
        date: 'Nov 19, 2026',
        completed: true,
      },
      {
        id: 't5-3',
        status: 'Rejected',
        title: 'Position Filled / Not Selected',
        description: 'Team prioritized candidates with advanced Python & Pandas modeling coursework.',
        date: 'Nov 24, 2026',
        completed: true,
        current: true,
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    category: 'Interviews',
    title: 'Interview Confirmed · Veridian Labs',
    message: 'Your 45-min Portfolio & Technical Walkthrough is scheduled for Dec 16 at 10:30 AM PST.',
    timestamp: '2 hours ago',
    read: false,
    target: { type: 'application', id: 'app-1' },
  },
  {
    id: 'notif-2',
    category: 'Recommendations',
    title: 'New 89% Match: Mobile UX & React Native Intern',
    message: 'Lumen Health Tech just posted a Remote role matching 4 of your core skills.',
    timestamp: '3 hours ago',
    read: false,
    target: { type: 'internship', id: 'int-4' },
  },
  {
    id: 'notif-3',
    category: 'Applications',
    title: 'Shortlisted at Northstar Systems',
    message: 'Your Software Engineering Intern application moved to Shortlisted status.',
    timestamp: 'Yesterday',
    read: false,
    target: { type: 'application', id: 'app-2' },
  },
  {
    id: 'notif-4',
    category: 'Deadlines',
    title: 'Deadline Reminder: 8 Days Left',
    message: 'Meridian Analytics closes Data Analytics & ML Intern applications on Jan 12.',
    timestamp: '2 days ago',
    read: true,
    target: { type: 'internship', id: 'int-3' },
  },
  {
    id: 'notif-5',
    category: 'System',
    title: 'Boost Your Match Accuracy',
    message: 'Update your REST APIs and SQL self-assessment ratings to unlock refined matches.',
    timestamp: '4 days ago',
    read: true,
    target: { type: 'assessment' },
  },
];

export const CAREER_TIPS: CareerTip[] = [
  {
    id: 'tip-1',
    tag: 'Qualification Match',
    title: 'Bridge Missing Skills Before Applying',
    readTime: '2 min read',
    summary:
      'Hiring teams don’t expect 100% perfection on intern applications—showing one small weekend project covering a missing skill raises callback odds noticeably.',
    keyTakeaways: [
      'Aim for 75%+ match roles first, then inspect 1–2 missing preferred skills.',
      'Add concise metric-driven bullets to campus projects on your Resume/CV.',
      'Keep your Self-Assessment updated after each completed semester course.',
    ],
  },
  {
    id: 'tip-2',
    tag: 'Interview Prep',
    title: 'Structuring a 10-Minute Portfolio Walkthrough',
    readTime: '3 min read',
    summary:
      'Lead with the user problem, your specific technical or design decisions, one trade-off you navigated, and the measurable student outcome.',
    keyTakeaways: [
      'Spend 60% of the time on your process and trade-offs, not just final screenshots.',
      'Prepare a calm 60-second summary of your role in team projects.',
    ],
  },
];

export const FAQS = [
  {
    q: 'How does INTERCONNECT calculate my Match Percentage?',
    a: 'Your match score weighs required technical skills (40%), academic qualification & year alignment (20%), relevant experience & projects (15%), soft skills (15%), and preferred industry/work arrangement (10%). Updating your Self-Assessment recalculates scores immediately.',
  },
  {
    q: 'Can I view my saved internships and applications offline?',
    a: 'Yes. INTERCONNECT caches your dashboard, saved internships, match breakdowns, and active application timelines locally so you can review them on campus transit without connectivity.',
  },
  {
    q: 'How do recruiters see my profile and self-assessment?',
    a: 'Recruiters only see your public Student Profile, Resume/CV, and portfolio links when you apply or enable Recruiter Discovery in Privacy Settings. Self-assessment improvement gaps remain private to you.',
  },
  {
    q: 'Can I withdraw an application after submitting?',
    a: 'Yes. Open Applications, select the role to view its timeline, and choose Withdraw Application. A confirmation dialog prevents accidental withdrawals.',
  },
];

export const RECENT_SEARCHES_DEFAULT = ['React TypeScript', 'Remote UX', 'Product Design', 'Summer 2027'];
export const SUGGESTED_KEYWORDS = ['Figma', 'Mobile UI', 'Frontend', 'Data Analytics', 'Hybrid', 'Accessibility'];

/**
 * Deterministic, live qualification match engine that reacts to profile + self-assessment updates.
 */
export function computeMatchBreakdown(internship: Internship, profile: StudentProfile): MatchBreakdown {
  const studentSkillSet = new Set(profile.skills.map((s) => s.toLowerCase()));
  const studentSoftSet = new Set(profile.softSkills.map((s) => s.toLowerCase()));

  const matchedReq = internship.requiredSkills.filter((s) => studentSkillSet.has(s.toLowerCase()));
  const matchedPref = internship.preferredSkills.filter((s) => studentSkillSet.has(s.toLowerCase()));
  const missingReq = internship.requiredSkills.filter((s) => !studentSkillSet.has(s.toLowerCase()));
  const missingPref = internship.preferredSkills.filter((s) => !studentSkillSet.has(s.toLowerCase()));

  // Weight technical rating proficiency if present
  const reqScoreRatio =
    internship.requiredSkills.length === 0
      ? 1
      : internship.requiredSkills.reduce((acc, skill) => {
          if (!studentSkillSet.has(skill.toLowerCase())) return acc;
          const rating = profile.technicalRatings[skill] ?? 3;
          return acc + (0.75 + (rating / 5) * 0.25);
        }, 0) / internship.requiredSkills.length;

  const prefScoreRatio =
    internship.preferredSkills.length === 0
      ? 1
      : matchedPref.length / internship.preferredSkills.length;

  const skillsCompatibility = Math.min(99, Math.round((reqScoreRatio * 0.78 + prefScoreRatio * 0.22) * 100));

  const yearMet = profile.yearNumber >= internship.minYearLevel;
  const qualificationAlignment = yearMet
    ? Math.min(98, 86 + (profile.gpa.startsWith('3.8') || profile.gpa.startsWith('3.9') ? 10 : 6))
    : 64;

  const experienceBase = Math.min(2, profile.experiences.length) * 32 + 24;
  const experienceRelevance = Math.min(96, experienceBase + (matchedReq.length >= 2 ? 8 : 0));

  const industryMatch = profile.preferredIndustries.includes(internship.preferredIndustry);
  const arrangementMatch =
    profile.preferredArrangement === 'Any' || profile.preferredArrangement === internship.arrangement;
  const industryFit = Math.min(98, (industryMatch ? 72 : 48) + (arrangementMatch ? 24 : 12));

  const matchedSoft = internship.softSkills.filter((s) => studentSoftSet.has(s.toLowerCase()));
  const softSkillsFit = Math.min(
    98,
    Math.round(58 + (matchedSoft.length / Math.max(1, internship.softSkills.length)) * 38)
  );

  const overall = Math.min(
    98,
    Math.max(
      42,
      Math.round(
        skillsCompatibility * 0.42 +
          qualificationAlignment * 0.2 +
          experienceRelevance * 0.16 +
          softSkillsFit * 0.12 +
          industryFit * 0.1
      )
    )
  );

  let label = "You're building toward this role";
  if (overall >= 85) label = "You're a strong match for this internship!";
  else if (overall >= 72) label = "You're a solid match with minor gaps.";
  else if (overall >= 58) label = 'Moderate match — strengthen key skills first.';

  const missingQualifications: string[] = [
    ...missingReq.map((s) => `Required skill: ${s}`),
    ...missingPref.slice(0, 2).map((s) => `Preferred skill: ${s}`),
  ];
  if (!yearMet) {
    missingQualifications.push(`Academic standing: Year ${internship.minYearLevel}+ preferred`);
  }

  const suggestedImprovements: MatchBreakdown['suggestedImprovements'] = [];
  if (missingReq.length > 0) {
    suggestedImprovements.push({
      id: 'imp-req',
      title: `Add or build foundational proficiency in ${missingReq[0]}`,
      impact: `+${Math.min(12, Math.round(100 / Math.max(2, internship.requiredSkills.length)))}% match boost`,
      actionType: 'assessment',
    });
  }
  if (missingPref.length > 0) {
    suggestedImprovements.push({
      id: 'imp-pref',
      title: `Highlight ${missingPref[0]} coursework or project example`,
      impact: '+4% qualification score',
      actionType: 'profile',
    });
  }
  if (!profile.portfolioLinks.portfolio) {
    suggestedImprovements.push({
      id: 'imp-port',
      title: 'Link a public portfolio or GitHub case study',
      impact: '+5% recruiter confidence',
      actionType: 'profile',
    });
  }
  if (suggestedImprovements.length === 0) {
    suggestedImprovements.push({
      id: 'imp-polish',
      title: 'Tailor your cover note to reference specific team responsibilities',
      impact: 'Higher shortlist rate',
      actionType: 'assessment',
    });
  }

  const comparisonItems: MatchBreakdown['comparisonItems'] = [
    {
      criterion: 'Academic Standing',
      required: `Year ${internship.minYearLevel}+ Undergraduate`,
      student: profile.yearLevel,
      status: yearMet ? 'met' : 'partial',
    },
    {
      criterion: 'Core Technical Skills',
      required: internship.requiredSkills.join(', '),
      student:
        matchedReq.length > 0
          ? `${matchedReq.length}/${internship.requiredSkills.length} matched (${matchedReq.join(', ')})`
          : 'No direct core matches yet',
      status:
        matchedReq.length === internship.requiredSkills.length
          ? 'met'
          : matchedReq.length >= Math.ceil(internship.requiredSkills.length / 2)
          ? 'partial'
          : 'missing',
    },
    {
      criterion: 'Preferred Skills',
      required: internship.preferredSkills.join(', '),
      student:
        matchedPref.length > 0 ? `${matchedPref.join(', ')}` : 'Opportunity to grow',
      status: matchedPref.length >= 2 ? 'met' : matchedPref.length === 1 ? 'partial' : 'missing',
    },
    {
      criterion: 'Work Arrangement',
      required: `${internship.arrangement} (${internship.location})`,
      student: `Prefers ${profile.preferredArrangement}`,
      status: arrangementMatch ? 'met' : 'partial',
    },
    {
      criterion: 'Relevant Experience',
      required: 'Coursework or practical project exposure',
      student: `${profile.experiences.length} documented experience(s)`,
      status: profile.experiences.length >= 1 ? 'met' : 'missing',
    },
  ];

  return {
    overall,
    label,
    skillsCompatibility,
    qualificationAlignment,
    experienceRelevance,
    industryFit,
    softSkillsFit,
    matchedSkills: [...matchedReq, ...matchedPref],
    missingQualifications,
    suggestedImprovements,
    comparisonItems,
  };
}

export const TEMP_PROFILES: TempProfile[] = [
  {
    id: 'tp-elena',
    name: 'Elena Vance',
    handle: '@elenavance_vl',
    verified: true,
    role: 'Staff Product Designer',
    organization: 'Veridian Labs',
    initials: 'EV',
    tone: '#34495E',
    bannerGradient: 'linear-gradient(135deg, #34495E 0%, #607D94 100%)',
    location: 'Austin, TX',
    joined: 'Joined March 2023',
    followers: '2.4K',
    following: '318',
    bio: 'Leading Core Experience & Design Systems at Veridian Labs. Interviewing Summer 2027 Frontend & Design interns. Calm UI + accessibility.',
    online: true,
    responseTime: 'Usually replies in ~15 min',
    quickReplies: [
      'Confirming Dec 16 at 10:30 AM PST!',
      'Should I prepare a live React demo?',
      'Sharing my updated Figma case study',
    ],
    posts: [
      {
        id: 'p-elena-1',
        text: 'Reviewing Summer 2027 Frontend & Product Design intern portfolios this week. Love seeing students explain trade-offs in their component architecture!',
        timestamp: '2h',
        likes: 84,
        replies: 12,
        tag: 'Design Systems',
      },
      {
        id: 'p-elena-2',
        text: 'Tip for upcoming portfolio walkthroughs: spend 2 minutes on the user problem before jumping into polished screens. Clarity beats flash every time.',
        timestamp: '2d',
        likes: 142,
        replies: 19,
        tag: 'Interview Advice',
      },
    ],
  },
  {
    id: 'tp-marcus',
    name: 'Marcus Chen',
    handle: '@mchen_northstar',
    verified: true,
    role: 'Engineering Manager',
    organization: 'Northstar Systems',
    initials: 'MC',
    tone: '#49647A',
    bannerGradient: 'linear-gradient(135deg, #2C3E50 0%, #49647A 100%)',
    location: 'Seattle, WA',
    joined: 'Joined August 2022',
    followers: '1.9K',
    following: '204',
    bio: 'Web Platform Lead at Northstar Systems. Mentoring university SWE interns on TypeScript observability tools & resilient web apps.',
    online: true,
    responseTime: 'Usually replies within 1 hour',
    quickReplies: [
      'Thank you for shortlisting my profile!',
      'What tech stack does the team use?',
      'I am free Tuesday or Thursday afternoon.',
    ],
    posts: [
      {
        id: 'p-marcus-1',
        text: 'Just sent out shortlist invites for Northstar’s Summer Web Engineering cohort. Excited to meet builders shipping real React + TypeScript projects!',
        timestamp: '1d',
        likes: 67,
        replies: 9,
        tag: 'SWE Cohort',
      },
      {
        id: 'p-marcus-2',
        text: 'Clean Git commit histories and thoughtful error handling in student projects stand out immediately during technical review.',
        timestamp: '5d',
        likes: 118,
        replies: 14,
        tag: 'Engineering',
      },
    ],
  },
  {
    id: 'tp-priya',
    name: 'Dr. Priya Nair',
    handle: '@priyanair_psu',
    verified: true,
    role: 'Career & Internship Advisor',
    organization: 'Pacific State University',
    initials: 'PN',
    tone: '#607D94',
    bannerGradient: 'linear-gradient(135deg, #49647A 0%, #8299AA 100%)',
    location: 'Pacific State Campus',
    joined: 'Joined September 2021',
    followers: '4.1K',
    following: '512',
    bio: 'Faculty Internship Coordinator for CS & Design undergraduates. Happy to review portfolios, resumes & academic credit timelines.',
    online: false,
    responseTime: 'Replies same academic day',
    quickReplies: [
      'Can you review my Veridian prep deck?',
      'How do I register internship credits?',
      'Thank you for the feedback!',
    ],
    posts: [
      {
        id: 'p-priya-1',
        text: 'Office hours reminder: Juniors & Sophomores interviewing before winter break can DM me for a 15-minute mock portfolio check.',
        timestamp: '6h',
        likes: 95,
        replies: 16,
        tag: 'Campus Career',
      },
    ],
  },
  {
    id: 'tp-claire',
    name: 'Claire Bennett',
    handle: '@claire_lumen',
    verified: true,
    role: 'University Talent Partner',
    organization: 'Lumen Health Tech',
    initials: 'CB',
    tone: '#3D566E',
    bannerGradient: 'linear-gradient(135deg, #34495E 0%, #526B80 100%)',
    location: 'San Diego, CA',
    joined: 'Joined January 2024',
    followers: '1.3K',
    following: '289',
    bio: 'Hiring Mobile UX & React Native interns passionate about accessible patient care. Remote-friendly spring & summer tracks.',
    online: true,
    responseTime: 'Active now',
    quickReplies: [
      'I’d love to learn about the Mobile UX role!',
      'Is the internship flexible with classes?',
      'Just viewed the 87% match details.',
    ],
    posts: [
      {
        id: 'p-claire-1',
        text: 'We just opened our Remote Mobile UX & React Native Intern track at Lumen Health Tech—open to 2nd & 3rd year students!',
        timestamp: '3h',
        likes: 54,
        replies: 7,
        tag: 'Now Hiring',
      },
    ],
  },
  {
    id: 'tp-jordan',
    name: 'Jordan Kim',
    handle: '@jordankim_dev',
    verified: true,
    role: '2026 Returning Intern',
    organization: 'Cobalt Studio',
    initials: 'JK',
    tone: '#526B80',
    bannerGradient: 'linear-gradient(135deg, #526B80 0%, #8299AA 100%)',
    location: 'New York, NY',
    joined: 'Joined October 2023',
    followers: '890',
    following: '410',
    bio: 'Senior CS peer mentor & former Veridian/Cobalt intern. Ask me anything about portfolio walkthroughs & balancing classes!',
    online: false,
    responseTime: 'Replies in the evening',
    quickReplies: [
      'How was the Veridian portfolio chat?',
      'Any tips for the technical walkthrough?',
      'Appreciate your advice!',
    ],
    posts: [
      {
        id: 'p-jordan-1',
        text: 'Year ago I was nervous before my first internship walkthrough—rehearsing a calm 60-second intro made all the difference. You got this!',
        timestamp: '1d',
        likes: 129,
        replies: 21,
        tag: 'Peer Mentor',
      },
    ],
  },
];

export const INITIAL_MESSAGE_THREADS: MessageThread[] = [
  {
    profileId: 'tp-elena',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        sender: 'them',
        text: 'Hi Maya! Our team loved your PSU Campus Transit redesign—especially the accessible React components.',
        timestamp: '10:15 AM',
      },
      {
        id: 'm2',
        sender: 'me',
        text: 'Thank you so much, Elena! I’m really excited about the Frontend & Product Design Intern role at Veridian Labs.',
        timestamp: '10:22 AM',
      },
      {
        id: 'm3',
        sender: 'them',
        text: 'Your 45-minute Portfolio & Technical Walkthrough is confirmed for Dec 16 at 10:30 AM PST. Let me know if you have any questions beforehand!',
        timestamp: '2h ago',
      },
    ],
  },
  {
    profileId: 'tp-marcus',
    unreadCount: 1,
    messages: [
      {
        id: 'm4',
        sender: 'them',
        text: 'Hi Maya — Marcus from Northstar Systems here. You’ve been shortlisted for our Summer Web Engineering Intern cohort!',
        timestamp: 'Yesterday',
      },
      {
        id: 'm5',
        sender: 'them',
        text: 'Feel free to message me your preferred time slots next week for a quick 25-minute intro call.',
        timestamp: 'Yesterday',
      },
    ],
  },
  {
    profileId: 'tp-claire',
    unreadCount: 1,
    messages: [
      {
        id: 'm6',
        sender: 'them',
        text: 'Hi Maya! Your profile came up as a strong match for our Remote Mobile UX & React Native Intern opening at Lumen Health Tech. Happy to chat if you’re interested!',
        timestamp: '3h ago',
      },
    ],
  },
  {
    profileId: 'tp-priya',
    unreadCount: 0,
    messages: [
      {
        id: 'm7',
        sender: 'me',
        text: 'Hi Dr. Nair, I updated my Self-Assessment and got a 90% match with Veridian Labs!',
        timestamp: 'Dec 10',
      },
      {
        id: 'm8',
        sender: 'them',
        text: 'Wonderful progress, Maya! Focus on highlighting your Design Systems trade-offs during your walkthrough.',
        timestamp: 'Dec 10',
      },
    ],
  },
];

