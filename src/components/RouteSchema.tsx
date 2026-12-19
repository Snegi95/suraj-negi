import { useLocation } from 'react-router-dom';
import JsonLd from './JsonLd';
import {
  buildStandardPageGraph,
  buildLocationServiceGraph,
  type BreadcrumbItem,
} from '@/lib/schema/builders';
import { getLocationBySlug } from '@/location/data/locations';
import { getLocationServiceBySlug } from '@/location/data/services';

function formatSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function buildAutoBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/') return [{ name: 'Home', path: '/' }];

  const segments = cleanPath.split('/').filter(Boolean);
  const crumbs: BreadcrumbItem[] = [{ name: 'Home', path: '/' }];
  let current = '';

  for (const segment of segments) {
    current += `/${segment}`;
    crumbs.push({
      name: formatSlug(segment),
      path: current,
    });
  }

  return crumbs;
}

export default function RouteSchema() {
  const { pathname } = useLocation();
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  // 1. Individual Blog Post Pages (/blog/:uid) — handled by BlogPost.tsx with BlogPosting schema
  if (/^\/blog\/[^/]+$/.test(cleanPath)) {
    return null;
  }

  // 2. Visual Posts Feed (/posts) — handled by PostsFeed.tsx with CollectionPage + ItemList schema
  if (cleanPath === '/posts') {
    return null;
  }

  // 3. Free Consultation Page — avoids duplicate FAQPage with FreeConsultation.tsx while keeping clean WebPage + BreadcrumbList
  if (cleanPath === '/free-consultation') {
    const graph = buildStandardPageGraph({
      title: document.title || 'Free Consultation | Suraj Negi',
      description:
        document.querySelector('meta[name="description"]')?.getAttribute('content') ||
        'Book a free web development, SEO, AEO, or AI consultation with Suraj Negi.',
      path: cleanPath,
      pageType: 'WebPage',
      breadcrumbs: buildAutoBreadcrumbs(cleanPath),
    });

    return <JsonLd graph={graph} />;
  }

  // 4. Dynamic Location + Service Pages (/locations/:locationSlug/:serviceSlug)
  const locMatch = cleanPath.match(/^\/locations\/([^/]+)\/([^/]+)$/);
  if (locMatch) {
    const [, locSlug, srvSlug] = locMatch;
    const location = getLocationBySlug(locSlug);
    const service = getLocationServiceBySlug(srvSlug);

    if (location && service) {
      const graph = buildLocationServiceGraph({
        title: `${service.name} ${location.headlineSuffix} | Suraj Negi`,
        description: `${service.tagline} ${location.summary}`,
        path: cleanPath,
        locationName: location.name,
        serviceName: service.name,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations' },
          { name: location.name, path: cleanPath },
        ],
      });

      return <JsonLd graph={graph} />;
    }
  }

  // 5. Baaki Saare Pages (Auto pageType + Breadcrumbs + document.title)
  const pageType =
    cleanPath === '/about' || cleanPath === '/linkedin-suraj-negi'
      ? 'AboutPage'
      : cleanPath === '/contact'
        ? 'ContactPage'
        : cleanPath === '/locations' ||
            cleanPath === '/services' ||
            cleanPath === '/technologies' ||
            cleanPath === '/industries' ||
            cleanPath === '/blog'
          ? 'CollectionPage'
          : 'WebPage';

  const metaDescription =
    document.querySelector('meta[name="description"]')?.getAttribute('content') ||
    'Web development, SEO, GEO, and digital marketing services by Suraj Negi.';

  const graph = buildStandardPageGraph({
    title: document.title || 'Suraj Negi | Web Development & Digital Marketing',
    description: metaDescription,
    path: cleanPath,
    pageType,
    breadcrumbs: buildAutoBreadcrumbs(cleanPath),
  });

  return <JsonLd graph={graph} />;
}