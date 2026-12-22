import fs from 'node:fs/promises';
import path from 'node:path';
import { LOCATIONS } from '../src/location/data/locations.ts';
import { LOCATION_SERVICES } from '../src/location/data/services.ts';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://suraj-negi.vercel.app').replace(/\/+$/, '');

const STATIC_ROUTES = [
  {
    routePath: '/about',
    outFile: 'about/index.html',
    title: 'About Suraj Negi | Web Developer & Digital Marketing Professional',
    description:
      'Get to know Suraj Negi, a web development and digital marketing professional focused on building practical digital solutions, responsive websites and stronger online visibility.',
  },
  {
    routePath: '/linkedin-suraj-negi',
    outFile: 'linkedin-suraj-negi/index.html',
    title: 'Suraj Negi LinkedIn Hub | Web Development, SEO, GEO & Digital Growth',
    description:
      'Explore Suraj Negi’s LinkedIn profile hub—experience, services across web development, SEO, and AI/GEO optimization, decision guides, and direct connection links.',
  },
  {
    routePath: '/how-we-work',
    outFile: 'how-we-work/index.html',
    title: 'How We Work | Suraj Negi',
    description:
      'See how our step-by-step process works—from discovering goals and building web, SEO, AI, and marketing foundations to reviewing and optimizing what comes next.',
  },
  {
    routePath: '/compare/seo-vs-geo',
    outFile: 'compare/seo-vs-geo/index.html',
    title: 'SEO vs. GEO (AI Search): Key Differences & How They Work Together | Suraj Negi',
    description:
      'Compare traditional SEO and Generative Engine Optimization (GEO / AI search)—how they differ, what they share, and how to structure pages for clear discovery.',
  },
  {
    routePath: '/compare/custom-web-vs-wordpress',
    outFile: 'compare/custom-web-vs-wordpress/index.html',
    title: 'Custom Web Development vs. WordPress: How to Choose | Suraj Negi',
    description:
      'Compare custom website/app development with WordPress across content editing, flexibility, scalability, and maintenance so you can pick the right fit.',
  },
  {
    routePath: '/ai',
    outFile: 'ai/index.html',
    title: 'AI Solutions & Services Hub | Suraj Negi',
    description:
      'Explore AI services including AI Search & GEO optimization, workflow automation, custom AI web app integration, content & lead systems, smart knowledge assistants, and AI setup audits.',
  },
  {
    routePath: '/ai/search-aio-geo',
    outFile: 'ai/search-aio-geo/index.html',
    title: 'AI Search & GEO Optimization Services | Suraj Negi',
    description:
      'Optimize website structure, FAQs, schema, and topic coverage so AI search engines and answer experiences surface and cite your business accurately.',
  },
  {
    routePath: '/ai/workflow-automation',
    outFile: 'ai/workflow-automation/index.html',
    title: 'AI Workflows & Task Automation Services | Suraj Negi',
    description:
      'Automate repetitive lead triage, inquiry routing, follow-ups, and team updates with clear human approval checkpoints.',
  },
  {
    routePath: '/ai/custom-ai-integration',
    outFile: 'ai/custom-ai-integration/index.html',
    title: 'Custom AI Website & App Integration | Suraj Negi',
    description:
      'Integrate smart search, guided assistants, and AI-powered features into React, Next.js, Node.js, or custom web applications.',
  },
  {
    routePath: '/ai/content-growth-systems',
    outFile: 'ai/content-growth-systems/index.html',
    title: 'AI Content & Lead Systems | Suraj Negi',
    description:
      'Streamline content briefs, service page drafts, campaign angles, and lead qualification flows while keeping brand voice consistent.',
  },
  {
    routePath: '/ai/knowledge-retrieval',
    outFile: 'ai/knowledge-retrieval/index.html',
    title: 'Smart Knowledge & Help Assistants | Suraj Negi',
    description:
      'Connect approved guides, FAQs, and documentation so visitors and teams get accurate answers grounded in your business sources.',
  },
  {
    routePath: '/ai/readiness-guardrails',
    outFile: 'ai/readiness-guardrails/index.html',
    title: 'AI Setup Audit & Practical Roadmap | Suraj Negi',
    description:
      'Audit existing workflows and tools to build a practical, controlled AI adoption roadmap focused on real business value.',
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
    routePath: '/technologies',
    outFile: 'technologies/index.html',
    title: 'Development & Digital Marketing Technologies | Suraj Negi',
    description:
      'Explore the development stack (React, Next.js, PHP, Laravel, WordPress, Node.js, MySQL) and digital marketing, SEO, and analytics tools used across projects.',
  },
  {
    routePath: '/technologies/react',
    outFile: 'technologies/react/index.html',
    title: 'React Development & UI Engineering | Suraj Negi',
    description:
      'Explore how React is used for interactive interfaces, responsive components, dashboards, and modern web applications.',
  },
  {
    routePath: '/technologies/nextjs',
    outFile: 'technologies/nextjs/index.html',
    title: 'Next.js Web & Application Development | Suraj Negi',
    description:
      'Explore Next.js for structured routing, SEO-friendly rendering, fast navigation, and scalable React web applications.',
  },
  {
    routePath: '/technologies/php',
    outFile: 'technologies/php/index.html',
    title: 'PHP Web Development & Backend Solutions | Suraj Negi',
    description:
      'Explore PHP for dynamic websites, server-side forms, custom workflows, and reliable hosting compatibility.',
  },
  {
    routePath: '/technologies/laravel',
    outFile: 'technologies/laravel/index.html',
    title: 'Laravel Application, Portal & API Development | Suraj Negi',
    description:
      'Explore Laravel for structured web applications, user roles, client portals, dashboards, and database-backed systems.',
  },
  {
    routePath: '/technologies/wordpress',
    outFile: 'technologies/wordpress/index.html',
    title: 'WordPress Website & CMS Development | Suraj Negi',
    description:
      'Explore WordPress development for manageable business websites, blogs, content workflows, and online stores.',
  },
  {
    routePath: '/technologies/nodejs',
    outFile: 'technologies/nodejs/index.html',
    title: 'Node.js Backend, APIs & Web Services | Suraj Negi',
    description:
      'Explore Node.js for backend APIs, service integrations, data workflows, and unified JavaScript/TypeScript web stacks.',
  },
  {
    routePath: '/technologies/mysql',
    outFile: 'technologies/mysql/index.html',
    title: 'MySQL Database Design & Data Architecture | Suraj Negi',
    description:
      'Explore MySQL for structured relational data, users, orders, content records, and reliable application storage.',
  },
  {
    routePath: '/tools/google-search-console',
    outFile: 'tools/google-search-console/index.html',
    title: 'Google Search Console & Bing Webmaster | Suraj Negi',
    description:
      'How Google Search Console and Bing Webmaster Tools support search queries, sitemaps, crawl diagnostics, and indexation tracking.',
  },
  {
    routePath: '/tools/ga4-tag-manager',
    outFile: 'tools/ga4-tag-manager/index.html',
    title: 'GA4 & Google Tag Manager | Suraj Negi',
    description:
      'How GA4 and Google Tag Manager track user journeys, lead forms, key events, and marketing attribution cleanly.',
  },
  {
    routePath: '/tools/pagespeed-lighthouse',
    outFile: 'tools/pagespeed-lighthouse/index.html',
    title: 'PageSpeed Insights & Lighthouse | Suraj Negi',
    description:
      'How PageSpeed Insights and Lighthouse help diagnose loading speed, layout stability, and mobile performance bottlenecks.',
  },
  {
    routePath: '/tools/google-business-profile',
    outFile: 'tools/google-business-profile/index.html',
    title: 'Google Business Profile (GBP) | Suraj Negi',
    description:
      'How Google Business Profile supports local search visibility, accurate business details, service areas, and customer inquiries.',
  },
  {
    routePath: '/tools/google-meta-ads',
    outFile: 'tools/google-meta-ads/index.html',
    title: 'Google Ads & Meta Ads | Suraj Negi',
    description:
      'How Google Ads and Meta Ads support targeted search demand capture, social discovery, and landing page conversion.',
  },
  {
    routePath: '/industries',
    outFile: 'industries/index.html',
    title: 'Industries We Serve | Web Development & Digital Marketing | Suraj Negi',
    description:
      'Explore tailored web development, portal, SEO, local search, and lead generation approaches across Healthcare, Real Estate, E-Commerce, Education, SaaS, and Local Services.',
  },
  {
    routePath: '/industries/healthcare-clinics',
    outFile: 'industries/healthcare-clinics/index.html',
    title: 'Healthcare & Clinic Web Development & Local SEO | Suraj Negi',
    description:
      'Build trustworthy clinic and healthcare websites with clear treatment pages, appointment workflows, Local SEO, and Google Business Profile visibility.',
  },
  {
    routePath: '/industries/real-estate',
    outFile: 'industries/real-estate/index.html',
    title: 'Real Estate & Property Web Development & Lead Generation | Suraj Negi',
    description:
      'Property showcase websites, project landing pages, lead capture workflows, and search or campaign alignment for real estate businesses.',
  },
  {
    routePath: '/industries/ecommerce-retail',
    outFile: 'industries/ecommerce-retail/index.html',
    title: 'E-Commerce Website Development & Growth SEO | Suraj Negi',
    description:
      'Build fast, structured online stores with clean product categories, mobile-friendly checkout, technical SEO, and conversion tracking.',
  },
  {
    routePath: '/industries/education-edtech',
    outFile: 'industries/education-edtech/index.html',
    title: 'Education & EdTech Websites, Portals & SEO | Suraj Negi',
    description:
      'Course and institute websites, admission inquiry funnels, student/admin portals, and search-focused content for education and EdTech.',
  },
  {
    routePath: '/industries/saas-startups',
    outFile: 'industries/saas-startups/index.html',
    title: 'SaaS & Tech Startup Web Apps, UI & Technical SEO | Suraj Negi',
    description:
      'Product-focused web apps, dashboards, React/Next.js interfaces, APIs, and technical SEO for SaaS and technology startups.',
  },
  {
    routePath: '/industries/professional-services',
    outFile: 'industries/professional-services/index.html',
    title: 'Websites & Local SEO for Professional & Service Businesses | Suraj Negi',
    description:
      'Credible websites, clear service breakdowns, local SEO, and inquiry generation for consultants, agencies, and local service providers.',
  },
  {
    routePath: '/locations',
    outFile: 'locations/index.html',
    title: 'Locations & Services Hub | Suraj Negi',
    description:
      'Explore web development, SEO, GEO, and lead generation landing pages across locations or contact us to discuss your project.',
  },
  {
    routePath: '/posts',
    outFile: 'posts/index.html',
    title: 'Visual Posts & Infographics Feed | Suraj Negi',
    description:
      'Explore SEO, GEO, web development, and marketing visual cards, carousels, and hashtag notes by Suraj Negi.',
  },
  {
    routePath: '/contact',
    outFile: 'contact/index.html',
    title: 'Contact Suraj Negi | Web Development & Digital Marketing',
    description:
      'Get in touch with Suraj Negi for website development, custom web apps, SEO, and digital marketing projects.',
  },
  {
    routePath: '/free-consultation',
    outFile: 'free-consultation/index.html',
    title: 'Free Consultation | Suraj Negi',
    description:
      'Book a free web development, SEO, AEO, or AI consultation with Suraj Negi. Build your scope, check timelines, and send a structured brief on WhatsApp.',
  },
  {
    routePath: '/faq',
    outFile: 'faq/index.html',
    title: 'Frequently Asked Questions (FAQ) | Suraj Negi',
    description:
      'Honest answers to 18 common questions about web development, React/WordPress, SEO, AI/GEO optimization, pricing, timelines, and working with Suraj Negi.',
  },
  {
    routePath: '/packages',
    outFile: 'packages/index.html',
    title: 'Packages & Pricing | Web Development, SEO, GEO & AI | Suraj Negi',
    description:
      'Transparent, value-driven packages for website development, custom web apps, SEO, Local SEO, GEO/AEO, and AI workflow automation by Suraj Negi.',
  },
];

const LOCATION_SERVICE_ROUTES = LOCATIONS.flatMap((location) =>
  LOCATION_SERVICES.map((service) => ({
    routePath: `/locations/${location.slug}/${service.slug}`,
    outFile: `locations/${location.slug}/${service.slug}/index.html`,
    title: `${service.name} ${location.headlineSuffix} | Suraj Negi`,
    description: `${service.tagline} ${location.summary}`,
  }))
);

const ROUTES = [...STATIC_ROUTES, ...LOCATION_SERVICE_ROUTES];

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