import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '@/lib/data';

const WORK_FORMAT_ROUTES: Record<string, string> = {
  'Business Landing Page': '/services/development/website-development',
  'Lead Generation Funnel': '/services/digital-marketing/lead-generation',
  'Search Growth Setup': '/services/digital-marketing/seo',
  'Social Campaign System': '/services/digital-marketing/social-media-marketing',
  'Brand Strategy Sprint': '/services/digital-marketing/branding-strategy',
  'Analytics & Reporting': '/tools/ga4-tag-manager',
};

export default function Portfolio() {
  return (
    <section id="work" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Selected Work Formats
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Work designed around business goals.</h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((p) => {
            const targetTo = WORK_FORMAT_ROUTES[p.title] ?? '/services';

            return (
              <Link
                key={p.title}
                to={targetTo}
                className="group relative block overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="inline-block rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                    {p.category}
                  </span>
                  <div className="mt-3 flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-white/70 transition group-hover:text-white" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}