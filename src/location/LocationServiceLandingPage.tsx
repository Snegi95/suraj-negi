import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { getLocationBySlug, LOCATIONS } from './data/locations';
import { getLocationServiceBySlug, LOCATION_SERVICES } from './data/services';

export default function LocationServiceLandingPage() {
  const { locationSlug, serviceSlug } = useParams();

  const location = getLocationBySlug(locationSlug);
  const service = getLocationServiceBySlug(serviceSlug) ?? LOCATION_SERVICES[0];

  useEffect(() => {
    if (!location) {
      document.title = 'Locations | Suraj Negi';
      return;
    }
    document.title = `${service.name} ${location.headlineSuffix} | Suraj Negi`;
  }, [location, service]);

  if (!location) {
    return (
      <div className="bg-white text-slate-900">
        <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700">
            <MapPin className="h-3.5 w-3.5 text-brand-600" />
            <span>Location Page</span>
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Location Not Found
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            This location slug is not configured yet. Browse all available locations or contact us directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <span>All Locations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const contactHref = `/contact?location=${encodeURIComponent(location.slug)}&service=${encodeURIComponent(service.slug)}`;

  return (
    <div className="bg-white text-slate-900">
      {/* Shared Landing Hero */}
      <section className="border-b border-slate-200/80 bg-slate-50/90 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
            <Link to="/locations" className="hover:text-slate-900 hover:underline">
              Locations
            </Link>
            <span>/</span>
            <Link
              to={`/locations/${location.slug}/${LOCATION_SERVICES[0].slug}`}
              className="hover:text-slate-900 hover:underline"
            >
              {location.name}
            </Link>
            <span>/</span>
            <span className="text-slate-900">{service.shortName}</span>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700">
            <MapPin className="h-3.5 w-3.5 text-brand-600" />
            <span>{location.regionLabel}</span>
            <span>·</span>
            <span>{service.name}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {service.name} {location.headlineSuffix}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
            {service.tagline} {location.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to={contactHref}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={service.servicePageUrl}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              <span>Service Details</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Shared Landing Content + Sidebar */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {service.name} for Businesses {location.headlineSuffix}
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">{service.description}</p>
              <p className="mt-3 leading-relaxed text-slate-600">{location.marketContext}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-bold text-slate-900">What This Focus Covers</h3>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-slate-900">Local & Growth Context ({location.name})</h3>
              <ul className="mt-4 space-y-2.5">
                {location.localHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
                Services in {location.name}
              </p>
              <div className="mt-4 space-y-2">
                {LOCATION_SERVICES.map((item) => {
                  const isCurrent = item.slug === service.slug;
                  return (
                    <Link
                      key={item.slug}
                      to={`/locations/${location.slug}/${item.slug}`}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                        isCurrent
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  );
                })}
              </div>

              <Link
                to={contactHref}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <span>Contact Us About {service.shortName}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Switch Location
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {LOCATIONS.map((loc) => {
                  const isActiveLoc = loc.slug === location.slug;
                  return (
                    <Link
                      key={loc.slug}
                      to={`/locations/${loc.slug}/${service.slug}`}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        isActiveLoc
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {loc.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Shared Bottom CTA to Contact Us */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Planning {service.name} {location.headlineSuffix}?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Share your goals, timeline, and requirements on the contact page so we can suggest a practical next step.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to={contactHref}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              <span>Browse All Locations</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}