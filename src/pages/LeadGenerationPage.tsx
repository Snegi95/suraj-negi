import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Filter,
  MessageCircle,
  Send,
  Users,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const leadCapabilities = [
  {
    icon: Compass,
    title: 'Ideal Customer & Intent Alignment',
    description:
      'Define target industries, roles, problems, and intent signals so outreach and landing pages attract relevant prospects rather than unqualified volume.',
  },
  {
    icon: ClipboardCheck,
    title: 'High-Clarity Landing Pages & Offers',
    description:
      'Structure value propositions, proof points, and focused forms or consultation flows that make taking the next step clear and low-friction.',
  },
  {
    icon: Filter,
    title: 'Lead Qualification & Stage Rules',
    description:
      'Set clear criteria for fit, budget, and timeline—separating casual inquiries from qualified leads ready for a meaningful sales conversation.',
  },
  {
    icon: Send,
    title: 'Multi-Touch Follow-Up & Speed-to-Lead',
    description:
      'Support timely responses and structured follow-ups so inbound inquiries do not go cold while prospects are actively evaluating options.',
  },
  {
    icon: Users,
    title: 'CRM & Sales Handoff Clarity',
    description:
      'Track lead sources, stage progression, and context cleanly so sales conversations start with clear problem notes instead of repeating discovery.',
  },
  {
    icon: CheckCircle2,
    title: 'Funnel Bottleneck Review',
    description:
      'Inspect conversion rates across capture, qualification, booked calls, and pipeline progression to fix leaks before chasing extra traffic.',
  },
];

const includedDeliverables = [
  'Target audience, buyer-intent, and qualification criteria definition',
  'Lead capture landing page, offer, and form/CTA structure recommendations',
  'Lead funnel stage mapping across awareness, consideration, and inquiry',
  'Follow-up cadence and inquiry response workflow guidelines',
  'Source tracking and qualification reporting structure',
  'Prioritized recommendations to improve lead quality and conversion rate',
];

const leadProcess = [
  {
    step: '01',
    title: 'Audience & Offer Audit',
    description: 'Review who your best clients are, what problem you solve, and how leads currently come in.',
  },
  {
    step: '02',
    title: 'Funnel & Qualification Plan',
    description: 'Define stage criteria, landing page messaging, and capture/follow-up rules before launch.',
  },
  {
    step: '03',
    title: 'Pages & Capture Setup',
    description: 'Build or refine focused landing pages, forms, lead magnets, and inquiry pathways.',
  },
  {
    step: '04',
    title: 'Follow-Up & Handoff',
    description: 'Align fast response habits and structured handoff notes so qualified leads progress smoothly.',
  },
  {
    step: '05',
    title: 'Review & Refine',
    description: 'Evaluate lead quality, cost per qualified lead, and stage drop-offs to sharpen targeting.',
  },
];

const focusPillars = [
  'ICP & Intent Mapping',
  'Landing Page Conversion',
  'Lead Qualification',
  'Speed-to-Lead Follow-Up',
  'CRM & Source Tracking',
  'MQL-to-SQL Alignment',
  'Funnel Optimization',
];

const leadFaqs = [
  {
    question: 'What makes a lead generation funnel effective rather than just high-volume?',
    answer:
      'An effective funnel pairs clear audience fit and practical offers with defined qualification criteria, timely follow-up, and clean handoff notes—so your team spends time on prospects who match your service and readiness rather than chasing low-fit inquiries.',
  },
  {
    question: 'How does lead generation differ from a full sales process?',
    answer:
      'Lead generation focuses on attracting relevant attention, capturing contact details or inquiry intent, and qualifying fit up to a booked conversation or sales-accepted opportunity, where discovery, proposals, and closing continue.',
  },
  {
    question: 'Why does response speed matter for inbound leads?',
    answer:
      'Prospects who submit an inquiry are often comparing options actively; prompt follow-up and clear next steps keep momentum alive and prevent qualified inquiries from going cold.',
  },
  {
    question: 'Can we improve lead quality on an existing website without running new ads first?',
    answer:
      'Yes. Clarifying service positioning, improving landing page structure and form friction, tightening qualification questions, and speeding up follow-up on existing traffic often improves lead quality before ad spend increases.',
  },
  {
    question: 'What should I share before starting a Lead Generation discussion?',
    answer:
      'Share your core services or product, ideal client profile, current website or landing page URL, how leads are handled today, and your target timeline.',
  },
];

export default function LeadGenerationPage() {
  usePageMeta(
    'Lead Generation Services for Qualified Inquiries | Suraj Negi',
    'Lead generation focused on buyer intent, high-clarity landing pages, lead qualification, timely follow-up, and measurable pipeline quality.',
    '/services/lead-generation'
  );

  return (
    <>
      <PageHero
        eyebrow="Growth & Acquisition"
        title="Lead Generation"
        subtitle="Turn relevant audience attention into qualified inquiries with clear landing pages, practical offers, and structured follow-up."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Lead Generation <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/social-media-marketing"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Social Media Marketing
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
                Focus on Qualified Fit and Clear Next Steps—Not Just Raw Form Fills
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Sustainable lead generation connects the right audience problem with a clear, trustworthy offer and a
                smooth path to start a conversation. When landing pages, forms, qualification criteria, and follow-up
                work together, prospects understand what to expect and your team spends time on genuine opportunities.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Rather than treating every form submission as equal, structuring stages and tracking lead quality helps
                you see which channels and pages bring buyers who actually fit your business.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What Lead Generation Covers</h3>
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
              Clear Offers, Fit Qualification, and Timely Follow-Up
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Designed to attract relevant prospects, guide evaluation clearly, and support consistent follow-through.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {leadCapabilities.map((item) => (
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
              How Lead Generation Planning and Execution Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {leadProcess.map((item) => (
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
            <h3 className="text-lg font-bold text-slate-900">Key Lead Generation Focus Areas</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Adapted to your sales cycle, offer type, and inquiry workflow:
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
              Lead Generation Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={leadFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Build Better Pipeline
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want More Qualified Leads for Your Business?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share what you offer, who your ideal customers are, and how inquiries are handled today—we can discuss
              a practical lead generation approach.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Lead Generation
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