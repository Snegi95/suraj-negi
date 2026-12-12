export type MarketingToolSlug =
  | 'google-search-console'
  | 'ga4-tag-manager'
  | 'pagespeed-lighthouse'
  | 'google-business-profile'
  | 'google-meta-ads';

export type MarketingAccentKey = 'blue' | 'amber' | 'emerald' | 'sky' | 'indigo';

export type MarketingLayoutVariant =
  | 'split-overview'
  | 'comparison-matrix'
  | 'process-blueprint';

export interface MarketingWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface MarketingRelatedService {
  title: string;
  description: string;
  to: string;
}

export interface MarketingFaqItem {
  question: string;
  answer: string;
}

export interface MarketingToolDetail {
  slug: MarketingToolSlug;
  name: string;
  category: string;
  tagline: string;
  accent: MarketingAccentKey;
  layoutVariant: MarketingLayoutVariant;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  overviewParagraphs: string[];
  idealUseCases: string[];
  keyStrengths: string[];
  reportingHighlight: {
    heading: string;
    points: string[];
  };
  workflowSteps: MarketingWorkflowStep[];
  relatedServices: MarketingRelatedService[];
  faqs: MarketingFaqItem[];
}

export const MARKETING_TOOLS_DATA: Record<MarketingToolSlug, MarketingToolDetail> = {
  'google-search-console': {
    slug: 'google-search-console',
    name: 'Google Search Console & Bing Webmaster',
    category: 'Search & Indexation',
    tagline: 'Crawl health, query insights & indexation control',
    accent: 'blue',
    layoutVariant: 'split-overview',
    metaTitle: 'Google Search Console & Bing Webmaster | Digital Marketing Tools',
    metaDescription:
      'How Google Search Console and Bing Webmaster Tools support search queries, sitemaps, crawl diagnostics, and indexation tracking.',
    heroSubtitle:
      'Search visibility platforms used to monitor search queries, sitemaps, crawl errors, and indexing health across Google and Bing.',
    overviewParagraphs: [
      'Publishing pages is only half of organic search readiness; search engines also need clean crawlability, accurate sitemaps, and clear indexing signals.',
      'Google Search Console and Bing Webmaster Tools show which queries trigger impressions and clicks, highlight pages excluded from indexing, and help spot technical bottlenecks early.',
    ],
    idealUseCases: [
      'Tracking organic search queries, CTR, and landing page performance after site launches or content updates',
      'Submitting XML sitemaps and monitoring crawl or indexing reports across important routes',
      'Diagnosing canonical mismatches, soft 404s, or structured data issues before rankings stall',
    ],
    keyStrengths: [
      'Direct visibility into real search queries and impression/click trends',
      'Actionable crawl, sitemap, and coverage diagnostics',
      'Complementary multi-engine coverage across Google and Bing',
    ],
    reportingHighlight: {
      heading: 'What Gets Audited Regularly',
      points: [
        'Top landing pages by impressions vs. click-through rate',
        'Crawled vs. indexed page coverage and sitemap health',
        'Mobile usability, canonical alignment, and rich result warnings',
      ],
    },
    workflowSteps: [
      {
        step: '01',
        title: 'Property & Sitemap Setup',
        detail: 'Verify domain or URL-prefix properties and submit clean XML sitemaps for key routes.',
      },
      {
        step: '02',
        title: 'Index & Query Triage',
        detail: 'Inspect unindexed URLs, query opportunities, and technical coverage signals.',
      },
      {
        step: '03',
        title: 'Iterative SEO Refinement',
        detail: 'Update titles, internal links, and page structure based on search performance trends.',
      },
    ],
    relatedServices: [
      {
        title: 'SEO Services',
        description: 'On-page structure, search intent alignment, and ongoing organic growth.',
        to: '/services/digital-marketing/seo',
      },
      {
        title: 'Technical SEO',
        description: 'Crawlability, indexation hygiene, schema, and Core Web Vitals.',
        to: '/services/digital-marketing/technical-seo',
      },
      {
        title: 'All Technologies',
        description: 'View the full list of development and digital marketing tools.',
        to: '/technologies',
      },
    ],
    faqs: [
      {
        question: 'Does adding a sitemap in Search Console guarantee instant indexing?',
        answer:
          'No. A sitemap helps search engines discover URLs efficiently, while content quality, internal linking, canonicals, and crawlability still determine indexing.',
      },
      {
        question: 'Why track Bing Webmaster alongside Google Search Console?',
        answer:
          'While Google typically drives the bulk of search volume, Bing Webmaster adds useful crawl diagnostics and secondary search visibility.',
      },
    ],
  },

  'ga4-tag-manager': {
    slug: 'ga4-tag-manager',
    name: 'Google Analytics 4 (GA4) & Tag Manager',
    category: 'Analytics & Conversion Tracking',
    tagline: 'Event-based measurement & clean tag governance',
    accent: 'amber',
    layoutVariant: 'comparison-matrix',
    metaTitle: 'GA4 & Google Tag Manager | Analytics & Conversion Tracking',
    metaDescription:
      'How GA4 and Google Tag Manager track user journeys, lead forms, key events, and marketing attribution cleanly.',
    heroSubtitle:
      'Event-based analytics and tag management workflows that measure real user actions, lead submissions, and campaign outcomes.',
    overviewParagraphs: [
      'Without reliable event tracking, teams guess which pages, traffic sources, or buttons actually generate leads and inquiries.',
      'Google Tag Manager centralizes script deployment while Google Analytics 4 captures structured user journeys and key conversion events.',
    ],
    idealUseCases: [
      'Tracking contact form submissions, call/WhatsApp clicks, and inquiry button interactions',
      'Separating marketing and analytics tags inside Tag Manager instead of hardcoding scattered scripts',
      'Evaluating landing page engagement and traffic sources across organic and paid channels',
    ],
    keyStrengths: [
      'Centralized tag management reduces messy inline script edits',
      'Event-driven GA4 reporting aligns with real business actions',
      'Clearer visibility into which pages assist or complete conversions',
    ],
    reportingHighlight: {
      heading: 'Core Measurement Focus',
      points: [
        'Key conversion events tied to real inquiries or actions',
        'Clean UTM/source attribution without duplicate firing',
        'Landing page engagement and drop-off review',
      ],
    },
    workflowSteps: [
      {
        step: '01',
        title: 'Event & Goal Mapping',
        detail: 'Define the exact user actions, form completions, and conversion milestones that matter.',
      },
      {
        step: '02',
        title: 'Tag Manager Container Setup',
        detail: 'Configure triggers, variables, and GA4 event tags cleanly in preview mode.',
      },
      {
        step: '03',
        title: 'Debug & Conversion Verification',
        detail: 'Test real interactions end-to-end so reports reflect accurate counts.',
      },
    ],
    relatedServices: [
      {
        title: 'Technical SEO',
        description: 'Ensure clean tracking and technical health across site templates.',
        to: '/services/digital-marketing/technical-seo',
      },
      {
        title: 'Performance Marketing',
        description: 'Connect ad spend directly to measurable conversion outcomes.',
        to: '/services/digital-marketing/performance-marketing',
      },
      {
        title: 'SEO Services',
        description: 'Pair organic traffic growth with conversion and engagement tracking.',
        to: '/services/digital-marketing/seo',
      },
    ],
    faqs: [
      {
        question: 'Why use Google Tag Manager instead of adding scripts directly to the site?',
        answer:
          'Tag Manager keeps tracking tags organized, supports preview testing, and makes updates easier without redeploying core application code for every tag change.',
      },
      {
        question: 'What should be marked as a key event in GA4?',
        answer:
          'High-intent actions such as submitted inquiry forms, booked consultations, or key conversion clicks—rather than every routine page view or minor scroll.',
      },
    ],
  },

  'pagespeed-lighthouse': {
    slug: 'pagespeed-lighthouse',
    name: 'PageSpeed Insights & Lighthouse',
    category: 'Core Web Vitals & Performance',
    tagline: 'Lab & field speed diagnostics for user experience',
    accent: 'emerald',
    layoutVariant: 'process-blueprint',
    metaTitle: 'PageSpeed Insights & Lighthouse | Performance & Core Web Vitals',
    metaDescription:
      'How PageSpeed Insights and Lighthouse help diagnose loading speed, layout stability, and mobile performance bottlenecks.',
    heroSubtitle:
      'Performance auditing tools used to evaluate page load speed, mobile responsiveness, layout stability, and optimization opportunities.',
    overviewParagraphs: [
      'Slow or jumpy pages frustrate visitors on mobile connections and weaken both user engagement and technical SEO readiness.',
      'PageSpeed Insights combines real-world field metrics with Lighthouse lab diagnostics so developers can pinpoint heavy assets, render-blocking scripts, and layout shifts.',
    ],
    idealUseCases: [
      'Auditing mobile and desktop performance before and after launching new pages or features',
      'Identifying oversized images, unused scripts, or layout shifts affecting user experience',
      'Setting practical speed benchmarks across key landing pages and templates',
    ],
    keyStrengths: [
      'Combines real-user field context with repeatable lab diagnostics',
      'Pinpoints specific assets or scripts slowing down rendering',
      'Supports measurable before-and-after performance checks',
    ],
    reportingHighlight: {
      heading: 'Key Optimization Areas',
      points: [
        'Responsive image sizing, compression, and modern formats',
        'Minimizing heavy scripts and unnecessary main-thread work',
        'Preventing unexpected layout shifts during load',
      ],
    },
    workflowSteps: [
      {
        step: '01',
        title: 'Baseline Speed Audit',
        detail: 'Run mobile and desktop checks across priority pages to capture current metrics.',
      },
      {
        step: '02',
        title: 'Bottleneck Prioritization',
        detail: 'Focus first on high-impact media, script, and rendering issues rather than vanity tweaks.',
      },
      {
        step: '03',
        title: 'Re-Test & Maintain',
        detail: 'Verify improvements after changes and keep new assets lightweight.',
      },
    ],
    relatedServices: [
      {
        title: 'Technical SEO',
        description: 'Improve speed, mobile experience, and technical search readiness.',
        to: '/services/digital-marketing/technical-seo',
      },
      {
        title: 'Custom Website Development',
        description: 'Build fast, clean frontend templates from the ground up.',
        to: '/services/development/custom-website-development',
      },
      {
        title: 'SEO Services',
        description: 'Support search rankings with fast, reliable page experiences.',
        to: '/services/digital-marketing/seo',
      },
    ],
    faqs: [
      {
        question: 'Should every single audit suggestion be chased blindly?',
        answer:
          'No. Prioritize changes that meaningfully improve real user load speed, interactivity, and layout stability without breaking necessary functionality.',
      },
      {
        question: 'Why does mobile performance often score lower than desktop?',
        answer:
          'Mobile tests simulate constrained network and CPU conditions, making heavy JavaScript bundles and large images much more noticeable.',
      },
    ],
  },

  'google-business-profile': {
    slug: 'google-business-profile',
    name: 'Google Business Profile (GBP)',
    category: 'Local SEO & Maps',
    tagline: 'Local search visibility, map discovery & trust signals',
    accent: 'sky',
    layoutVariant: 'split-overview',
    metaTitle: 'Google Business Profile (GBP) | Local SEO & Maps Visibility',
    metaDescription:
      'How Google Business Profile supports local search visibility, accurate business details, service areas, and customer inquiries.',
    heroSubtitle:
      'Local listing management focused on accurate business details, service-area clarity, and visibility in local map and search results.',
    overviewParagraphs: [
      'For local and service-area businesses, nearby searchers often compare profiles and contact options directly before visiting a website.',
      'A well-maintained Google Business Profile reinforces business legitimacy with accurate categories, hours, service descriptions, photos, and consistent website links.',
    ],
    idealUseCases: [
      'Improving local visibility for service businesses, clinics, studios, or regional storefronts',
      'Keeping business hours, contact info, categories, and service areas accurate and consistent',
      'Aligning local profile details with dedicated location or service pages on the website',
    ],
    keyStrengths: [
      'Direct presence in local search and map discovery results',
      'Clear communication of hours, services, and contact paths',
      'Strong synergy with on-site local SEO pages and consistent NAP details',
    ],
    reportingHighlight: {
      heading: 'Local Profile Essentials',
      points: [
        'Primary and secondary category accuracy',
        'Consistent business name, address/area, and phone details',
        'Fresh, relevant visuals and clear service offerings',
      ],
    },
    workflowSteps: [
      {
        step: '01',
        title: 'Profile & Info Audit',
        detail: 'Review categories, hours, service areas, links, and consistency with the website.',
      },
      {
        step: '02',
        title: 'Service & Visual Refinement',
        detail: 'Clarify offerings, add clean visual assets, and align local messaging.',
      },
      {
        step: '03',
        title: 'Ongoing Local Alignment',
        detail: 'Keep listing updates synchronized with business changes and local pages.',
      },
    ],
    relatedServices: [
      {
        title: 'Local SEO',
        description: 'Strengthen local search rankings, map visibility, and regional relevance.',
        to: '/services/digital-marketing/local-seo',
      },
      {
        title: 'SEO Services',
        description: 'Connect local discovery with broader organic search authority.',
        to: '/services/digital-marketing/seo',
      },
      {
        title: 'All Technologies',
        description: 'Explore all development and digital marketing tools.',
        to: '/technologies',
      },
    ],
    faqs: [
      {
        question: 'Does a Google Business Profile replace having a website?',
        answer:
          'No. A website gives you full control over detailed service information, proof, SEO content, and conversion flows, while GBP captures local map intent.',
      },
      {
        question: 'Why does NAP consistency matter for local SEO?',
        answer:
          'Consistent business name, address/service area, and phone details across your profile and website reduce ambiguity for both users and search engines.',
      },
    ],
  },

  'google-meta-ads': {
    slug: 'google-meta-ads',
    name: 'Google Ads & Meta Ads Platforms',
    category: 'Paid Acquisition & Lead Gen',
    tagline: 'Intent-driven search & targeted social campaigns',
    accent: 'indigo',
    layoutVariant: 'comparison-matrix',
    metaTitle: 'Google Ads & Meta Ads | Paid Acquisition & Lead Generation',
    metaDescription:
      'How Google Ads and Meta Ads support targeted search demand capture, social discovery, and landing page conversion.',
    heroSubtitle:
      'Paid acquisition platforms used to capture high-intent search demand and reach targeted audiences when paired with focused landing pages.',
    overviewParagraphs: [
      'Paid ads can bring qualified traffic quickly, but budget efficiency depends heavily on audience/keyword relevance, clear messaging, and conversion-ready landing pages.',
      'Google Ads captures active search intent while Meta Ads helps reach specific audience segments visually—both work best when backed by clean conversion tracking.',
    ],
    idealUseCases: [
      'Generating targeted leads or inquiries for specific services or promotions',
      'Testing value propositions and landing page messaging with measurable traffic',
      'Pairing high-intent search ads with dedicated service or campaign landing pages',
    ],
    keyStrengths: [
      'Faster traffic feedback compared to waiting months for organic rankings alone',
      'Granular targeting controls across search intent and audience segments',
      'Clear ROI evaluation when connected to GA4 and conversion events',
    ],
    reportingHighlight: {
      heading: 'Campaign Quality Pillars',
      points: [
        'Tight match between ad promise and landing page content',
        'Clean conversion tracking to separate clicks from real leads',
        'Ongoing pruning of wasted queries or underperforming creatives',
      ],
    },
    workflowSteps: [
      {
        step: '01',
        title: 'Goal & Landing Page Alignment',
        detail: 'Clarify the target offer, audience/keywords, and destination page before launching spend.',
      },
      {
        step: '02',
        title: 'Campaign & Tracking Setup',
        detail: 'Structure campaigns cleanly and verify conversion tracking tags.',
      },
      {
        step: '03',
        title: 'Monitor & Optimize Spend',
        detail: 'Review cost per lead, search terms/audiences, and landing page conversion rates.',
      },
    ],
    relatedServices: [
      {
        title: 'Performance Marketing',
        description: 'Structured paid search and social campaigns focused on measurable leads.',
        to: '/services/digital-marketing/performance-marketing',
      },
      {
        title: 'SEO Services',
        description: 'Build long-term organic search traffic alongside paid acquisition.',
        to: '/services/digital-marketing/seo',
      },
      {
        title: 'Custom Website Development',
        description: 'Create fast, focused landing pages designed to convert ad traffic.',
        to: '/services/development/custom-website-development',
      },
    ],
    faqs: [
      {
        question: 'Should I run ads if my website landing page is unclear or slow?',
        answer:
          'Fixing clarity, calls-to-action, tracking, and page speed first usually improves ad efficiency and lowers wasted spend.',
      },
      {
        question: 'How do Google Ads and Meta Ads differ in role?',
        answer:
          'Google Ads typically captures people actively searching for a solution, while Meta Ads reaches audiences based on interests, behavior, and visual creative.',
      },
    ],
  },
};