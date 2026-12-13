import { Link } from 'react-router-dom';
import {
  Search,
  Share2,
  Code2,
  Magnet,
  Rocket,
  Compass,
  Sparkles,
  Workflow,
  Cpu,
  ArrowRight,
} from 'lucide-react';
import { services } from '@/lib/data';

const iconMap: Record<string, typeof Search> = {
  Search,
  Share2,
  Code2,
  Magnet,
  Rocket,
  Compass,
};

const serviceRouteMap: Record<string, string> = {
  'seo & content': '/services/digital-marketing/seo',
  'social marketing': '/services/digital-marketing/social-media-marketing',
  'website development': '/services/development/website-development',
  'web development': '/services/development/website-development',
  'lead generation': '/services/digital-marketing/lead-generation',
  'performance marketing': '/services/digital-marketing/performance-marketing',
  'branding & strategy': '/services/digital-marketing/branding-strategy',
};

const aiQuickLinks = [
  {
    label: 'AI Search & GEO',
    to: '/ai/search-aio-geo',
    icon: Search,
  },
  {
    label: 'AI Workflows & Automation',
    to: '/ai/workflow-automation',
    icon: Workflow,
  },
  {
    label: 'Custom AI Integration',
    to: '/ai/custom-ai-integration',
    icon: Cpu,
  },
];

function getServiceHref(service: { title: string; slug?: string; href?: string }): string {
  if (service.href) return service.href;

  if (service.slug) {
    const cleanSlug = service.slug.replace(/^\/+|\/+$/g, '');
    if (cleanSlug.startsWith('services/')) {
      return `/${cleanSlug}`;
    }
    return `/services/digital-marketing/${cleanSlug}`;
  }

  const normalizedTitle = service.title.trim().toLowerCase();
  if (serviceRouteMap[normalizedTitle]) {
    return serviceRouteMap[normalizedTitle];
  }

  const slugified = normalizedTitle
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return `/services/digital-marketing/${slugified}`;
}

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">
            What I Help With
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Clear digital services for every stage of your growth.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = iconMap[s.icon] ?? Search;
            const href = getServiceHref(s);

            return (
              <Link
                key={s.title}
                to={href}
                className="group relative block h-full overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-50 transition-transform duration-300 group-hover:scale-[2.5]" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-500">{s.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition group-hover:text-brand-700">
                    Explore Service <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* AI Solutions Highlight Strip */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-indigo-500/25 bg-slate-950 p-7 text-slate-100 shadow-lg sm:p-9">
          <img
            src="/ai-logo.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full object-cover opacity-[0.08]"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                AI Solutions &amp; Automation
              </span>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                AI Search, Workflows &amp; Custom Web Integrations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Get discovered in AI answer engines, automate repetitive inquiry workflows, and add
                practical AI tools directly into your website or web app.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {aiQuickLinks.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
                    >
                      <ItemIcon className="h-3.5 w-3.5 text-indigo-300" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              to="/ai"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:bg-indigo-400 lg:self-auto"
            >
              <span>Explore AI Hub</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}