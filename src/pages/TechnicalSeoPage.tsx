import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  FileCode2,
  Gauge,
  Link2,
  MessageCircle,
  SearchCheck,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const technicalSeoCapabilities = [
  {
    icon: SearchCheck,
    title: 'Crawlability & Robots Control',
    description:
      'Keep robots.txt, XML sitemaps, and HTTP status codes aligned so search engines and AI crawlers reach priority pages and assets without wasting crawl effort on dead or blocked paths.',
  },
  {
    icon: Link2,
    title: 'Indexation, Canonicals & Redirect Hygiene',
    description:
      'Resolve duplicate URLs, redirect chains, and conflicting noindex or canonical signals so canonical URLs and sitemap entries agree.',
  },
  {
    icon: Code2,
    title: 'JavaScript Rendering & Semantic HTML',
    description:
      'Ensure critical headings, copy, metadata, and internal links render reliably and remain visible in HTML rather than getting trapped behind heavy client-side scripts.',
  },
  {
    icon: Gauge,
    title: 'Core Web Vitals & Page Speed',
    description:
      'Diagnose and improve real-user loading, responsiveness, and layout stability—targeting LCP within 2.5s, INP under 200ms, and CLS under 0.1 across mobile and desktop.',
  },
  {
    icon: FileCode2,
    title: 'Structured Data & Schema Markup',
    description:
      'Implement valid JSON-LD structured data matching visible page content—such as Organization, Service, BreadcrumbList, or Article—to clarify entities for search and AI systems.',
  },
  {
    icon: CheckCircle2,
    title: 'Mobile-First & Release QA Checks',
    description:
      'Verify mobile parity, HTTPS hygiene, internal link health, and Search Console coverage before and after major site releases.',
  },
];

const includedDeliverables = [
  'Technical SEO crawl, indexation, and Search Console coverage review',
  'robots.txt, XML sitemap, status code, and canonical signal alignment',
  'Core Web Vitals (LCP, INP, CLS) and mobile speed bottleneck diagnosis',
  'Redirect cleanup (301s, chains/loops) and internal link / orphan page checks',
  'JavaScript rendering and structured data (JSON-LD) validation recommendations',
  'Prioritized fix backlog ordered by technical impact and release risk',
];

const technicalProcess = [
  {
    step: '01',
    title: 'Access & Crawl Audit',
    description: 'Check server status codes, robots.txt, sitemaps, and how crawlers access key pages and assets.',
  },
  {
    step: '02',
    title: 'Index & Canonical Check',
    description: 'Audit canonical tags, noindex directives, duplicate URLs, and Search Console index coverage.',
  },
  {
    step: '03',
    title: 'Rendering & Speed Fixes',
    description: 'Address JavaScript rendering gaps, redirect chains, heavy assets, and Core Web Vitals bottlenecks.',
  },
  {
    step: '04',
    title: 'Schema & Link Polish',
    description: 'Align structured data with visible page content and strengthen internal linking across core templates.',
  },
  {
    step: '05',
    title: 'Validation & Monitoring',
    description: 'Verify fixes via Search Console, crawler checks, and post-release monitoring to prevent regressions.',
  },
];

const focusPillars = [
  'Crawlability & Sitemaps',
  'Canonicals & Redirects',
  'JavaScript Rendering',
  'Core Web Vitals',
  'Mobile-First Indexing',
  'JSON-LD Schema',
  'Search Console Diagnostics',
];

const technicalFaqs = [
  {
    question: 'What is Technical SEO and how is it different from content or on-page SEO?',
    answer:
      'Technical SEO focuses on the underlying site infrastructure—whether search engines and AI crawlers can crawl, render, and index your pages cleanly, avoid duplicate or broken URLs, and deliver fast, stable mobile performance. Content and on-page SEO focus on matching search intent, topics, and page copy.',
  },
  {
    question: 'What is the difference between blocking in robots.txt and using noindex?',
    answer:
      'robots.txt controls whether crawlers request a URL, whereas noindex instructs search engines not to keep a crawled page in search results. If a URL is blocked in robots.txt, crawlers may not see a noindex directive on the page, and canonical tags, sitemaps, and redirects should stay consistent rather than sending mixed signals.',
  },
  {
    question: 'What Core Web Vitals targets matter for site performance?',
    answer:
      'Core Web Vitals measure real-user experience across Largest Contentful Paint (LCP, targeting 2.5 seconds or less), Interaction to Next Paint (INP, targeting under 200 milliseconds), and Cumulative Layout Shift (CLS, targeting under 0.1).',
  },
  {
    question: 'Why does Technical SEO matter for React, Next.js, or JavaScript-heavy sites?',
    answer:
      'Search engines process JavaScript in distinct crawling and rendering phases, and some AI crawlers rely heavily on initial HTML. Ensuring core content, headings, links, and metadata are accessible and cleanly rendered prevents important pages from being missed or delayed.',
  },
  {
    question: 'How often should a Technical SEO check be run?',
    answer:
      'Run focused checks before and after major deployments, redesigns, or URL migrations, and conduct a broader site health review periodically alongside Search Console monitoring so configuration regressions are caught early.',
  },
];

export default function TechnicalSeoPage() {
  usePageMeta(
    'Technical SEO Services for Crawlability, Speed & Indexation | Suraj Negi',
    'Technical SEO services covering crawlability, indexation, canonicals, Core Web Vitals, JavaScript rendering, and structured data for websites.',
    '/services/technical-seo'
  );

  return (
    <>
      <PageHero
        eyebrow="Digital Marketing"
        title="Technical SEO"
        subtitle="Strengthen crawlability, indexation clarity, JavaScript rendering, and Core Web Vitals so search engines and visitors experience your site without technical roadblocks."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Technical SEO <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/local-seo"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Local SEO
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
                Remove Technical Friction Before Scaling Content or Search Growth
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Technical SEO ensures your website infrastructure supports discovery, rendering, indexing, and fast
                serving. Even strong content and links struggle when crawlers hit blocked paths, conflicting canonical
                or noindex signals, redirect chains, slow rendering, or unstable mobile layouts.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                By prioritizing high-impact fixes—access, index signals, rendering, Core Web Vitals, and structured
                data—you keep key pages eligible for search and AI discovery and protect site health across updates.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What Technical SEO Work Covers</h3>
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
              Infrastructure Signals That Support Crawling, Speed, and Clarity
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Focused on reliable indexation, clean rendering, fast page experience, and accurate structured signals
              rather than cosmetic checklists.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technicalSeoCapabilities.map((item) => (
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
              How Technical SEO Audits and Fixes Move Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {technicalProcess.map((item) => (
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
            <h3 className="text-lg font-bold text-slate-900">Technical Areas Covered</h3>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Tailored to your site architecture, framework, and Search Console findings:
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
              Technical SEO Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={technicalFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Strengthen Site Health
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Need a Technical SEO Audit or Performance Fix?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your website URL, tech stack, and any crawl, indexing, or speed issues you are seeing—we can
              map out practical next steps.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Technical SEO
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