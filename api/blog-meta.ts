import type { VercelRequest, VercelResponse } from '@vercel/node';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toTitleCase(str: string): string {
  const minorWords = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'from', 'by', 'in', 'of', 'vs']);
  return str
    .trim()
    .split(/\s+/)
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index > 0 && minorWords.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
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

function renderRichTextToHtml(data: Record<string, unknown>): string {
  const candidates = [data.content, data.content_field, data.body, data.rich_text];
  const blocks = candidates.find((f) => Array.isArray(f) && f.length > 0) as
    | Array<{ type?: string; text?: string }>
    | undefined;

  if (!blocks) return '';

  return blocks
    .map((block) => {
      const text = escapeHtml((block.text || '').trim());
      if (!text) return '';
      switch (block.type) {
        case 'heading1':
        case 'heading2':
          return `<h2>${text}</h2>`;
        case 'heading3':
          return `<h3>${text}</h3>`;
        case 'list-item':
        case 'o-list-item':
          return `<li>${text}</li>`;
        default:
          return `<p>${text}</p>`;
      }
    })
    .filter(Boolean)
    .join('\n      ');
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

  let h1Heading = uid
    ? toTitleCase(uid.replace(/-/g, ' '))
    : 'Web Development, SEO & Digital Marketing Blog';
  let pageTitle = `${h1Heading} | Suraj Negi`;
  let description =
    'Practical tips, website strategies, and digital marketing guides by Suraj Negi to help your business grow online.';
  let imageUrl = '';
  let bodyHtml = '';

  if (uid && repoName) {
    try {
      const post = await fetchPrismicBlogPost(uid, repoName);
      if (post?.data) {
        const d = post.data;
        const rawTitle =
          extractPlainText(d.title) || uid.replace(/-/g, ' ');
        h1Heading = toTitleCase(rawTitle);

        const seoTitle = extractPlainText(d.meta_title);
        pageTitle = seoTitle ? `${seoTitle} | Suraj Negi` : `${h1Heading} | Suraj Negi`;

        const extractedBodyText = extractPlainText(
          d.content || d.content_field || d.body || d.rich_text
        );
        const autoExcerpt = extractedBodyText
          ? `${extractedBodyText.slice(0, 155).trim()}...`
          : description;

        description =
          extractPlainText(d.meta_description) ||
          extractPlainText(d.excerpt) ||
          autoExcerpt;

        const cover = d.cover_image as { url?: unknown } | undefined;
        if (cover && typeof cover.url === 'string' && cover.url) {
          imageUrl = cover.url;
        }

        bodyHtml = renderRichTextToHtml(d);
      }
    } catch {
      // Fallback values remain active
    }
  }

  const safeTitle = escapeHtml(pageTitle);
  const safeH1 = escapeHtml(h1Heading);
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
    <div id="root">
      <main>
        <article>
          <h1>${safeH1}</h1>
          <p>${safeDesc}</p>
          ${bodyHtml}
        </article>
      </main>
    </div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(html);
}
