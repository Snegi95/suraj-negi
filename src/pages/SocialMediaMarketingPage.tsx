import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  MessageCircle,
  MessageSquare,
  Repeat,
  Share2,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const socialCapabilities = [
  {
    icon: Compass,
    title: 'Channel Selection Around Your Audience',
    description:
      'Focus effort on the platforms where your buyers and followers actually pay attention—such as LinkedIn, Instagram, or YouTube—instead of spreading thin everywhere.',
  },
  {
    icon: Layers,
    title: 'Structured Content Pillars & Formats',
    description:
      'Balance educational posts, practical insights, proof/case stories, and clear calls to action so your feed feels purposeful rather than repetitive.',
  },
  {
    icon: Repeat,
    title: 'Repurposing & Consistent Cadence',
    description:
      'Turn core guides, service insights, and real project learnings into clean formats across posts and threads without burning out your team.',
  },
  {
    icon: MessageSquare,
    title: 'Audience Interaction & DM/Lead Pathways',
    description:
      'Guide interested followers smoothly from social posts to helpful pages, guides, or direct inquiry options without pushy gimmicks.',
  },
  {
    icon: Share2,
    title: 'Brand Voice & Visual Consistency',
    description:
      'Keep tone, messaging, and visual hierarchy aligned with your website and brand identity so visitors recognize your business immediately.',
  },
  {
    icon: CheckCircle2,
    title: 'Engagement & Referral Review',
    description:
      'Review reach, saves, clicks, profile visits, and inbound conversations periodically to refine what resonates with your audience.',
  },
];

const includedDeliverables = [
  'Social media channel and audience alignment based on business goals',
  'Content pillar framework, messaging angles, and posting cadence plan',
  'Post copy, structured hooks, and clear next-step guidance aligned with your brand',
  'Repurposing workflow connecting blog/service content with social updates',
  'Review of engagement signals, clicks, and inquiry paths for ongoing refinement',
  'Practical publishing checklist for consistent execution',
];

const socialProcess = [
  {
    step: '01',
    title: 'Audience & Channel Audit',
    description: 'Clarify who you want to reach, which platforms fit best, and how your current profiles look.',
  },
  {
    step: '02',
    title: 'Pillars & Cadence Plan',
    description: 'Define content themes, formats, and a realistic publishing rhythm that matches your bandwidth.',
  },
  {
    step: '03',
    title: 'Content & Copy Creation',
    description: 'Draft clear, useful posts and captions focused on real insights, clarity, and brand consistency.',
  },
  {
    step: '04',
    title: 'Publishing & Funnel Flow',
    description: 'Share consistently and connect relevant posts to your website pages or inquiry options.',
  },
  {
    step: '05',
    title: 'Review & Adjustment',
    description: 'Evaluate what sparks genuine engagement and inquiries, then double down on what works.',
  },
];

const focusPillars = [
  'Channel Strategy',
  'Content Pillars',
  'Educational & Proof Posts',
  'Content Repurposing',
  'Brand Consistency',
  'Website & Lead Paths',
  'Engagement Review',
];

const socialFaqs = [
  {
    question: 'How does Social Media Marketing support a business website and SEO?',
    answer:
      'Social media helps introduce your brand to new audiences, reinforce trust when prospects check your profiles, distribute helpful guides or updates, and drive relevant visitors back to key pages on your website.',
  },
  {
    question: 'Do businesses need to be active on every social platform?',
    answer:
      'No. Focusing consistently on one or two channels where your target audience spends time is usually far more effective than maintaining inactive or low-effort accounts across five platforms.',
  },
  {
    question: 'What kind of social content works best for service businesses?',
    answer:
      'Clear breakdowns of common mistakes, practical how-to takeaways, behind-the-scenes process notes, answers to frequent client questions, and honest observations about what works in your industry tend to build stronger credibility than generic promotional posts.',
  },
  {
    question: 'Does social media replace SEO or lead generation?',
    answer:
      'Social media works best alongside search and conversion channels rather than replacing them—search captures active intent when people look for solutions, while social builds familiarity, trust, and ongoing audience touchpoints.',
  },
  {
    question: 'What should I share before discussing Social Media Marketing?',
    answer:
      'Share your website URL, existing social handles, who your ideal customers are, what you want social media to achieve (awareness, authority, traffic, or inquiries), and your capacity for content or approvals.',
  },
];

export default function SocialMediaMarketingPage() {
  usePageMeta(
    'Social Media Marketing Services for Brand & Engagement | Suraj Negi',
    'Social media marketing focused on relevant channels, structured content pillars, brand consistency, and clear paths to your website.',
    '/services/social-media-marketing'
  );

  return (
    <>
      <PageHero
        eyebrow="Digital Marketing"
        title="Social Media Marketing"
        subtitle="Use relevant social platforms to share useful insights, strengthen brand familiarity, and connect your audience with your website."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Social Strategy <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/content-marketing"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Content Marketing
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
                Build Familiarity and Trust Across Relevant Social Channels
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Social media marketing works best when it is tied to clear communication and your broader digital
                presence rather than treated as random posting. Consistent, helpful updates keep your business visible,
                show how you think, and give prospective clients practical ways to learn more.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                By aligning channel selection, content themes, and links back to your website, social activity
                supports brand credibility and audience engagement without unnecessary noise.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What Social Media Support Covers</h3>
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
              Focused Channels, Useful Content, and Clear Next Steps
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Built around audience fit, repeatable workflows, and steady connection with your website and offers.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {socialCapabilities.map((item) => (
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
              How Social Media Marketing Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {socialProcess.map((item) => (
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
            <h3 className="text-lg font-bold text-slate-900">Key Social Focus Areas</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Adapted to your business category, audience habits, and content goals:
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
              Social Media Marketing Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={socialFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Connect With Your Audience
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Want a More Consistent, Purposeful Social Presence?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your business, target audience, and current channels—we can plan practical social media steps
              that support your broader goals.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Social Scope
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