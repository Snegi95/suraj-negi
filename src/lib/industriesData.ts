export type IndustrySlug =
  | 'healthcare-clinics'
  | 'real-estate'
  | 'ecommerce-retail'
  | 'education-edtech'
  | 'saas-startups'
  | 'professional-services';

export interface IndustryLinkRef {
  label: string;
  to: string;
}

export interface IndustryChallengeSolution {
  challenge: string;
  solution: string;
}

export interface IndustryFaqItem {
  question: string;
  answer: string;
}

export interface IndustryItem {
  slug: IndustrySlug;
  name: string;
  shortLabel: string;
  to: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  focusTag: string;
  heroTitle: string;
  heroSubtitle: string;
  summary: string;
  stackHint: string;
  badgeClasses: string;
  showcaseTitle: string;
  showcaseCaption: string;
  showcaseMetrics: { label: string; value: string }[];
  challengesAndSolutions: IndustryChallengeSolution[];
  keyDeliverables: string[];
  recommendedServices: IndustryLinkRef[];
  recommendedTechnologies: IndustryLinkRef[];
  faqs: IndustryFaqItem[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'healthcare-clinics',
    name: 'Healthcare & Clinics',
    shortLabel: 'Healthcare',
    to: '/industries/healthcare-clinics',
    metaTitle: 'Healthcare & Clinic Web Development & Local SEO | Suraj Negi',
    metaDescription:
      'Build trustworthy clinic and healthcare websites with clear treatment pages, appointment workflows, Local SEO, and Google Business Profile visibility.',
    eyebrow: 'Industry Solutions · Healthcare & Clinics',
    focusTag: 'Local SEO & Booking',
    heroTitle: 'Websites & Local Search Visibility for Healthcare & Clinics',
    heroSubtitle:
      'Help patients find clear treatment information, clinic timings, doctor profiles, and easy appointment inquiry paths on mobile and desktop.',
    summary:
      'Appointment-ready clinic websites, treatment pages, Google Business Profile optimization, and local patient trust.',
    stackHint: 'WordPress / Next.js + Local SEO',
    badgeClasses: 'border-sky-200 bg-sky-50 text-sky-700',
    showcaseTitle: 'Patient Clarity & Local Map Presence',
    showcaseCaption: 'Structured for nearby searchers looking for reliable care and quick contact.',
    showcaseMetrics: [
      { label: 'Primary Goal', value: 'Local Inquiries & Bookings' },
      { label: 'Typical Build', value: 'WordPress or Next.js' },
      { label: 'Growth Focus', value: 'Local SEO & GBP' },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Patients struggle to find treatment details, clinic hours, or consultation options quickly.',
        solution:
          'Organize treatments, specialist profiles, location details, and clear call-to-action or callback forms into a clean mobile-first layout.',
      },
      {
        challenge: 'Low visibility when nearby patients search for treatments or clinics in their area.',
        solution:
          'Align service pages with local search intent, maintain consistent business info (NAP), and strengthen Google Business Profile and local SEO.',
      },
      {
        challenge: 'Outdated or slow pages reduce patient confidence before they even call or visit.',
        solution:
          'Focus on fast loading speeds, clear medical/service explanations, and structured FAQs that answer common patient questions upfront.',
      },
    ],
    keyDeliverables: [
      'Mobile-responsive clinic or healthcare website with treatment and service pages',
      'Clear appointment inquiry, callback, or consultation request flows',
      'Local SEO structure and Google Business Profile alignment',
      'Core Web Vitals speed optimization and clean technical SEO setup',
    ],
    recommendedServices: [
      { label: 'Website Development', to: '/services/development/website-development' },
      { label: 'WordPress Development', to: '/services/development/wordpress-development' },
      { label: 'Local SEO', to: '/services/digital-marketing/local-seo' },
      { label: 'Search Engine Optimization (SEO)', to: '/services/digital-marketing/seo' },
    ],
    recommendedTechnologies: [
      { label: 'WordPress', to: '/technologies/wordpress' },
      { label: 'Next.js', to: '/technologies/nextjs' },
      { label: 'Google Business Profile', to: '/tools/google-business-profile' },
      { label: 'GA4 & Tag Manager', to: '/tools/ga4-tag-manager' },
    ],
    faqs: [
      {
        question: 'What matters most for a clinic or healthcare website?',
        answer:
          'Clarity, fast mobile loading, easy-to-scan treatment pages, accurate location/hours details, and frictionless ways for visitors to request an appointment or call.',
      },
      {
        question: 'Can we combine Local SEO with a new clinic website?',
        answer:
          'Yes. Planning treatment pages, local search terms, structured data, and Google Business Profile together helps search engines and local visitors connect with your practice.',
      },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate & Property',
    shortLabel: 'Real Estate',
    to: '/industries/real-estate',
    metaTitle: 'Real Estate & Property Web Development & Lead Generation | Suraj Negi',
    metaDescription:
      'Property showcase websites, project landing pages, lead capture workflows, and search or campaign alignment for real estate businesses.',
    eyebrow: 'Industry Solutions · Real Estate & Property',
    focusTag: 'Listings & Lead Funnels',
    heroTitle: 'Property Showcases & Lead Funnels for Real Estate',
    heroSubtitle:
      'Present residential, commercial, or plot projects clearly and capture qualified buyer or investor inquiries without clutter.',
    summary:
      'Property showcases, project pages, high-intent lead capture forms, and search or social campaign landing pages.',
    stackHint: 'Next.js / Laravel + Lead Gen',
    badgeClasses: 'border-amber-200 bg-amber-50 text-amber-800',
    showcaseTitle: 'Project Presentation & Lead Capture',
    showcaseCaption: 'Built to highlight location advantages, floor/project specs, and inquiry paths.',
    showcaseMetrics: [
      { label: 'Primary Goal', value: 'Qualified Buyer Leads' },
      { label: 'Typical Build', value: 'Next.js or Laravel' },
      { label: 'Growth Focus', value: 'Lead Gen & Landing Pages' },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Campaign traffic lands on generic pages that fail to answer buyer questions about location and pricing/specs.',
        solution:
          'Build focused property and project pages with clear highlights, location context, gallery structure, and targeted inquiry forms.',
      },
      {
        challenge: 'High inquiry volume includes low-intent leads or incomplete contact details.',
        solution:
          'Refine form fields, set clear expectations on brochure/site-visit callbacks, and track form submissions properly with analytics.',
      },
      {
        challenge: 'Heavy images slow down mobile browsing for property seekers.',
        solution:
          'Optimize media loading, layout stability, and page speed so buyers can browse listings smoothly on mobile devices.',
      },
    ],
    keyDeliverables: [
      'Property or project showcase pages with structured highlights and inquiry forms',
      'Dedicated landing pages aligned with search or social lead campaigns',
      'Event/form conversion tracking for inquiry quality review',
      'Technical SEO and mobile speed optimization',
    ],
    recommendedServices: [
      { label: 'Custom Website Development', to: '/services/development/custom-website-development' },
      { label: 'Web Application Development', to: '/services/development/web-application-development' },
      { label: 'Lead Generation', to: '/services/digital-marketing/lead-generation' },
      { label: 'Performance Marketing', to: '/services/digital-marketing/performance-marketing' },
    ],
    recommendedTechnologies: [
      { label: 'Next.js', to: '/technologies/nextjs' },
      { label: 'Laravel', to: '/technologies/laravel' },
      { label: 'MySQL', to: '/technologies/mysql' },
      { label: 'GA4 & Tag Manager', to: '/tools/ga4-tag-manager' },
    ],
    faqs: [
      {
        question: 'Do you build custom property portals or campaign landing pages?',
        answer:
          'Both are possible depending on your project scope—from focused project showcase sites and lead landing pages to custom Laravel/React web workflows.',
      },
      {
        question: 'How can we improve lead quality on real estate pages?',
        answer:
          'Clear property information, upfront context on what happens after submitting a form, and aligned landing page messaging help attract more relevant inquiries.',
      },
    ],
  },
  {
    slug: 'ecommerce-retail',
    name: 'E-Commerce & Retail Brands',
    shortLabel: 'E-Commerce',
    to: '/industries/ecommerce-retail',
    metaTitle: 'E-Commerce Website Development & Growth SEO | Suraj Negi',
    metaDescription:
      'Build fast, structured online stores with clean product categories, mobile-friendly checkout, technical SEO, and conversion tracking.',
    eyebrow: 'Industry Solutions · E-Commerce & Retail Brands',
    focusTag: 'Storefront & Conversion',
    heroTitle: 'Online Storefronts & Search Growth for E-Commerce & Retail',
    heroSubtitle:
      'Structure product catalogs, category navigation, technical SEO, and analytics tracking so shoppers can browse and buy with ease.',
    summary:
      'Fast product catalogs, smooth checkout flows, technical SEO, and conversion tracking for growing online stores.',
    stackHint: 'WordPress / Next.js + GA4 & SEO',
    badgeClasses: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    showcaseTitle: 'Catalog Structure & Storefront Speed',
    showcaseCaption: 'Designed for clear categories, product discovery, and mobile shopping.',
    showcaseMetrics: [
      { label: 'Primary Goal', value: 'Product Discovery & Sales' },
      { label: 'Typical Build', value: 'WordPress or Next.js' },
      { label: 'Growth Focus', value: 'Technical SEO & Analytics' },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Confusing categories or slow product pages cause shoppers to drop off before checkout.',
        solution:
          'Organize collections logically, highlight key product details clearly, and optimize performance across mobile and desktop.',
      },
      {
        challenge: 'Search engines struggle with duplicate filters, thin product descriptions, or indexation issues.',
        solution:
          'Implement clean URL/canonical structure, technical SEO checks, and helpful category and product content.',
      },
      {
        challenge: 'Unclear visibility into where drop-offs happen across product and checkout steps.',
        solution:
          'Configure GA4 and Tag Manager tracking to monitor key user actions and store engagement.',
      },
    ],
    keyDeliverables: [
      'E-commerce storefront with category and product page structure',
      'Mobile-first navigation and streamlined cart/checkout experience',
      'Technical SEO and indexation hygiene for catalog pages',
      'GA4 event tracking and performance optimization',
    ],
    recommendedServices: [
      { label: 'E-commerce Website Development', to: '/services/development/ecommerce-website-development' },
      { label: 'WordPress Development', to: '/services/development/wordpress-development' },
      { label: 'Technical SEO', to: '/services/digital-marketing/technical-seo' },
      { label: 'Content Marketing', to: '/services/digital-marketing/content-marketing' },
    ],
    recommendedTechnologies: [
      { label: 'WordPress', to: '/technologies/wordpress' },
      { label: 'Next.js', to: '/technologies/nextjs' },
      { label: 'GA4 & Tag Manager', to: '/tools/ga4-tag-manager' },
      { label: 'PageSpeed & Lighthouse', to: '/tools/pagespeed-lighthouse' },
    ],
    faqs: [
      {
        question: 'Should a retail brand choose WordPress/WooCommerce or a custom React/Next.js build?',
        answer:
          'WordPress works well when you want familiar CMS/store management and fast setup, while custom React/Next.js builds fit tailored storefronts or specialized workflows.',
      },
      {
        question: 'Can you help with SEO for product and category pages?',
        answer:
          'Yes. Technical SEO, category hierarchy, internal linking, and helpful buying guides or product content all support organic search visibility.',
      },
    ],
  },
  {
    slug: 'education-edtech',
    name: 'Education & EdTech',
    shortLabel: 'Education',
    to: '/industries/education-edtech',
    metaTitle: 'Education & EdTech Websites, Portals & SEO | Suraj Negi',
    metaDescription:
      'Course and institute websites, admission inquiry funnels, student/admin portals, and search-focused content for education and EdTech.',
    eyebrow: 'Industry Solutions · Education & EdTech',
    focusTag: 'Admissions & Portals',
    heroTitle: 'Course Websites, Portals & Growth for Education & EdTech',
    heroSubtitle:
      'Present programs clearly, simplify student or parent inquiries, and build structured portals or search visibility that scale.',
    summary:
      'Course or program pages, inquiry funnels, student/admin portals, and search-focused content structure.',
    stackHint: 'React / Laravel + Portals & SEO',
    badgeClasses: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    showcaseTitle: 'Program Clarity & Portal Workflows',
    showcaseCaption: 'Built for prospective students, parents, and structured academic/admin tasks.',
    showcaseMetrics: [
      { label: 'Primary Goal', value: 'Inquiries & Portal Access' },
      { label: 'Typical Build', value: 'React or Laravel' },
      { label: 'Growth Focus', value: 'SEO & Content Marketing' },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Prospective students or parents cannot easily compare courses, eligibility, or admission steps.',
        solution:
          'Create structured course/program pages with clear syllabi/highlights, FAQs, and direct counseling or admission inquiry forms.',
      },
      {
        challenge: 'Manual spreadsheets or scattered tools slow down student/faculty/admin workflows.',
        solution:
          'Develop role-based portals or dashboards tailored to your specific operational workflows and permissions.',
      },
      {
        challenge: 'Helpful educational topics are not attracting organic search visitors.',
        solution:
          'Plan topic-focused content and clean site architecture that answer student and parent search queries.',
      },
    ],
    keyDeliverables: [
      'Structured program, course, or institution website pages',
      'Admission or counseling inquiry capture workflows',
      'Custom portal or dashboard development where required',
      'SEO structure and educational content planning',
    ],
    recommendedServices: [
      { label: 'Web Application Development', to: '/services/development/web-application-development' },
      { label: 'Portal & Dashboard Development', to: '/services/development/portal-dashboard-development' },
      { label: 'Search Engine Optimization (SEO)', to: '/services/digital-marketing/seo' },
      { label: 'Content Marketing', to: '/services/digital-marketing/content-marketing' },
    ],
    recommendedTechnologies: [
      { label: 'React', to: '/technologies/react' },
      { label: 'Laravel', to: '/technologies/laravel' },
      { label: 'MySQL', to: '/technologies/mysql' },
      { label: 'Google Search Console', to: '/tools/google-search-console' },
    ],
    faqs: [
      {
        question: 'Can you build both the public website and a student/admin portal?',
        answer:
          'Yes. Public marketing/course pages and authenticated portals or dashboards can be scoped together or in phases based on your priorities.',
      },
      {
        question: 'How does content marketing help education or EdTech brands?',
        answer:
          'Clear guides, FAQs, and program comparisons help prospective learners find answers in search and build trust before inquiring.',
      },
    ],
  },
  {
    slug: 'saas-startups',
    name: 'SaaS & Tech Startups',
    shortLabel: 'SaaS & Startups',
    to: '/industries/saas-startups',
    metaTitle: 'SaaS & Tech Startup Web Apps, UI & Technical SEO | Suraj Negi',
    metaDescription:
      'Product-focused web apps, dashboards, React/Next.js interfaces, APIs, and technical SEO for SaaS and technology startups.',
    eyebrow: 'Industry Solutions · SaaS & Tech Startups',
    focusTag: 'Product UI & Growth',
    heroTitle: 'Product Interfaces, Dashboards & Growth for SaaS & Startups',
    heroSubtitle:
      'Communicate complex product value simply, build responsive web interfaces and backends, and support organic discoverability.',
    summary:
      'Clear product landing pages, interactive dashboards, technical SEO, and structured lead or demo flows.',
    stackHint: 'React / Next.js / Node.js',
    badgeClasses: 'border-violet-200 bg-violet-50 text-violet-700',
    showcaseTitle: 'Modern Stack & Product Clarity',
    showcaseCaption: 'Focused on fast UI, clear positioning, and search-friendly architecture.',
    showcaseMetrics: [
      { label: 'Primary Goal', value: 'Demos, Signups & Product UI' },
      { label: 'Typical Build', value: 'React, Next.js & Node.js' },
      { label: 'Growth Focus', value: 'Technical SEO & Positioning' },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Visitors land on the site and cannot immediately tell what the product does or who it is for.',
        solution:
          'Structure clear value propositions, feature workflows, use-case pages, and focused demo or inquiry actions.',
      },
      {
        challenge: 'Client-side rendering or route issues limit search engine indexing on key marketing pages.',
        solution:
          'Apply technical SEO best practices—proper routing, metadata, canonicals, and fast rendering.',
      },
      {
        challenge: 'Need clean frontend components, APIs, or operational dashboards without over-engineering.',
        solution:
          'Build modular React/Next.js interfaces and Node.js/Laravel services matched to current product stage.',
      },
    ],
    keyDeliverables: [
      'Product marketing pages, use-case pages, and demo/inquiry flows',
      'Interactive UI components, dashboards, or backend API integrations',
      'Technical SEO audit and implementation for crawlability and speed',
      'Analytics event tracking for key user journeys',
    ],
    recommendedServices: [
      { label: 'Web Application Development', to: '/services/development/web-application-development' },
      { label: 'Portal & Dashboard Development', to: '/services/development/portal-dashboard-development' },
      { label: 'Technical SEO', to: '/services/digital-marketing/technical-seo' },
      { label: 'Branding & Strategy', to: '/services/digital-marketing/branding-strategy' },
    ],
    recommendedTechnologies: [
      { label: 'React', to: '/technologies/react' },
      { label: 'Next.js', to: '/technologies/nextjs' },
      { label: 'Node.js', to: '/technologies/nodejs' },
      { label: 'Google Search Console', to: '/tools/google-search-console' },
    ],
    faqs: [
      {
        question: 'Do you work with early-stage startups on MVP web interfaces and marketing pages?',
        answer:
          'Yes. Scope can start with a focused web presence, landing pages, or core web application/dashboard features and evolve as requirements grow.',
      },
      {
        question: 'Why does technical SEO matter for modern web apps and SaaS sites?',
        answer:
          'Clean URLs, metadata, performance, and reliable indexation ensure search engines can discover and rank your product and solution pages.',
      },
    ],
  },
  {
    slug: 'professional-services',
    name: 'Local & Professional Services',
    shortLabel: 'Local Services',
    to: '/industries/professional-services',
    metaTitle: 'Websites & Local SEO for Professional & Service Businesses | Suraj Negi',
    metaDescription:
      'Credible websites, clear service breakdowns, local SEO, and inquiry generation for consultants, agencies, and local service providers.',
    eyebrow: 'Industry Solutions · Local & Professional Services',
    focusTag: 'Authority & Inquiries',
    heroTitle: 'Credibility & Steady Inquiries for Local & Professional Services',
    heroSubtitle:
      'Show how you solve problems clearly, build trust with prospective clients, and turn search and referral traffic into real conversations.',
    summary:
      'Service-area pages, clear expertise positioning, local map visibility, and steady inquiry generation for service firms.',
    stackHint: 'Custom Web / WordPress + Local SEO',
    badgeClasses: 'border-slate-300 bg-slate-100 text-slate-800',
    showcaseTitle: 'Positioning, Trust & Clear Inquiries',
    showcaseCaption: 'Built for consultancies, studios, agencies, and service-driven businesses.',
    showcaseMetrics: [
      { label: 'Primary Goal', value: 'Client Trust & Inquiries' },
      { label: 'Typical Build', value: 'Custom Web or WordPress' },
      { label: 'Growth Focus', value: 'SEO, Content & Local SEO' },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Service pages sound generic and do not explain process, deliverables, or who the firm helps best.',
        solution:
          'Write clear, answer-first service pages with structured scope expectations, FAQs, and direct consultation paths.',
      },
      {
        challenge: 'Relying only on word-of-mouth makes inbound leads unpredictable.',
        solution:
          'Combine search-focused service pages, helpful topic articles, and local search visibility to attract active buyers.',
      },
      {
        challenge: 'Visitors leave without taking action because contact options are buried.',
        solution:
          'Place clear contact/consultation calls-to-action across relevant sections and keep the inquiry form simple.',
      },
    ],
    keyDeliverables: [
      'Service-focused business website with clear process and FAQ sections',
      'Local SEO and organic search structure for core service keywords',
      'Helpful articles or guides supporting authority and search visibility',
      'Clean contact and consultation inquiry workflows',
    ],
    recommendedServices: [
      { label: 'Website Development', to: '/services/development/website-development' },
      { label: 'Search Engine Optimization (SEO)', to: '/services/digital-marketing/seo' },
      { label: 'Local SEO', to: '/services/digital-marketing/local-seo' },
      { label: 'Content Marketing', to: '/services/digital-marketing/content-marketing' },
    ],
    recommendedTechnologies: [
      { label: 'WordPress', to: '/technologies/wordpress' },
      { label: 'React', to: '/technologies/react' },
      { label: 'Google Business Profile', to: '/tools/google-business-profile' },
      { label: 'Google Search Console', to: '/tools/google-search-console' },
    ],
    faqs: [
      {
        question: 'How does a service business benefit from dedicated service and industry pages?',
        answer:
          'Dedicated pages let prospects find exact answers for their specific need or sector, improving relevance for both readers and search engines.',
      },
      {
        question: 'Can we start with a clean website and add SEO or content support later?',
        answer:
          'Yes. Building a clear site structure first makes adding ongoing SEO, local search, and content marketing much smoother later on.',
      },
    ],
  },
];

export function getIndustryBySlug(slug?: string): IndustryItem | undefined {
  return INDUSTRIES.find((item) => item.slug === slug);
}