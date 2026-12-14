export interface LocationItem {
  slug: string;
  name: string;
  regionLabel: string;
  headlineSuffix: string;
  summary: string;
  marketContext: string;
  localHighlights: string[];
}

export const LOCATIONS: LocationItem[] = [
  {
    slug: 'delhi-ncr',
    name: 'Delhi NCR',
    regionLabel: 'New Delhi · Gurugram · Noida',
    headlineSuffix: 'in Delhi NCR',
    summary:
      'Practical web development, SEO, GEO, and lead-focused growth support for businesses across Delhi, Gurugram, and Noida.',
    marketContext:
      'High competition across local services, healthcare, real estate, and B2B brands makes clear positioning, speed, and search intent essential.',
    localHighlights: [
      'Structured for high-intent local and commercial queries across Delhi NCR',
      'Clear inquiry and consultation paths built for service businesses',
      'Aligned with both traditional search and AI answer visibility (GEO)',
    ],
  },
  {
    slug: 'mumbai',
    name: 'Mumbai',
    regionLabel: 'Mumbai · Navi Mumbai · Thane',
    headlineSuffix: 'in Mumbai',
    summary:
      'Fast websites, search visibility, and conversion-focused execution for growing brands and service businesses in Mumbai.',
    marketContext:
      'Fast-moving consumer and B2B audiences evaluate clarity, credibility, and mobile speed before taking action.',
    localHighlights: [
      'Clean landing journeys designed for mobile-first Mumbai audiences',
      'Search-ready structure for competitive local and regional terms',
      'Direct handoff to /contact with location and service context',
    ],
  },
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    regionLabel: 'Bengaluru · Tech & Growth Hub',
    headlineSuffix: 'in Bengaluru',
    summary:
      'Modern web solutions, technical SEO, and AI search (GEO) readiness for startups, SaaS teams, and businesses in Bengaluru.',
    marketContext:
      'Tech-savvy buyers expect clear product/service architecture, reliable performance, and straightforward next steps.',
    localHighlights: [
      'Clear structure for startups, SaaS, and digital-first companies',
      'Technical performance, schema, and search intent alignment',
      'Scalable foundation that grows alongside your offerings',
    ],
  },
  {
    slug: 'india-global',
    name: 'India & Global',
    regionLabel: 'Remote Delivery · India & International',
    headlineSuffix: 'for India & Global Teams',
    summary:
      'Structured web development, SEO, and growth consulting delivered remotely for clients across India and international markets.',
    marketContext:
      'Clear scope, async-friendly updates, and documented milestones make remote execution smooth across regions and time zones.',
    localHighlights: [
      'Transparent communication and milestone-based delivery',
      'SEO and GEO foundations suited for multi-region discovery',
      'Easy extension as new cities or services are added',
    ],
  },
];

export function getLocationBySlug(slug?: string): LocationItem | undefined {
  if (!slug) return undefined;
  return LOCATIONS.find((item) => item.slug === slug);
}