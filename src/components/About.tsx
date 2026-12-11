import { CheckCircle2, Award, Target, Zap } from 'lucide-react';
import { aboutImage, stats } from '@/lib/data';

const points = [
  'Conversion-focused websites, not just pretty pages',
  'SEO built in from day one, not added later',
  'Clear weekly and monthly reporting',
  'Direct access — no agency run-around',
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/90 to-brand-50/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200/80">
              <img
                src={aboutImage}
                alt="About Suraj Negi"
                className="h-full w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="animate-float absolute -bottom-8 -right-4 rounded-2xl bg-white/95 p-5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-200/80 backdrop-blur sm:right-8">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <div className="text-2xl font-bold text-slate-900">1:1</div>
                  <div className="text-sm font-medium text-slate-500">Direct collaboration</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              About Suraj
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              One focused partner for the website people see and the marketing that brings them there.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              I help business owners create a professional online presence without confusing
              handoffs between a web developer and a marketing agency. From the first page structure
              to the next campaign idea, the work stays connected to your business goals.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-slate-200/70"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="text-sm font-medium text-slate-700">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-8">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-200/70">
                  <Target className="h-6 w-6" />
                </span>
                <div>
                  <div className="font-bold text-slate-900">Result-First</div>
                  <div className="text-sm text-slate-500">Every rupee tracked</div>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-200/70">
                  <Zap className="h-6 w-6" />
                </span>
                <div>
                  <div className="font-bold text-slate-900">Fast Execution</div>
                  <div className="text-sm text-slate-500">Launch in weeks</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200/80 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-200"
            >
              <div className="bg-gradient-to-r from-brand-600 to-indigo-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}