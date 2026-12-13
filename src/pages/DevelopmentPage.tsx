import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe,
  LayoutDashboard,
  MessageCircle,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const developmentServices = [
  {
    icon: Globe,
    title: 'Website Development',
    description:
      'Business and corporate websites focused on clear structure, responsive layouts, search visibility, and lead inquiries.',
    to: '/services/development/website-development',
  },
  {
    icon: Code2,
    title: 'Custom Website Development',
    description:
      'Tailored architecture, bespoke components, and custom functionality built around your exact workflows without bloated themes.',
    to: '/services/development/custom-website-development',
  },
  {
    icon: Wrench,
    title: 'WordPress Development',
    description:
      'Custom WordPress themes, clean content editing workflows, performance optimization, and maintainable site structure.',
    to: '/services/development/wordpress-development',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce Website Development',
    description:
      'Online stores designed around clear product catalogs, mobile checkout, payment reliability, and organic search discoverability.',
    to: '/services/development/ecommerce-website-development',
  },
  {
    icon: Globe,
    title: 'Web Application Development',
    description:
      'Interactive web applications engineered for custom business logic, user roles, data workflows, and reliable browser performance.',
    to: '/services/development/web-application-development',
  },
  {
    icon: LayoutDashboard,
    title: 'Portal & Dashboard Development',
    description:
      'Client portals and operational dashboards that organize permissions, reporting, and everyday workflows into clear interfaces.',
    to: '/services/development/portal-dashboard-development',
  },
];

const techOptions = [
  { name: 'React', to: '/technologies/react' },
  { name: 'Next.js', to: '/technologies/nextjs' },
  { name: 'PHP', to: '/technologies/php' },
  { name: 'Laravel', to: '/technologies/laravel' },
  { name: 'WordPress', to: '/technologies/wordpress' },
  { name: 'Node.js', to: '/technologies/nodejs' },
  { name: 'MySQL', to: '/technologies/mysql' },
];

const hubHighlights = [
  'Logical grouping of all web, CMS, e-commerce, app, and portal development services',
  'Responsive UI and clean frontend/backend engineering tailored to real business needs',
  'Search-friendly headings, clean URLs, and structured content for SEO and AI readability',
  'Direct navigation to every specialized development page and project inquiry flow',
];

const developmentFaqs = [
  {
    question: 'What is included under the Development category?',
    answer:
      'It covers standard business websites, custom-coded websites, WordPress builds, e-commerce stores, custom web applications, and client or operational portals/dashboards.',
  },
  {
    question: 'How do I choose between a business website, WordPress, or a custom web app?',
    answer:
      'Start with your core goal: a business website or WordPress site fits clear informational pages, marketing presence, or content publishing, while custom web applications or portals fit interactive workflows, user accounts, or specialized data tools.',
  },
  {
    question: 'Can development be paired with SEO and digital marketing?',
    answer:
      'Yes. Structuring navigation, service pages, semantic headings, and performance cleanly from the start makes ongoing SEO and marketing much smoother.',
  },
];

function DevelopmentPage() {
  usePageMeta(
    'Website, Web App & Portal Development Services | Suraj Negi',
    'Explore development services including business websites, custom builds, WordPress, e-commerce stores, web applications, and portals or dashboards.',
    '/services/development'
  );

  return (
    <>
      <PageHero
        eyebrow="Services Category"
        title="Development"
        subtitle="Explore website, WordPress, e-commerce, web application, and portal/dashboard development services built for clarity, performance, and growth."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss a Build <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/compare/custom-web-vs-wordpress"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          Custom Web vs. WordPress <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/digital-marketing"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          Digital Marketing <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          All Services
        </Link>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
                Category Overview
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Websites, Applications, and Portals Planned Around Real Workflows
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Whether you need a crisp business website to present your offerings, a flexible WordPress setup for
                content teams, an online store, or a custom web application and dashboard, each build should match
                your actual operational needs rather than unnecessary complexity.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Use the cards below to jump into any specific development service and see its scope, workflow, and
                details.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                What This Hub Covers
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Development Scope at a Glance</h3>
              <ul className="mt-5 space-y-3">
                {hubHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base leading-7 text-slate-700">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              Development Services
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Specialized Builds Under Development
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Select a service below to explore deliverables, process steps, and common questions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {developmentServices.map((service) => (
              <Link
                key={service.to}
                to={service.to}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition hover:border-slate-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-brand-700">
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-brand-700">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-base leading-7 text-slate-600">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Explore Service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900">Technologies Used Across Development</h3>
              <Link
                to="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                All Technologies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Explore dedicated technology pages for the core development stack:
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {techOptions.map((tech) => (
                <Link
                  key={tech.name}
                  to={tech.to}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-slate-800 transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
                >
                  {tech.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Development Category Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={developmentFaqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Plan Your Build
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Not Sure Which Development Path Fits Best?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your goals, key features, and timeline—we can recommend the right approach for your project.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Your Project
              </Link>
              <Link
                to="/compare/custom-web-vs-wordpress"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Custom Web vs. WordPress
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DevelopmentPage;