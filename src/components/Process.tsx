import { Link } from 'react-router-dom';
import { Lightbulb, PenTool, TrendingUp, ArrowRight } from 'lucide-react';
import { processSteps } from '@/lib/data';

const iconMap: Record<string, typeof Lightbulb> = {
  Lightbulb,
  PenTool,
  TrendingUp,
};

export default function Process() {
  return (
    <section id="process" className="bg-slate-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-400">How We Work</span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Simple process, clear execution and measurable direction.
          </h2>
        </div>

        <div className="relative mt-16 grid gap-10 lg:grid-cols-3">
          <div className="absolute left-1/2 top-10 hidden h-0.5 w-2/3 -translate-x-1/2 bg-gradient-to-r from-brand-600/0 via-brand-500/50 to-brand-600/0 lg:block" />
          {processSteps.map((s) => {
            const Icon = iconMap[s.icon] ?? Lightbulb;
            return (
              <div key={s.step} className="relative text-center">
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-xl shadow-brand-600/30">
                  <Icon className="h-8 w-8" />
                  <span className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 shadow">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-slate-400">{s.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/how-we-work"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-500"
          >
            <span>See How We Work</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}