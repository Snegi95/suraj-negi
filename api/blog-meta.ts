import type { VercelRequest, VercelResponse } from '@vercel/node';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractPlainText(field: unknown): string {
  if (typeof field === 'string') return field.trim();
  if (Array.isArray(field)) {
    return field
      .map((block) => {
        if (block && typeof block === 'object' && 'text' in block) {
          const text = (block as { text?: unknown }).text;
          return typeof text === 'string' ? text : '';
        }
        return '';
      })
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return '';
}

async function fetchPrismicBlogPost(uid: string, repoName: string) {
  const apiBase = `https://${repoName}.cdn.prismic.io/api/v2`;
  const repoRes = await fetch(apiBase);
  if (!repoRes.ok) return null;

  const repoJson = (await repoRes.json()) as {
    refs?: Array<{ ref?: string; isMasterRef?: boolean }>;
  };
  const masterRef =
    repoJson.refs?.find((r) => r.isMasterRef)?.ref || repoJson.refs?.[0]?.ref;
  if (!masterRef) return null;

  const query = encodeURIComponent(
    `[[at(document.type,"blog_post")][at(my.blog_post.uid,"${uid}")]]`
  );
  const searchUrl = `${apiBase}/documents/search?ref=${encodeURIComponent(masterRef)}&q=${query}&pageSize=1`;
  const docRes = await fetch(searchUrl);
  if (!docRes.ok) return null;

  const docJson = (await docRes.json()) as {
    results?: Array<{
      uid?: string;
      data?: Record<string, unknown>;
    }>;
  };
  return docJson.results?.[0] ?? null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const rawUid = req.query.uid;
  const uid = Array.isArray(rawUid) ? rawUid[0] : rawUid;

  const repoName = process.env.VITE_PRISMIC_REPO;
  const proto = String(req.headers['x-forwarded-proto'] || 'https');
  const host = String(
    req.headers['x-forwarded-host'] || req.headers.host || 'suraj-negi.vercel.app'
  );
  const siteOrigin = `${proto}://${host}`;
  const canonicalUrl = uid
    ? `${siteOrigin}/blog/${encodeURIComponent(uid)}`
    : `${siteOrigin}/blog`;

  let title = uid
    ? `${uid.replace(/-/g, ' ')} | Suraj Negi`
    : 'Blog | Web Development, SEO & Digital Marketing - Suraj Negi';
  let description =
    'Practical tips, website strategies, and digital marketing guides by Suraj Negi to help your business grow online.';
  let imageUrl = '';

  if (uid && repoName) {
    try {
      const post = await fetchPrismicBlogPost(uid, repoName);
      if (post?.data) {
        const d = post.data;
        const postTitle =
          extractPlainText(d.meta_title) ||
          extractPlainText(d.title) ||
          uid.replace(/-/g, ' ');
        const postDesc =
          extractPlainText(d.meta_description) ||
          extractPlainText(d.excerpt) ||
          description;

        title = `${postTitle} | Suraj Negi`;
        description = postDesc;

        const cover = d.cover_image as { url?: unknown } | undefined;
        if (cover && typeof cover.url === 'string' && cover.url) {
          imageUrl = cover.url;
        }
      }
    } catch {
      // Fallback values remain active
    }
  }

  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const safeImage = escapeHtml(imageUrl);

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
    <meta name="title" content="${safeTitle}" />
    <meta name="description" content="${safeDesc}" />
    <link rel="canonical" href="${safeCanonical}" />
    <meta property="og:type" content="${uid ? 'article' : 'website'}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:url" content="${safeCanonical}" />
    ${safeImage ? `<meta property="og:image" content="${safeImage}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    ${safeImage ? `<meta name="twitter:image" content="${safeImage}" />` : ''}
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(html);
}
