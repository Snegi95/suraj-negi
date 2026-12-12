export interface RelatedServiceLink {
  title: string;
  description: string;
  to: string;
}

export interface TechnologyFaqItem {
  question: string;
  answer: string;
}

export type TechAccentKey =
  | 'cyan'
  | 'slate'
  | 'indigo'
  | 'rose'
  | 'sky'
  | 'emerald'
  | 'amber';

export type TechLayoutVariant =
  | 'split-overview'
  | 'comparison-matrix'
  | 'process-blueprint';

export interface TechnologyWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface TechnologyDetail {
  slug: 'react' | 'nextjs' | 'php' | 'laravel' | 'wordpress' | 'nodejs' | 'mysql';
  name: string;
  category: string;
  tagline: string;
  accent: TechAccentKey;
  layoutVariant: TechLayoutVariant;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  overviewParagraphs: string[];
  architectureHighlight: {
    heading: string;
    points: string[];
  };
  keyStrengths: string[];
  idealUseCases: string[];
  workflowSteps: TechnologyWorkflowStep[];
  relatedServices: RelatedServiceLink[];
  faqs: TechnologyFaqItem[];
}

export const TECHNOLOGIES_DATA: Record<TechnologyDetail['slug'], TechnologyDetail> = {
  react: {
    slug: 'react',
    name: 'React',
    category: 'Frontend UI',
    tagline: 'Component-driven interfaces & interactive state',
    accent: 'cyan',
    layoutVariant: 'split-overview',
    metaTitle: 'React Development & UI Engineering | Suraj Negi',
    metaDescription:
      'Explore how React is used for interactive interfaces, responsive components, dashboards, and modern web applications.',
    heroSubtitle:
      'Component-based frontend library used to build responsive user interfaces, interactive workflows, and structured web applications.',
    overviewParagraphs: [
      'React organizes user interfaces into reusable, predictable components so layouts, forms, filters, and interactive states stay consistent across pages.',
      'It works well for modern business websites, interactive web applications, and portals or dashboards where user state and UI responsiveness matter.',
    ],
    architectureHighlight: {
      heading: 'How UI State & Components Stay Clean',
      points: [
        'Break complex screens into small, single-purpose UI components with clear props.',
        'Keep shared state, form validation, and loading/error states predictable.',
        'Decouple frontend views cleanly from REST or JSON API responses.',
      ],
    },
    keyStrengths: [
      'Modular component architecture for maintainable UI code',
      'Smooth interactive states, modals, filters, and form handling',
      'Strong ecosystem for routing, forms, icons, and accessible UI patterns',
      'Clear separation between UI components and backend APIs',
    ],
    idealUseCases: [
      'Interactive web applications and SaaS-style interfaces',
      'Client portals, admin panels, and reporting dashboards',
      'Component-driven business websites and multi-step flows',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Component Map',
        detail: 'List shared layout shells, cards, forms, and interactive states.',
      },
      {
        step: '02',
        title: 'UI & State Build',
        detail: 'Implement responsive components with accessible focus and feedback states.',
      },
      {
        step: '03',
        title: 'API & Route Wiring',
        detail: 'Connect data fetching, filters, and protected views cleanly.',
      },
    ],
    relatedServices: [
      {
        title: 'Web Application Development',
        description: 'Interactive web tools and platforms tailored to workflows and user roles.',
        to: '/services/development/web-application-development',
      },
      {
        title: 'Portal & Dashboard Development',
        description: 'Structured interfaces for data views, permissions, and daily operations.',
        to: '/services/development/portal-dashboard-development',
      },
      {
        title: 'Custom Website Development',
        description: 'Bespoke layouts and tailored components built around specific goals.',
        to: '/services/development/custom-website-development',
      },
    ],
    faqs: [
      {
        question: 'When is React a good fit for a project?',
        answer:
          'React fits best when your site or application relies on interactive UI states, dynamic views, dashboards, multi-step flows, or reusable components.',
      },
      {
        question: 'Does React pair with backend frameworks and SEO practices?',
        answer:
          'Yes. React frontends commonly connect to REST or API backends (such as Node.js or Laravel), and search visibility is supported through clean routing, semantic markup, and proper metadata.',
      },
    ],
  },

  nextjs: {
    slug: 'nextjs',
    name: 'Next.js',
    category: 'Full-Stack React',
    tagline: 'Structured routing, rendering & search-friendly React',
    accent: 'slate',
    layoutVariant: 'comparison-matrix',
    metaTitle: 'Next.js Web & Application Development | Suraj Negi',
    metaDescription:
      'Explore Next.js for structured routing, SEO-friendly rendering, fast navigation, and scalable React web applications.',
    heroSubtitle:
      'React framework suited for structured routing, search-friendly page rendering, fast navigation, and full-stack web experiences.',
    overviewParagraphs: [
      'Next.js builds on React by providing built-in routing, flexible rendering options, and structured project conventions for modern web applications and content-rich sites.',
      'It helps align clean frontend interactivity with clear page URLs, metadata handling, and strong performance across devices.',
    ],
    architectureHighlight: {
      heading: 'Route & Rendering Discipline',
      points: [
        'Align folder/route hierarchy directly with public URLs and canonical paths.',
        'Set clear route-level metadata, titles, and OpenGraph tags per page.',
        'Balance server/static rendering with client interactivity where needed.',
      ],
    },
    keyStrengths: [
      'Structured file/app routing and clean layout hierarchy',
      'SEO-friendly rendering and route-level metadata support',
      'Fast client transitions alongside server rendering capabilities',
      'Scalable structure for growing multi-page sites and web apps',
    ],
    idealUseCases: [
      'SEO-focused React websites and marketing/product platforms',
      'Full-stack React applications with API routes or external backends',
      'Structured multi-section platforms requiring fast navigation',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Route & SEO Plan',
        detail: 'Define clean URL slugs, shared layouts, and per-route metadata.',
      },
      {
        step: '02',
        title: 'Hybrid Rendering',
        detail: 'Choose static, server, or client rendering per view based on data freshness.',
      },
      {
        step: '03',
        title: 'Launch & Indexing Check',
        detail: 'Verify canonicals, sitemaps, navigation links, and mobile performance.',
      },
    ],
    relatedServices: [
      {
        title: 'Website Development',
        description: 'Clear, responsive business websites built for usability and discoverability.',
        to: '/services/development/website-development',
      },
      {
        title: 'Web Application Development',
        description: 'Custom web applications with structured architecture and workflows.',
        to: '/services/development/web-application-development',
      },
      {
        title: 'Technical SEO',
        description: 'Indexation, canonical tags, performance, and crawlability alignment.',
        to: '/services/digital-marketing/technical-seo',
      },
    ],
    faqs: [
      {
        question: 'How does Next.js differ from plain React?',
        answer:
          'Plain React focuses primarily on UI components, while Next.js adds structured routing, rendering strategies, and full-stack conventions on top of React.',
      },
      {
        question: 'Is Next.js suitable for SEO-conscious websites?',
        answer:
          'Yes. Proper route structure, server/static rendering options, clean HTML output, and route metadata support search engine crawling and indexing.',
      },
    ],
  },

  php: {
    slug: 'php',
    name: 'PHP',
    category: 'Server-Side Web',
    tagline: 'Server-rendered pages, forms & broad hosting fit',
    accent: 'indigo',
    layoutVariant: 'process-blueprint',
    metaTitle: 'PHP Web Development & Backend Solutions | Suraj Negi',
    metaDescription:
      'Explore PHP for dynamic websites, server-side forms, custom workflows, and reliable hosting compatibility.',
    heroSubtitle:
      'Widely supported server-side language used for dynamic websites, custom business logic, forms, and database-driven pages.',
    overviewParagraphs: [
      'PHP remains a practical, widely supported server-side language for building dynamic websites, processing form submissions, handling authentication, and working with relational databases.',
      'Because hosting support is broad and well-established, PHP fits projects that value straightforward server deployment and predictable maintenance.',
    ],
    architectureHighlight: {
      heading: 'Server-Side Reliability & Hosting Fit',
      points: [
        'Validate and sanitize every form input and session flow on the server.',
        'Keep database queries parameterized and separated from template markup.',
        'Deploy smoothly on standard shared, VPS, or managed PHP environments.',
      ],
    },
    keyStrengths: [
      'Broad hosting compatibility and straightforward deployment',
      'Strong integration with relational databases such as MySQL',
      'Well-suited for server-rendered pages, forms, and custom workflows',
      'Large ecosystem and long-standing production maturity',
    ],
    idealUseCases: [
      'Dynamic business websites with custom inquiry or workflow logic',
      'Server-side integrations with MySQL databases and external APIs',
      'Maintenance and feature extensions on existing PHP sites',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Server Flow Design',
        detail: 'Map page requests, form submissions, sessions, and database actions.',
      },
      {
        step: '02',
        title: 'Backend & SQL Build',
        detail: 'Write clean server handlers, validation rules, and MySQL queries.',
      },
      {
        step: '03',
        title: 'Hosting & Error QA',
        detail: 'Test edge cases, redirects, mail/API hooks, and live server logs.',
      },
    ],
    relatedServices: [
      {
        title: 'Custom Website Development',
        description: 'Tailored website logic and functionality matched to business needs.',
        to: '/services/development/custom-website-development',
      },
      {
        title: 'Website Development',
        description: 'Reliable business websites focused on clarity and inquiries.',
        to: '/services/development/website-development',
      },
      {
        title: 'Web Application Development',
        description: 'Custom web tools built around operational processes.',
        to: '/services/development/web-application-development',
      },
    ],
    faqs: [
      {
        question: 'Where is PHP most useful today?',
        answer:
          'PHP is widely used for server-rendered websites, custom business forms/workflows, WordPress ecosystems, and Laravel web applications.',
      },
      {
        question: 'Can PHP work alongside modern frontend UIs?',
        answer:
          'Yes. PHP can render pages directly on the server or serve JSON endpoints for interactive frontend interfaces.',
      },
    ],
  },

  laravel: {
    slug: 'laravel',
    name: 'Laravel',
    category: 'PHP Framework',
    tagline: 'Structured apps, roles, portals & relational workflows',
    accent: 'rose',
    layoutVariant: 'comparison-matrix',
    metaTitle: 'Laravel Application, Portal & API Development | Suraj Negi',
    metaDescription:
      'Explore Laravel for structured web applications, user roles, client portals, dashboards, and database-backed systems.',
    heroSubtitle:
      'Structured PHP framework used for custom web applications, portals, dashboards, role-based access, and clean database workflows.',
    overviewParagraphs: [
      'Laravel brings clear MVC organization, routing, authentication, validation, and database tooling to PHP development so custom applications stay organized as features grow.',
      'It is well suited for internal tools, client portals, operational dashboards, and business systems with defined user roles and workflows.',
    ],
    architectureHighlight: {
      heading: 'Structured Application Conventions',
      points: [
        'Organize routes, controllers, requests, and models with clear boundaries.',
        'Enforce role permissions and request validation consistently across endpoints.',
        'Track schema changes cleanly with versioned database migrations.',
      ],
    },
    keyStrengths: [
      'Clean application structure for routing, controllers, and data models',
      'Built-in patterns for authentication, roles, validation, and queues',
      'Smooth MySQL database querying and structured migrations',
      'Suitable for custom portals, admin panels, and API backends',
    ],
    idealUseCases: [
      'Client portals and internal operational dashboards',
      'Custom business web applications with role-based permissions',
      'Structured backend APIs and workflow management systems',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Roles & Schema Plan',
        detail: 'Define user roles, permissions, entities, and workflow states.',
      },
      {
        step: '02',
        title: 'Modules & Endpoints',
        detail: 'Build routes, validation rules, controllers, and portal/API views.',
      },
      {
        step: '03',
        title: 'Permission & Flow QA',
        detail: 'Verify role restrictions, status transitions, and database integrity.',
      },
    ],
    relatedServices: [
      {
        title: 'Portal & Dashboard Development',
        description: 'Role-aware portals and dashboards for teams and clients.',
        to: '/services/development/portal-dashboard-development',
      },
      {
        title: 'Web Application Development',
        description: 'Custom web applications engineered around business workflows.',
        to: '/services/development/web-application-development',
      },
      {
        title: 'Custom Website Development',
        description: 'Tailored web solutions beyond standard templates.',
        to: '/services/development/custom-website-development',
      },
    ],
    faqs: [
      {
        question: 'Why choose Laravel over plain PHP for larger builds?',
        answer:
          'Laravel provides a consistent architecture for routing, validation, authentication, and database access, making multi-feature applications easier to maintain over time.',
      },
      {
        question: 'Is Laravel good for dashboards and portals?',
        answer:
          'Yes. Its routing, middleware, form validation, and relational database support fit portals, admin panels, and workflow dashboards well.',
      },
    ],
  },

  wordpress: {
    slug: 'wordpress',
    name: 'WordPress',
    category: 'CMS & Publishing',
    tagline: 'Easy content publishing, SEO structure & manageable sites',
    accent: 'sky',
    layoutVariant: 'process-blueprint',
    metaTitle: 'WordPress Website & CMS Development | Suraj Negi',
    metaDescription:
      'Explore WordPress development for manageable business websites, blogs, content workflows, and online stores.',
    heroSubtitle:
      'Flexible content management platform for business websites, blogs, and teams that need straightforward page and content updates.',
    overviewParagraphs: [
      'WordPress gives business owners and marketing teams a familiar interface to publish articles, update service or landing pages, and manage content without editing code for every post.',
      'Keeping themes lightweight, avoiding unnecessary plugin bloat, and structuring templates cleanly helps preserve speed and maintainability.',
    ],
    architectureHighlight: {
      heading: 'Clean CMS & Low-Bloat Setup',
      points: [
        'Structure page templates and content fields around real editorial needs.',
        'Avoid heavy multi-purpose theme bloat and redundant plugins.',
        'Keep permalinks, headings, and metadata clean for search indexing.',
      ],
    },
    keyStrengths: [
      'Intuitive content editing for pages, blogs, and marketing updates',
      'Flexible template and custom field structures for varied content types',
      'Strong plugin and e-commerce ecosystem when planned carefully',
      'Easy alignment with SEO structure, metadata, and content workflows',
    ],
    idealUseCases: [
      'Business websites with regular blog or content publishing',
      'Marketing sites where non-technical team members edit pages',
      'Content-driven stores and service websites needing a manageable CMS',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Content & Editor Audit',
        detail: 'Map page types, blog categories, and who edits what.',
      },
      {
        step: '02',
        title: 'Theme & Plugin Setup',
        detail: 'Configure clean templates, essential plugins, and search-friendly URLs.',
      },
      {
        step: '03',
        title: 'Team Handover',
        detail: 'Walk editors through publishing pages and posts without breaking layout.',
      },
    ],
    relatedServices: [
      {
        title: 'WordPress Development',
        description: 'Clean WordPress builds, custom layouts, and maintainable setups.',
        to: '/services/development/wordpress-development',
      },
      {
        title: 'E-commerce Website Development',
        description: 'Online storefronts with clear product catalogs and checkout flows.',
        to: '/services/development/ecommerce-website-development',
      },
      {
        title: 'Content Marketing',
        description: 'Structured articles, topic clusters, and search-aligned content.',
        to: '/services/digital-marketing/content-marketing',
      },
    ],
    faqs: [
      {
        question: 'When is WordPress the right choice?',
        answer:
          'WordPress works well when your team wants an accessible CMS to manage pages, blog posts, or catalog updates regularly without heavy custom application logic.',
      },
      {
        question: 'How do you keep a WordPress site fast and clean?',
        answer:
          'By keeping theme structure lean, selecting only needed plugins, structuring headings and URLs cleanly, and reviewing performance and security basics.',
      },
    ],
  },

  nodejs: {
    slug: 'nodejs',
    name: 'Node.js',
    category: 'JavaScript Backend',
    tagline: 'APIs, integrations & unified JS/TS backend services',
    accent: 'emerald',
    layoutVariant: 'split-overview',
    metaTitle: 'Node.js Backend, APIs & Web Services | Suraj Negi',
    metaDescription:
      'Explore Node.js for backend APIs, service integrations, data workflows, and unified JavaScript/TypeScript web stacks.',
    heroSubtitle:
      'JavaScript runtime used for backend APIs, third-party integrations, workflow services, and full-stack JavaScript/TypeScript projects.',
    overviewParagraphs: [
      'Node.js allows backend services and APIs to be written in JavaScript or TypeScript, making it straightforward to share data shapes and tooling with React or Next.js frontends.',
      'It is well suited for API layers, webhook/integration handlers, form/data pipelines, and modern web applications.',
    ],
    architectureHighlight: {
      heading: 'API & Integration Engineering',
      points: [
        'Keep request payloads, validation schemas, and HTTP status responses consistent.',
        'Handle external API timeouts, retries, and error logs gracefully.',
        'Share clean types and data contracts with frontend consumers.',
      ],
    },
    keyStrengths: [
      'Unified JavaScript/TypeScript across frontend and backend layers',
      'Well-suited for REST APIs, webhooks, and external service integrations',
      'Strong package ecosystem for validation, auth, and HTTP handling',
      'Fits modern web apps and dashboard backends',
    ],
    idealUseCases: [
      'Backend APIs serving React or Next.js applications',
      'Integrations between web forms, payment/messaging tools, and databases',
      'Modern web application services and workflow endpoints',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'API Contract Design',
        detail: 'Define endpoints, input validation, auth rules, and response shapes.',
      },
      {
        step: '02',
        title: 'Service & DB Layer',
        detail: 'Implement business logic, third-party hooks, and database queries.',
      },
      {
        step: '03',
        title: 'Load & Edge Testing',
        detail: 'Verify error handling, rate/input boundaries, and environment config.',
      },
    ],
    relatedServices: [
      {
        title: 'Web Application Development',
        description: 'Custom web applications with API-driven workflows.',
        to: '/services/development/web-application-development',
      },
      {
        title: 'Portal & Dashboard Development',
        description: 'Data-backed portals and dashboards with structured endpoints.',
        to: '/services/development/portal-dashboard-development',
      },
      {
        title: 'Custom Website Development',
        description: 'Tailored web builds with custom backend behavior.',
        to: '/services/development/custom-website-development',
      },
    ],
    faqs: [
      {
        question: 'When is Node.js a strong backend choice?',
        answer:
          'Node.js is a great fit when building APIs or services for a React/Next.js frontend, integrating third-party services, or standardizing on JavaScript/TypeScript.',
      },
      {
        question: 'Can Node.js connect with MySQL?',
        answer:
          'Yes. Node.js connects cleanly with MySQL through query builders, ORMs, or database drivers for structured relational data.',
      },
    ],
  },

  mysql: {
    slug: 'mysql',
    name: 'MySQL',
    category: 'Relational Database',
    tagline: 'Structured relational tables, keys & reliable records',
    accent: 'amber',
    layoutVariant: 'process-blueprint',
    metaTitle: 'MySQL Database Design & Data Architecture | Suraj Negi',
    metaDescription:
      'Explore MySQL for structured relational data, users, orders, content records, and reliable application storage.',
    heroSubtitle:
      'Reliable relational database used to store and query structured records—such as users, inquiries, products, orders, and workflows.',
    overviewParagraphs: [
      'MySQL organizes business data into structured tables with clear relationships, keys, and indexes so applications can store and retrieve records reliably.',
      'Proper table design and indexing keep queries fast and predictable as records grow across web applications, portals, and CMS platforms.',
    ],
    architectureHighlight: {
      heading: 'Schema Clarity & Query Hygiene',
      points: [
        'Model clear foreign keys, statuses, and timestamps across related entities.',
        'Add indexes on columns used frequently in filters, joins, and lookups.',
        'Keep backups and migration scripts structured from day one.',
      ],
    },
    keyStrengths: [
      'Structured relational tables with foreign keys and constraints',
      'Proven reliability across web apps, portals, and CMS platforms',
      'Indexed lookups and aggregations for filtered lists and reports',
      'Works seamlessly with PHP, Laravel, Node.js, and WordPress',
    ],
    idealUseCases: [
      'User accounts, roles, permissions, and inquiry/lead records',
      'Product catalogs, orders, bookings, and operational logs',
      'Structured application data backing dashboards and portals',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Entity Modeling',
        detail: 'Map tables, relationships, keys, and required constraints.',
      },
      {
        step: '02',
        title: 'Indexes & Migrations',
        detail: 'Create clean schema migrations and indexes for key search/filter paths.',
      },
      {
        step: '03',
        title: 'Query & Backup Check',
        detail: 'Review slow queries, pagination limits, and backup routines.',
      },
    ],
    relatedServices: [
      {
        title: 'Portal & Dashboard Development',
        description: 'Data-driven portals and dashboards built on structured tables.',
        to: '/services/development/portal-dashboard-development',
      },
      {
        title: 'Web Application Development',
        description: 'Applications relying on reliable relational data storage.',
        to: '/services/development/web-application-development',
      },
      {
        title: 'E-commerce Website Development',
        description: 'Catalog, customer, and order data organization for stores.',
        to: '/services/development/ecommerce-website-development',
      },
    ],
    faqs: [
      {
        question: 'Why use a relational database like MySQL?',
        answer:
          'When data has clear relationships—such as users, orders, inquiries, or roles—relational tables enforce structure, consistency, and reliable querying.',
      },
      {
        question: 'What matters most for MySQL performance in a web app?',
        answer:
          'Clean schema design, appropriate indexes on frequently filtered or joined columns, and avoiding unnecessary queries inside loops.',
      },
    ],
  },
};

export const TECHNOLOGY_SLUGS = Object.keys(TECHNOLOGIES_DATA) as TechnologyDetail['slug'][];