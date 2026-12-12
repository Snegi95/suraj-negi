import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Gauge,
  MapPin,
  Megaphone,
  MessageCircle,
  Search,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';
import type { TechnologyDetail } from '@/lib/technologiesData';
import type { MarketingToolSlug } from '@/lib/marketingToolsData';

interface CoreDevTechItem {
  slug: TechnologyDetail['slug'];
  name: string;
  to: string;
  category: string;
  badgeClasses: string;
  hoverBorder: string;
  summary: string;
}

interface DigitalMarketingToolItem {
  slug: MarketingToolSlug;
  toolHref: string;
  icon: typeof Search;
  name: string;
  category: string;
  badgeClasses: string;
  hoverBorder: string;
  description: string;
  serviceHref: string;
  serviceLabel: string;
}

function TechCardMark({ slug }: { slug: TechnologyDetail['slug'] }) {
  switch (slug) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="16" cy="16" r="2.8" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12.5" ry="5.2" stroke="currentColor" strokeWidth="1.8" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="5.2"
            transform="rotate(60 16 16)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="5.2"
            transform="rotate(120 16 16)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" />
          <path
            d="M11.5 21V11L21.5 24"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M20.5 11V18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="13" ry="8.5" stroke="currentColor" strokeWidth="2" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="currentColor"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            PHP
          </text>
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
          <path
            d="M6 10L13 6.5L20 10V17L13 20.5L6 17V10Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M20 13.5L26 16.5V23L20 26L14 23V17"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'wordpress':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" />
          <path
            d="M8.5 13L12.5 23.5L16 14.5L19.5 23.5L23.5 12.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
          <path
            d="M16 4.5L26 10.2V21.8L16 27.5L6 21.8V10.2L16 4.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 20V12L19.5 20V12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
          <ellipse cx="16" cy="9.5" rx="9" ry="3.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M7 9.5V22.5C7 24.4 11 26 16 26C21 26 25 24.4 25 22.5V9.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M7 16C7 17.9 11 19.5 16 19.5C21 19.5 25 17.9 25 16"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
  }
}

const coreDevelopmentTech: CoreDevTechItem[] = [
  {
    slug: 'react',
    name: 'React',
    to: '/technologies/react',
    category: 'Frontend UI',
    badgeClasses: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    hoverBorder: 'hover:border-cyan-300',
    summary:
      'Component-based frontend library for interactive interfaces, modern dashboards, and responsive web experiences.',
  },
  {
    slug: 'nextjs',
    name: 'Next.js',
    to: '/technologies/nextjs',
    category: 'Full-Stack React',
    badgeClasses: 'border-slate-300 bg-slate-100 text-slate-900',
    hoverBorder: 'hover:border-slate-400',
    summary:
      'React framework suited for structured routing, SEO-friendly rendering, fast navigation, and scalable web apps.',
  },
  {
    slug: 'php',
    name: 'PHP',
    to: '/technologies/php',
    category: 'Server-Side Web',
    badgeClasses: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    hoverBorder: 'hover:border-indigo-300',
    summary:
      'Proven server-side scripting language for dynamic websites, custom business logic, and broad hosting support.',
  },
  {
    slug: 'laravel',
    name: 'Laravel',
    to: '/technologies/laravel',
    category: 'PHP Framework',
    badgeClasses: 'border-rose-200 bg-rose-50 text-rose-700',
    hoverBorder: 'hover:border-rose-300',
    summary:
      'Structured PHP application framework ideal for custom web apps, portals, APIs, role workflows, and data systems.',
  },
  {
    slug: 'wordpress',
    name: 'WordPress',
    to: '/technologies/wordpress',
    category: 'CMS & Publishing',
    badgeClasses: 'border-sky-200 bg-sky-50 text-sky-700',
    hoverBorder: 'hover:border-sky-300',
    summary:
      'Flexible content management platform for business websites, blogs, and teams updating content regularly.',
  },
  {
    slug: 'nodejs',
    name: 'Node.js',
    to: '/technologies/nodejs',
    category: 'JavaScript Backend',
    badgeClasses: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    hoverBorder: 'hover:border-emerald-300',
    summary:
      'JavaScript runtime for REST APIs, workflow integrations, and unified JavaScript/TypeScript backend services.',
  },
  {
    slug: 'mysql',
    name: 'MySQL',
    to: '/technologies/mysql',
    category: 'Relational Database',
    badgeClasses: 'border-amber-200 bg-amber-50 text-amber-800',
    hoverBorder: 'hover:border-amber-300',
    summary:
      'Reliable relational database for structured customer records, product catalogs, orders, and reporting data.',
  },
];

const supportingDevTools = [
  { label: 'TypeScript & JavaScript (ES6+)', to: '/technologies/nodejs' },
  { label: 'HTML5, CSS3 & Tailwind CSS', to: '/technologies/react' },
  { label: 'REST APIs & Payment / CRM Integrations', to: '/services/development/web-application-development' },
  { label: 'Git, GitHub & Vercel / Cloud Hosting', to: '/services/development/custom-website-development' },
];

const digitalMarketingTools: DigitalMarketingToolItem[] = [
  {
    slug: 'google-search-console',
    toolHref: '/tools/google-search-console',
    icon: Search,
    name: 'Google Search Console & Bing Webmaster',
    category: 'Search & Indexation',
    badgeClasses: 'border-blue-200 bg-blue-50 text-blue-700',
    hoverBorder: 'hover:border-blue-300',
    description:
      'Monitor search queries, sitemaps, crawl health, indexing coverage, and search visibility across Google and Bing.',
    serviceHref: '/services/digital-marketing/seo',
    serviceLabel: 'SEO Services',
  },
  {
    slug: 'ga4-tag-manager',
    toolHref: '/tools/ga4-tag-manager',
    icon: BarChart3,
    name: 'Google Analytics 4 (GA4) & Tag Manager',
    category: 'Analytics & Conversion Tracking',
    badgeClasses: 'border-amber-200 bg-amber-50 text-amber-800',
    hoverBorder: 'hover:border-amber-300',
    description:
      'Track user journeys, form submissions, button clicks, and conversion events cleanly without guesswork.',
    serviceHref: '/services/digital-marketing/technical-seo',
    serviceLabel: 'Technical SEO',
  },
  {
    slug: 'pagespeed-lighthouse',
    toolHref: '/tools/pagespeed-lighthouse',
    icon: Gauge,
    name: 'PageSpeed Insights & Lighthouse',
    category: 'Core Web Vitals & Performance',
    badgeClasses: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    hoverBorder: 'hover:border-emerald-300',
    description:
      'Audit loading speed, mobile usability, layout stability, and technical performance bottlenecks.',
    serviceHref: '/services/digital-marketing/technical-seo',
    serviceLabel: 'Technical SEO',
  },
  {
    slug: 'google-business-profile',
    toolHref: '/tools/google-business-profile',
    icon: MapPin,
    name: 'Google Business Profile (GBP)',
    category: 'Local SEO & Maps',
    badgeClasses: 'border-sky-200 bg-sky-50 text-sky-700',
    hoverBorder: 'hover:border-sky-300',
    description:
      'Optimize local listings, service-area clarity, business info consistency, and regional map discovery.',
    serviceHref: '/services/digital-marketing/local-seo',
    serviceLabel: 'Local SEO',
  },
  {
    slug: 'google-meta-ads',
    toolHref: '/tools/google-meta-ads',
    icon: Megaphone,
    name: 'Google Ads & Meta Ads Platforms',
    category: 'Paid Acquisition & Lead Gen',
    badgeClasses: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    hoverBorder: 'hover:border-indigo-300',
    description:
      'Run intent-driven search and social campaigns aligned with focused landing pages and conversion tracking.',
    serviceHref: '/services/digital-marketing/performance-marketing',
    serviceLabel: 'Performance Marketing',
  },
];

const selectionPrinciples = [
  'Match the stack to the actual business workflow instead of chasing unnecessary complexity',
  'Keep websites fast, maintainable, and easy for teams or future developers to update',
  'Pair clean development with analytics and search tools from day one for measurable visibility',
  'Connect every technology and tool directly to relevant services and conversion goals',
];

const technologyFaqs = [
  {
    question: 'Why are both development technologies and digital marketing tools listed here?',
    answer:
      'Building a strong online presence requires both a reliable platform (frontend, backend, CMS, database) and measurement/visibility tools (Search Console, GA4, Tag Manager, local & ad platforms) so the site gets discovered and converts visitors.',
  },
  {
    question: 'How do you choose between React, Next.js, WordPress, PHP, or Laravel?',
    answer:
      'Content-focused business websites and blogs often fit WordPress or Next.js, while custom workflows, user roles, portals, and APIs fit React/Next.js with Node.js or PHP/Laravel backed by MySQL.',
  },
  {
    question: 'Do I need to decide the exact stack before reaching out?',
    answer:
      'No. Share your business objectives, required pages or features, and how your team plans to manage content—we can recommend the most practical stack for your scope.',
  },
];

export default function TechnologiesPage() {
  usePageMeta(
    'Development & Digital Marketing Technologies | Suraj Negi',
    'Explore the development stack (React, Next.js, PHP, Laravel, WordPress, Node.js, MySQL) and digital marketing, SEO, and analytics tools used across projects.',
    '/technologies'
  );

  return (
    <>
      <PageHero
        eyebrow="Tech & Tools"
        title="Technologies"
        subtitle="Web development technologies and digital marketing tools chosen for performance, clarity, maintainability, and measurable growth."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Your Stack <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          Development Services
        </Link>
        <Link
          to="/services/digital-marketing"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          Digital Marketing Services
        </Link>
      </PageHero>

      {/* Overview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
                Overview
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                A Connected Stack for Building and Growing Online
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Technology choices should serve business goals rather than add unnecessary overhead. On the development
                side, each framework, CMS, or database is selected for stability, speed, and ease of maintenance. On
                the digital marketing side, search and analytics tools keep visibility and conversions measurable.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Explore the core development technologies below (each with its own dedicated overview page) as well
                as the SEO, analytics, and campaign platforms used across marketing engagements.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Guiding Principles
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">How Tools Are Chosen</h3>
              <ul className="mt-5 space-y-3">
                {selectionPrinciples.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base leading-7 text-slate-700">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Development Technologies */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              Development Stack
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Core Web & Application Development Technologies
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Select any core technology below to view its strengths, ideal project types, and related development
              services.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coreDevelopmentTech.map((tech) => (
              <Link
                key={tech.to}
                to={tech.to}
                className={`group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition hover:shadow-md ${tech.hoverBorder}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${tech.badgeClasses}`}
                  >
                    <TechCardMark slug={tech.slug} />
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                    {tech.category}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-brand-700">
                  {tech.name}
                </h3>
                <p className="mt-2.5 text-base leading-7 text-slate-600">{tech.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Explore {tech.name} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">Supporting Frontend, API & Deployment Ecosystem</h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {supportingDevTools.map((tool) => (
                <Link
                  key={tool.label}
                  to={tool.to}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-slate-800 transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
                >
                  {tool.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Digital Marketing, SEO & Analytics Tools */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
              Digital Marketing & Analytics
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              SEO, Measurement & Growth Platforms
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Core platforms used to monitor search visibility, measure visitor behavior, optimize local listings,
              and run accountable campaigns.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {digitalMarketingTools.map((tool) => (
              <div
                key={tool.name}
                className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-7 shadow-2xs transition hover:bg-white hover:shadow-md ${tool.hoverBorder}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${tool.badgeClasses}`}
                    >
                      <tool.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                      {tool.category}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-brand-700">
                    <Link to={tool.toolHref} className="after:absolute after:inset-0 after:content-['']">
                      {tool.name}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-base leading-7 text-slate-600">{tool.description}</p>
                </div>

                <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={tool.toolHref}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Tool Guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to={tool.serviceHref}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    {tool.serviceLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Left-Aligned FAQ */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Technology & Tooling Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={technologyFaqs} />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Plan Your Project
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want Recommendations for Your Website or Growth Stack?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share what you are building or improving—we can suggest a clean, maintainable combination of tools.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Your Project
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                <ArrowLeft className="h-4 w-4" />
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}