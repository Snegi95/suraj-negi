import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { INDUSTRIES, getIndustryBySlug } from '@/lib/industriesData';
import { usePageMeta } from '@/lib/usePageMeta';

export default function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const industry = getIndustryBySlug(slug);

  usePageMeta(
    industry ? industry.metaTitle : 'Industries | Suraj Negi',
    industry
      ? industry.metaDescription
      : 'Explore tailored web development and digital marketing solutions across industries.',
    industry ? industry.to : '/industries'
  );

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  const otherIndustries = INDUSTRIES.filter((item) => item.slug !== industry.slug).slice(0, 3);

  const rightShowcaseCard = (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${industry.badgeClasses}`}
        >
          {industry.focusTag}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
          <Sparkles className="h-3.5 w-3.5" /> Sector Blueprint
        </span>
      </div>

      <h2 className="mt-4 text-xl font-bold text-slate-900">{industry.showcaseTitle}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{industry.showcaseCaption}</p>

      <div className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-slate-50/70 px-4">
        {industry.showcaseMetrics.map((m) => (
          <div key={m.label} className="flex items-center justify-between gap-3 py-3 text-sm">
            <span className="font-medium text-slate-500">{m.label}</span>
            <span className="font-semibold text-slate-900">{m.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span>Need a tailored scope?</span>
        <Link
          to="/contact"
          className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:text-brand-800"
        >
          Request Scope <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow={industry.eyebrow}
        title={industry.heroTitle}
        subtitle={industry.heroSubtitle}
        rightSlot={rightShowcaseCard}
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Discuss Your {industry.shortLabel} Project <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/industries"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
        >
          All Industries
        </Link>
      </PageHero>

      {/* Common Challenges & Practical Solutions */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700 ring-1 ring-brand-200/70">
              Challenges & Solutions
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              What {industry.name} Typically Need Online
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {industry.challengesAndSolutions.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-7 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                    <ShieldAlert className="h-4 w-4 text-amber-600" />
                    <span>Common Bottleneck</span>
                  </div>
                  <p className="mt-2.5 text-base font-semibold leading-snug text-slate-900">
                    {item.challenge}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Practical Approach
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables, Recommended Services & Tech Stack */}
      <section className="border-y border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-2xs lg:col-span-6">
              <h2 className="text-2xl font-bold text-slate-900">Key Deliverables & Focus Areas</h2>
              <p className="mt-2 text-sm text-slate-600">
                Typical building blocks tailored for {industry.name.toLowerCase()} based on project scope.
              </p>

              <ul className="mt-6 space-y-3.5">
                {industry.keyDeliverables.map((deliv) => (
                  <li key={deliv} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span className="text-base leading-relaxed">{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-2xs">
                <h3 className="text-xl font-bold text-slate-900">Recommended Services</h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {industry.recommendedServices.map((srv) => (
                    <Link
                      key={srv.to}
                      to={srv.to}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                    >
                      <span>{srv.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-2xs">
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-brand-700" />
                  <h3 className="text-xl font-bold text-slate-900">Technologies & Tools Often Used</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {industry.recommendedTechnologies.map((tech) => (
                    <Link
                      key={tech.to}
                      to={tech.to}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-brand-300 hover:text-brand-700"
                    >
                      {tech.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700 ring-1 ring-brand-200/70">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Common Questions for {industry.name}
          </h2>
          <div className="mt-10">
            <FaqList items={industry.faqs} />
          </div>
        </div>
      </section>

      {/* Other Industries */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Explore Other Industries</h2>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherIndustries.map((other) => (
              <Link
                key={other.slug}
                to={other.to}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition hover:border-brand-300 hover:shadow-md"
              >
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${other.badgeClasses}`}
                >
                  {other.focusTag}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-brand-700">
                  {other.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{other.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}