import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  children?: ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  rightSlot,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-brand-50 via-white to-emerald-50/45 pb-20 pt-32 sm:pb-24 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-emerald-200/35 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
        <div
          className={
            rightSlot
              ? 'grid items-center gap-10 lg:grid-cols-12'
              : 'max-w-3xl'
          }
        >
          <div className={rightSlot ? 'lg:col-span-7' : undefined}>
            {eyebrow && (
              <span className="inline-flex items-center rounded-full border border-brand-200/80 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-700 shadow-2xs">
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {subtitle}
              </p>
            )}
            {children && (
              <div className="mt-8 flex flex-wrap items-center justify-start gap-4">
                {children}
              </div>
            )}
          </div>

          {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}