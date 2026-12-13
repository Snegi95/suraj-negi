import AiServicePageTemplate, {
  type AiServicePageConfig,
} from '@/components/AiServicePageTemplate';

const config: AiServicePageConfig = {
  slug: 'search-aio-geo',
  routePath: '/ai/search-aio-geo',
  metaTitle: 'AI Search & GEO Optimization Services | Suraj Negi',
  metaDescription:
    'Optimize website content, FAQs, schema, and topic coverage so AI search engines and answer experiences surface and cite your business accurately.',
  eyebrow: 'AI Search & GEO',
  title: 'Get Your Brand Surfaced & Cited in',
  highlightText: 'AI Search & Answer Engines',
  subtitle:
    'Structure service pages, direct answers, FAQs, and schema markup so users and AI answer tools find clear, accurate information about what you offer.',
  theme: {
    pill: 'border-indigo-400/30 bg-indigo-500/15 text-indigo-300',
    gradientText: 'from-indigo-300 via-sky-300 to-cyan-200',
    primaryBtn: 'bg-indigo-500 hover:bg-indigo-400 shadow-indigo-500/25',
    glowBorder: 'border-indigo-500/25',
    activeTab: 'border-indigo-400 bg-indigo-500 text-white',
    accentBullet: 'text-indigo-400',
  },
  scenarios: [
    {
      label: 'Service Pages',
      badge: 'ANSWER-FIRST STRUCTURE',
      headline: 'Clear definitions and direct answers right where buyers look',
      detail:
        'Instead of burying key details in vague marketing copy, each service page states what the service is, who it is for, how it works, and how to get started.',
      highlights: [
        'Direct summary answers under key headings',
        'Clear service scope, deliverables & use cases',
        'Strong internal links across related pages',
      ],
    },
    {
      label: 'FAQs & Entities',
      badge: 'ENTITY & FAQ CLARITY',
      headline: 'Consistent business facts across pages and structured data',
      detail:
        'Align your brand name, offerings, locations, and answers to common buyer questions so search and AI systems do not mix up your details.',
      highlights: [
        'FAQ blocks answering real customer questions',
        'Clean JSON-LD schema where applicable',
        'Consistent terminology across site & profiles',
      ],
    },
    {
      label: 'Content Gaps',
      badge: 'TOPIC COVERAGE',
      headline: 'Fill missing comparison, cost, and process topics',
      detail:
        'Identify high-intent questions your audience asks before hiring or buying, and add helpful guides or comparisons that lead naturally to inquiry.',
      highlights: [
        'Topic map tied to real buyer intent',
        'Helpful explanations without fluff',
        'Clear next-step CTAs on key pages',
      ],
    },
  ],
  deliverables: [
    {
      title: 'Answer-First Page & FAQ Structure',
      description:
        'Reorganize headings, summaries, and FAQs on key service pages so both visitors and answer engines get clear, scannable answers.',
    },
    {
      title: 'Structured Data & Technical Alignment',
      description:
        'Implement clean schema markup, indexable routes, and clear internal linking so pages are easy to crawl and understand.',
    },
    {
      title: 'Topic & Visibility Improvement Plan',
      description:
        'Prioritize content updates and supporting guides based on what your target customers actually search and ask.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      label: 'Audit',
      detail: 'Review existing service pages, FAQs, schema, and how your business currently appears in search.',
    },
    {
      step: '02',
      label: 'Structure',
      detail: 'Plan clear answer sections, headings, and schema updates aligned with real buyer queries.',
    },
    {
      step: '03',
      label: 'Review',
      detail: 'Verify every claim, pricing/process note, and link so nothing misleading is published.',
    },
    {
      step: '04',
      label: 'Refine',
      detail: 'Track search queries and inquiries, then expand or refine pages over time.',
    },
  ],
  relatedServices: [
    { title: 'SEO vs. GEO Guide', to: '/compare/seo-vs-geo' },
    { title: 'Workflows', to: '/ai/workflow-automation' },
    { title: 'Custom AI', to: '/ai/custom-ai-integration' },
    { title: 'Content & Leads', to: '/ai/content-growth-systems' },
  ],
};

export default function SearchAioGeoPage() {
  return <AiServicePageTemplate config={config} />;
}