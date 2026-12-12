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
  TECHNOLOGIES_DATA,
  TechAccentKey,
  TechnologyDetail,
} from '@/lib/technologiesData';

const ACCENT_STYLES: Record<
  TechAccentKey,
  {
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    eyebrowText: string;
    pillBg: string;
    pillBorder: string;
    pillText: string;
    iconColor: string;
    stepBg: string;
    stepText: string;
  }
> = {
  cyan: {
    badgeBg: 'bg-cyan-50',
    badgeBorder: 'border-cyan-200',
    badgeText: 'text-cyan-700',
    eyebrowText: 'text-cyan-700',
    pillBg: 'bg-cyan-50/70',
    pillBorder: 'border-cyan-200/80',
    pillText: 'text-cyan-800',
    iconColor: 'text-cyan-600',
    stepBg: 'bg-cyan-600',
    stepText: 'text-white',
  },
  slate: {
    badgeBg: 'bg-slate-100',
    badgeBorder: 'border-slate-300',
    badgeText: 'text-slate-900',
    eyebrowText: 'text-slate-800',
    pillBg: 'bg-slate-100',
    pillBorder: 'border-slate-200',
    pillText: 'text-slate-800',
    iconColor: 'text-slate-900',
    stepBg: 'bg-slate-900',
    stepText: 'text-white',
  },
  indigo: {
    badgeBg: 'bg-indigo-50',
    badgeBorder: 'border-indigo-200',
    badgeText: 'text-indigo-700',
    eyebrowText: 'text-indigo-700',
    pillBg: 'bg-indigo-50/70',
    pillBorder: 'border-indigo-200/80',
    pillText: 'text-indigo-800',
    iconColor: 'text-indigo-600',
    stepBg: 'bg-indigo-600',
    stepText: 'text-white',
  },
  rose: {
    badgeBg: 'bg-rose-50',
    badgeBorder: 'border-rose-200',
    badgeText: 'text-rose-700',
    eyebrowText: 'text-rose-700',
    pillBg: 'bg-rose-50/70',
    pillBorder: 'border-rose-200/80',
    pillText: 'text-rose-800',
    iconColor: 'text-rose-600',
    stepBg: 'bg-rose-600',
    stepText: 'text-white',
  },
  sky: {
    badgeBg: 'bg-sky-50',
    badgeBorder: 'border-sky-200',
    badgeText: 'text-sky-700',
    eyebrowText: 'text-sky-700',
    pillBg: 'bg-sky-50/70',
    pillBorder: 'border-sky-200/80',
    pillText: 'text-sky-800',
    iconColor: 'text-sky-600',
    stepBg: 'bg-sky-600',
    stepText: 'text-white',
  },
  emerald: {
    badgeBg: 'bg-emerald-50',
    badgeBorder: 'border-emerald-200',
    badgeText: 'text-emerald-700',
    eyebrowText: 'text-emerald-700',
    pillBg: 'bg-emerald-50/70',
    pillBorder: 'border-emerald-200/80',
    pillText: 'text-emerald-800',
    iconColor: 'text-emerald-600',
    stepBg: 'bg-emerald-600',
    stepText: 'text-white',
  },
  amber: {
    badgeBg: 'bg-amber-50',
    badgeBorder: 'border-amber-200',
    badgeText: 'text-amber-800',
    eyebrowText: 'text-amber-800',
    pillBg: 'bg-amber-50/70',
    pillBorder: 'border-amber-200/80',
    pillText: 'text-amber-900',
    iconColor: 'text-amber-700',
    stepBg: 'bg-amber-600',
    stepText: 'text-white',
  },
};

function TechBrandMark({ slug, className = 'h-7 w-7' }: { slug: TechnologyDetail['slug']; className?: string }) {
  switch (slug) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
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
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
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
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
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
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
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
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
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
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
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
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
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

function TechnologyDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const tech: TechnologyDetail | undefined =
    slug && slug in TECHNOLOGIES_DATA
      ? TECHNOLOGIES_DATA[slug as TechnologyDetail['slug']]
      : undefined;

  usePageMeta(
    tech?.metaTitle ?? 'Technologies | Suraj Negi',
    tech?.metaDescription ??
      'Explore web development and digital marketing technologies used across projects.',
    tech ? `/technologies/${tech.slug}` : '/technologies'
  );

  if (!tech) {
    return <Navigate to="/technologies" replace />;
  }

  const theme = ACCENT_STYLES[tech.accent];

  const heroVisualCard = (
    <div
      className={`hidden flex-col justify-between rounded-3xl border p-7 shadow-xs backdrop-blur-xs lg:flex ${theme.badgeBg} ${theme.badgeBorder}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`inline-flex rounded-full border bg-white/85 px-3 py-1 text-xs font-bold uppercase tracking-wider ${theme.badgeText} ${theme.badgeBorder}`}
        >
          {tech.category}
        </span>
        <span className="text-xs font-semibold text-slate-500">
          {tech.name} • Stack
        </span>
      </div>

      <div className="my-7 flex items-center justify-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/90 bg-white shadow-sm">
          <TechBrandMark slug={tech.slug} className={`h-12 w-12 ${theme.iconColor}`} />
        </div>
      </div>

      <div>
        <p className={`text-lg font-bold ${theme.badgeText}`}>{tech.name}</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{tech.tagline}</p>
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
              How {tech.name} Fits Into Real Projects
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-slate-700">
              {tech.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6">
              <h3 className="text-lg font-bold text-slate-900">Ideal Project Use Cases</h3>
              <ul className="mt-4 space-y-2.5">
                {tech.idealUseCases.map((useCase) => (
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
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                Why Choose {tech.name}
              </h3>
              <ul className="mt-5 space-y-3">
                {tech.keyStrengths.map((strength) => (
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
                  {tech.architectureHighlight.heading}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                {tech.architectureHighlight.points.map((point) => (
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
            Implementation Flow
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How {tech.name} Is Structured From Plan to Launch
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tech.workflowSteps.map((item) => (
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
            Services Where {tech.name} Is Applied
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Explore the service pages connected to {tech.name} builds and architecture.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tech.relatedServices.map((service) => (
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
        eyebrow={`Technology • ${tech.category}`}
        title={tech.name}
        subtitle={tech.heroSubtitle}
        rightSlot={heroVisualCard}
      >
        <div className="mb-2 flex w-full flex-wrap items-center gap-3">
          <div
            className={`inline-flex items-center gap-3 rounded-2xl border px-4 py-2.5 shadow-2xs ${theme.badgeBg} ${theme.badgeBorder}`}
          >
            <TechBrandMark slug={tech.slug} className={`h-7 w-7 ${theme.iconColor}`} />
            <span className={`text-sm font-bold ${theme.badgeText}`}>
              {tech.name} Stack
            </span>
          </div>
          <span
            className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold ${theme.pillBg} ${theme.pillBorder} ${theme.pillText}`}
          >
            {tech.tagline}
          </span>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss a {tech.name} Project <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/technologies"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          All Technologies
        </Link>
      </PageHero>

      {tech.layoutVariant === 'split-overview' && (
        <>
          {overviewSection}
          {workflowSection}
          {relatedServicesSection}
        </>
      )}

      {tech.layoutVariant === 'comparison-matrix' && (
        <>
          {workflowSection}
          {overviewSection}
          {relatedServicesSection}
        </>
      )}

      {tech.layoutVariant === 'process-blueprint' && (
        <>
          {overviewSection}
          {relatedServicesSection}
          {workflowSection}
        </>
      )}

      {/* Left-Aligned FAQ */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${theme.pillBg} ${theme.pillBorder} ${theme.pillText}`}
            >
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Common Questions About {tech.name}
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={tech.faqs} />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Start a Project
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Planning a Build With {tech.name}?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your project goals, features, and timeline—we can discuss whether {tech.name} or a hybrid stack
              fits best.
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
                All Technologies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TechnologyDetailPage;