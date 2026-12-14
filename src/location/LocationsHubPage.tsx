import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe2, MapPin } from 'lucide-react';
import { LOCATIONS } from './data/locations';
import { LOCATION_SERVICES } from './data/services';

export default function LocationsHubPage() {
  useEffect(() => {
    document.title = 'Locations & Services Hub | Suraj Negi';
  }, []);

  return (
    <div className="bg-white text-slate-900">
      {/* Distinct Dark Hub Hero */}
      <section
        style={{ backgroundColor: '#020617', color: '#ffffff' }}
        className="relative overflow-hidden border-b border-slate-800 py-16 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            style={{ backgroundColor: '#0f172a', color: '#7dd3fc', borderColor: '#1e293b' }}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide"
          >
            <Globe2 className="h-3.5 w-3.5" />
            <span>Location & Service Directory</span>
          </div>

          <h1
            style={{ color: '#ffffff' }}
            className="mt-5 max-w-4xl text-3xl font-bold tracking-tight sm:text-5xl"
          >
            Explore Web Development, SEO & Growth Across Locations
          </h1>

          <p
            style={{ color: '#cbd5e1' }}
            className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
          >
            Browse dedicated location and service landing pages tailored to regional search intent and business goals, or
            head directly to Contact Us to discuss your project.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              style={{ backgroundColor: '#ffffff', color: '#020617' }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-90"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#location-matrix"
              style={{ backgroundColor: '#0f172a', color: '#f1f5f9', borderColor: '#334155' }}
              className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition hover:border-slate-400"
            >
              <Compass className="h-4 w-4" />
              <span>Browse Locations</span>
            </a>
          </div>

          {/* Quick Stats Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-800/90 pt-8 sm:grid-cols-3">
            <div
              style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
              className="rounded-2xl border p-4"
            >
              <p style={{ color: '#ffffff' }} className="text-2xl font-bold">
                {LOCATIONS.length}
              </p>
              <p style={{ color: '#94a3b8' }} className="mt-1 text-xs font-medium">
                Active Location Hubs
              </p>
            </div>
            <div
              style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
              className="rounded-2xl border p-4"
            >
              <p style={{ color: '#ffffff' }} className="text-2xl font-bold">
                {LOCATION_SERVICES.length}
              </p>
              <p style={{ color: '#94a3b8' }} className="mt-1 text-xs font-medium">
                Core Services Per Location
              </p>
            </div>
            <div
              style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
              className="rounded-2xl border p-4"
            >
              <p style={{ color: '#ffffff' }} className="text-2xl font-bold">
                {LOCATIONS.length * LOCATION_SERVICES.length}+
              </p>
              <p style={{ color: '#94a3b8' }} className="mt-1 text-xs font-medium">
                Tailored Landing Combinations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Service Matrix */}
      <section id="location-matrix" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Locations & Services
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Select a Location & Service
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600">
              Each pill below opens the shared landing page for that location and service combination.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {LOCATIONS.map((location) => {
              const primaryContactHref = `/contact?location=${encodeURIComponent(location.slug)}`;

              return (
                <article
                  key={location.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{location.regionLabel}</span>
                      </span>
                      <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        {LOCATION_SERVICES.length} services
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-slate-900">{location.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{location.summary}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {LOCATION_SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/locations/${location.slug}/${service.slug}`}
                          className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                        >
                          {service.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                    <Link
                      to={`/locations/${location.slug}/${LOCATION_SERVICES[0].slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:underline"
                    >
                      <span>Start with {location.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={primaryContactHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
                    >
                      <span>Contact Us</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Hub CTA */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Don’t See Your Exact City or Requirement?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              We work across locations and remote teams. Share your goals on the contact page to discuss the right plan.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}