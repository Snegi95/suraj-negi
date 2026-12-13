import AiServicePageTemplate, {
  type AiServicePageConfig,
} from '@/components/AiServicePageTemplate';

const config: AiServicePageConfig = {
  slug: 'workflow-automation',
  routePath: '/ai/workflow-automation',
  metaTitle: 'AI Workflows & Task Automation Services | Suraj Negi',
  metaDescription:
    'Automate repetitive lead sorting, inquiry routing, follow-ups, and team updates with clear human approval checkpoints.',
  eyebrow: 'AI Workflows & Automation',
  title: 'Automate Routine Tasks While Keeping',
  highlightText: 'Your Team in Control',
  subtitle:
    'Connect forms, inquiries, and everyday operational steps into clean automated workflows—with approval checkpoints before external messages or important records change.',
  theme: {
    pill: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    gradientText: 'from-cyan-300 via-sky-300 to-emerald-200',
    primaryBtn: 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-500/25',
    glowBorder: 'border-cyan-500/25',
    activeTab: 'border-cyan-400 bg-cyan-600 text-white',
    accentBullet: 'text-cyan-400',
  },
  scenarios: [
    {
      label: 'Lead Triage',
      badge: 'INQUIRY ROUTING',
      headline: 'Sort incoming leads and draft fast, relevant responses',
      detail:
        'When a visitor submits a project or service inquiry, categorize the request, summarize key needs, and prepare a clean draft or alert for your team.',
      highlights: [
        'Instant summary of service type & project need',
        'Priority tagging for urgent or high-fit leads',
        'Team review before sending final quote/reply',
      ],
    },
    {
      label: 'Follow-Ups',
      badge: 'TIMELY REMINDERS',
      headline: 'Prevent leads and tasks from slipping through the cracks',
      detail:
        'Trigger structured reminders or draft follow-up notes when an inquiry or proposal is waiting for response.',
      highlights: [
        'Clear status tracking & next-step prompts',
        'Consistent tone across follow-up drafts',
        'Human sign-off before external outreach',
      ],
    },
    {
      label: 'Ops Digests',
      badge: 'TEAM VISIBILITY',
      headline: 'Turn daily activity into short, readable summaries',
      detail:
        'Condense incoming messages, form submissions, or weekly updates into clear action items instead of raw logs.',
      highlights: [
        'Clean daily or weekly summary format',
        'Highlights blockers & pending approvals',
        'Reduces manual status-checking time',
      ],
    },
  ],
  deliverables: [
    {
      title: 'Lead & Inquiry Workflow Setup',
      description:
        'Capture form or message details cleanly, organize key fields, and route summaries to the right person.',
    },
    {
      title: 'Human Approval Checkpoints',
      description:
        'Keep a human review step on client-facing replies, quotes, or high-impact changes so nothing goes out unverified.',
    },
    {
      title: 'Error & Fallback Handling',
      description:
        'Ensure leads and requests are still logged safely even if an external service or automation step is delayed.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      label: 'Trigger',
      detail: 'A new inquiry, form submission, or scheduled task starts the workflow.',
    },
    {
      step: '02',
      label: 'Process',
      detail: 'Information is organized, summarized, or matched to a draft response.',
    },
    {
      step: '03',
      label: 'Approve',
      detail: 'Your team reviews and approves before sending out messages or updating key records.',
    },
    {
      step: '04',
      label: 'Log',
      detail: 'Actions and statuses are recorded cleanly so follow-up stays organized.',
    },
  ],
  relatedServices: [
    { title: 'AI Search & GEO', to: '/ai/search-aio-geo' },
    { title: 'Custom AI', to: '/ai/custom-ai-integration' },
    { title: 'AI Setup Audit', to: '/ai/readiness-guardrails' },
  ],
};

export default function WorkflowAutomationPage() {
  return <AiServicePageTemplate config={config} />;
}