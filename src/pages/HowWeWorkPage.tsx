import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  PenTool,
  TrendingUp,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { usePageMeta } from '@/lib/usePageMeta';

interface ProcessStage {
  number: string;
  title: string;
  shortSummary: string;
  headline: string;
  detail: string;
  focusPoints: string[];
  icon: 'discover' | 'build' | 'optimize';
}

const processStages: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    shortSummary:
      'Understand your offer, audience, current website and the outcome you want from the project.',
    headline: 'Start With Clear Goals, Current Setup & Real Bottlenecks',
    detail:
      'Before writing code or launching campaigns, we review your business offer, target audience, existing website or tools, and the main outcome you want to achieve.',
    focusPoints: [
      'Clarify target audience, offer positioning & primary goals',
      'Review existing pages, content, workflows & technical setup',
      'Agree on scope, priorities & realistic next steps',
    ],
    icon: 'discover',
  },
  {
    number: '02',
    title: 'Build',
    shortSummary:
      'Turn the plan into page structure, content direction, SEO foundations and campaign-ready assets.',
    headline: 'Execute Cleanly Across Web, Search/GEO, AI & Growth',
    detail:
      'We put the agreed plan into action—structuring pages, refining content and search/AI visibility foundations, building web/app features or workflows, and preparing clean assets.',
    focusPoints: [
      'Logical page hierarchy, scannable copy & clear calls to action',
      'Search, AI visibility (GEO) & technical implementation',
      'Practical integration without unnecessary complexity',
    ],
    icon: 'build',
  },
  {
    number: '03',
    title: 'Optimize',
    shortSummary:
      'Review what is working, explain the data clearly and prioritize the next improvements.',
    headline: 'Review Performance, Explain Insights & Iterate Step by Step',
    detail:
      'After launch or rollout, we check what is working in practice, share straightforward observations, and prioritize the next improvements based on real feedback and data.',
    focusPoints: [
      'Check usability, search/AI presence & inquiry/conversion flow',
      'Explain findings in plain language without jargon',
      'Prioritize practical next steps instead of guessing',
    ],
    icon: 'optimize',
  },
];

const workingPrinciples = [
  {
    title: 'Clear Scope Before Execution',
    description:
      'Each stage has a defined focus so time and effort stay aligned with what your business actually needs.',
  },
  {
    title: 'Human Checkpoints & Control',
    description:
      'Important messaging, external communication, and workflow changes stay reviewed and under your control.',
  },
  {
    title: 'Honest, Grounded Reporting',
    description:
      'We focus on actual work completed, clear next actions, and real observations—never inflated claims.',
  },
];

function StageIcon({ type }: { type: ProcessStage['icon'] }) {
  switch (type) {
    case 'discover':
      return <Lightbulb className="h-5 w-5" />;
    case 'build':
      return <PenTool className="h-5 w-5" />;
    case 'optimize':
      return <TrendingUp className="h-5 w-5" />;
  }
}

export default function HowWeWorkPage() {
  usePageMeta(
    'How We Work | Suraj Negi',
    'See how our step-by-step process works—from discovering goals and building web, SEO, AI, and marketing foundations to reviewing and optimizing what comes next.',
    '/how-we-work'
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeStage = processStages[selectedIndex] ?? processStages[0];

  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-wrap gap-2">
            <Link
              to="/services"
              className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              Services
            </Link>
            <Link
              to="/ai"
              className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              AI Hub
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-950 p-7 sm:p-10 lg:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-300">
            HOW WE WORK
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
            Simple process, clear execution and{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              measurable direction.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Every engagement follows a clear three-stage flow—Discover, Build, and Optimize—so you
            always know what is happening now, what comes next, and how decisions are made.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#process-steps"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
            >
              <span>View All 3 Steps</span>
            </a>
          </div>
        </section>

        {/* Three Core Steps Overview */}
        <section id="process-steps" className="mt-10">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Three Stages From Discovery to Ongoing Improvement
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {processStages.map((stage, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={stage.number}
                  onClick={() => setSelectedIndex(idx)}
                  className={`cursor-pointer rounded-3xl border bg-slate-900/90 p-6 transition ${
                    isSelected
                      ? 'border-indigo-400 ring-2 ring-indigo-500/40'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                      <StageIcon type={stage.icon} />
                    </span>
                    <span className="font-mono text-sm font-bold text-indigo-300">
                      {stage.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {stage.shortSummary}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Stage Deep-Dive */}
        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                STAGE {activeStage.number} BREAKDOWN
              </p>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                {activeStage.headline}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {processStages.map((stage, idx) => (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    idx === selectedIndex
                      ? 'border-indigo-400 bg-indigo-500 text-white'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {stage.number} {stage.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-7">
              {activeStage.detail}
            </p>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-5 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                WHAT HAPPENS IN THIS STAGE
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeStage.focusPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How We Keep Work Grounded */}
        <section className="mt-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
            <ShieldCheck className="h-4 w-4 text-indigo-300" />
            <span>WORKING STANDARDS</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            How We Keep Collaboration Clear &amp; Practical
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {workingPrinciples.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-white/95 p-6 text-slate-900 shadow-md"
              >
                <span className="font-mono text-xs font-bold text-slate-400">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-10 rounded-3xl border border-indigo-400/25 bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-900 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Want to Talk Through Your Current Website or Goal?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Share what you are building or improving—we can start with a clear discovery chat
                and practical next steps.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}