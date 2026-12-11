import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Layers,
  MessageCircle,
  Palette,
  Sparkles,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const brandingCapabilities = [
  {
    icon: Compass,
    title: 'Clear Positioning & Value Proposition',
    description:
      'Define who your brand serves, what problem you solve best, and why buyers should choose you over alternatives—before designing surface visuals.',
  },
  {
    icon: Layers,
    title: 'Messaging & Verbal Identity',
    description:
      'Shape a consistent voice, core value statements, and clear explanations so your website, pitch, and campaigns say the same thing without confusion.',
  },
  {
    icon: Palette,
    title: 'Cohesive Visual System',
    description:
      'Establish color roles, typography hierarchy, layout rhythm, and visual direction that look clear and recognizable across screens and materials.',
  },
  {
    icon: BookOpen,
    title: 'Practical Brand Guidelines',
    description:
      'Document usage rules and design tokens so your team or partners can apply the brand consistently without constant guesswork.',
  },
  {
    icon: Sparkles,
    title: 'Growth & Channel Alignment',
    description:
      'Connect positioning and content strategy so brand clarity supports search discoverability, landing pages, and long-term trust.',
  },
  {
    icon: CheckCircle2,
    title: 'Built to Grow With Your Business',
    description:
      'Structure brand architecture and systems cleanly so adding services, products, or new channels does not require starting over.',
  },
];

const includedDeliverables = [
  'Brand discovery, audience/market review, and positioning clarity',
  'Core value proposition, messaging hierarchy, and tone-of-voice notes',
  'Visual direction covering palette, typography, and component/layout consistency',
  'Practical brand usage guidelines for web, social, and marketing touchpoints',
  'Content and digital growth alignment recommendations',
  'Clear rollout checklist for updating your website and key channels',
];

const brandingProcess = [
  {
    step: '01',
    title: 'Discovery & Audit',
    description: 'Understand your business model, audience, competitors, and how your brand is perceived today.',
  },
  {
    step: '02',
    title: 'Positioning & Strategy',
    description: 'Clarify your core differentiation, target audience focus, and key messages before visual execution.',
  },
  {
    step: '03',
    title: 'Identity & System',
    description: 'Translate strategy into cohesive visual tokens, typography, tone, and structured templates.',
  },
  {
    step: '04',
    title: 'Guidelines & Rollout',
    description: 'Document clear standards and align priority touchpoints like your website and core profiles.',
  },
  {
    step: '05',
    title: 'Review & Evolution',
    description: 'Check consistency across channels and refine as your offerings and market feedback grow.',
  },
];

const focusPillars = [
  'Brand Positioning',
  'Messaging & Voice',
  'Visual Identity System',
  'Typography & Color Roles',
  'Brand Guidelines',
  'Website & Content Alignment',
  'Growth Strategy',
];

const brandingFaqs = [
  {
    question: 'What is the difference between brand strategy and brand identity?',
    answer:
      'Brand strategy defines why you exist, who you serve, how you position yourself, and what you communicate, while brand identity expresses that strategy visually and verbally through color, typography, layout, imagery, and voice.',
  },
  {
    question: 'Should strategy come before visual design?',
    answer:
      'Yes. Settling positioning, audience focus, and core messaging first gives visual and copy decisions clear purpose—so design choices reinforce what makes your business distinct rather than relying on arbitrary trends.',
  },
  {
    question: 'Who benefits from branding and strategy work?',
    answer:
      'New businesses establishing a credible first impression, growing companies whose offerings have outgrown an old look or scattered messaging, and teams aligning their website, content, and marketing channels.',
  },
  {
    question: 'How does branding connect with website development and digital growth?',
    answer:
      'A clear brand makes website structure, headlines, service explanations, and content easier for visitors to grasp quickly—building trust and reducing confusion across every interaction.',
  },
  {
    question: 'What should I share before discussing Branding & Strategy?',
    answer:
      'Share what your business offers, who your ideal customers are, your current website or brand assets, what feels unclear or outdated today, and your timeline.',
  },
];

export default function BrandingStrategyPage() {
  usePageMeta(
    'Branding & Strategy Services for Positioning & Identity | Suraj Negi',
    'Branding and strategy focused on clear positioning, messaging hierarchy, cohesive visual systems, and digital growth alignment.',
    '/services/branding-strategy'
  );

  return (
    <>
      <PageHero
        eyebrow="Growth & Acquisition"
        title="Branding & Strategy"
        subtitle="Shape clear positioning, consistent messaging, and a cohesive brand system that supports trust and long-term digital growth."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Branding & Strategy <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/performance-marketing"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Performance Marketing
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
                Build Recognition and Trust Through Clear Positioning and Consistency
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Strong branding starts with strategic clarity—knowing who you are for, what makes your approach
                distinct, and how to state your value in plain language. When strategy and
                identity align, your website, social channels, and marketing materials tell one coherent story.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                That consistency makes it easier for prospects to understand what you do, remember your brand, and
                evaluate you on value rather than guesswork.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What Branding & Strategy Covers</h3>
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
              Positioning First, Cohesive Systems Across Every Touchpoint
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Designed so messaging, visual hierarchy, and growth channels reinforce one another cleanly.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {brandingCapabilities.map((item) => (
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
              How Branding & Strategy Work Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {brandingProcess.map((item) => (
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
            <h3 className="text-lg font-bold text-slate-900">Branding & Strategy Focus Areas</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Shaped around your stage of growth, audience, and digital channels:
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
              Branding & Strategy Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={brandingFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Clarify Your Brand
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want Clearer Positioning and a Stronger Brand System?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share what your business offers, who you reach, and where your messaging or visuals feel inconsistent—we
              can discuss practical next steps.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Branding & Strategy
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