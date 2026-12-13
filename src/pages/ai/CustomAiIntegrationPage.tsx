import AiServicePageTemplate, {
  type AiServicePageConfig,
} from '@/components/AiServicePageTemplate';

const config: AiServicePageConfig = {
  slug: 'custom-ai-integration',
  routePath: '/ai/custom-ai-integration',
  metaTitle: 'Custom AI Website & App Integration | Suraj Negi',
  metaDescription:
    'Integrate smart search, guided assistants, and AI-powered features into React, Next.js, Node.js, or custom web applications.',
  eyebrow: 'Custom AI Integration',
  title: 'Build Practical AI Features Into',
  highlightText: 'Your Website & Web App',
  subtitle:
    'Add focused AI tools—like guided service finders, smart summaries, or workflow helpers—directly inside your existing React, Next.js, Node.js, or custom web stack.',
  theme: {
    pill: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
    gradientText: 'from-violet-300 via-fuchsia-300 to-indigo-200',
    primaryBtn: 'bg-violet-600 hover:bg-violet-500 shadow-violet-500/25',
    glowBorder: 'border-violet-500/25',
    activeTab: 'border-violet-400 bg-violet-600 text-white',
    accentBullet: 'text-violet-400',
  },
  scenarios: [
    {
      label: 'Guided Helpers',
      badge: 'USER JOURNEY',
      headline: 'Help visitors narrow down services or requirements quickly',
      detail:
        'Instead of leaving visitors overwhelmed by long menus, guide them through a few clear questions and point them to the right page or inquiry form.',
      highlights: [
        'Matches user goals to relevant services',
        'Clean, fast UI that fits your brand design',
        'Smooth handoff to contact or quote form',
      ],
    },
    {
      label: 'Smart Tools',
      badge: 'APP FEATURES',
      headline: 'Add drafting, summarizing, or structured output inside portals',
      detail:
        'Give web app or dashboard users practical helpers that turn raw notes or inputs into structured summaries or drafts.',
      highlights: [
        'Clear input & output states in the UI',
        'Predictable formatting for downstream use',
        'Works alongside your existing backend APIs',
      ],
    },
    {
      label: 'Safe Architecture',
      badge: 'RELIABILITY',
      headline: 'Keep API keys, validation, and fallbacks properly handled',
      detail:
        'Run sensitive requests server-side, validate inputs/outputs, and show helpful fallback states if a response is slow or unavailable.',
      highlights: [
        'Server-side request handling & basic controls',
        'Clear loading, empty & error UI states',
        'Maintainable code structure for future updates',
      ],
    },
  ],
  deliverables: [
    {
      title: 'Tailored Feature & UI Integration',
      description:
        'Design and build the AI-powered component or flow so it feels native to your website or web application rather than bolted on.',
    },
    {
      title: 'Backend API & Guardrail Layer',
      description:
        'Connect securely on the server side with input checks, timeout/error handling, and clean fallback behavior.',
    },
    {
      title: 'Performance & Mobile Polish',
      description:
        'Keep page load smooth, responsive on mobile screens, and easy for your team to maintain.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      label: 'Scope',
      detail: 'Define the exact user problem, where the feature lives, and what success looks like.',
    },
    {
      step: '02',
      label: 'Connect',
      detail: 'Set up clean server endpoints, prompts/rules, and structured response handling.',
    },
    {
      step: '03',
      label: 'Test',
      detail: 'Test edge cases, empty/long inputs, slow responses, and mobile usability.',
    },
    {
      step: '04',
      label: 'Launch',
      detail: 'Deploy cleanly and monitor real usage so you can iterate safely.',
    },
  ],
  relatedServices: [
    { title: 'AI Search & GEO', to: '/ai/search-aio-geo' },
    { title: 'Workflows', to: '/ai/workflow-automation' },
    { title: 'Knowledge & Help', to: '/ai/knowledge-retrieval' },
  ],
};

export default function CustomAiIntegrationPage() {
  return <AiServicePageTemplate config={config} />;
}