import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { usePageMeta } from '@/lib/usePageMeta';

export interface AiScenarioTab {
  label: string;
  badge: string;
  headline: string;
  detail: string;
  highlights: string[];
}

export interface AiServicePageConfig {
  slug: string;
  routePath: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  highlightText: string;
  subtitle: string;
  theme: {
    pill: string;
    gradientText: string;
    primaryBtn: string;
    glowBorder: string;
    activeTab: string;
    accentBullet: string;
  };
  scenarios: AiScenarioTab[];
  deliverables: {
    title: string;
    description: string;
  }[];
  workflowSteps: {
    step: string;
    label: string;
    detail: string;
  }[];
  relatedServices: {
    title: string;
    to: string;
  }[];
}

export default function AiServicePageTemplate({
  config,
}: {
  config: AiServicePageConfig;
}) {
  usePageMeta(config.metaTitle, config.metaDescription, config.routePath);

  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const currentScenario =
    config.scenarios[activeScenarioIdx] ?? config.scenarios[0];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 pt-24 pb-20 text-slate-100">
      <style>{`
        @keyframes aiSubpageFloat {
          0%, 100% {
            transform: translate3d(0px, 0px, 0px);
          }
          50% {
            transform: translate3d(-12px, -24px, 0px);
          }
        }
        @keyframes aiSubpageSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ai-sub-float,
          .ai-sub-spin {
            animation: none !important;
          }
        }
      `}</style>

      {/* Low-Opacity Floating & 360° Spinning AI Background Monograms */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="ai-sub-float absolute -right-14 top-28 h-56 w-56 rounded-full opacity-[0.07]"
          style={{ animation: 'aiSubpageFloat 12s ease-in-out infinite' }}
        >
          <img
            src="/ai-logo.png"
            alt=""
            className="ai-sub-spin h-full w-full rounded-full object-cover"
            style={{ animation: 'aiSubpageSpin 24s linear infinite' }}
          />
        </div>

        <div
          className="ai-sub-float absolute -left-12 bottom-16 h-44 w-44 rounded-full opacity-[0.06]"
          style={{ animation: 'aiSubpageFloat 14s ease-in-out 3s infinite' }}
        >
          <img
            src="/ai-logo.png"
            alt=""
            className="ai-sub-spin h-full w-full rounded-full object-cover"
            style={{ animation: 'aiSubpageSpin 30s linear reverse infinite' }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & AI Service Switcher */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/ai"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to AI Hub</span>
          </Link>

          <div className="flex flex-wrap gap-1.5">
            {config.relatedServices.map((rel) => (
              <Link
                key={rel.to}
                to={rel.to}
                className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                {rel.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Hero Section */}
        <section
          className={`rounded-3xl border bg-gradient-to-br from-slate-900/95 via-slate-900 to-slate-950 p-7 backdrop-blur-sm sm:p-10 lg:p-12 ${config.theme.glowBorder}`}
        >
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${config.theme.pill}`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{config.eyebrow}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
            {config.title}{' '}
            <span
              className={`bg-gradient-to-r bg-clip-text text-transparent ${config.theme.gradientText}`}
            >
              {config.highlightText}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {config.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition ${config.theme.primaryBtn}`}
            >
              <span>Discuss This AI Service</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#interactive-lab"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
            >
              <span>Try Interactive View</span>
            </a>
          </div>
        </section>

        {/* Interactive Mode / Scenario Switcher */}
        <section
          id="interactive-lab"
          className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 backdrop-blur-sm sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200">
                <Sliders className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  INTERACTIVE SCENARIO VIEW
                </p>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  See How It Applies in Practice
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {config.scenarios.map((sc, idx) => (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => setActiveScenarioIdx(idx)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    idx === activeScenarioIdx
                      ? config.theme.activeTab
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          {currentScenario && (
            <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-300">
                  {currentScenario.badge}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  {currentScenario.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {currentScenario.detail}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-5 lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  KEY PRACTICAL FOCUS
                </p>
                <ul className="mt-3 space-y-2.5">
                  {currentScenario.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${config.theme.accentBullet}`}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Deliverables Grid */}
        <section className="mt-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
            <Layers className="h-4 w-4" />
            <span>WHAT YOU GET</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Core Deliverables &amp; Setup Areas
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {config.deliverables.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-white/95 p-6 text-slate-900 shadow-md"
              >
                <span className="font-mono text-xs font-bold text-slate-400">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Step-by-Step Execution & Control Flow */}
        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
            <ShieldCheck className="h-4 w-4" />
            <span>IMPLEMENTATION FLOW</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            How We Implement Without Losing Control
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {config.workflowSteps.map((ws) => (
              <div
                key={ws.step}
                className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <span className="font-mono text-xs font-semibold text-slate-400">
                  STEP {ws.step} • {ws.label}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {ws.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-10 rounded-3xl border border-white/15 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/80 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to Plan This for Your Website or Business?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Share your current setup and goals—we will outline a practical scope and next
                steps.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition ${config.theme.primaryBtn}`}
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/ai"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                <span>All AI Services</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}