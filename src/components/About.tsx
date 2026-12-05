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
    <section id="about" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={aboutImage}
                alt="About Suraj Negi"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="animate-float absolute -bottom-8 -right-4 rounded-2xl bg-white p-6 shadow-xl sm:right-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <div className="text-2xl font-bold text-slate-900">1:1</div>
                  <div className="text-sm text-slate-500">Direct collaboration</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-brand-600">About Suraj</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              One focused partner for the website people see and the marketing that brings them there.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-500">
              I help business owners create a professional online presence without confusing
              handoffs between a web developer and a marketing agency. From the first page structure
              to the next campaign idea, the work stays connected to your business goals.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  <span className="text-slate-600">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8">
              <div className="flex items-center gap-3">
                <Target className="h-8 w-8 text-brand-600" />
                <div>
                  <div className="font-bold text-slate-900">Result-First</div>
                  <div className="text-sm text-slate-500">Every rupee tracked</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="h-8 w-8 text-brand-600" />
                <div>
                  <div className="font-bold text-slate-900">Fast Execution</div>
                  <div className="text-sm text-slate-500">Launch in weeks</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="text-3xl font-bold text-brand-600 sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
