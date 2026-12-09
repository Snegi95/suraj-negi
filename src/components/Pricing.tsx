import { Check, Sparkles } from 'lucide-react';
import { pricing } from '@/lib/data';

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Choose Your Package</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Flexible packages for websites and digital marketing.</h2>
          <p className="mt-4 text-lg text-slate-500">Clear pricing, no hidden costs. Custom quotes available on call.</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {pricing.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-2 ${
                p.highlighted
                  ? 'bg-slate-950 text-white shadow-2xl shadow-brand-900/30 ring-2 ring-brand-500'
                  : 'bg-white shadow-md ring-1 ring-slate-200'
              }`}
            >
              {p.highlighted && (
                <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
                  <Sparkles className="h-4 w-4" />
                  Most Popular
                </span>
              )}

              <h3 className={`text-xl font-semibold ${p.highlighted ? 'text-white' : 'text-slate-900'}`}>{p.name}</h3>
              <p className={`mt-2 text-sm ${p.highlighted ? 'text-slate-400' : 'text-slate-500'}`}>{p.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className={`text-4xl font-bold ${p.highlighted ? 'text-white' : 'text-slate-900'}`}>{p.price}</span>
                <span className={p.highlighted ? 'text-slate-400' : 'text-slate-500'}>{p.period}</span>
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${p.highlighted ? 'bg-brand-500/20 text-brand-300' : 'bg-emerald-100 text-emerald-600'}`}>
                      <Check className="h-3 w-3" />
                    </span>
                    <span className={p.highlighted ? 'text-slate-300' : 'text-slate-600'}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 rounded-full py-3 text-center font-semibold transition ${
                  p.highlighted
                    ? 'bg-brand-600 text-white hover:bg-brand-500'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
