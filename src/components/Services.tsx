import { Search, Share2, Code2, Magnet, Rocket, Compass } from 'lucide-react';
import { services } from '@/lib/data';

const iconMap: Record<string, typeof Search> = {
  Search,
  Share2,
  Code2,
  Magnet,
  Rocket,
  Compass,
};

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">What I Help With</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Clear digital services for every stage of your growth.
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Build a stronger online presence, bring in the right traffic, and make it easier for people to contact you.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = iconMap[s.icon] ?? Search;
            return (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-50 transition-transform duration-300 group-hover:scale-[2.5]" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-500">{s.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
