import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Layers } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { INDUSTRIES } from '@/lib/industriesData';
import { usePageMeta } from '@/lib/usePageMeta';

export default function IndustriesPage() {
  usePageMeta(
    'Industries We Serve | Web Development & Digital Marketing | Suraj Negi',
    'Explore tailored web development, portal, SEO, local search, and lead generation approaches across Healthcare, Real Estate, E-Commerce, Education, SaaS, and Local Services.',
    '/industries'
  );

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Web & Digital Growth Solutions by Industry"
        subtitle="Different businesses convert visitors in different ways. Explore how websites, portals, SEO, and lead generation are tailored to each sector."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Discuss Your Industry Needs <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
        >
          All Services
        </Link>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700 ring-1 ring-brand-200/70">
              Sector Focus
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Choose an Industry to View Recommended Approach
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Each industry page breaks down common digital bottlenecks, practical solutions, relevant services, and
              suitable technology choices.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                to={industry.to}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-8 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:bg-white hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-700 ring-1 ring-slate-200/80 transition group-hover:bg-brand-600 group-hover:text-white">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${industry.badgeClasses}`}
                    >
                      {industry.focusTag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-brand-700">
                    {industry.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">{industry.summary}</p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-4 text-sm text-slate-700">
                    {industry.keyDeliverables.slice(0, 2).map((deliv) => (
                      <li key={deliv} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-200/70 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Layers className="h-3.5 w-3.5 text-slate-400" />
                    <span>{industry.stackHint}</span>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                    Explore {industry.shortLabel}{' '}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}