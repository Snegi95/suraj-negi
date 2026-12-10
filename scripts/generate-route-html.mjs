import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://suraj-negi.vercel.app').replace(/\/+$/, '');

const ROUTES = [
  {
    routePath: '/about',
    outFile: 'about/index.html',
    title: 'About Suraj Negi | Web Developer & Digital Marketing Professional',
    description:
      'Get to know Suraj Negi, a web development and digital marketing professional focused on building practical digital solutions, responsive websites and stronger online visibility.',
  },
  {
    routePath: '/services',
    outFile: 'services/index.html',
    title: 'Web Development & Digital Marketing Services | Suraj Negi',
    description:
      'Explore web development and digital marketing services by Suraj Negi, including custom websites, WordPress, e-commerce, web applications, SEO and online growth solutions.',
  },
  {
    routePath: '/contact',
    outFile: 'contact/index.html',
    title: 'Contact Suraj Negi | Web Development & Digital Marketing',
    description:
      'Get in touch with Suraj Negi for website development, custom web apps, SEO, and digital marketing projects.',
  },
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteMeta(templateHtml, { routePath, title, description }) {
  const canonicalUrl = `${SITE_URL}${routePath}`;
  const safeTitleText = escapeText(title);
  const safeTitleAttr = escapeAttr(title);
  const safeDescAttr = escapeAttr(description);
  const safeUrlAttr = escapeAttr(canonicalUrl);

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitleText}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrlAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrlAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${safeUrlAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  return html;
}

async function run() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const indexHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');

  for (const route of ROUTES) {
    const targetFile = path.join(distDir, route.outFile);
    await fs.mkdir(path.dirname(targetFile), { recursive: true });
    const routeHtml = injectRouteMeta(indexHtml, route);
    await fs.writeFile(targetFile, routeHtml, 'utf8');
  }

  console.log(`Generated static route HTML files for: ${ROUTES.map((r) => r.routePath).join(', ')}`);
}

run().catch((err) => {
  console.error('Route HTML generation failed:', err);
  process.exit(1);
});