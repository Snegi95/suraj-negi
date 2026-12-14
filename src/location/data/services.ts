export interface LocationServiceItem {
  slug: string;
  name: string;
  shortName: string;
  servicePageUrl: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export const LOCATION_SERVICES: LocationServiceItem[] = [
  {
    slug: 'website-development',
    name: 'Website Development',
    shortName: 'Web Dev',
    servicePageUrl: '/services/development/website-development',
    tagline: 'Responsive, fast, and structured websites built around clear business goals.',
    description:
      'Plan and build clean business websites with clear navigation, mobile responsiveness, and reliable inquiry flows.',
    deliverables: [
      'Goal-focused page hierarchy and clean UI layout',
      'Mobile-friendly performance and clear call-to-action flow',
      'Foundational SEO and clean route/content structure',
    ],
  },
  {
    slug: 'seo',
    name: 'Search Engine Optimization (SEO)',
    shortName: 'SEO',
    servicePageUrl: '/services/digital-marketing/seo',
    tagline: 'Sustainable organic visibility built on search intent, technical health, and helpful pages.',
    description:
      'Strengthen search presence through technical improvements, on-page clarity, and well-structured service and location content.',
    deliverables: [
      'On-page structure, headings, and search intent alignment',
      'Technical indexation, metadata, and internal linking checks',
      'Ongoing search performance review and refinement',
    ],
  },
  {
    slug: 'ai-search-geo',
    name: 'AI Search & GEO Optimization',
    shortName: 'SEO & GEO',
    servicePageUrl: '/ai/search-aio-geo',
    tagline: 'Structure pages so search engines and AI answer experiences understand and cite your brand clearly.',
    description:
      'Pair classic SEO fundamentals with clear entity signals, direct answer sections, FAQs, and structured data.',
    deliverables: [
      'Answer-first sections and structured FAQ coverage',
      'Clear topic entities and schema/metadata readiness',
      'Consistent alignment with core service and comparison pages',
    ],
  },
  {
    slug: 'lead-generation',
    name: 'Lead Generation',
    shortName: 'Lead Gen',
    servicePageUrl: '/services/digital-marketing/lead-generation',
    tagline: 'Turn relevant visitors into clearer, higher-intent inquiries with focused landing pages.',
    description:
      'Connect clear value propositions, structured landing sections, and friction-free contact paths so visitors know how to reach out.',
    deliverables: [
      'Intent-matched landing structure and clear messaging',
      'Friction-free routing to /contact with context',
      'Conversion funnel and inquiry clarity improvements',
    ],
  },
  {
    slug: 'wordpress-development',
    name: 'WordPress Development',
    shortName: 'WordPress',
    servicePageUrl: '/services/development/wordpress-development',
    tagline: 'Maintainable WordPress websites your team can manage smoothly without unnecessary bloat.',
    description:
      'Build or refine WordPress sites with practical editing workflows, clean templates, and steady performance.',
    deliverables: [
      'Clean page/block setup and manageable content fields',
      'Performance and plugin hygiene for stability',
      'Practical handover for day-to-day updates',
    ],
  },
  {
    slug: 'performance-marketing',
    name: 'Performance Marketing',
    shortName: 'Performance Ads',
    servicePageUrl: '/services/digital-marketing/performance-marketing',
    tagline: 'Targeted campaigns paired with focused landing pages and clear conversion tracking.',
    description:
      'Align paid search or social traffic with dedicated landing experiences so campaigns focus on measurable outcomes.',
    deliverables: [
      'Campaign-to-landing-page message match',
      'Conversion event and inquiry tracking clarity',
      'Iterative optimization based on real lead quality',
    ],
  },
];

export function getLocationServiceBySlug(slug?: string): LocationServiceItem | undefined {
  if (!slug) return undefined;
  return LOCATION_SERVICES.find((item) => item.slug === slug);
}