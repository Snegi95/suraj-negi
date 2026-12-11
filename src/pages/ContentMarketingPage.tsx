import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  FileText,
  Layers,
  MessageCircle,
  RefreshCw,
  Share2,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const contentCapabilities = [
  {
    icon: Compass,
    title: 'Audience Questions & Intent Alignment',
    description:
      'Identify real problems, comparisons, and decision-stage questions your buyers and prospects ask before reaching out.',
  },
  {
    icon: Layers,
    title: 'Topic Clusters & Pillar Structure',
    description:
      'Organize core service pages, supporting guides, and comparisons so related pages reinforce one another instead of competing.',
  },
  {
    icon: FileText,
    title: 'Clear, Direct & AIO-Friendly Writing',
    description:
      'Lead with straightforward answers, clean subheadings, practical examples, and scannable sections that readers and AI summaries parse easily.',
  },
  {
    icon: Share2,
    title: 'Internal Linking & Funnel Paths',
    description:
      'Connect educational articles naturally to relevant service pages and clear next steps without forced sales pitches.',
  },
  {
    icon: RefreshCw,
    title: 'Content Refresh & Consolidation',
    description:
      'Update outdated posts, merge thin or overlapping pages, and sharpen underperforming assets already on your site.',
  },
  {
    icon: CheckCircle2,
    title: 'Editorial Cadence & Quality Check',
    description:
      'Maintain a realistic publishing rhythm with accurate facts, consistent tone, and clear formatting before anything goes live.',
  },
];

const includedDeliverables = [
  'Content gap, topic, and buyer-question mapping aligned with your services',
  'Practical editorial roadmap prioritized by search intent and business relevance',
  'Structured outlines, service/guide copy, or FAQs tailored for clarity and SEO/AIO',
  'Internal linking recommendations connecting articles to key conversion pages',
  'Refresh recommendations for existing pages that need updating or consolidation',
  'Review and publishing checklist focused on accuracy, readability, and usefulness',
];

const contentProcess = [
  {
    step: '01',
    title: 'Audience & Goal Discovery',
    description: 'Clarify your target audience, core offerings, sales objections, and existing content assets.',
  },
  {
    step: '02',
    title: 'Topic & Page Mapping',
    description: 'Plan topics, formats, and internal link paths so every piece supports a clear business purpose.',
  },
  {
    step: '03',
    title: 'Drafting & Structuring',
    description: 'Write clear, well-structured content with direct answers, logical headings, and helpful detail.',
  },
  {
    step: '04',
    title: 'Review & Optimization',
    description: 'Refine readability, metadata, headings, and links to relevant service or contact pages.',
  },
  {
    step: '05',
    title: 'Publish & Iterate',
    description: 'Roll out consistently and review search traction and engagement to guide future updates.',
  },
];

const focusPillars = [
  'Topic Clusters',
  'Search Intent Content',
  'AIO-Ready Formatting',
  'Service & Comparison Pages',
  'Internal Linking',
  'Content Refresh',
  'Editorial Planning',
];

const contentFaqs = [
  {
    question: 'What does Content Marketing do for a service or B2B business?',
    answer:
      'It helps potential customers find your business while researching problems, understand how your approach works, compare options, and build trust before they are ready to book a call or send an inquiry.',
  },
  {
    question: 'How should content be written for both human readers and AI search summaries?',
    answer:
      'Start sections with clear, direct answers, use descriptive headings, avoid fluff, back up claims with practical specifics, and organize details with clean paragraphs and lists so both people and AI systems can extract accurate takeaways.',
  },
  {
    question: 'Should we publish new blog posts or improve existing pages first?',
    answer:
      'That depends on what you already have. If your core service pages are thin or you have outdated articles with search potential, strengthening existing high-value pages often delivers faster clarity than publishing standalone posts in isolation.',
  },
  {
    question: 'How does Content Marketing connect with SEO and Social Media Marketing?',
    answer:
      'Content provides the useful material that SEO helps people discover in search and that Social Media Marketing can share and repurpose to reach audiences across channels.',
  },
  {
    question: 'What should I share to discuss a Content Marketing plan?',
    answer:
      'Share your website URL, main services or products, ideal customer profile, any existing blog or resource pages, and your primary growth goal.',
  },
];

export default function ContentMarketingPage() {
  usePageMeta(
    'Content Marketing Services for Search & Audience Growth | Suraj Negi',
    'Content marketing focused on helpful topic structure, search intent, clear answer-first writing, and internal link alignment for businesses.',
    '/services/content-marketing'
  );

  return (
    <>
      <PageHero
        eyebrow="Digital Marketing"
        title="Content Marketing"
        subtitle="Plan and create clear, audience-focused content that answers real questions, explains your offerings, and supports search and growth goals."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Content Strategy <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/technical-seo"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Technical SEO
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
                Turn Real Customer Questions Into Clear, Trust-Building Content
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Effective content marketing starts with what your audience actually needs to understand before choosing a
                provider—how a solution works, when an approach fits or does not fit, what deliverables to expect, and
                how to evaluate trade-offs.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Instead of publishing generic filler to hit a word count, structured, answer-first content builds
                clarity for human readers, strengthens organic search relevance, and makes your expertise easier for AI
                answer engines to summarize accurately.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What Content Marketing Covers</h3>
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
              Helpful Structure, Clear Answers, and Connected Pages
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Focused on practical utility, clean organization, and natural pathways to your core services.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contentCapabilities.map((item) => (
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
              How Content Planning and Creation Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {contentProcess.map((item) => (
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
            <h3 className="text-lg font-bold text-slate-900">Content Focus Areas</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Shaped around your audience journey, product/service depth, and search priorities:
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
              Content Marketing Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={contentFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Build Useful Content
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want Content That Educates Buyers and Supports Search?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your business offerings, target audience, and current website content—we can plan practical
              next steps.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Content Scope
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