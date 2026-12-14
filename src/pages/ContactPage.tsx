import { Link, useSearchParams } from 'react-router-dom';
import { Briefcase, Compass, MapPin, X } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Contact from '@/components/Contact';
import { usePageMeta } from '@/lib/usePageMeta';
import { getLocationBySlug } from '@/location/data/locations';
import { getLocationServiceBySlug } from '@/location/data/services';

function formatSlugFallback(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();

  const rawLocation = searchParams.get('location')?.trim() || '';
  const rawService = searchParams.get('service')?.trim() || '';

  const matchedLocation = rawLocation ? getLocationBySlug(rawLocation) : undefined;
  const matchedService = rawService ? getLocationServiceBySlug(rawService) : undefined;

  const locationLabel = matchedLocation
    ? matchedLocation.name
    : rawLocation
      ? formatSlugFallback(rawLocation)
      : '';

  const serviceLabel = matchedService
    ? matchedService.name
    : rawService
      ? formatSlugFallback(rawService)
      : '';

  const hasContext = Boolean(locationLabel || serviceLabel);

  const heroSubtitle =
    locationLabel && serviceLabel
      ? `Share your goals and timeline for ${serviceLabel} (${locationLabel}) to discuss a practical web or digital marketing plan.`
      : locationLabel
        ? `Share your goals and timeline for ${locationLabel} to discuss a practical web or digital marketing plan.`
        : serviceLabel
          ? `Share your goals and timeline for ${serviceLabel} to discuss a practical web or digital marketing plan.`
          : 'Share your goals, timeline, and project details to discuss a practical web or digital marketing plan.';

  usePageMeta(
    'Contact Suraj Negi | Web Development & Digital Marketing',
    'Get in touch with Suraj Negi for website development, custom web apps, SEO, and digital marketing projects.',
    '/contact'
  );

  return (
    <div className="bg-gradient-to-b from-brand-50/30 via-[#f8fafc] to-white">
      <PageHero
        eyebrow="Contact Us"
        title="Start a Conversation"
        subtitle={heroSubtitle}
      />

      {/* Always visible Location Directory / Selected Context Banner */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-200/80 bg-white px-5 py-3.5 text-sm shadow-2xs">
          {hasContext ? (
            <>
              <div className="flex flex-wrap items-center gap-2.5 text-slate-700">
                <span className="font-semibold text-slate-900">Selected Inquiry Context:</span>
                {locationLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200/70">
                    <MapPin className="h-3.5 w-3.5" />
                    {locationLabel}
                  </span>
                )}
                {serviceLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                    <Briefcase className="h-3.5 w-3.5" />
                    {serviceLabel}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <Link
                  to="/locations"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 transition hover:underline"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>All Locations</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2 text-slate-700">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200/70">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Delhi NCR • Mumbai • Bengaluru • India & Global</span>
                </span>
                <span className="text-xs text-slate-600 sm:text-sm">
                  Looking for a specific city & service page?
                </span>
              </div>

              <Link
                to="/locations"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Browse Locations Hub</span>
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="relative">
        <Contact
          showLeftInfo
          initialLocation={locationLabel}
          initialService={serviceLabel}
        />
      </div>
    </div>
  );
}