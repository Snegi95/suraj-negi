import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Code2 } from 'lucide-react';
import { usePageMeta } from '@/lib/usePageMeta';

const comparisonRows = [
  {
    aspect: 'Best Fit',
    customWeb:
      'Custom workflows, portals, dashboards, tailored UI/UX, or applications built around specific business logic.',
    wordpress:
      'Content-led websites, blogs, and standard business sites where non-technical editors update content frequently.',
  },
  {
    aspect: 'Content Editing',
    customWeb:
      'Changes can live in code, components, or a connected CMS depending on how the project is structured.',
    wordpress:
      'Built-in visual/block editing dashboard makes routine page and post updates straightforward for teams.',
  },
  {
    aspect: 'Flexibility & Architecture',
    customWeb:
      'Full control over frontend/backend architecture, custom APIs, and specific user journeys.',
    wordpress:
      'Relies on themes, plugins, and CMS conventions—fast for standard features, but complex custom logic can add overhead.',
  },
  {
    aspect: 'Ongoing Upkeep',
    customWeb:
      'Requires developer maintenance for code updates, dependencies, hosting, and new features.',
    wordpress:
      'Requires regular updates to WordPress core, themes, and plugins plus disciplined plugin selection and security care.',
  },
];

const fitOptions = [
  {
    id: 'custom',
    label: 'Custom Web / App Stack',
    summary:
      'Choose a custom stack (such as React, Next.js, Node.js, or Laravel) when your site needs custom user flows, dashboards, specific integrations, or tailored architecture beyond standard CMS pages.',
    linkLabel: 'Explore Custom Website Development',
    to: '/services/development/custom-website-development',
  },
  {
    id: 'wordpress',
    label: 'WordPress CMS',
    summary:
      'Choose WordPress when your team wants a familiar admin editor for frequent content publishing, standard marketing pages, or a straightforward CMS workflow.',
    linkLabel: 'Explore WordPress Development',
    to: '/services/development/wordpress-development',
  },
];

export default function CustomWebVsWordPressPage() {
  usePageMeta(
    'Custom Web Development vs. WordPress: How to Choose | Suraj Negi',
    'Compare custom website/app development with WordPress across content editing, flexibility, scalability, and maintenance so you can pick the right fit.',
    '/compare/custom-web-vs-wordpress'
  );

  const [selectedId, setSelectedId] = useState(fitOptions[0].id);
  const activeFit = fitOptions.find((f) => f.id === selectedId) ?? fitOptions[0];

  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/services/development"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Development</span>
          </Link>

          <Link
            to="/compare/seo-vs-geo"
            className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
          >
            SEO vs. GEO Comparison
          </Link>
        </div>

        {/* Hero */}
        <section className="rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-950 p-7 sm:p-10 lg:p-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-300">
            <Code2 className="h-4 w-4" />
            <span>ARCHITECTURE COMPARISON</span>
          </div>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
            Custom Website vs. WordPress:{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              Which Approach Fits Your Project?
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Neither option is automatically right for every business. WordPress excels at
            content-led publishing and familiar CMS editing, while custom web development fits
            tailored workflows, interactive features, portals, and long-term architectural
            flexibility.
          </p>
        </section>

        {/* Comparison Table */}
        <section className="mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90">
          <div className="border-b border-slate-800 px-6 py-5">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Custom Development vs. WordPress at a Glance
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/70 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-6 py-4 font-semibold">Factor</th>
                  <th className="px-6 py-4 font-semibold text-indigo-300">Custom Development</th>
                  <th className="px-6 py-4 font-semibold text-emerald-300">WordPress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {comparisonRows.map((row) => (
                  <tr key={row.aspect} className="align-top">
                    <td className="px-6 py-4 font-semibold text-white">{row.aspect}</td>
                    <td className="px-6 py-4 leading-relaxed text-slate-300">{row.customWeb}</td>
                    <td className="px-6 py-4 leading-relaxed text-slate-300">{row.wordpress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive Fit Selector */}
        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Check Which Option Matches Your Workflow
          </h2>

          <div className="mt-5 flex flex-wrap gap-2">
            {fitOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedId(opt.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  opt.id === selectedId
                    ? 'border-indigo-400 bg-indigo-500 text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <h3 className="text-lg font-bold text-white">{activeFit.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeFit.summary}
                </p>
                <div className="mt-4">
                  <Link
                    to={activeFit.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-indigo-200"
                  >
                    <span>{activeFit.linkLabel}</span>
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
                Unsure Between Custom Code and WordPress?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Tell us what features you need and who will manage updates—we can recommend a
                practical stack without over-engineering.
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