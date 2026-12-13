import { computeMatchBreakdown } from '../data/mockData';
import { Company, Internship, StudentProfile } from '../types';

export interface AiMatchedCompany {
  internship: Internship;
  company: Company;
  score: number;
  matchedSkills: string[];
  inferredSkills: string[];
  missingSkills: string[];
  rationale: string;
}

export interface AiAnalysisResponse {
  summary: string;
  extractedSkills: string[];
  matches: AiMatchedCompany[];
  prepPlan: string[];
}

/**
 * Semantic skill & keyword map for OJT / internship matching.
 * Allows natural-language student descriptions (e.g. "web dev", "html", "ml", "ui")
 * to map accurately to OJT company requirements.
 */
const SKILL_SYNONYMS: Record<string, string[]> = {
  React: ['react', 'reactjs', 'react.js', 'frontend', 'front-end', 'web dev', 'web development', 'spa', 'next', 'nextjs'],
  TypeScript: ['typescript', 'ts', 'javascript', 'js', 'es6', 'web app'],
  Figma: ['figma', 'wireframe', 'wireframing', 'prototype', 'prototyping', 'mockup'],
  'UI/UX Design': ['ui', 'ux', 'ui/ux', 'design', 'user interface', 'user experience', 'usability', 'hci', 'human centered'],
  'Design Systems': ['design system', 'component library', 'tokens', 'storybook'],
  Accessibility: ['accessibility', 'a11y', 'wcag', 'screen reader', 'inclusive'],
  'CSS Architecture': ['css', 'tailwind', 'scss', 'sass', 'styling', 'responsive'],
  'Mobile UI': ['mobile', 'ios', 'android', 'app design', 'mobile ui', 'flutter'],
  'React Native': ['react native', 'expo', 'cross-platform', 'mobile app'],
  'REST APIs': ['api', 'apis', 'rest', 'backend', 'fetch', 'http', 'json', 'node', 'nodejs', 'express'],
  Git: ['git', 'github', 'gitlab', 'version control'],
  Testing: ['testing', 'jest', 'vitest', 'playwright', 'cypress', 'qa', 'unit test'],
  Python: ['python', 'py', 'jupyter', 'flask', 'django', 'scripting'],
  SQL: ['sql', 'postgres', 'mysql', 'database', 'databases', 'sqlite', 'query'],
  'Data Visualization': ['visualization', 'charts', 'dashboard', 'tableau', 'powerbi', 'power bi', 'analytics', 'bi'],
  Statistics: ['statistics', 'stats', 'probability', 'regression', 'math'],
  Pandas: ['pandas', 'numpy', 'data cleaning', 'dataframe'],
  'Scikit-learn': ['ml', 'machine learning', 'scikit', 'ai', 'model', 'predictive'],
  'Product Strategy': ['product', 'pm', 'roadmap', 'strategy', 'specs', 'prd'],
  'User Research': ['research', 'interviews', 'usability testing', 'survey', 'user research'],
  'Content Strategy': ['content', 'marketing', 'social media', 'campaign', 'brand'],
  Copywriting: ['writing', 'copywriting', 'blog', 'editorial', 'storytelling'],
  Analytics: ['analytics', 'metrics', 'funnel', 'seo', 'growth'],
};

export function extractSkillsFromPrompt(prompt: string, profile: StudentProfile): {
  explicitAndInferred: string[];
  preferredArrangement?: 'Remote' | 'Hybrid' | 'On-site';
} {
  const lower = prompt.toLowerCase();
  const found = new Set<string>(profile.skills);

  for (const [canonical, keywords] of Object.entries(SKILL_SYNONYMS)) {
    if (lower.includes(canonical.toLowerCase()) || keywords.some((kw) => lower.includes(kw))) {
      found.add(canonical);
    }
  }

  let preferredArrangement: 'Remote' | 'Hybrid' | 'On-site' | undefined;
  if (lower.includes('remote') || lower.includes('wfh') || lower.includes('work from home')) {
    preferredArrangement = 'Remote';
  } else if (lower.includes('hybrid')) {
    preferredArrangement = 'Hybrid';
  } else if (lower.includes('onsite') || lower.includes('on-site') || lower.includes('office')) {
    preferredArrangement = 'On-site';
  }

  return {
    explicitAndInferred: Array.from(found),
    preferredArrangement,
  };
}

export function runAiOjtMatcher(
  prompt: string,
  profile: StudentProfile,
  internships: Internship[],
  companies: Record<string, Company>,
  focusInternshipId?: string
): AiAnalysisResponse {
  const cleanPrompt = prompt.trim();
  const { explicitAndInferred, preferredArrangement } = extractSkillsFromPrompt(cleanPrompt, profile);
  const profileSkillSet = new Set(profile.skills.map((s) => s.toLowerCase()));
  const inferredOnly = explicitAndInferred.filter((s) => !profileSkillSet.has(s.toLowerCase()));

  const augmentedProfile: StudentProfile = {
    ...profile,
    skills: explicitAndInferred,
    preferredArrangement: preferredArrangement ?? profile.preferredArrangement,
  };

  const matches: AiMatchedCompany[] = internships
    .map((internship) => {
      const company = companies[internship.companyId];
      const breakdown = computeMatchBreakdown(internship, augmentedProfile);

      // Boost slightly if user explicitly mentioned company, role, or category keywords
      const lower = cleanPrompt.toLowerCase();
      let bonus = 0;
      if (lower) {
        if (lower.includes(company.name.toLowerCase())) bonus += 6;
        if (lower.includes(internship.category.split('&')[0].trim().toLowerCase())) bonus += 4;
        if (preferredArrangement && internship.arrangement === preferredArrangement) bonus += 4;
      }

      const finalScore = Math.min(98, breakdown.overall + bonus);
      const matchedSkills = breakdown.matchedSkills;
      const missingSkills = [...internship.requiredSkills, ...internship.preferredSkills].filter(
        (s) => !explicitAndInferred.some((st) => st.toLowerCase() === s.toLowerCase())
      );

      const coreMatched = internship.requiredSkills.filter((s) =>
        explicitAndInferred.some((st) => st.toLowerCase() === s.toLowerCase())
      );

      let rationale = '';
      if (coreMatched.length === internship.requiredSkills.length) {
        rationale = `Strong OJT fit: your ${coreMatched.slice(0, 3).join(', ')} background covers all required skills for ${company.name}.`;
      } else if (coreMatched.length >= 2) {
        rationale = `Good OJT alignment via ${coreMatched.join(' & ')}. Picking up ${missingSkills[0] ?? 'role tools'} will boost your shortlist odds.`;
      } else {
        rationale = `Stretch OJT option at ${company.name}—strong learning opportunity if you build ${internship.requiredSkills.slice(0, 2).join(' and ')}.`;
      }

      if (preferredArrangement && internship.arrangement === preferredArrangement) {
        rationale += ` Matches your ${preferredArrangement} arrangement preference.`;
      }

      return {
        internship,
        company,
        score: finalScore,
        matchedSkills,
        inferredSkills: inferredOnly.filter((s) =>
          [...internship.requiredSkills, ...internship.preferredSkills].includes(s)
        ),
        missingSkills: missingSkills.slice(0, 3),
        rationale,
      };
    })
    .sort((a, b) => {
      if (focusInternshipId) {
        if (a.internship.id === focusInternshipId) return -1;
        if (b.internship.id === focusInternshipId) return 1;
      }
      return b.score - a.score;
    });

  const top = matches[0];
  const summary = cleanPrompt
    ? `Analyzed your skills (${explicitAndInferred.slice(0, 5).join(', ')}${
        explicitAndInferred.length > 5 ? ` +${explicitAndInferred.length - 5} more` : ''
      })${preferredArrangement ? ` for ${preferredArrangement} OJT roles` : ''}. ${
        top.company.name
      } ranks #1 at ${top.score}% compatibility.`
    : `Based on your ${profile.course} profile and ${profile.skills.length} verified skills, ${top.company.name} (${top.score}%) and ${matches[1].company.name} (${matches[1].score}%) are your strongest OJT company matches.`;

  const prepPlan = [
    top.missingSkills.length > 0
      ? `Spend 3–5 days building a small demo using ${top.missingSkills[0]} to close the top skill gap at ${top.company.name}.`
      : `Polish 1 concise case study showing ${top.matchedSkills.slice(0, 2).join(' + ')} impact for ${top.company.name}.`,
    `Highlight your "${profile.experiences[0]?.role ?? 'campus project'}" work in your OJT cover note.`,
    `Message ${top.company.name}'s verified recruiter in Messages once your portfolio link is updated.`,
  ];

  return {
    summary,
    extractedSkills: explicitAndInferred,
    matches,
    prepPlan,
  };
}

export function buildSingleRoleAiSummary(
  internship: Internship,
  company: Company,
  profile: StudentProfile
): string {
  const breakdown = computeMatchBreakdown(internship, profile);
  const reqMatched = internship.requiredSkills.filter((s) =>
    profile.skills.some((ps) => ps.toLowerCase() === s.toLowerCase())
  );
  const missing = internship.requiredSkills.filter(
    (s) => !profile.skills.some((ps) => ps.toLowerCase() === s.toLowerCase())
  );

  if (missing.length === 0) {
    return `At ${breakdown.overall}% overall fit, you cover 100% of ${company.name}'s required OJT skills (${reqMatched.join(', ')}). Adding ${
      internship.preferredSkills[0] ?? 'a project demo'
    } will make your application stand out even further.`;
  }
  return `At ${breakdown.overall}% fit, you match ${reqMatched.length} of ${internship.requiredSkills.length} core skills (${
    reqMatched.join(', ') || 'foundational coursework'
  }). Building ${missing.slice(0, 2).join(' & ')} is the fastest way to raise your OJT readiness for ${company.name}.`;
}
