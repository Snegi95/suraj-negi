import { Link } from 'react-router-dom';
import {
  Globe,
  Code2,
  LayoutTemplate,
  ShoppingCart,
  AppWindow,
  BarChart3,
  Search,
  MapPin,
  Wrench,
  FileText,
  Share2,
  Sparkles,
  Workflow,
  Cpu,
  Database,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const webDevServices = [
  {
    icon: Globe,
    title: 'Website Development',
    href: '/services/development/website-development',
    description:
      'Business and corporate websites planned to communicate your services, build credibility and make it easy for visitors to contact you or take the next step.',
  },
  {
    icon: Code2,
    title: 'Custom Website Development',
    href: '/services/development/custom-website-development',
    description:
      'Custom-built website solutions for businesses that need tailored layouts, specific functionality or a structure beyond a standard template.',
  },
  {
    icon: LayoutTemplate,
    title: 'WordPress Development',
    href: '/services/development/wordpress-development',
    description:
      'WordPress websites and customization for businesses that need a manageable content platform, flexible page layouts and functionality suited to their requirements.',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Website Development',
    href: '/services/development/ecommerce-website-development',
    description:
      'Online store development focused on product presentation, category structure, customer navigation and a straightforward shopping experience.',
  },
  {
    icon: AppWindow,
    title: 'Web Application Development',
    href: '/services/development/web-application-development',
    description:
      'Web-based tools and platforms designed around specific business processes, user roles and functional requirements.',
  },
  {
    icon: BarChart3,
    title: 'Portal & Dashboard Development',
    href: '/services/development/portal-dashboard-development',
    description:
      'Structured portals and dashboards that organize information, workflows and data into accessible interfaces for their intended users.',
  },
];

const marketingServices = [
  {
    icon: Search,
    title: 'Search Engine Optimization (SEO)',
    href: '/services/digital-marketing/seo',
    description:
      'Improve the structure, content and search visibility of your website so that search engines and visitors can better understand your business and its offerings.',
  },
  {
    icon: MapPin,
    title: 'Local SEO',
    href: '/services/digital-marketing/local-seo',
    description:
      'Strengthen your visibility for relevant location-based searches through local presence optimization, business information consistency and Google Business Profile support where applicable.',
  },
  {
    icon: Wrench,
    title: 'Technical SEO',
    href: '/services/digital-marketing/technical-seo',
    description:
      'Review technical factors that can affect search engine crawling, indexing and website experience, including site structure, performance, mobile usability and technical issues.',
  },
  {
    icon: FileText,
    title: 'Content Marketing',
    href: '/services/digital-marketing/content-marketing',
    description:
      'Plan and create useful, audience-focused content that answers relevant questions, explains your services and supports your broader search and marketing goals.',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    href: '/services/digital-marketing/social-media-marketing',
    description:
      'Use relevant social platforms to communicate with your audience, share useful content and support brand awareness and engagement.',
  },
];

const aiServices = [
  {
    icon: Search,
    tag: 'AI Search & GEO',
    title: 'AI Search & GEO Optimization',
    href: '/ai/search-aio-geo',
    description:
      'Structure your website content, FAQs, and schema markup so AI search engines and answer experiences surface and cite your business accurately.',
  },
  {
    icon: Workflow,
    tag: 'Automation',
    title: 'AI Workflows & Task Automation',
    href: '/ai/workflow-automation',
    description:
      'Automate routine lead sorting, inquiry replies, follow-ups, and team updates with clear human approval checkpoints before external actions run.',
  },
  {
    icon: Cpu,
    tag: 'Web & App AI',
    title: 'Custom AI Website & App Integration',
    href: '/ai/custom-ai-integration',
    description:
      'Add smart search, guided inquiry helpers, and AI-powered tools directly into React, Next.js, Node.js, or custom web applications.',
  },
  {
    icon: Sparkles,
    tag: 'Content & Leads',
    title: 'AI Content & Lead Systems',
    href: '/ai/content-growth-systems',
    description:
      'Create structured content briefs, service page drafts, campaign angles, and lead qualification flows while keeping brand voice consistent.',
  },
  {
    icon: Database,
    tag: 'Knowledge & Help',
    title: 'Smart Knowledge & Help Assistants',
    href: '/ai/knowledge-retrieval',
    description:
      'Connect approved guides, FAQs, and service documentation so visitors and teams get accurate answers grounded in your business sources.',
  },
  {
    icon: ShieldCheck,
    tag: 'Audit & Roadmap',
    title: 'AI Setup Audit & Practical Roadmap',
    href: '/ai/readiness-guardrails',
    description:
      'Review current workflows and tools to build a practical, controlled AI adoption plan focused on measurable business outcomes.',
  },
];

const industrySolutions = [
  {
    name: 'Healthcare & Clinics',
    shortLabel: 'Healthcare',
    to: '/industries/healthcare-clinics',
    focusTag: 'Local SEO & Booking',
    stackHint: 'WordPress / Next.js',
    badgeClasses: 'border-sky-200 bg-sky-50 text-sky-700',
    summary:
      'Appointment-ready clinic websites, treatment pages, Google Business Profile setup, and local patient trust.',
  },
  {
    name: 'Real Estate & Property',
    shortLabel: 'Real Estate',
    to: '/industries/real-estate',
    focusTag: 'Listings & Lead Funnels',
    stackHint: 'Next.js / Laravel',
    badgeClasses: 'border-amber-200 bg-amber-50 text-amber-800',
    summary:
      'Property showcases, project pages, high-intent lead capture forms, and search or social campaign landing pages.',
  },
  {
    name: 'E-Commerce & Retail Brands',
    shortLabel: 'E-Commerce',
    to: '/industries/ecommerce-retail',
    focusTag: 'Storefront & Conversion',
    stackHint: 'WordPress / Next.js',
    badgeClasses: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    summary:
      'Fast product catalogs, smooth checkout flows, technical SEO, and conversion tracking for growing online stores.',
  },
  {
    name: 'Education & EdTech',
    shortLabel: 'Education',
    to: '/industries/education-edtech',
    focusTag: 'Admissions & Portals',
    stackHint: 'React / Laravel',
    badgeClasses: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    summary:
      'Course or program pages, inquiry funnels, student/admin portals, and search-focused content structure.',
  },
  {
    name: 'SaaS & Tech Startups',
    shortLabel: 'SaaS & Startups',
    to: '/industries/saas-startups',
    focusTag: 'Product UI & Growth',
    stackHint: 'React / Next.js / Node.js',
    badgeClasses: 'border-violet-200 bg-violet-50 text-violet-700',
    summary:
      'Clear product landing pages, interactive dashboards, technical SEO, and structured lead or demo flows.',
  },
  {
    name: 'Local & Professional Services',
    shortLabel: 'Local Services',
    to: '/industries/professional-services',
    focusTag: 'Authority & Inquiries',
    stackHint: 'Custom Web / WordPress',
    badgeClasses: 'border-slate-300 bg-slate-100 text-slate-800',
    summary:
      'Service-area pages, clear expertise positioning, local map visibility, and steady inquiry generation for service firms.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understand your business, audience, goals and project requirements.',
  },
  {
    step: '02',
    title: 'Scope & Planning',
    description: 'Identify the required services, priorities, deliverables and suitable approach.',
  },
  {
    step: '03',
    title: 'Execution',
    description: 'Develop the website or carry out the agreed digital marketing activities.',
  },
  {
    step: '04',
    title: 'Review',
    description: 'Review the work against the agreed scope, usability and quality requirements.',
  },
  {
    step: '05',
    title: 'Next Steps',
    description: 'Discuss launch, handover, maintenance or further improvement needs where relevant.',
  },
];

const whoFor = [
  'Startups building their first professional website.',
  'Small and medium-sized businesses improving their online presence.',
  'Established businesses planning a website redesign or new functionality.',
  'Retailers and businesses planning to sell products online.',
  'Organizations that need portals, dashboards or web-based tools.',
  'Businesses looking to improve organic search visibility and digital communication.',
];

const techStack = [
  { name: 'PHP', to: '/technologies/php' },
  { name: 'Laravel', to: '/technologies/laravel' },
  { name: 'React', to: '/technologies/react' },
  { name: 'Next.js', to: '/technologies/nextjs' },
  { name: 'WordPress', to: '/technologies/wordpress' },
  { name: 'Node.js', to: '/technologies/nodejs' },
  { name: 'MySQL', to: '/technologies/mysql' },
];

const whyPoints = [
  { title: 'Requirements-first planning', description: 'Understand the problem before recommending a service.' },
  { title: 'Connected thinking', description: 'Consider the website experience and online visibility together.' },
  { title: 'Clear scope', description: 'Agree on deliverables and priorities before execution.' },
  { title: 'User-focused work', description: 'Keep navigation, content and functionality easy to understand.' },
  { title: 'Relevant technology', description: 'Choose tools based on actual project requirements.' },
];

const faqs = [
  {
    question: 'What services does Suraj Negi provide?',
    answer:
      'The main service areas are web development, digital marketing, and practical AI solutions. Web development includes business websites, custom websites, WordPress, e-commerce, web applications, portals and dashboards. Digital marketing includes SEO, local SEO, technical SEO, content marketing and social media marketing. AI services cover AI Search & GEO optimization, workflow automation, and custom AI web integrations.',
  },
  {
    question: 'Do you provide both website development and digital marketing?',
    answer:
      'Yes. Both service areas are offered. They can be discussed together or separately depending on the business requirements and project scope.',
  },
  {
    question: 'Can you build a custom website for my business?',
    answer:
      'Custom website requirements can be discussed based on your goals, design needs, features, integrations and expected user experience. The appropriate development approach depends on the scope.',
  },
  {
    question: 'Do you develop WordPress and e-commerce websites?',
    answer:
      'WordPress and e-commerce website development are included in the service offering. The platform, features and structure are planned according to the business and its requirements.',
  },
  {
    question: 'What is included in SEO services?',
    answer:
      'SEO work may include technical SEO, on-page content and structure recommendations, local SEO and content planning. The exact scope depends on the website, competition and business objectives.',
  },
  {
    question: 'Can I request web development and SEO as one project?',
    answer:
      'Yes. A project can include both website development and SEO planning. Bringing these requirements together early can help align the website structure and content with search visibility goals.',
  },
  {
    question: 'Do you work with clients outside India?',
    answer:
      'The services are intended for businesses in India and international markets. Project scope, communication, time zones and delivery arrangements can be discussed before starting.',
  },
  {
    question: 'How do I get a quote for a project?',
    answer:
      'Share your business details, the service you need, key requirements and any timeline considerations through the contact page. A suitable scope can then be discussed.',
  },
];

export default function ServicesPage() {
  usePageMeta(
    'Web Development, Digital Marketing & AI Services | Suraj Negi',
    'Explore web development, WordPress, custom web apps, technical SEO, digital marketing, and AI services by Suraj Negi for growing businesses.',
    '/services'
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Web Development, Digital Marketing & AI Services"
        subtitle="Build a stronger online presence with websites designed around your business, digital marketing strategies focused on reaching the right audience, and practical AI capabilities."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Discuss Your Project <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
        >
          Development Hub
        </Link>
        <Link
          to="/services/digital-marketing"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
        >
          Digital Marketing Hub
        </Link>
        <Link
          to="/ai"
          className="inline-flex items-center gap-2 rounded-full border border-indigo-300 bg-indigo-50/70 px-6 py-3 font-semibold text-indigo-700 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-100/80"
        >
          AI Solutions Hub
        </Link>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
            Introduction
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Digital Solutions Built Around Your Business Goals
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
            <p>
              Every business needs a digital presence that is clear, reliable and useful to its audience. That may
              start with a professional website, a custom web platform or a better way to attract relevant visitors
              online.
            </p>
            <p>
              My services bring together web development, digital marketing, and practical AI solutions. Web
              development creates the platform your audience interacts with, digital marketing helps people discover
              your business, and AI streamlines search visibility and workflows.
            </p>
            <p>
              Whether you are starting from scratch or improving an existing digital presence, the first step is to
              understand your requirements and identify the right solution.
            </p>
          </div>
        </div>
      </section>

      <section id="web-development" className="bg-slate-50/90 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              Primary Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Web Development Services</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Create a professional, responsive and functional website that reflects your business and supports the
              way you work. From business websites to custom web solutions, development is planned around your goals,
              users and required features. The focus is on clear structure, intuitive navigation, responsive layouts
              and functionality that serves a real purpose.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {webDevServices.map((s) => (
              <Link
                key={s.title}
                to={s.href}
                className="group block h-full rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200/80 transition hover:-translate-y-1 hover:shadow-xl hover:ring-brand-200"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-200/60 transition group-hover:bg-brand-600 group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{s.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition group-hover:text-brand-700">
                  View Details <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/services/development"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
            >
              Explore All Development Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Discuss Your Web Development Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="digital-marketing" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700 ring-1 ring-emerald-200/70">
              Growth & Visibility
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Digital Marketing Services</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Having a website is an important starting point, but your audience also needs ways to find and engage
              with your business. Digital marketing helps improve discoverability, communicate your value and attract
              relevant visitors through suitable online channels. The right mix of activities depends on your goals,
              audience, industry and current online presence.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {marketingServices.map((s) => (
              <Link
                key={s.title}
                to={s.href}
                className="group block h-full rounded-2xl bg-slate-50/90 p-8 ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:ring-emerald-200"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/60 transition group-hover:bg-emerald-600 group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{s.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition group-hover:text-emerald-800">
                  View Details <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/services/digital-marketing"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
            >
              Explore All Digital Marketing Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Discuss Your Digital Marketing Goals <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Solutions & Services Section */}
      <section
        id="ai-solutions"
        className="relative overflow-hidden bg-slate-950 py-20 text-slate-100 sm:py-28"
      >
        <img
          src="/ai-logo.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 top-12 h-64 w-64 rounded-full object-cover opacity-[0.07]"
        />
        <img
          src="/ai-logo.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -left-14 bottom-12 h-52 w-52 rounded-full object-cover opacity-[0.06]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                AI Solutions &amp; Automation
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                AI Services for Search Visibility, Workflows &amp; Web Apps
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                Practical AI capabilities designed to work alongside your website and marketing—helping your
                brand get surfaced in AI answers, streamline repetitive tasks, and deliver smarter user
                experiences.
              </p>
            </div>

            <Link
              to="/ai"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:bg-indigo-400"
            >
              Explore AI Hub <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aiServices.map((s) => (
              <Link
                key={s.title}
                to={s.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/85 p-8 backdrop-blur-sm transition hover:-translate-y-1 hover:border-indigo-400/50 hover:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300 transition group-hover:bg-indigo-500 group-hover:text-white">
                      <s.icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                      {s.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white group-hover:text-indigo-200">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-300">{s.description}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 transition group-hover:text-indigo-200">
                  Explore AI Service <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/ai"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-slate-950 shadow-sm transition hover:bg-indigo-100"
            >
              Open Interactive AI Hub <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Discuss an AI Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Light Soft Gradient Integrated Approach Banner */}
      <section className="border-y border-brand-100/80 bg-gradient-to-r from-brand-50/70 via-white to-emerald-50/50 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 shadow-sm ring-1 ring-brand-200/70">
            Integrated Approach
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Development and Marketing That Work Together
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
            A website should be built with its users and business goals in mind. Its structure, content, mobile
            experience and performance can all influence how visitors interact with it. Digital marketing helps
            bring relevant audiences to that website. By considering development and marketing together, the digital
            platform and the strategy used to promote it can work towards the same objectives.
          </p>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="border-b border-slate-200/80 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700 ring-1 ring-emerald-200/70">
                Industries We Serve
              </span>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                How Services Come Together by Industry
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Choose an industry to see how web development, portals, SEO, local search, and lead generation fit
                that sector’s buyer journey.
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
            >
              All Industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industrySolutions.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl bg-slate-50/90 p-7 ring-1 ring-slate-200/80 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:ring-emerald-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${item.badgeClasses}`}
                    >
                      {item.focusTag}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{item.stackHint}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-emerald-700">
                    {item.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition group-hover:text-emerald-800">
                  Explore {item.shortLabel} <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50/90 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              Process
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              A Straightforward Process From Brief to Delivery
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-200"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-sm font-bold text-brand-600 ring-1 ring-brand-200/70">
                  {step.step}
                </span>
                <h3 className="mt-4 font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
                Who It’s For
              </span>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Solutions for Different Business Needs
              </h2>
              <ul className="mt-6 space-y-3">
                {whoFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-slate-500">
                Projects can be discussed with businesses in India and international markets. Requirements, scope,
                communication and delivery expectations are agreed before work begins.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50/90 p-8 ring-1 ring-slate-200/80 sm:p-10">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-slate-900">Technologies Used for the Right Project</h3>
                <Link
                  to="/technologies"
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  All Tech <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-4 leading-relaxed text-slate-600">
                Technology choices depend on the project’s purpose, functionality, scalability and maintenance needs.
                The development toolkit includes:
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <Link
                    key={tech.name}
                    to={tech.to}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
                  >
                    {tech.name}
                  </Link>
                ))}
              </div>
              <h3 className="mt-10 border-t border-slate-200/80 pt-8 text-2xl font-bold text-slate-900">
                A Practical, Business-Focused Approach
              </h3>
              <ul className="mt-6 space-y-4">
                {whyPoints.map((p) => (
                  <li key={p.title}>
                    <div className="font-semibold text-slate-900">{p.title}</div>
                    <div className="mt-1 text-sm text-slate-600">{p.description}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50/90 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Frequently Asked Questions</h2>
          </div>
          <div className="mt-12">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      {/* Vibrant Indigo Gradient Bottom CTA */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Get Started
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Have a Website or Digital Growth Project in Mind?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Tell me what you are planning, what your business needs and what you want to achieve. Whether it is a new
              website, a custom web solution or support with digital marketing, we can discuss a practical approach for
              your project.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Start a Project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                About Me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}