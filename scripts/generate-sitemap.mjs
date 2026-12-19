import fs from 'node:fs/promises';
import path from 'node:path';
import * as prismic from '@prismicio/client';
import { LOCATIONS } from '../src/location/data/locations.ts';
import { LOCATION_SERVICES } from '../src/location/data/services.ts';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://suraj-negi.vercel.app').replace(/\/+$/, '');
const REPO_NAME = process.env.VITE_PRISMIC_REPO || 'suraj-negi-blog';

const CATEGORY_PATHS = [
  '/services/development',
  '/services/digital-marketing',
];

const SERVICE_PATHS = [
  '/services/development/website-development',
  '/services/development/custom-website-development',
  '/services/development/wordpress-development',
  '/services/development/ecommerce-website-development',
  '/services/development/web-application-development',
  '/services/development/portal-dashboard-development',
  '/services/digital-marketing/seo',
  '/services/digital-marketing/local-seo',
  '/services/digital-marketing/technical-seo',
  '/services/digital-marketing/content-marketing',
  '/services/digital-marketing/social-media-marketing',
  '/services/digital-marketing/lead-generation',
  '/services/digital-marketing/performance-marketing',
  '/services/digital-marketing/branding-strategy',
];

const TECHNOLOGY_PATHS = [
  '/technologies',
  '/technologies/react',
  '/technologies/nextjs',
  '/technologies/php',
  '/technologies/laravel',
  '/technologies/wordpress',
  '/technologies/nodejs',
  '/technologies/mysql',
];

const MARKETING_TOOL_PATHS = [
  '/tools/google-search-console',
  '/tools/ga4-tag-manager',
  '/tools/pagespeed-lighthouse',
  '/tools/google-business-profile',
  '/tools/google-meta-ads',
];

const INDUSTRY_PATHS = [
  '/industries',
  '/industries/healthcare-clinics',
  '/industries/real-estate',
  '/industries/ecommerce-retail',
  '/industries/education-edtech',
  '/industries/saas-startups',
  '/industries/professional-services',
];

const AI_PATHS = [
  '/ai',
  '/ai/search-aio-geo',
  '/ai/workflow-automation',
  '/ai/custom-ai-integration',
  '/ai/content-growth-systems',
  '/ai/knowledge-retrieval',
  '/ai/readiness-guardrails',
];

const COMPARE_PATHS = [
  '/compare/seo-vs-geo',
  '/compare/custom-web-vs-wordpress',
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toText(field) {
  if (typeof field === 'string') return field.trim();
  if (Array.isArray(field)) return prismic.asText(field).trim();
  return '';
}

function buildUrlSetXml(urls) {
  const entries = urls
    .map((item) => {
      const lastmod = item.lastmod
        ? `\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>`
        : '';
      const changefreq = item.changefreq
        ? `\n    <changefreq>${escapeXml(item.changefreq)}</changefreq>`
        : '';
      const priority = item.priority
        ? `\n    <priority>${escapeXml(item.priority)}</priority>`
        : '';
      const imageBlock = item.imageUrl
        ? `\n    <image:image>\n      <image:loc>${escapeXml(item.imageUrl)}</image:loc>${
            item.imageTitle ? `\n      <image:title>${escapeXml(item.imageTitle)}</image:title>` : ''
          }\n    </image:image>`
        : '';

      return `  <url>
    <loc>${escapeXml(item.loc)}</loc>${lastmod}${changefreq}${priority}${imageBlock}
  </url>`;
    })
    .join('\n');

  const hasImages = urls.some((u) => Boolean(u.imageUrl));
  const imageNs = hasImages
    ? '\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${imageNs}>
${entries}
</urlset>
`;
}

function buildSitemapIndexXml(sitemaps) {
  const entries = sitemaps
    .map((item) => {
      const lastmod = item.lastmod
        ? `\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>`
        : '';
      return `  <sitemap>
    <loc>${escapeXml(item.loc)}</loc>${lastmod}
  </sitemap>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>
`;
}

async function generateSitemaps() {
  const client = prismic.createClient(REPO_NAME, { fetch });

  const posts = await client.getAllByType('blog_post', {
    orderings: [
      { field: 'my.blog_post.published_date', direction: 'desc' },
      { field: 'document.first_publication_date', direction: 'desc' },
    ],
  });

  let socialPosts = [];
  try {
    socialPosts = await client.getAllByType('social_post', {
      orderings: [
        { field: 'document.first_publication_date', direction: 'desc' },
      ],
    });
    console.log(`Fetched ${socialPosts.length} social_post document(s) from Prismic.`);
  } catch (err) {
    console.warn('Skipping social_post query in sitemap:', err?.message || err);
  }

  const nowIso = new Date().toISOString();

  const pageUrls = [
    { loc: `${SITE_URL}/`, lastmod: nowIso, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/about`, lastmod: nowIso, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/linkedin-suraj-negi`, lastmod: nowIso, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/how-we-work`, lastmod: nowIso, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/blog`, lastmod: nowIso, changefreq: 'daily', priority: '0.9' },
    { loc: `${SITE_URL}/posts`, lastmod: nowIso, changefreq: 'daily', priority: '0.85' },
    { loc: `${SITE_URL}/contact`, lastmod: nowIso, changefreq: 'monthly', priority: '0.8' },
  ];

  const serviceUrls = [
    { loc: `${SITE_URL}/services`, lastmod: nowIso, changefreq: 'monthly', priority: '0.9' },
    ...CATEGORY_PATHS.map((routePath) => ({
      loc: `${SITE_URL}${routePath}`,
      lastmod: nowIso,
      changefreq: 'monthly',
      priority: '0.85',
    })),
    ...SERVICE_PATHS.map((routePath) => ({
      loc: `${SITE_URL}${routePath}`,
      lastmod: nowIso,
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ];

  const technologyUrls = TECHNOLOGY_PATHS.map((routePath) => ({
    loc: `${SITE_URL}${routePath}`,
    lastmod: nowIso,
    changefreq: 'monthly',
    priority: routePath === '/technologies' ? '0.85' : '0.75',
  }));

  const toolUrls = MARKETING_TOOL_PATHS.map((routePath) => ({
    loc: `${SITE_URL}${routePath}`,
    lastmod: nowIso,
    changefreq: 'monthly',
    priority: '0.75',
  }));

  const industryUrls = INDUSTRY_PATHS.map((routePath) => ({
    loc: `${SITE_URL}${routePath}`,
    lastmod: nowIso,
    changefreq: 'monthly',
    priority: routePath === '/industries' ? '0.85' : '0.75',
  }));

  const aiUrls = AI_PATHS.map((routePath) => ({
    loc: `${SITE_URL}${routePath}`,
    lastmod: nowIso,
    changefreq: 'weekly',
    priority: routePath === '/ai' ? '0.9' : '0.8',
  }));

  const compareUrls = COMPARE_PATHS.map((routePath) => ({
    loc: `${SITE_URL}${routePath}`,
    lastmod: nowIso,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const locationUrls = [
    { loc: `${SITE_URL}/locations`, lastmod: nowIso, changefreq: 'weekly', priority: '0.85' },
    ...LOCATIONS.flatMap((location) =>
      LOCATION_SERVICES.map((service) => ({
        loc: `${SITE_URL}/locations/${location.slug}/${service.slug}`,
        lastmod: nowIso,
        changefreq: 'weekly',
        priority: '0.8',
      }))
    ),
  ];

  const blogUrls = posts
    .filter((post) => Boolean(post.uid))
    .map((post) => ({
      loc: `${SITE_URL}/blog/${post.uid}`,
      lastmod: post.last_publication_date
        ? new Date(post.last_publication_date).toISOString()
        : nowIso,
      changefreq: 'weekly',
      priority: '0.8',
    }));

  const postFeedUrls = [
    { loc: `${SITE_URL}/posts`, lastmod: nowIso, changefreq: 'daily', priority: '0.85' },
    ...socialPosts
      .filter((doc) => Boolean(doc.uid || doc.id))
      .map((doc) => {
        const slug = encodeURIComponent(doc.uid || doc.id);
        const rawImage = doc.data?.image?.url;
        const imageUrl = rawImage
          ? `${rawImage}${rawImage.includes('?') ? '&' : '?'}auto=format,compress&w=1080`
          : undefined;
        const imageTitle = toText(doc.data?.title) || doc.uid || 'Visual Post';

        return {
          loc: `${SITE_URL}/posts?post=${slug}`,
          lastmod: doc.last_publication_date
            ? new Date(doc.last_publication_date).toISOString()
            : nowIso,
          changefreq: 'weekly',
          priority: '0.7',
          imageUrl,
          imageTitle,
        };
      }),
  ];

  const latestBlogMod = blogUrls.length > 0 ? blogUrls[0].lastmod : nowIso;
  const latestPostMod =
    postFeedUrls.length > 1 ? postFeedUrls[1].lastmod : nowIso;

  const distDir = path.resolve(process.cwd(), 'dist');
  await fs.mkdir(distDir, { recursive: true });

  await fs.writeFile(
    path.join(distDir, 'sitemap-pages.xml'),
    buildUrlSetXml(pageUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-services.xml'),
    buildUrlSetXml(serviceUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-technologies.xml'),
    buildUrlSetXml(technologyUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-tools.xml'),
    buildUrlSetXml(toolUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-industries.xml'),
    buildUrlSetXml(industryUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-ai.xml'),
    buildUrlSetXml(aiUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-compare.xml'),
    buildUrlSetXml(compareUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-location.xml'),
    buildUrlSetXml(locationUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-blog.xml'),
    buildUrlSetXml(blogUrls),
    'utf8'
  );

  await fs.writeFile(
    path.join(distDir, 'sitemap-posts.xml'),
    buildUrlSetXml(postFeedUrls),
    'utf8'
  );

  const indexXml = buildSitemapIndexXml([
    { loc: `${SITE_URL}/sitemap-pages.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-services.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-technologies.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-tools.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-industries.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-ai.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-compare.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-location.xml`, lastmod: nowIso },
    { loc: `${SITE_URL}/sitemap-blog.xml`, lastmod: latestBlogMod },
    { loc: `${SITE_URL}/sitemap-posts.xml`, lastmod: latestPostMod },
  ]);

  await fs.writeFile(
    path.join(distDir, 'sitemap_index.xml'),
    indexXml,
    'utf8'
  );

  console.log(
    `Updated dist/sitemap_index.xml, dist/sitemap-pages.xml (${pageUrls.length}), dist/sitemap-services.xml (${serviceUrls.length}), dist/sitemap-technologies.xml (${technologyUrls.length}), dist/sitemap-tools.xml (${toolUrls.length}), dist/sitemap-industries.xml (${industryUrls.length}), dist/sitemap-ai.xml (${aiUrls.length}), dist/sitemap-compare.xml (${compareUrls.length}), dist/sitemap-location.xml (${locationUrls.length}), dist/sitemap-blog.xml (${blogUrls.length} blog posts) & dist/sitemap-posts.xml (${postFeedUrls.length} entries).`
  );
}

generateSitemaps().catch((err) => {
  console.error('Sitemap generation failed:', err);
  process.exit(1);
});