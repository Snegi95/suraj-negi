import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  FileText,
  MapPin,
  MessageCircle,
  Search,
  Share2,
  Sliders,
  Target,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const digitalMarketingServices = [
  {
    icon: Search,
    title: 'SEO (Search Engine Optimization)',
    description:
      'Improve organic visibility and search intent alignment across service pages, guides, and structured site architecture.',
    to: '/services/digital-marketing/seo',
  },
  {
    icon: MapPin,
    title: 'Local SEO',
    description:
      'Strengthen local search visibility through Google Business Profile optimization, NAP consistency, and service-area clarity.',
    to: '/services/digital-marketing/local-seo',
  },
  {
    icon: Sliders,
    title: 'Technical SEO',
    description:
      'Fix crawlability, indexation, canonical tags, Core Web Vitals, and structured data so search and AI systems can parse pages cleanly.',
    to: '/services/digital-marketing/technical-seo',
  },
  {
    icon: FileText,
    title: 'Content Marketing',
    description:
      'Plan helpful topic clusters, clear answer-first writing, and internal links that educate buyers and support search discovery.',
    to: '/services/digital-marketing/content-marketing',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description:
      'Build consistent presence on relevant channels with structured content pillars, brand voice, and clear paths back to your site.',
    to: '/services/digital-marketing/social-media-marketing',
  },
  {
    icon: Target,
    title: 'Lead Generation',
    description:
      'Turn relevant audience attention into qualified inquiries with focused landing pages, lead fit criteria, and timely follow-up.',
    to: '/services/digital-marketing/lead-generation',
  },
  {
    icon: BarChart3,
    title: 'Performance Marketing',
    description:
      'Structure paid campaigns around measurable outcomes, conversion tracking, landing page alignment, and disciplined budget control.',
    to: '/services/digital-marketing/performance-marketing',
  },
  {
    icon: Compass,
    title: 'Branding & Strategy',
    description:
      'Clarify positioning, messaging hierarchy, and visual consistency so your website, content, and channels reinforce one another.',
    to: '/services/digital-marketing/branding-strategy',
  },
];

const hubHighlights = [
  'Unified hub covering SEO, local/technical SEO, content, social, lead gen, paid performance, and branding strategy',
  'Focused on search intent, conversion clarity, and measurable business outcomes rather than vanity metrics',
  'Clean nested URLs under /services/digital-marketing/... for topical organization and navigation',
  'Direct links to each individual service page and project inquiry options',
];

const digitalMarketingFaqs = [
  {
    question: 'What is included under the Digital Marketing category?',
    answer:
      'It brings together core search and growth services—SEO, Local SEO, Technical SEO, Content Marketing, Social Media Marketing, Lead Generation, Performance Marketing, and Branding & Strategy.',
  },
  {
    question: 'How do SEO, Content Marketing, and Performance Marketing work together?',
    answer:
      'SEO and technical foundations help search engines discover and rank useful pages, Content Marketing builds helpful answers and topic depth, and Performance Marketing or Lead Generation can drive targeted traffic and inquiries around clear offers.',
  },
  {
    question: 'Should we start with foundations or campaigns first?',
    answer:
      'If a site has technical crawl/index issues, unclear service messaging, or weak landing pages, fixing those foundations first usually makes both organic search and paid campaigns more effective.',
  },
];

export default function DigitalMarketingPage() {
  usePageMeta(
    'Digital Marketing, SEO & Growth Services | Suraj Negi',
    'Explore digital marketing services including SEO, Local SEO, Technical SEO, Content Marketing, Social Media Marketing, Lead Generation, Performance Marketing, and Branding & Strategy.',
    '/services/digital-marketing'
  );

  return (
    <>
      <PageHero
        eyebrow="Services Category"
        title="Digital Marketing"
        subtitle="Explore SEO, content, social media, lead generation, performance marketing, and branding & strategy services built for sustainable visibility and growth."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Growth Goals <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Development
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          All Services
        </Link>
      </PageHero>

      {/* Overview & Summary */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
                Category Overview
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Search Visibility, Helpful Content, and Measurable Acquisition
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Effective digital marketing connects real audience questions and intent with clear pages, trustworthy
                positioning, and practical conversion paths. Rather than chasing isolated tactics, each service
                supports discovery, credibility, and qualified inquiries across your website and channels.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Choose any service below to review deliverables, workflow steps, and common questions.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                What This Hub Covers
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Digital Marketing Scope at a Glance</h3>
              <ul className="mt-5 space-y-3">
                {hubHighlights.map((item) => (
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

      {/* Sub-Services Grid */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              Digital Marketing Services
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Specialized Services Under Digital Marketing
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Select a service below to see how it works, what is covered, and how it fits your goals.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {digitalMarketingServices.map((service) => (
              <Link
                key={service.to}
                to={service.to}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition hover:border-slate-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-brand-700">
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-brand-700">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-base leading-7 text-slate-600">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Explore Service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Left-Aligned FAQ */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Digital Marketing Category Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={digitalMarketingFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Build Sustainable Growth
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want a Clear Digital Marketing Direction?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your business goals, current website, and target audience—we can discuss practical next steps.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Growth Goals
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