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

function injectMeta(
  templateHtml: string,
  {
    pageTitle,
    description,
    canonicalUrl,
    imageUrl,
    ogType,
    fallbackBody,
  }: {
    pageTitle: string;
    description: string;
    canonicalUrl: string;
    imageUrl: string;
    ogType: string;
    fallbackBody: string;
  }
): string {
  const safeTitle = escapeHtml(pageTitle);
  const safeDesc = escapeHtml(description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const safeImage = escapeHtml(imageUrl);

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${safeCanonical}" />`
  );

  if (safeImage) {
    if (/<meta\s+property="og:image"/i.test(html)) {
      html = html.replace(
        /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:image" content="${safeImage}" />`
      );
    } else {
      html = html.replace('</head>', `  <meta property="og:image" content="${safeImage}" />\n  </head>`);
    }

    if (/<meta\s+name="twitter:image"/i.test(html)) {
      html = html.replace(
        /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:image" content="${safeImage}" />`
      );
    } else {
      html = html.replace('</head>', `  <meta name="twitter:image" content="${safeImage}" />\n  </head>`);
    }
  }

  // Inject SEO article markup inside #root so crawlers read content AND React hydrates cleanly
  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${fallbackBody}</div>`
  );

  return html;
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

  const [templateRes, post] = await Promise.all([
    fetch(`${siteOrigin}/index.html`),
    uid && repoName ? fetchPrismicBlogPost(uid, repoName).catch(() => null) : Promise.resolve(null),
  ]);

  if (post?.data) {
    const d = post.data;
    const rawTitle = extractPlainText(d.title) || uid!.replace(/-/g, ' ');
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

  const safeH1 = escapeHtml(h1Heading);
  const safeDesc = escapeHtml(description);
  const fallbackBody = `<main><article><h1>${safeH1}</h1><p>${safeDesc}</p>${bodyHtml}</article></main>`;

  if (templateRes.ok) {
    const templateHtml = await templateRes.text();
    const finalHtml = injectMeta(templateHtml, {
      pageTitle,
      description,
      canonicalUrl,
      imageUrl,
      ogType: uid ? 'article' : 'website',
      fallbackBody,
    });

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(finalHtml);
  }

  // Fallback redirect if index.html could not be fetched
  return res.redirect(302, '/index.html');
}