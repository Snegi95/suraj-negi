import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  MessageSquareQuote,
  SearchCheck,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const localSeoCapabilities = [
  {
    icon: StoreIcon,
    title: 'Google Business Profile Optimization',
    description:
      'Refine categories, service descriptions, business hours, photos, and attributes so local searchers see accurate, complete business details.',
  },
  {
    icon: MapPin,
    title: 'Local Service & Location Page Structure',
    description:
      'Build clear, genuinely helpful location and service-area pages tailored to the cities or neighborhoods you actually serve.',
  },
  {
    icon: Building2,
    title: 'NAP Consistency & Local Citations',
    description:
      'Align your Name, Address, and Phone details across your website and reputable directories so local trust signals stay consistent.',
  },
  {
    icon: MessageSquareQuote,
    title: 'Review & Reputation Guidance',
    description:
      'Establish straightforward review request and response practices that build buyer confidence in map pack and local search results.',
  },
  {
    icon: SearchCheck,
    title: 'On-Page Local Signals & Schema Readiness',
    description:
      'Structure local headings, service areas, contact details, and local business metadata so search engines and AI answers verify your location cleanly.',
  },
  {
    icon: Compass,
    title: 'Local Search Tracking & Refinement',
    description:
      'Monitor local visibility, profile actions (calls, website clicks, direction requests), and priority search terms over time.',
  },
];

function StoreIcon(props: React.SVGProps<SVGSVGElement>) {
  return <Building2 {...props} />;
}

const includedDeliverables = [
  'Local search and Google Business Profile baseline review',
  'Category, service list, description, and business detail recommendations',
  'Website local landing page, contact page, and NAP consistency audit',
  'Local keyword and service-area mapping for high-intent regional queries',
  'Review workflow and reputable local directory citation recommendations',
  'Prioritized implementation plan and periodic local performance check-in',
];

const localSeoProcess = [
  {
    step: '01',
    title: 'Local Presence Audit',
    description: 'Review your current Google Business Profile, website local signals, citations, and map visibility.',
  },
  {
    step: '02',
    title: 'Profile & NAP Alignment',
    description: 'Clean up categories, services, hours, and Name/Address/Phone consistency across key touchpoints.',
  },
  {
    step: '03',
    title: 'Website Local Optimization',
    description: 'Refine service-area pages, headings, contact blocks, and local context for clarity and relevance.',
  },
  {
    step: '04',
    title: 'Citations & Trust Signals',
    description: 'Strengthen relevant local listings and organize practical review collection and response habits.',
  },
  {
    step: '05',
    title: 'Tracking & Iteration',
    description: 'Track calls, clicks, inquiries, and local query visibility to refine priority areas over time.',
  },
];

const focusPillars = [
  'Google Business Profile',
  'NAP Consistency',
  'Service-Area Pages',
  'Local Citations',
  'Review Strategy',
  'Local Schema & Metadata',
  'Map Pack Visibility',
];

const localSeoFaqs = [
  {
    question: 'What is Local SEO and who benefits most from it?',
    answer:
      'Local SEO improves your visibility when people search for services or businesses in a specific city, neighborhood, or "near me" context. It is especially valuable for clinics, studios, agencies, local stores, home-service providers, and multi-location businesses.',
  },
  {
    question: 'Do I need a physical storefront to do Local SEO?',
    answer:
      'Businesses with physical offices or storefronts can optimize around their address, while service-area businesses that visit or serve clients in specific cities can structure location relevance around verified service areas and clear website pages.',
  },
  {
    question: 'How does Local SEO work alongside regular SEO?',
    answer:
      'Regular SEO strengthens your overall website structure and topical authority, while Local SEO connects your business entity, geographic relevance, and Google Business Profile to location-based searches.',
  },
  {
    question: 'How long does Local SEO take to improve visibility?',
    answer:
      'Profile updates, NAP fixes, and on-page local improvements can be completed in the first few weeks, while stronger map pack and organic local rankings typically build steadily over 2 to 4 months depending on local competition.',
  },
  {
    question: 'What should I share before starting a Local SEO discussion?',
    answer:
      'Share your website URL, business name, cities or service areas you target, whether you already have a Google Business Profile, and your main services.',
  },
];

export default function LocalSeoPage() {
  usePageMeta(
    'Local SEO Services for Regional Visibility | Suraj Negi',
    'Local SEO services focused on Google Business Profile optimization, NAP consistency, service-area pages, and local search visibility.',
    '/services/local-seo'
  );

  return (
    <>
      <PageHero
        eyebrow="Digital Marketing"
        title="Local SEO"
        subtitle="Strengthen your visibility for location-based searches through Google Business Profile optimization, consistent business details, and clear local pages."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Local SEO <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/seo"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Search Engine Optimization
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
                Help Nearby Customers Find and Trust Your Business
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                When customers search for a service in their city or nearby area, they look for clear signals—an
                accurate Google Business Profile, consistent contact information, genuine reviews, and website pages
                that clearly explain what you offer in that location.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Local SEO aligns your website structure and off-site business details so search engines and AI
                assistants can confidently connect your business to relevant local queries.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What Local SEO Support Covers</h3>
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
              Accurate Business Signals Across Maps, Search, and Your Website
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Focused on clarity, consistency, and real local relevance rather than spammy directory tactics.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {localSeoCapabilities.map((item) => (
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
              Workflow
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How Local SEO Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {localSeoProcess.map((item) => (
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
            <h3 className="text-lg font-bold text-slate-900">Key Local SEO Signals We Align</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Structured around your business locations, service coverage, and customer search behavior:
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
              Local SEO Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={localSeoFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Improve Local Reach
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want Stronger Visibility in Local Searches?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your business location, target cities or service areas, and website—we can map out practical
              Local SEO steps for your business.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Local SEO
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