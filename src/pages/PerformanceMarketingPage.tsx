import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FlaskConical,
  Layers,
  MessageCircle,
  Rocket,
  Target,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const performanceCapabilities = [
  {
    icon: Target,
    title: 'Outcome & Margin-Aware Targeting',
    description:
      'Align campaigns around real business outcomes—qualified leads, sales, or bookings—and judge ROAS or CPA against your actual margins rather than clicks alone.',
  },
  {
    icon: Layers,
    title: 'Funnel & Landing Page Alignment',
    description:
      'Match ad messaging to dedicated, fast, mobile-ready landing pages or product flows so paid clicks convert efficiently instead of leaking on mismatched pages.',
  },
  {
    icon: FlaskConical,
    title: 'Hypothesis-Driven Creative & Audience Testing',
    description:
      'Test creatives, hooks, audiences, and segments systematically and shift budget toward what proves qualified performance rather than guessing.',
  },
  {
    icon: BarChart3,
    title: 'Conversion Tracking & Attribution Clarity',
    description:
      'Ensure conversion signals are tracked cleanly and compare platform reports against analytics, CRM, or order data so budget decisions rest on reliable evidence.',
  },
  {
    icon: Rocket,
    title: 'Disciplined Budget Reallocation',
    description:
      'Scale campaigns and segments meeting efficiency targets while cutting or restructuring ad sets with high cost per qualified result.',
  },
  {
    icon: CheckCircle2,
    title: 'Transparent Outcome Reporting',
    description:
      'Report clearly on spend, cost per lead or acquisition, ROAS, and business impact instead of vanity impressions.',
  },
];

const includedDeliverables = [
  'Paid campaign audit, goal alignment, and efficiency baseline review',
  'Campaign and audience structure across relevant paid search or social channels',
  'Ad copy, creative angles, and landing page alignment recommendations',
  'Conversion tracking and attribution sanity check across analytics and lead/order flow',
  'Ongoing testing, waste reduction, and budget reallocation based on results',
  'Clear performance summaries tied to agreed business targets',
];

const performanceProcess = [
  {
    step: '01',
    title: 'Goal & Tracking Check',
    description: 'Confirm target outcomes, margin/CPA guardrails, and conversion tracking before spending budget.',
  },
  {
    step: '02',
    title: 'Campaign & Page Setup',
    description: 'Structure campaigns, audiences, creatives, and destination pages around clear user intent.',
  },
  {
    step: '03',
    title: 'Controlled Launch',
    description: 'Start cleanly, verify events and lead/purchase flow early, and monitor initial signal quality.',
  },
  {
    step: '04',
    title: 'Testing & Pruning',
    description: 'Compare creatives, audiences, and placements; pause underperformers and refine landing friction.',
  },
  {
    step: '05',
    title: 'Scale & Review',
    description: 'Shift budget toward proven performers while keeping an eye on blended efficiency and lead/order quality.',
  },
];

const focusPillars = [
  'Paid Search & Social',
  'ROAS & CPA Discipline',
  'Landing Page Conversion',
  'Creative & Audience Testing',
  'Conversion Tracking',
  'Attribution & CRM Check',
  'Budget Reallocation',
];

const performanceFaqs = [
  {
    question: 'What is performance marketing and how is it measured?',
    answer:
      'Performance marketing is paid advertising planned, tracked, and optimized around measurable business outcomes—such as qualified leads, bookings, purchases, or return on ad spend (ROAS) and cost per acquisition (CPA)—rather than impressions or clicks alone.',
  },
  {
    question: 'What counts as a good ROAS?',
    answer:
      'There is no single universal benchmark; a profitable ROAS starts above your break-even point based on gross margin, fulfillment costs, and repeat value, while considering how paid campaigns fit alongside organic and retention channels.',
  },
  {
    question: 'Why do ad platforms and analytics or CRM numbers sometimes differ?',
    answer:
      'Ad platforms, web analytics, and CRMs or order systems can use different attribution windows, identity signals, and credit rules. Comparing them side by side helps you make grounded budget decisions rather than relying on one isolated counter.',
  },
  {
    question: 'Why does the landing page matter as much as the ad?',
    answer:
      'An ad only buys the click; if the destination page is slow, unclear on mobile, or disconnected from the ad promise, visitors leave without converting—driving up cost per lead or cost per order.',
  },
  {
    question: 'What should I share before discussing a Performance Marketing campaign?',
    answer:
      'Share whether your main goal is leads, bookings, or e-commerce sales, your target market, approximate monthly ad budget, current website/landing page URL, and how conversions are tracked today.',
  },
];

export default function PerformanceMarketingPage() {
  usePageMeta(
    'Performance Marketing Services for Measurable ROI & Leads | Suraj Negi',
    'Performance marketing focused on measurable outcomes, ROAS and CPA discipline, landing page conversion, systematic testing, and tracking clarity.',
    '/services/performance-marketing'
  );

  return (
    <>
      <PageHero
        eyebrow="Growth & Acquisition"
        title="Performance Marketing"
        subtitle="Paid campaigns structured around measurable business outcomes, conversion tracking, landing page fit, and disciplined budget optimization."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Paid Campaigns <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/lead-generation"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Lead Generation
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
                Tie Paid Ad Spend to Real Conversions, Unit Economics, and Landing Pages
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Performance marketing only works sustainably when tracking is reliable, destination pages match the ad
                promise, and budget shifts follow verified outcomes rather than surface metrics.
                Whether driving qualified inquiries or online sales, disciplined structure prevents wasted spend on
                unmatched audiences or weak landing experiences.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Evaluating cost per qualified result and return on ad spend alongside business economics keeps paid
                acquisition grounded and repeatable.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What Performance Marketing Covers</h3>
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
              Accurate Signals, Focused Testing, and Budget Discipline
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Built around clean conversion measurement, landing page readiness, and systematic iteration.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {performanceCapabilities.map((item) => (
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
              How Paid Campaign Execution and Optimization Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {performanceProcess.map((item) => (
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
            <h3 className="text-lg font-bold text-slate-900">Key Performance Marketing Areas</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Shaped around your conversion model, funnel stage, and target efficiency metrics:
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
              Performance Marketing Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={performanceFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Drive Measurable Growth
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Ready to Build or Refine Paid Acquisition?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your conversion goals, target audience, and current setup—we can map out a practical paid
              marketing plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Paid Campaigns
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