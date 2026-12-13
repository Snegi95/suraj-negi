import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Search, Workflow, Cpu, CheckCircle2 } from 'lucide-react';

const featuredAiServices = [
  {
    title: 'AI Search & GEO Optimization',
    description:
      'Structure content, FAQs, and schema so AI search tools and answer engines surface and cite your business accurately.',
    to: '/ai/search-aio-geo',
    icon: Search,
  },
  {
    title: 'AI Workflows & Task Automation',
    description:
      'Automate lead sorting, inquiry follow-ups, and routine updates with clear human approval checkpoints.',
    to: '/ai/workflow-automation',
    icon: Workflow,
  },
  {
    title: 'Custom AI Website & App Integration',
    description:
      'Add smart search, guided assistants, and AI features directly into React, Next.js, Node.js, or custom web apps.',
    to: '/ai/custom-ai-integration',
    icon: Cpu,
  },
];

export default function ServicesAiSection() {
  return (
    <section
      id="ai-solutions"
      aria-labelledby="services-ai-heading"
      className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-slate-950 p-7 text-slate-100 shadow-xl sm:p-10"
    >
      {/* Low-Opacity AI Monogram Accent */}
      <img
        src="/ai-logo.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 h-52 w-52 rounded-full object-cover opacity-[0.07]"
      />

      <div className="relative z-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI SOLUTIONS &amp; SERVICES</span>
            </div>

            <h2
              id="services-ai-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              AI Capabilities Built for Search Visibility, Workflows &amp; Web Apps
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Alongside web development and digital marketing, we help businesses get found in AI
              search, automate repetitive tasks, and integrate practical AI tools into their
              websites.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/ai"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
            >
              <span>Explore AI Hub</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {featuredAiServices.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-indigo-400/50 hover:bg-white/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-300" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white group-hover:text-indigo-200">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 text-xs font-semibold text-indigo-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>View AI Service Page</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}