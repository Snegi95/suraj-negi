import { ArrowRight, PlayCircle, Star, CheckCircle2 } from 'lucide-react';
import { heroImage, profile, stats, clientLogos } from '@/lib/data';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-brand-50 via-white to-emerald-50/50"
    >
      {/* Subtle Light Texture & Ambient Glows */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={heroImage}
          alt="Digital marketing workspace"
          className="h-full w-full object-cover opacity-[0.04]"
        />
        <div className="absolute -left-32 top-16 h-96 w-96 rounded-full bg-brand-200/45 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-36 sm:px-6 sm:pt-40 lg:px-8 lg:pb-28 lg:pt-44">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/90 px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-sm backdrop-blur">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {profile.tagline}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Build trust online.{' '}
            <span className="bg-gradient-to-r from-brand-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
              Get found. Get chosen.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            I build professional websites and practical digital marketing systems that help growing
            businesses look credible, reach the right audience, and generate better enquiries.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
            >
              Start Your Project
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-7 py-3.5 font-semibold text-slate-800 shadow-sm transition duration-200 hover:border-brand-300 hover:bg-brand-50/60 hover:text-brand-700"
            >
              <PlayCircle className="h-5 w-5 text-brand-600" />
              See My Work
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-slate-600">
            {['Free strategy call', 'Clear scope before work', 'Your accounts stay yours'].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4 lg:gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 text-center shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
            >
              <div className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-medium text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Light Marquee Strip */}
      <div className="relative border-t border-slate-200/80 bg-white/80 py-6 backdrop-blur">
        <div className="marquee-container overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-14">
            {[...clientLogos, ...clientLogos].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap text-lg font-semibold text-slate-400 transition hover:text-brand-600"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}