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
    routePath: '/services/development',
    outFile: 'services/development/index.html',
    title: 'Website, Web App & Portal Development Services | Suraj Negi',
    description:
      'Explore development services including business websites, custom builds, WordPress, e-commerce stores, web applications, and portals or dashboards.',
  },
  {
    routePath: '/services/development/website-development',
    outFile: 'services/development/website-development/index.html',
    title: 'Website Development Services | Suraj Negi',
    description:
      'Responsive, fast, and SEO-ready website development tailored to business goals, clear messaging, and reliable user experience.',
  },
  {
    routePath: '/services/development/custom-website-development',
    outFile: 'services/development/custom-website-development/index.html',
    title: 'Custom Website Development Services | Suraj Negi',
    description:
      'Tailored website architecture, bespoke UI components, and custom functionality built without bloated templates.',
  },
  {
    routePath: '/services/development/wordpress-development',
    outFile: 'services/development/wordpress-development/index.html',
    title: 'WordPress Development Services | Suraj Negi',
    description:
      'Custom WordPress themes, clean block/CMS editing workflows, performance optimization, and maintainable site architecture.',
  },
  {
    routePath: '/services/development/ecommerce-website-development',
    outFile: 'services/development/ecommerce-website-development/index.html',
    title: 'E-commerce Website Development Services | Suraj Negi',
    description:
      'E-commerce website development focused on clean product catalogs, mobile checkout, payment integration, and SEO visibility for online stores.',
  },
  {
    routePath: '/services/development/web-application-development',
    outFile: 'services/development/web-application-development/index.html',
    title: 'Web Application Development Services | Suraj Negi',
    description:
      'Custom web application development built around business workflows, user roles, clean databases, and reliable browser interfaces.',
  },
  {
    routePath: '/services/development/portal-dashboard-development',
    outFile: 'services/development/portal-dashboard-development/index.html',
    title: 'Portal & Dashboard Development Services | Suraj Negi',
    description:
      'Structured client portals and operational dashboards that organize data, user permissions, and workflows into clear browser interfaces.',
  },
  {
    routePath: '/services/digital-marketing',
    outFile: 'services/digital-marketing/index.html',
    title: 'Digital Marketing, SEO & Growth Services | Suraj Negi',
    description:
      'Explore digital marketing services including SEO, Local SEO, Technical SEO, Content Marketing, Social Media Marketing, Lead Generation, Performance Marketing, and Branding & Strategy.',
  },
  {
    routePath: '/services/digital-marketing/seo',
    outFile: 'services/digital-marketing/seo/index.html',
    title: 'Search Engine Optimization (SEO) Services | Suraj Negi',
    description:
      'Search Engine Optimization (SEO) services focused on clear site structure, search intent, technical health, and AIO-friendly content for businesses.',
  },
  {
    routePath: '/services/digital-marketing/local-seo',
    outFile: 'services/digital-marketing/local-seo/index.html',
    title: 'Local SEO Services for Regional Visibility | Suraj Negi',
    description:
      'Local SEO services focused on Google Business Profile optimization, NAP consistency, service-area pages, and local search visibility.',
  },
  {
    routePath: '/services/digital-marketing/technical-seo',
    outFile: 'services/digital-marketing/technical-seo/index.html',
    title: 'Technical SEO Services for Crawlability, Speed & Indexation | Suraj Negi',
    description:
      'Technical SEO services covering crawlability, indexation, canonicals, Core Web Vitals, JavaScript rendering, and structured data for websites.',
  },
  {
    routePath: '/services/digital-marketing/content-marketing',
    outFile: 'services/digital-marketing/content-marketing/index.html',
    title: 'Content Marketing Services for Search & Audience Growth | Suraj Negi',
    description:
      'Content marketing focused on helpful topic structure, search intent, clear answer-first writing, and internal link alignment for businesses.',
  },
  {
    routePath: '/services/digital-marketing/social-media-marketing',
    outFile: 'services/digital-marketing/social-media-marketing/index.html',
    title: 'Social Media Marketing Services for Brand & Engagement | Suraj Negi',
    description:
      'Social media marketing focused on relevant channels, structured content pillars, brand consistency, and clear paths to your website.',
  },
  {
    routePath: '/services/digital-marketing/lead-generation',
    outFile: 'services/digital-marketing/lead-generation/index.html',
    title: 'Lead Generation Services for Qualified Inquiries | Suraj Negi',
    description:
      'Lead generation focused on buyer intent, high-clarity landing pages, lead qualification, timely follow-up, and measurable pipeline quality.',
  },
  {
    routePath: '/services/digital-marketing/performance-marketing',
    outFile: 'services/digital-marketing/performance-marketing/index.html',
    title: 'Performance Marketing Services for Measurable ROI & Leads | Suraj Negi',
    description:
      'Performance marketing focused on measurable outcomes, ROAS and CPA discipline, landing page conversion, systematic testing, and tracking clarity.',
  },
  {
    routePath: '/services/digital-marketing/branding-strategy',
    outFile: 'services/digital-marketing/branding-strategy/index.html',
    title: 'Branding & Strategy Services for Positioning & Identity | Suraj Negi',
    description:
      'Branding and strategy focused on clear positioning, messaging hierarchy, cohesive visual systems, and digital growth alignment.',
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