import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Gauge,
  LayoutTemplate,
  Search,
  Smartphone,
} from 'lucide-react';
import { portfolio } from '@/lib/data';

const tracks = [
  {
    eyebrow: 'Web Development',
    title: 'A website that looks credible and turns visits into enquiries.',
    description:
      'I create fast, responsive websites with clear messaging, thoughtful layouts and strong calls to action — so visitors know what you do and what to do next.',
    icon: Code2,
    image: portfolio[0].image,
    imageAlt: 'Website planning and development workspace',
    features: [
      { icon: LayoutTemplate, label: 'Conversion-focused page structure' },
      { icon: Smartphone, label: 'Mobile-first responsive experience' },
      { icon: Gauge, label: 'Fast, SEO-ready foundation' },
    ],
    cta: 'Discuss a website project',
  },
  {
    eyebrow: 'Digital Marketing',
    title: 'A practical growth plan that helps the right people find you.',
    description:
      'I connect SEO, content, social media and paid campaigns with your business goals — focusing on visibility, qualified leads and a clear path to action.',
    icon: BarChart3,
    image: portfolio[1].image,
    imageAlt: 'Marketing analytics and growth planning',
    features: [
      { icon: Search, label: 'Search visibility and content planning' },
      { icon: BarChart3, label: 'Campaign tracking and optimization' },
      { icon: CheckCircle2, label: 'Simple reporting and next steps' },
    ],
    cta: 'Plan a marketing campaign',
  },
];

export default function Expertise() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_0.7fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Two ways to grow</span>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold sm:text-4xl">
              Your website and your marketing should work as one system.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-slate-500">
            Get one clear partner for the experience people see and the strategy that brings them to it.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <article
                key={track.eyebrow}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="relative aspect-[16/8] overflow-hidden">
                  <img
                    src={track.image}
                    alt={track.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                  <div className="absolute bottom-5 left-6 flex items-center gap-3 text-white">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 shadow-lg">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold uppercase tracking-widest">{track.eyebrow}</span>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <h3 className="text-2xl font-bold">{track.title}</h3>
                  <p className="mt-4 leading-relaxed text-slate-500">{track.description}</p>
                  <ul className="mt-6 space-y-3">
                    {track.features.map((feature) => {
                      const FeatureIcon = feature.icon;
                      return (
                        <li key={feature.label} className="flex items-center gap-3 text-slate-700">
                          <FeatureIcon className="h-5 w-5 shrink-0 text-brand-600" />
                          {feature.label}
                        </li>
                      );
                    })}
                  </ul>
                  <a
                    href="#contact"
                    className="group/link mt-7 inline-flex items-center gap-2 font-semibold text-brand-700 transition hover:text-brand-500"
                  >
                    {track.cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
