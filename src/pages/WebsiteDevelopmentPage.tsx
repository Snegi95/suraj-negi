import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Gauge,
  Layers,
  MessageCircle,
  Smartphone,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const websiteCapabilities = [
  {
    icon: Compass,
    title: 'Clear Information Architecture & Page Flow',
    description:
      'Service pages, landing sections, and navigation structured around how real buyers evaluate and contact a business.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Responsive Layouts',
    description:
      'Consistent spacing, typography, and tap-friendly interactions across desktop, tablet, and mobile screens.',
  },
  {
    icon: Gauge,
    title: 'Performance & Core Usability',
    description:
      'Clean asset loading, sensible component structure, and straightforward user journeys that support conversion and search.',
  },
  {
    icon: Layers,
    title: 'Search-Ready Heading & Metadata Structure',
    description:
      'Logical H1–H3 hierarchy, clean URLs, and clear service copy aligned with SEO and AI search readability.',
  },
  {
    icon: Code2,
    title: 'Inquiry & Lead Capture Setup',
    description:
      'Frictionless contact paths, clear calls to action, and structured forms tailored to your business workflow.',
  },
  {
    icon: CheckCircle2,
    title: 'Handover & Scalable Foundation',
    description:
      'Organized codebase and clear documentation so your site can grow with new services, pages, or campaigns.',
  },
];

const includedScope = [
  'Business & corporate website design and frontend implementation',
  'Service and offering pages written for clarity, search intent, and AI answerability',
  'Responsive layouts across mobile, tablet, and widescreen viewports',
  'Contact, inquiry, and consultation call-to-action sections',
  'Technical SEO-friendly page structure, semantic headings, and clean routing',
  'Pre-launch review across browsers, screen sizes, and core user flows',
];

const buildProcess = [
  {
    step: '01',
    title: 'Discovery & Goals',
    description: 'Clarify your business model, target audience, key offerings, and primary website objective.',
  },
  {
    step: '02',
    title: 'Structure & Scope',
    description: 'Map out required pages, content hierarchy, interactive features, and timeline before coding.',
  },
  {
    step: '03',
    title: 'UI & Development',
    description: 'Build clean, accessible, responsive pages and components using the right stack for the project.',
  },
  {
    step: '04',
    title: 'Review & Refinement',
    description: 'Test layouts, responsiveness, copy clarity, and inquiry flows against the agreed scope.',
  },
  {
    step: '05',
    title: 'Launch & Next Steps',
    description: 'Deploy the site smoothly and plan ongoing SEO, content, or feature updates as needed.',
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

const websiteFaqs = [
  {
    question: 'What does business website development include?',
    answer:
      'Business website development typically covers page structure, responsive UI design, core functionality, inquiry or contact flows, and search-friendly heading and content hierarchy tailored to your offerings.',
  },
  {
    question: 'How do I know if I need a standard business site or custom development?',
    answer:
      'A structured business website fits companies that need clear service pages, credibility, and lead inquiries. Custom web development or web applications make sense when you need custom workflows, user roles, or tailored integrations.',
  },
  {
    question: 'Can the website be planned alongside SEO and digital marketing?',
    answer:
      'Yes. Planning website structure, service pages, and content alongside SEO helps ensure pages match real search queries and AI-assisted discovery from the start.',
  },
  {
    question: 'Which technologies are used for website development?',
    answer:
      'Technology choices depend on project requirements, team workflows, and long-term maintenance needs—commonly including React, Next.js, PHP, Laravel, WordPress, Node.js, and MySQL.',
  },
  {
    question: 'How do we get started on a website project?',
    answer:
      'Share your current website (if any), your business goals, key pages or features needed, and your preferred timeline through the contact page to scope the right approach.',
  },
];

export default function WebsiteDevelopmentPage() {
  usePageMeta(
    'Website Development Services for Businesses | Suraj Negi',
    'Business website development focused on clear structure, mobile responsiveness, search visibility, and lead inquiries across India and global markets.',
    '/services/development/website-development'
  );

  return (
    <>
      <PageHero
        eyebrow="Web Development"
        title="Website Development"
        subtitle="Business and corporate websites planned to communicate your services clearly, build credibility, and turn visitors into qualified inquiries."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Your Website <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development/custom-website-development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          Custom Website Development
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          All Services
        </Link>
      </PageHero>

      {/* AIO + SEO Direct Answer & Overview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
                Overview
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                What Makes an Effective Business Website?
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                An effective business website clearly explains what you offer, who it helps, and what a visitor
                should do next—while remaining fast, mobile-friendly, and easy for both people and search engines to
                parse. Rather than starting with decorative templates alone, development starts with your business
                goals, buyer questions, and conversion path.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Whether you are launching your first company site or replacing an outdated website that no longer
                reflects your positioning, structured planning keeps scope clear and avoids unnecessary complexity.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Typical Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What You Get in a Build</h3>
              <ul className="mt-5 space-y-3">
                {includedScope.map((item) => (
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

      {/* Core Capabilities Grid */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              Key Focus Areas
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built for Clarity, Usability, and Search Visibility
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Every section and page template is planned to support visitors researching your business—whether they
              arrive through organic search, referrals, or AI-assisted answers.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {websiteCapabilities.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition hover:border-slate-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-brand-700">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2.5 text-base leading-7 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Stack */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
              Workflow
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How a Website Development Project Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {buildProcess.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-brand-700">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900">Technologies Selected Per Project Need</h3>
              <Link
                to="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                All Technologies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Tools are chosen based on content management needs, interactivity, scalability, and maintenance:
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {techOptions.map((tech) => (
                <Link
                  key={tech.name}
                  to={tech.to}
                  className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-800 transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
                >
                  {tech.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Left-Aligned FAQ */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Website Development Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={websiteFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Start Your Build
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Planning a Business Website?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your goals, required pages, and timeline. We can map out a practical website plan tailored to
              your business.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Request a Website Scope
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                Back to Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}