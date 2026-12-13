import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { usePageMeta } from '@/lib/usePageMeta';

const comparisonRows = [
  {
    aspect: 'Primary Goal',
    seo: 'Improve visibility and organic rankings in search engine results pages.',
    geo: 'Structure clear, trustworthy answers so generative AI experiences accurately reference and link your pages.',
  },
  {
    aspect: 'How Users Interact',
    seo: 'Users scan search results, compare links, and click through to explore pages.',
    geo: 'Users read synthesized summaries or ask follow-up questions in conversational search experiences.',
  },
  {
    aspect: 'Core Foundations',
    seo: 'Crawlable URLs, clear page intent, helpful content, site speed, and internal links.',
    geo: 'Same core search and content fundamentals—clear headings, direct answers, verifiable facts, and structured context.',
  },
  {
    aspect: 'When to Prioritize',
    seo: 'When building steady organic discovery across search queries and service/blog pages.',
    geo: 'When users ask comparison, "how to", or decision-stage questions where clear summaries shape shortlists.',
  },
];

const scenarios = [
  {
    id: 'both',
    label: 'Combined Foundation',
    summary:
      'Start with strong search fundamentals—crawlable pages, clear topic structure, and helpful answers—because AI search features rely on indexed, reliable web content.',
    actionText: 'Explore AI Search & GEO Service',
    actionTo: '/ai/search-aio-geo',
  },
  {
    id: 'seo',
    label: 'Search & Technical Basics',
    summary:
      'Focus on clean site architecture, search intent alignment, technical health, and internal linking so search engines can discover and rank your pages reliably.',
    actionText: 'Explore SEO Services',
    actionTo: '/services/digital-marketing/seo',
  },
  {
    id: 'content',
    label: 'Clear Q&A & Topic Depth',
    summary:
      'Structure service pages and guides with direct answers, clear terminology, and practical detail so both human readers and answer systems extract accurate facts.',
    actionText: 'Explore Content Marketing',
    actionTo: '/services/digital-marketing/content-marketing',
  },
];

export default function SeoVsGeoPage() {
  usePageMeta(
    'SEO vs. GEO (AI Search): Key Differences & How They Work Together | Suraj Negi',
    'Compare traditional SEO and Generative Engine Optimization (GEO / AI search)—how they differ, what they share, and how to structure pages for clear discovery.',
    '/compare/seo-vs-geo'
  );

  const [selectedId, setSelectedId] = useState(scenarios[0].id);
  const activeScenario = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/how-we-work"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to How We Work</span>
          </Link>

          <div className="flex flex-wrap gap-2">
            <Link
              to="/compare/custom-web-vs-wordpress"
              className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              Custom Web vs. WordPress
            </Link>
            <Link
              to="/ai"
              className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              AI Hub
            </Link>
          </div>
        </div>

        {/* Hero */}
        <section className="rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-950 p-7 sm:p-10 lg:p-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-300">
            <Layers className="h-4 w-4" />
            <span>COMPARISON GUIDE</span>
          </div>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
            SEO vs. GEO:{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              How Search &amp; AI Visibility Fit Together
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            SEO focuses on helping your pages get discovered, indexed, and ranked in search results,
            while GEO (Generative Engine Optimization) focuses on presenting clear, structured, and
            reliable answers that AI search experiences can accurately summarize and cite. Rather
            than replacing SEO, clear answer-focused structure builds on core search fundamentals.
          </p>
        </section>

        {/* Side-by-Side Table */}
        <section className="mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90">
          <div className="border-b border-slate-800 px-6 py-5">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Side-by-Side Comparison: SEO vs. GEO
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/70 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-6 py-4 font-semibold">Area</th>
                  <th className="px-6 py-4 font-semibold text-indigo-300">Traditional SEO</th>
                  <th className="px-6 py-4 font-semibold text-emerald-300">GEO (AI Search)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {comparisonRows.map((row) => (
                  <tr key={row.aspect} className="align-top">
                    <td className="px-6 py-4 font-semibold text-white">{row.aspect}</td>
                    <td className="px-6 py-4 leading-relaxed text-slate-300">{row.seo}</td>
                    <td className="px-6 py-4 leading-relaxed text-slate-300">{row.geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive Focus Selector */}
        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Which Focus Fits Your Current Need?
          </h2>

          <div className="mt-5 flex flex-wrap gap-2">
            {scenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  item.id === selectedId
                    ? 'border-indigo-400 bg-indigo-500 text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <h3 className="text-lg font-bold text-white">{activeScenario.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeScenario.summary}
                </p>
                <div className="mt-4">
                  <Link
                    to={activeScenario.actionTo}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-indigo-200"
                  >
                    <span>{activeScenario.actionText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-10 rounded-3xl border border-indigo-400/25 bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-900 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Need Help Structuring Pages for Search &amp; AI Answers?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Share your website and target services to plan clean structure, helpful content, and
                practical search improvements.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}