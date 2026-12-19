import {
  SITE_URL,
  SCHEMA_IDS,
  baseOrganizationSchema,
  baseWebSiteSchema,
  basePersonSchema,
} from './ids';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface SocialPostSchemaItem {
  id: string;
  title: string;
  caption: string;
  imageUrl?: string;
  datePublished?: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildStandardPageGraph({
  title,
  description,
  path,
  pageType = 'WebPage',
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  breadcrumbs?: BreadcrumbItem[];
}) {
  const graph: Record<string, unknown>[] = [
    baseOrganizationSchema,
    baseWebSiteSchema,
    {
      '@type': pageType,
      '@id': `${SITE_URL}${path}#webpage`,
      url: `${SITE_URL}${path}`,
      name: title,
      description,
      isPartOf: { '@id': SCHEMA_IDS.website },
      about: { '@id': SCHEMA_IDS.organization },
    },
  ];

  if (pageType === 'AboutPage') {
    graph.push(basePersonSchema);
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(breadcrumbs));
  }

  return graph;
}

export function buildLocationServiceGraph({
  title,
  description,
  path,
  locationName,
  serviceName,
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  locationName: string;
  serviceName: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  return [
    ...buildStandardPageGraph({ title, description, path, breadcrumbs }),
    {
      '@type': 'Service',
      name: `${serviceName} in ${locationName}`,
      serviceType: serviceName,
      description,
      provider: { '@id': SCHEMA_IDS.organization },
      areaServed: {
        '@type': 'Place',
        name: locationName,
      },
      url: `${SITE_URL}${path}`,
    },
  ];
}

export function buildFaqPageGraph({
  title,
  description,
  path,
  faqs,
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  faqs: FaqSchemaItem[];
  breadcrumbs?: BreadcrumbItem[];
}) {
  const baseGraph = buildStandardPageGraph({
    title,
    description,
    path,
    breadcrumbs,
  });

  if (!faqs || faqs.length === 0) {
    return baseGraph;
  }

  return [
    ...baseGraph,
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}${path}#faq`,
      url: `${SITE_URL}${path}`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];
}

export function buildBlogPostGraph({
  title,
  description,
  path,
  datePublished,
  dateModified,
  image,
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const graph: Record<string, unknown>[] = [
    baseOrganizationSchema,
    baseWebSiteSchema,
    basePersonSchema,
    {
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}${path}#blogposting`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${path}#webpage`,
      },
      headline: title,
      description,
      url: `${SITE_URL}${path}`,
      author: { '@id': SCHEMA_IDS.person },
      publisher: { '@id': SCHEMA_IDS.organization },
      ...(datePublished ? { datePublished } : {}),
      ...(dateModified ? { dateModified: dateModified || datePublished } : {}),
      ...(image ? { image: image.startsWith('http') ? image : `${SITE_URL}${image}` } : {}),
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(breadcrumbs));
  }

  return graph;
}

export function buildPostsFeedGraph({
  title,
  description,
  path,
  posts,
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  posts: SocialPostSchemaItem[];
  breadcrumbs: BreadcrumbItem[];
}) {
  const baseGraph = buildStandardPageGraph({
    title,
    description,
    path,
    pageType: 'CollectionPage',
    breadcrumbs,
  });

  if (!posts.length) return baseGraph;

  return [
    ...baseGraph,
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}${path}#itemlist`,
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: post.url,
        item: {
          '@type': 'ImageObject',
          '@id': `${post.url}#image`,
          name: post.title,
          description: post.caption,
          ...(post.imageUrl ? { contentUrl: post.imageUrl, url: post.imageUrl } : {}),
          ...(post.datePublished ? { datePublished: post.datePublished } : {}),
          author: { '@id': SCHEMA_IDS.person },
          publisher: { '@id': SCHEMA_IDS.organization },
        },
      })),
    },
  ];
}