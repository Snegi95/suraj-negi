import * as prismic from '@prismicio/client';

const REPO_NAME = process.env.VITE_PRISMIC_REPO || 'suraj-negi-blog';
const SITE_URL = (process.env.VITE_SITE_URL || 'https://suraj-negi.vercel.app').replace(/\/+$/, '');
const CACHE_HEADER = 'public, s-maxage=60, stale-while-revalidate=300';

function escapeXml(value: unknown) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(dateValue: unknown, fallbackIso: string): string {
  if (!dateValue) return fallbackIso;
  const parsed = new Date(String(dateValue));
  return Number.isNaN(parsed.getTime()) ? fallbackIso : parsed.toISOString();
}

function toText(field: unknown): string {
  if (typeof field === 'string') return field.trim();
  if (Array.isArray(field)) {
    try {
      return prismic.asText(field as prismic.RichTextField).trim();
    } catch {
      return '';
    }
  }
  return '';
}

function getSitemapType(req: any): 'index' | 'blog' | 'posts' {
  const fromQuery = req?.query?.type;
  if (fromQuery === 'blog' || fromQuery === 'posts' || fromQuery === 'index') {
    return fromQuery;
  }

  try {
    const rawUrl = req?.url ? new URL(req.url, 'http://localhost') : null;
    const param = rawUrl?.searchParams.get('type');
    if (param === 'blog' || param === 'posts' || param === 'index') {
      return param;
    }
  } catch {
    // ignore malformed url
  }

  return 'index';
}

function sendXml(res: any, statusCode: number, xml: string, cacheControl = CACHE_HEADER) {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', cacheControl);
  return res.status(statusCode).send(xml);
}

function buildUrlSetXml(
  urls: Array<{
    loc: string;
    lastmod?: string;
    changefreq?: string;
    priority?: string;
    imageUrl?: string;
    imageTitle?: string;
  }>
) {
  const entries = urls
    .map((item) => {
      const lastmod = item.lastmod ? `\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>` : '';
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

      return `  <url>\n    <loc>${escapeXml(item.loc)}</loc>${lastmod}${changefreq}${priority}${imageBlock}\n  </url>`;
    })
    .join('\n');

  const hasImages = urls.some((u) => Boolean(u.imageUrl));
  const imageNs = hasImages
    ? '\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : '';

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${imageNs}>\n${entries}\n</urlset>\n`;
}

async function fetchBlogPosts(client: prismic.Client) {
  return client.getAllByType('blog_post', {
    orderings: [
      { field: 'my.blog_post.published_date', direction: 'desc' },
      { field: 'document.first_publication_date', direction: 'desc' },
    ],
  });
}

async function fetchSocialPosts(client: prismic.Client) {
  return client.getAllByType('social_post', {
    orderings: [
      { field: 'my.social_post.published_date', direction: 'desc' },
      { field: 'document.first_publication_date', direction: 'desc' },
    ],
  });
}

export default async function handler(req: any, res: any) {
  const type = getSitemapType(req);
  const client = prismic.createClient(REPO_NAME, { fetch });
  const nowIso = new Date().toISOString();

  try {
    if (type === 'blog') {
      const posts = await fetchBlogPosts(client);
      const urls = posts
        .filter((post) => Boolean(post.uid))
        .map((post) => ({
          loc: `${SITE_URL}/blog/${encodeURIComponent(post.uid!)}`,
          lastmod: toIsoDate(post.last_publication_date, nowIso),
          changefreq: 'weekly',
          priority: '0.8',
        }));

      return sendXml(res, 200, buildUrlSetXml(urls));
    }

    if (type === 'posts') {
      const docs = await fetchSocialPosts(client);
      const urls = [
        { loc: `${SITE_URL}/posts`, lastmod: nowIso, changefreq: 'daily', priority: '0.85' },
        ...docs
          .filter((doc) => Boolean(doc.uid || doc.id))
          .map((doc) => {
            const slug = encodeURIComponent(doc.uid || doc.id);
            const data = (doc.data || {}) as Record<string, any>;
            const rawImage = typeof data?.image?.url === 'string' ? data.image.url : undefined;
            const imageUrl = rawImage
              ? `${rawImage}${rawImage.includes('?') ? '&' : '?'}auto=format,compress&w=1080`
              : undefined;
            const imageTitle = toText(data?.title) || doc.uid || 'Visual Post';

            return {
              loc: `${SITE_URL}/posts?post=${slug}`,
              lastmod: toIsoDate(doc.last_publication_date, nowIso),
              changefreq: 'weekly',
              priority: '0.7',
              imageUrl,
              imageTitle,
            };
          }),
      ];

      return sendXml(res, 200, buildUrlSetXml(urls));
    }

    const [blogResult, postsResult] = await Promise.allSettled([
      fetchBlogPosts(client),
      fetchSocialPosts(client),
    ]);

    const posts = blogResult.status === 'fulfilled' ? blogResult.value : [];
    const socialPosts = postsResult.status === 'fulfilled' ? postsResult.value : [];

    const latestBlogMod = toIsoDate(posts[0]?.last_publication_date, nowIso);
    const latestPostMod = toIsoDate(socialPosts[0]?.last_publication_date, nowIso);

    const sitemaps = [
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
    ];

    const entries = sitemaps
      .map(
        (item) =>
          `  <sitemap>\n    <loc>${escapeXml(item.loc)}</loc>\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>\n  </sitemap>`
      )
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;

    return sendXml(res, 200, xml);
  } catch (err: any) {
    const message = escapeXml(err?.message || err || 'Unknown sitemap error');
    const fallbackXml = `<?xml version="1.0" encoding="UTF-8"?>\n<!-- sitemap error: ${message} -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`;
    return sendXml(res, 500, fallbackXml, 'no-store');
  }
}