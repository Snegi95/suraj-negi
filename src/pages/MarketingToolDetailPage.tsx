import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';
import {
  MARKETING_TOOLS_DATA,
  MarketingAccentKey,
  MarketingToolDetail,
} from '@/lib/marketingToolsData';

const MARKETING_ACCENTS: Record<
  MarketingAccentKey,
  {
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    pillBg: string;
    pillBorder: string;
    pillText: string;
    iconColor: string;
    stepBg: string;
    stepText: string;
  }
> = {
  blue: {
    badgeBg: 'bg-blue-50',
    badgeBorder: 'border-blue-200',
    badgeText: 'text-blue-700',
    pillBg: 'bg-blue-50/70',
    pillBorder: 'border-blue-200/80',
    pillText: 'text-blue-800',
    iconColor: 'text-blue-600',
    stepBg: 'bg-blue-600',
    stepText: 'text-white',
  },
  amber: {
    badgeBg: 'bg-amber-50',
    badgeBorder: 'border-amber-200',
    badgeText: 'text-amber-800',
    pillBg: 'bg-amber-50/70',
    pillBorder: 'border-amber-200/80',
    pillText: 'text-amber-900',
    iconColor: 'text-amber-700',
    stepBg: 'bg-amber-600',
    stepText: 'text-white',
  },
  emerald: {
    badgeBg: 'bg-emerald-50',
    badgeBorder: 'border-emerald-200',
    badgeText: 'text-emerald-700',
    pillBg: 'bg-emerald-50/70',
    pillBorder: 'border-emerald-200/80',
    pillText: 'text-emerald-800',
    iconColor: 'text-emerald-600',
    stepBg: 'bg-emerald-600',
    stepText: 'text-white',
  },
  sky: {
    badgeBg: 'bg-sky-50',
    badgeBorder: 'border-sky-200',
    badgeText: 'text-sky-700',
    pillBg: 'bg-sky-50/70',
    pillBorder: 'border-sky-200/80',
    pillText: 'text-sky-800',
    iconColor: 'text-sky-600',
    stepBg: 'bg-sky-600',
    stepText: 'text-white',
  },
  indigo: {
    badgeBg: 'bg-indigo-50',
    badgeBorder: 'border-indigo-200',
    badgeText: 'text-indigo-700',
    pillBg: 'bg-indigo-50/70',
    pillBorder: 'border-indigo-200/80',
    pillText: 'text-indigo-800',
    iconColor: 'text-indigo-600',
    stepBg: 'bg-indigo-600',
    stepText: 'text-white',
  },
};

function MarketingToolMark({
  slug,
  className = 'h-7 w-7',
}: {
  slug: MarketingToolDetail['slug'];
  className?: string;
}) {
  switch (slug) {
    case 'google-search-console':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="14.5" cy="14.5" r="8.5" stroke="currentColor" strokeWidth="2.1" />
          <path
            d="M20.8 20.8L27 27"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M11.5 17.5V14M14.5 17.5V11.5M17.5 17.5V15.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'ga4-tag-manager':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="16" width="4.5" height="10" rx="2.25" fill="currentColor" />
          <rect x="13.75" y="10" width="4.5" height="16" rx="2.25" fill="currentColor" />
          <circle cx="22.75" cy="23.75" r="2.25" fill="currentColor" />
        </svg>
      );
    case 'pagespeed-lighthouse':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 21A10 10 0 1 1 26 21"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M16 16L21.5 11.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'google-business-profile':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 28C16 28 25 20.4 25 13C25 8.03 20.97 4 16 4C11.03 4 7 8.03 7 13C7 20.4 16 28 16 28Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="13" r="3.5" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'google-meta-ads':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 19.5C6 15.5 8.4 12.5 10.8 12.5C13.4 12.5 15.2 19.5 18.2 19.5C20.5 19.5 22 17.5 22 15C22 13 20.7 12.5 19.6 13.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M22 15C23.4 13.3 25 12.5 26 13.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function MarketingToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const tool: MarketingToolDetail | undefined =
    slug && slug in MARKETING_TOOLS_DATA
      ? MARKETING_TOOLS_DATA[slug as MarketingToolDetail['slug']]
      : undefined;

  usePageMeta(
    tool?.metaTitle ?? 'Digital Marketing Tools | Suraj Negi',
    tool?.metaDescription ??
      'Explore SEO, analytics, performance, local, and paid acquisition tools.',
    tool ? `/tools/${tool.slug}` : '/technologies'
  );

  if (!tool) {
    return <Navigate to="/technologies" replace />;
  }

  const theme = MARKETING_ACCENTS[tool.accent];

  const heroVisualCard = (
    <div
      className={`hidden flex-col justify-between rounded-3xl border p-7 shadow-xs backdrop-blur-xs lg:flex ${theme.badgeBg} ${theme.badgeBorder}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`inline-flex rounded-full border bg-white/85 px-3 py-1 text-xs font-bold uppercase tracking-wider ${theme.badgeText} ${theme.badgeBorder}`}
        >
          {tool.category}
        </span>
        <span className="text-xs font-semibold text-slate-500">Growth Stack</span>
      </div>

      <div className="my-7 flex items-center justify-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/90 bg-white shadow-sm">
          <MarketingToolMark slug={tool.slug} className={`h-12 w-12 ${theme.iconColor}`} />
        </div>
      </div>

      <div>
        <p className={`text-lg font-bold ${theme.badgeText}`}>{tool.name}</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{tool.tagline}</p>
      </div>
    </div>
  );

  const overviewSection = (
    <section key="overview" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${theme.pillBg} ${theme.pillBorder} ${theme.pillText}`}
            >
              Overview
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How {tool.name} Supports Growth
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-slate-700">
              {tool.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6">
              <h3 className="text-lg font-bold text-slate-900">Common Use Cases</h3>
              <ul className="mt-4 space-y-2.5">
                {tool.idealUseCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="flex items-start gap-3 text-base leading-7 text-slate-700"
                  >
                    <Layers className={`mt-1.5 h-4 w-4 shrink-0 ${theme.iconColor}`} />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Key Strengths
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Why It Matters</h3>
              <ul className="mt-5 space-y-3">
                {tool.keyStrengths.map((strength) => (
                  <li
                    key={strength}
                    className="flex items-start gap-3 text-base leading-7 text-slate-700"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-8">
              <div className="flex items-center gap-2">
                <Sparkles className={`h-4 w-4 ${theme.iconColor}`} />
                <h3 className="text-base font-bold text-slate-900">
                  {tool.reportingHighlight.heading}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                {tool.reportingHighlight.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${theme.stepBg}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const workflowSection = (
    <section
      key="workflow"
      className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span
            className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${theme.pillBg} ${theme.pillBorder} ${theme.pillText}`}
          >
            Workflow
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Practical Setup & Review Flow
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tool.workflowSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs"
            >
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${theme.stepBg} ${theme.stepText}`}
              >
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const relatedServicesSection = (
    <section
      key="services"
      className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span
            className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${theme.pillBg} ${theme.pillBorder} ${theme.pillText}`}
          >
            Related Services
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Connected Services
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tool.relatedServices.map((service) => (
            <Link
              key={service.to}
              to={service.to}
              className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition hover:border-slate-300 hover:shadow-md"
            >
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-700">
                {service.title}
              </h3>
              <p className="mt-2.5 text-base leading-7 text-slate-600">{service.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                View Service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <>
      <PageHero
        eyebrow={`Marketing Tool • ${tool.category}`}
        title={tool.name}
        subtitle={tool.heroSubtitle}
        rightSlot={heroVisualCard}
      >
        <div className="mb-2 flex w-full flex-wrap items-center gap-3">
          <div
            className={`inline-flex items-center gap-3 rounded-2xl border px-4 py-2.5 shadow-2xs ${theme.badgeBg} ${theme.badgeBorder}`}
          >
            <MarketingToolMark slug={tool.slug} className={`h-7 w-7 ${theme.iconColor}`} />
            <span className={`text-sm font-bold ${theme.badgeText}`}>{tool.category}</span>
          </div>
          <span
            className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold ${theme.pillBg} ${theme.pillBorder} ${theme.pillText}`}
          >
            {tool.tagline}
          </span>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Setup & Strategy <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/technologies"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          All Technologies & Tools
        </Link>
      </PageHero>

      {tool.layoutVariant === 'split-overview' && (
        <>
          {overviewSection}
          {workflowSection}
          {relatedServicesSection}
        </>
      )}

      {tool.layoutVariant === 'comparison-matrix' && (
        <>
          {workflowSection}
          {overviewSection}
          {relatedServicesSection}
        </>
      )}

      {tool.layoutVariant === 'process-blueprint' && (
        <>
          {overviewSection}
          {relatedServicesSection}
          {workflowSection}
        </>
      )}

      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${theme.pillBg} ${theme.pillBorder} ${theme.pillText}`}
            >
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Common Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={tool.faqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Get Started
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Need Help With {tool.name}?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your current site setup and marketing goals to plan practical tracking, SEO, or campaign execution.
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
                to="/technologies"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                All Technologies & Tools
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}