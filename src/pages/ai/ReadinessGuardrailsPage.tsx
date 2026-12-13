import AiServicePageTemplate, {
  type AiServicePageConfig,
} from '@/components/AiServicePageTemplate';

const config: AiServicePageConfig = {
  slug: 'readiness-guardrails',
  routePath: '/ai/readiness-guardrails',
  metaTitle: 'AI Setup Audit & Practical Roadmap | Suraj Negi',
  metaDescription:
    'Audit existing workflows and tools to build a practical, controlled AI adoption roadmap focused on real business value.',
  eyebrow: 'AI Setup Audit & Roadmap',
  title: 'Start With a Clear, Practical',
  highlightText: 'AI Plan Before Spending More',
  subtitle:
    'Not sure which AI tools or workflows actually make sense for your business? We review your current setup, spot high-value wins, and map out safe step-by-step rollouts.',
  theme: {
    pill: 'border-slate-400/30 bg-white/10 text-slate-200',
    gradientText: 'from-white via-indigo-200 to-emerald-200',
    primaryBtn: 'bg-indigo-500 hover:bg-indigo-400 shadow-indigo-500/25',
    glowBorder: 'border-white/15',
    activeTab: 'border-indigo-400 bg-indigo-500 text-white',
    accentBullet: 'text-emerald-400',
  },
  scenarios: [
    {
      label: 'Bottleneck Check',
      badge: 'WHERE TIME GOES',
      headline: 'Find repetitive tasks where AI genuinely saves effort',
      detail:
        'Look at inquiries, content updates, reporting, and manual handoffs to separate real time-savers from shiny-tool distractions.',
      highlights: [
        'Focuses on high-frequency, clear tasks first',
        'Avoids over-complicating simple workflows',
        'Aligns with your team’s day-to-day comfort',
      ],
    },
    {
      label: 'Rules & Access',
      badge: 'SAFE BOUNDARIES',
      headline: 'Set clear limits on data sharing, approvals, and review',
      detail:
        'Define what stays private, what requires human sign-off, and how outputs are checked before reaching customers.',
      highlights: [
        'Clear human approval rules for external actions',
        'Avoids pasting sensitive client/private data carelessly',
        'Simple quality checks for accuracy & tone',
      ],
    },
    {
      label: 'Phased Rollout',
      badge: 'STEP-BY-STEP PLAN',
      headline: 'Roll out one useful improvement at a time',
      detail:
        'Start with a focused pilot, verify that it works reliably, and expand only after the first step proves useful.',
      highlights: [
        'Phase 1 quick win vs. later expansions',
        'Clear scope & realistic expectations',
        'Easy to adapt as your business grows',
      ],
    },
  ],
  deliverables: [
    {
      title: 'Current Setup & Workflow Review',
      description:
        'Audit your website, lead/support flow, and existing tools to identify practical opportunities and gaps.',
    },
    {
      title: 'Practical Guardrails & Approval Rules',
      description:
        'Establish clear human review steps, accuracy checks, and basic data/access boundaries for your team.',
    },
    {
      title: 'Phased Implementation Roadmap',
      description:
        'Get a prioritized action plan showing what to build first, what to skip for now, and how to roll it out cleanly.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      label: 'Discover',
      detail: 'Review your current website, workflows, tools, and business priorities.',
    },
    {
      step: '02',
      label: 'Evaluate',
      detail: 'Separate high-value use cases from unnecessary complexity or risk.',
    },
    {
      step: '03',
      label: 'Define Rules',
      detail: 'Set clear human sign-off and quality check rules for each step.',
    },
    {
      step: '04',
      label: 'Roadmap',
      detail: 'Deliver a clear step-by-step plan you can execute in stages.',
    },
  ],
  relatedServices: [
    { title: 'AI Search & GEO', to: '/ai/search-aio-geo' },
    { title: 'Workflows', to: '/ai/workflow-automation' },
    { title: 'Custom AI', to: '/ai/custom-ai-integration' },
  ],
};

export default function ReadinessGuardrailsPage() {
  return <AiServicePageTemplate config={config} />;
}