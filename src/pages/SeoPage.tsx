import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Layers,
  Link2,
  MessageCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const seoCapabilities = [
  {
    icon: FileSearch,
    title: 'Search Intent & Topic Mapping',
    description:
      'Align service, category, and informational pages with real buyer and search queries so each page serves a clear purpose without overlapping.',
  },
  {
    icon: Layers,
    title: 'On-Page Structure & Heading Clarity',
    description:
      'Organize titles, meta descriptions, H1–H3 headings, internal links, and scannable sections so users, search engines, and AI answers parse topics cleanly.',
  },
  {
    icon: Sparkles,
    title: 'AIO & Direct-Answer Readiness',
    description:
      'Structure clear definitions, practical comparisons, deliverables, and concise Q&A blocks that support AI Overviews and answer engines.',
  },
  {
    icon: Search,
    title: 'Technical & Crawl Health Alignment',
    description:
      'Address indexation, canonicals, site architecture, mobile usability, and page speed factors that hold organic visibility back.',
  },
  {
    icon: Link2,
    title: 'Internal Linking & Page Authority',
    description:
      'Connect high-value service pages, supporting guides, and relevant context naturally so search equity flows where it matters most.',
  },
  {
    icon: CheckCircle2,
    title: 'Measurement & Iterative Refinement',
    description:
      'Track impressions, queries, landing page engagement, and lead actions over time to refine priorities based on actual data.',
  },
];

const includedDeliverables = [
  'Website and search visibility review across key pages, structure, and intent',
  'Keyword, topic, and page-mapping recommendations aligned with business offerings',
  'On-page optimization for titles, headings, copy clarity, and internal links',
  'Technical SEO health checks covering indexability, structure, and mobile UX',
  'Content and FAQ guidance tailored for both search visitors and AI summaries',
  'Prioritized action plan and periodic progress review based on agreed scope',
];

const seoProcess = [
  {
    step: '01',
    title: 'Audit & Baseline Review',
    description: 'Assess current site structure, indexation, content gaps, and search/visibility starting points.',
  },
  {
    step: '02',
    title: 'Intent & Priority Roadmap',
    description: 'Group opportunities by business impact, effort, and target audience so quick wins and core pages come first.',
  },
  {
    step: '03',
    title: 'On-Page & Structural Work',
    description: 'Refine page copy, headings, internal links, metadata, and technical signals across priority pages.',
  },
  {
    step: '04',
    title: 'Content & Expansion',
    description: 'Build out supporting service details, guides, and FAQs that answer real customer questions.',
  },
  {
    step: '05',
    title: 'Tracking & Next Steps',
    description: 'Monitor search performance and user behavior, then iterate on high-potential pages.',
  },
];

const focusPillars = [
  'Search Intent Alignment',
  'On-Page SEO',
  'Technical Hygiene',
  'AIO & Answer Clarity',
  'Internal Linking',
  'Content Planning',
  'Performance Tracking',
];

const seoFaqs = [
  {
    question: 'What does Search Engine Optimization (SEO) cover?',
    answer:
      'SEO focuses on improving how search engines and users discover, understand, and trust your website—spanning page structure, on-page content, internal linking, technical site health, and relevant search topics.',
  },
  {
    question: 'How is SEO different from AI Optimization (AIO) or AI search visibility?',
    answer:
      'Traditional SEO helps your pages rank and earn clicks in search results, while AIO focuses on making your core answers, definitions, capabilities, and FAQs clear, structured, and factual enough for AI summaries to cite accurately. Strong fundamentals support both.',
  },
  {
    question: 'How long does SEO take to show results?',
    answer:
      'Organic search is gradual rather than instant. Technical fixes and page clarity can be implemented quickly, while meaningful ranking and traffic growth typically build over weeks and months depending on competition, site history, and execution consistency.',
  },
  {
    question: 'Can SEO be done on an existing website without rebuilding everything?',
    answer:
      'Yes. Many improvements—such as refining page structure, headings, internal links, content clarity, and technical issues—can be applied directly to an existing site before considering a larger rebuild.',
  },
  {
    question: 'What should I share to discuss an SEO engagement?',
    answer:
      'Share your website URL, primary services or products, target locations or markets, main business goals, and any past SEO or website changes.',
  },
];

export default function SeoPage() {
  usePageMeta(
    'Search Engine Optimization (SEO) Services | Suraj Negi',
    'Search Engine Optimization (SEO) services focused on clear site structure, search intent, technical health, and AIO-friendly content for businesses.',
    '/services/digital-marketing/seo'
  );

  return (
    <>
      <PageHero
        eyebrow="Digital Marketing"
        title="Search Engine Optimization (SEO)"
        subtitle="Improve your website’s structure, content relevance, and search discoverability so the right audience can find and understand your business."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Your SEO Goals <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/compare/seo-vs-geo"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          SEO vs. GEO Guide <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/portal-dashboard-development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Portals &amp; Dashboards
        </Link>
      </PageHero>

      {/* AIO + SEO Direct Answer & Scope */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
                Overview
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                How SEO Connects Search Intent With Business Growth
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Search engine optimization helps ensure that when prospective customers search for what your business
                offers, your pages are accessible, relevant, and easy to evaluate. Rather than chasing arbitrary
                traffic, effective SEO matches clear search intent with helpful pages and logical site architecture.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Pairing sound on-page structure and technical hygiene with direct, well-organized answers also helps
                your business stay clear and citable as search experiences incorporate AI overviews.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What SEO Work Can Include</h3>
              <ul className="mt-5 space-y-3">
                {includedDeliverables.map((item) => (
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

      {/* Core Capabilities */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              Core Areas
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Practical Foundations for Search &amp; AI Visibility
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Focused on clear page roles, structured information, technical reliability, and steady improvement
              aligned with your business priorities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {seoCapabilities.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition hover:border-slate-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-brand-700">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2.5 text-base leading-7 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Focus Pillars */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
              Approach
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How an SEO Engagement Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {seoProcess.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-brand-700">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">Key Pillars We Work Across</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Prioritized according to your current site state, competition, and growth goals:
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {focusPillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-800"
                >
                  {pillar}
                </span>
              ))}
            </div>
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
              Search Engine Optimization Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={seoFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Grow Organic Visibility
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want Better Search Visibility for Your Business?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your website, target services, and audience—we can discuss a clear, practical SEO roadmap suited
              to your goals.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss SEO Scope
              </Link>
              <Link
                to="/compare/seo-vs-geo"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                SEO vs. GEO Comparison
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}