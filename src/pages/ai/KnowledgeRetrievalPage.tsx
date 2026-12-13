import AiServicePageTemplate, {
  type AiServicePageConfig,
} from '@/components/AiServicePageTemplate';

const config: AiServicePageConfig = {
  slug: 'knowledge-retrieval',
  routePath: '/ai/knowledge-retrieval',
  metaTitle: 'Smart Knowledge & Help Assistants | Suraj Negi',
  metaDescription:
    'Connect approved guides, FAQs, and service documentation so visitors and teams get accurate answers grounded in your business sources.',
  eyebrow: 'Smart Knowledge & Help',
  title: 'Answers Grounded in Your',
  highlightText: 'Approved Business Docs & FAQs',
  subtitle:
    'Organize service guides, policies, and help articles so visitors and team members get clear answers tied to your actual documentation—with safe fallbacks when details are not covered.',
  theme: {
    pill: 'border-amber-400/30 bg-amber-500/15 text-amber-300',
    gradientText: 'from-amber-300 via-orange-300 to-yellow-200',
    primaryBtn: 'bg-amber-600 hover:bg-amber-500 shadow-amber-500/25',
    glowBorder: 'border-amber-500/25',
    activeTab: 'border-amber-400 bg-amber-600 text-white',
    accentBullet: 'text-amber-400',
  },
  scenarios: [
    {
      label: 'Visitor Help',
      badge: 'SELF-SERVICE ANSWERS',
      headline: 'Help visitors find answers about services, process & policies',
      detail:
        'Surface clear, accurate responses from your approved FAQs and service docs, and guide visitors to contact you when they need custom help.',
      highlights: [
        'Fast answers to common service & process questions',
        'Points users to relevant pages or contact options',
        'Avoids inventing pricing or terms not in your docs',
      ],
    },
    {
      label: 'Team Playbooks',
      badge: 'INTERNAL KNOWLEDGE',
      headline: 'Make SOPs, checklists, and notes easier for staff to find',
      detail:
        'Help team members look up standard procedures, onboarding steps, or reference notes without digging through scattered files.',
      highlights: [
        'Centralized, well-structured source documents',
        'Clear reference to the source doc or section',
        'Easier onboarding for new team members',
      ],
    },
    {
      label: 'Safe Fallbacks',
      badge: 'ACCURACY FIRST',
      headline: 'Know when to say "check with the team" instead of guessing',
      detail:
        'Configure clear fallback behavior when a question goes beyond approved documentation or requires human judgment.',
      highlights: [
        'Explicit fallback to human contact or support',
        'Highlights missing FAQ topics you should add',
        'Simple update routine when services change',
      ],
    },
  ],
  deliverables: [
    {
      title: 'Source Document & FAQ Preparation',
      description:
        'Clean up and structure your service notes, FAQs, and guides so information is accurate, clear, and easy to retrieve.',
    },
    {
      title: 'Grounded Q&A & Fallback Setup',
      description:
        'Configure answers around approved sources with clear guidance to contact your team when details are missing.',
    },
    {
      title: 'Content Update & Gap Workflow',
      description:
        'Keep answers aligned as your services, packages, or policies evolve over time.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      label: 'Collect',
      detail: 'Gather approved FAQs, service guides, and reference notes in one clean set.',
    },
    {
      step: '02',
      label: 'Structure',
      detail: 'Organize content into clear topics so relevant sections are easy to match.',
    },
    {
      step: '03',
      label: 'Guard',
      detail: 'Set clear fallback responses for uncovered or custom questions.',
    },
    {
      step: '04',
      label: 'Maintain',
      detail: 'Update source docs whenever your offerings or processes change.',
    },
  ],
  relatedServices: [
    { title: 'AI Search & GEO', to: '/ai/search-aio-geo' },
    { title: 'Custom AI', to: '/ai/custom-ai-integration' },
    { title: 'AI Setup Audit', to: '/ai/readiness-guardrails' },
  ],
};

export default function KnowledgeRetrievalPage() {
  return <AiServicePageTemplate config={config} />;
}