import AiServicePageTemplate, {
  type AiServicePageConfig,
} from '@/components/AiServicePageTemplate';

const config: AiServicePageConfig = {
  slug: 'content-growth-systems',
  routePath: '/ai/content-growth-systems',
  metaTitle: 'AI Content & Lead Systems | Suraj Negi',
  metaDescription:
    'Streamline content briefs, service page drafts, campaign angles, and lead qualification flows while keeping brand voice consistent.',
  eyebrow: 'AI Content & Lead Systems',
  title: 'Faster Content & Lead Workflows With',
  highlightText: 'Consistent Brand Voice',
  subtitle:
    'Use structured AI-assisted briefs, drafts, and lead intake prompts to publish more consistently and gather clearer details from prospects.',
  theme: {
    pill: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    gradientText: 'from-emerald-300 via-teal-300 to-cyan-200',
    primaryBtn: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/25',
    glowBorder: 'border-emerald-500/25',
    activeTab: 'border-emerald-400 bg-emerald-600 text-white',
    accentBullet: 'text-emerald-400',
  },
  scenarios: [
    {
      label: 'Content Briefs',
      badge: 'PUBLISHING SPEED',
      headline: 'Move from raw topic ideas to clear outlines faster',
      detail:
        'Create repeatable outlines for blogs, guides, and service sections so writing stays focused on customer problems and clear takeaways.',
      highlights: [
        'Structured sections & key points before drafting',
        'Aligns with search intent & service pages',
        'Saves planning time across recurring posts',
      ],
    },
    {
      label: 'Campaign Angles',
      badge: 'MESSAGING VARIANTS',
      headline: 'Test clear headlines, value points, and landing copy',
      detail:
        'Generate structured messaging variations for landing pages or campaigns while keeping promises accurate and grounded.',
      highlights: [
        'Clear benefit-focused angles for different audiences',
        'Consistent call-to-action phrasing',
        'Human review to keep tone natural & authentic',
      ],
    },
    {
      label: 'Lead Intake',
      badge: 'BETTER INQUIRIES',
      headline: 'Ask smarter qualifying questions before discovery calls',
      detail:
        'Help prospects share useful context—goals, timeline, and current setup—so conversations start with real clarity.',
      highlights: [
        'Short, practical intake prompts that do not overwhelm',
        'Clearer project scope from day one',
        'Better alignment between marketing & sales',
      ],
    },
  ],
  deliverables: [
    {
      title: 'Repeatable Brief & Draft Templates',
      description:
        'Set up clear templates and prompts so content drafts follow a consistent structure and brand tone.',
    },
    {
      title: 'Landing & Campaign Copy Support',
      description:
        'Draft structured page sections, headlines, and calls-to-action tailored to specific offers and audiences.',
    },
    {
      title: 'Lead Qualification Flow Setup',
      description:
        'Structure inquiry forms and follow-up steps so incoming leads include the context your team needs.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      label: 'Brief',
      detail: 'Define the target reader, core offer, key facts, and desired action.',
    },
    {
      step: '02',
      label: 'Draft',
      detail: 'Generate structured outlines, copy options, or lead questions quickly.',
    },
    {
      step: '03',
      label: 'Edit',
      detail: 'Refine wording, check accuracy, and ensure natural human voice before publishing.',
    },
    {
      step: '04',
      label: 'Convert',
      detail: 'Connect pages and forms to clear next steps and inquiry tracking.',
    },
  ],
  relatedServices: [
    { title: 'AI Search & GEO', to: '/ai/search-aio-geo' },
    { title: 'Workflows', to: '/ai/workflow-automation' },
    { title: 'Custom AI', to: '/ai/custom-ai-integration' },
  ],
};

export default function ContentGrowthSystemsPage() {
  return <AiServicePageTemplate config={config} />;
}