import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Workflow,
  Cpu,
  Sparkles,
  Database,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Layers,
} from 'lucide-react';
import { usePageMeta } from '@/lib/usePageMeta';

interface AiServiceItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  to: string;
  spanClass: string;
  accentClass: string;
  badgeClass: string;
  pipeline: {
    input: string;
    process: string;
    guardrail: string;
    output: string;
  };
  icon: 'search' | 'workflow' | 'cpu' | 'content' | 'data' | 'guardrail';
}

const aiServices: AiServiceItem[] = [
  {
    id: 'search-aio-geo',
    title: 'AI Search & GEO Optimization',
    tag: 'AI ANSWERS & VISIBILITY',
    summary:
      'Optimize your website content, FAQs, and business information so AI search tools and answer engines feature and recommend your brand accurately.',
    deliverables: [
      'Clear question-and-answer page structure',
      'Business & service schema markup setup',
      'AI answer visibility & topic coverage review',
    ],
    to: '/ai/search-aio-geo',
    spanClass: 'lg:col-span-7',
    accentClass:
      'from-indigo-600/10 via-violet-600/5 to-transparent border-indigo-200/80',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    pipeline: {
      input: 'Customer questions & core services you offer',
      process: 'Clear answer sections, structured data & topic alignment',
      guardrail: 'Accurate service claims & up-to-date business facts',
      output: 'Better visibility in AI summaries & high-intent inquiries',
    },
    icon: 'search',
  },
  {
    id: 'workflow-automation',
    title: 'AI Workflows & Task Automation',
    tag: 'TIME SAVING & SPEED',
    summary:
      'Automate routine tasks like lead sorting, inquiry replies, follow-ups, and team updates while keeping your team in control of important decisions.',
    deliverables: [
      'Lead capture & inquiry routing workflows',
      'Automated follow-up & status notifications',
      'Team review step before final sending',
    ],
    to: '/ai/workflow-automation',
    spanClass: 'lg:col-span-5',
    accentClass:
      'from-cyan-600/10 via-sky-600/5 to-transparent border-cyan-200/80',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    pipeline: {
      input: 'Website form lead, message, or daily business task',
      process: 'Task categorization, summary & draft response',
      guardrail: 'Team approval before client reply or CRM update',
      output: 'Faster response time & less manual follow-up work',
    },
    icon: 'workflow',
  },
  {
    id: 'custom-ai-integration',
    title: 'Custom AI Website & App Integration',
    tag: 'WEB & APP FEATURES',
    summary:
      'Add smart search, guided inquiry helpers, and AI-powered tools directly into your React, Next.js, Node.js, or WordPress/custom web apps.',
    deliverables: [
      'Smooth UI integration inside existing pages',
      'Secure API connection & error handling',
      'Fast, mobile-friendly user experience',
    ],
    to: '/ai/custom-ai-integration',
    spanClass: 'lg:col-span-4',
    accentClass:
      'from-violet-600/10 via-fuchsia-600/5 to-transparent border-violet-200/80',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
    pipeline: {
      input: 'User action or search inside your website or app',
      process: 'API request, response formatting & UI state update',
      guardrail: 'Clean fallback message if network/API is slow',
      output: 'Helpful, interactive experience that guides users to action',
    },
    icon: 'cpu',
  },
  {
    id: 'ai-content-growth',
    title: 'AI Content & Lead Systems',
    tag: 'MARKETING & LEADS',
    summary:
      'Create structured content outlines, service page drafts, ad angles, and lead qualification flows faster while keeping your brand voice consistent.',
    deliverables: [
      'Service page & blog brief templates',
      'Campaign copy variations & lead questions',
      'Brand tone check & human editing workflow',
    ],
    to: '/ai/content-growth-systems',
    spanClass: 'lg:col-span-4',
    accentClass:
      'from-emerald-600/10 via-teal-600/5 to-transparent border-emerald-200/80',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    pipeline: {
      input: 'Target audience, service offer & campaign goal',
      process: 'Structured outlines, drafts & lead capture prompts',
      guardrail: 'Human review for brand tone & accuracy',
      output: 'Consistent publishing & better-qualified leads',
    },
    icon: 'content',
  },
  {
    id: 'knowledge-rag',
    title: 'Smart Knowledge & Help Assistants',
    tag: 'DOCS & SUPPORT',
    summary:
      'Connect your service guides, FAQs, pricing rules, and internal notes so visitors and team members get quick answers from approved information.',
    deliverables: [
      'Organized FAQ, catalog & guide setup',
      'Answers tied to your approved documents',
      'Easy updates when services or policies change',
    ],
    to: '/ai/knowledge-retrieval',
    spanClass: 'lg:col-span-4',
    accentClass:
      'from-amber-600/10 via-orange-600/5 to-transparent border-amber-200/80',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    pipeline: {
      input: 'Visitor or staff question about services or process',
      process: 'Matching info from approved guides & FAQs',
      guardrail: 'Clear fallback to contact/support if info is missing',
      output: 'Quick, reliable answers & smooth contact handoff',
    },
    icon: 'data',
  },
  {
    id: 'ai-readiness-guardrails',
    title: 'AI Setup Audit & Practical Roadmap',
    tag: 'PLANNING & CONTROL',
    summary:
      'Not sure where AI actually helps your business? We audit your current tools and workflows to give you a clear, practical step-by-step plan.',
    deliverables: [
      'Review of manual bottlenecks & existing tools',
      'Clear privacy, access & approval guidelines',
      'Phase-wise rollout plan focused on ROI',
    ],
    to: '/ai/readiness-guardrails',
    spanClass: 'lg:col-span-12',
    accentClass:
      'from-slate-900/5 via-indigo-950/5 to-transparent border-slate-300/90',
    badgeClass: 'bg-slate-900 text-white border-slate-900',
    pipeline: {
      input: 'Current website, workflows, tools & business goals',
      process: 'Bottleneck mapping, tool fit check & priority plan',
      guardrail: 'Clear access control & human sign-off rules',
      output: 'Practical roadmap without unnecessary tools or cost',
    },
    icon: 'guardrail',
  },
];

function ServiceIcon({ type }: { type: AiServiceItem['icon'] }) {
  switch (type) {
    case 'search':
      return <Search className="h-5 w-5" />;
    case 'workflow':
      return <Workflow className="h-5 w-5" />;
    case 'cpu':
      return <Cpu className="h-5 w-5" />;
    case 'content':
      return <Sparkles className="h-5 w-5" />;
    case 'data':
      return <Database className="h-5 w-5" />;
    case 'guardrail':
      return <ShieldCheck className="h-5 w-5" />;
  }
}

export default function AiHub() {
  usePageMeta(
    'AI Solutions & Services Hub | Suraj Negi',
    'Explore AI services including AI Search & GEO optimization, workflow automation, custom AI web app integration, content & lead systems, smart knowledge assistants, and AI setup audits.',
    '/ai'
  );

  const [selectedId, setSelectedId] = useState<string>(aiServices[0].id);
  const activeService =
    aiServices.find((service) => service.id === selectedId) ?? aiServices[0];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 pt-24 pb-20 text-slate-100">
      <style>{`
        @keyframes aiBalloonFloat {
          0%, 100% {
            transform: translate3d(0px, 0px, 0px);
          }
          50% {
            transform: translate3d(14px, -28px, 0px);
          }
        }
        @keyframes aiBalloonSpin360 {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ai-bg-float,
          .ai-bg-spin {
            animation: none !important;
          }
        }
      `}</style>

      {/* Low-Opacity Floating & 360° Spinning AI Background Balloons */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="ai-bg-float absolute -right-12 top-24 h-52 w-52 rounded-full opacity-[0.08]"
          style={{ animation: 'aiBalloonFloat 11s ease-in-out infinite' }}
        >
          <img
            src="/ai-logo.png"
            alt=""
            className="ai-bg-spin h-full w-full rounded-full object-cover"
            style={{ animation: 'aiBalloonSpin360 22s linear infinite' }}
          />
        </div>

        <div
          className="ai-bg-float absolute -left-10 top-[44%] h-40 w-40 rounded-full opacity-[0.07]"
          style={{ animation: 'aiBalloonFloat 13s ease-in-out 2s infinite' }}
        >
          <img
            src="/ai-logo.png"
            alt=""
            className="ai-bg-spin h-full w-full rounded-full object-cover"
            style={{ animation: 'aiBalloonSpin360 28s linear reverse infinite' }}
          />
        </div>

        <div
          className="ai-bg-float absolute bottom-12 right-[12%] h-44 w-44 rounded-full opacity-[0.06]"
          style={{ animation: 'aiBalloonFloat 12s ease-in-out 4s infinite' }}
        >
          <img
            src="/ai-logo.png"
            alt=""
            className="ai-bg-spin h-full w-full rounded-full object-cover"
            style={{ animation: 'aiBalloonSpin360 26s linear infinite' }}
          />
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900/95 via-indigo-950/65 to-slate-900/95 p-7 backdrop-blur-sm sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
              AI SERVICES HUB
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">
                6 AI SOLUTIONS
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">
                HUMAN CONTROL INCLUDED
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
                AI Solutions That Help Your Website{' '}
                <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Rank, Automate &amp; Convert
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                From getting discovered in AI search results to automating everyday workflows and
                adding smart features to your web apps—explore how each AI service works for your
                business.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href="#all-ai-services"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                <span>All AI Services</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/compare/seo-vs-geo"
                className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-5 py-3 text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white"
              >
                <span>SEO vs. GEO</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                <span>Get Free Consultation</span>
              </Link>
            </div>
          </div>

          {/* Quick Service Switcher */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {aiServices.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-indigo-400 bg-indigo-500 text-white'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-indigo-400/50 hover:text-white'
                  }`}
                >
                  {service.title}
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Service Flow Inspector */}
        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                <Terminal className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                  HOW IT WORKS • {activeService.tag}
                </p>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {activeService.title}
                </h2>
              </div>
            </div>

            <Link
              to={activeService.to}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-2 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500 hover:text-white sm:self-auto"
            >
              <span>View Service Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {activeService.summary}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                01 / STARTING POINT
              </span>
              <p className="mt-2 text-sm font-medium text-white">
                {activeService.pipeline.input}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                02 / WHAT WE DO
              </span>
              <p className="mt-2 text-sm font-medium text-white">
                {activeService.pipeline.process}
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/30 p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                03 / QUALITY &amp; CHECK
              </span>
              <p className="mt-2 text-sm font-medium text-indigo-100">
                {activeService.pipeline.guardrail}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                04 / BUSINESS RESULT
              </span>
              <p className="mt-2 text-sm font-medium text-emerald-100">
                {activeService.pipeline.output}
              </p>
            </div>
          </div>
        </section>

        {/* All AI Services Bento Grid */}
        <section id="all-ai-services" className="mt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-300">
                <Layers className="h-4 w-4" />
                <span>AI SERVICES DIRECTORY</span>
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                All AI Services in One Place
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Select any card to preview how it works above, or open its dedicated page.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {aiServices.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <article
                  key={service.id}
                  onClick={() => setSelectedId(service.id)}
                  className={`${service.spanClass} group flex cursor-pointer flex-col justify-between rounded-3xl border bg-white/95 p-6 text-slate-900 shadow-lg transition duration-200 hover:-translate-y-0.5 ${service.accentClass} ${
                    isSelected ? 'ring-2 ring-indigo-500' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wider ${service.badgeClass}`}
                      >
                        <ServiceIcon type={service.icon} />
                        <span>{service.tag}</span>
                      </span>

                      <Link
                        to={service.to}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
                      <Link
                        to={service.to}
                        onClick={(e) => e.stopPropagation()}
                        className="transition hover:text-indigo-700"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(service.id);
                      }}
                      className="text-xs font-semibold text-slate-600 transition hover:text-slate-900"
                    >
                      {isSelected ? 'Previewing Above' : 'Preview Flow'}
                    </button>

                    <Link
                      to={service.to}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 transition hover:text-indigo-900"
                    >
                      <span>Open Dedicated Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-12 rounded-3xl border border-indigo-400/25 bg-gradient-to-r from-indigo-950/85 via-slate-900/95 to-cyan-950/80 p-7 backdrop-blur-sm sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                NEXT STEP • DEDICATED SERVICE PAGES READY
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Ready to Explore a Specific AI Service or Plan Your Setup?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Open any of the 6 dedicated AI service pages above or reach out directly to discuss
                what fits your business best.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/ai/search-aio-geo"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-100"
              >
                <span>Open AI Search &amp; GEO</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/compare/seo-vs-geo"
                className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-5 py-3 text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white"
              >
                <span>Compare SEO vs. GEO</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}