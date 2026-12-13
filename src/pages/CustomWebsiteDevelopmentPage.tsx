import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const customCapabilities = [
  {
    icon: Code2,
    title: 'Tailored Layouts & Component Structure',
    description:
      'Page sections, user journeys, and UI components built around your exact business model rather than squeezed into a generic theme.',
  },
  {
    icon: Layers,
    title: 'Custom Features & Workflows',
    description:
      'Forms, calculators, dynamic service pages, role-based views, or custom modules designed for how your business actually operates.',
  },
  {
    icon: SearchCheck,
    title: 'SEO & AIO-Ready Architecture',
    description:
      'Clean URLs, semantic headings, structured sections, and fast page rendering that search engines and AI answers can parse clearly.',
  },
  {
    icon: Database,
    title: 'API & Tool Integrations',
    description:
      'Connect inquiry flows, CRM tools, databases, or third-party services smoothly without heavy template workarounds.',
  },
  {
    icon: ShieldCheck,
    title: 'Lean Code & Maintainability',
    description:
      'Purpose-built code without unused theme bloat, making future updates, scaling, and bug fixes cleaner over time.',
  },
  {
    icon: CheckCircle2,
    title: 'Full Code Ownership & Handover',
    description:
      'Clear project structure, deployment readiness, and transparent scope from initial planning to launch.',
  },
];

const includedDeliverables = [
  'Custom page architecture and conversion-focused section flow',
  'Responsive frontend built for desktop, tablet, and mobile devices',
  'Tailored functionality, interactive sections, or backend/API logic as scoped',
  'SEO-friendly heading hierarchy, clean routing, and page metadata setup',
  'Cross-browser, responsiveness, and form/flow testing before launch',
  'Smooth deployment support and clear documentation for next steps',
];

const customProcess = [
  {
    step: '01',
    title: 'Discovery & Requirements',
    description: 'Define business goals, target users, required features, and where a custom build adds real value.',
  },
  {
    step: '02',
    title: 'Architecture & Scope',
    description: 'Plan site structure, user flows, tech stack, and clear deliverables before implementation starts.',
  },
  {
    step: '03',
    title: 'Custom Build',
    description: 'Develop clean, responsive components, pages, and integrations tailored to your specifications.',
  },
  {
    step: '04',
    title: 'Testing & Review',
    description: 'Verify usability, mobile layout, speed, and functionality across devices and scenarios.',
  },
  {
    step: '05',
    title: 'Launch & Support',
    description: 'Go live cleanly and plan ongoing enhancements, content updates, or SEO support as needed.',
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

const customFaqs = [
  {
    question: 'What is custom website development?',
    answer:
      'Custom website development means designing and coding a website around your specific brand, audience, and functional requirements instead of adapting a pre-made template.',
  },
  {
    question: 'When should a business choose a custom website over a template?',
    answer:
      'A custom build makes sense when you need unique page flows, custom features or integrations, cleaner code control, or a distinct brand presence that standard templates limit.',
  },
  {
    question: 'Is a custom website good for SEO and AI search visibility?',
    answer:
      'Yes. Custom development gives full control over clean URLs, semantic headings, page performance, and structured content—all of which support search indexing and AI answer extraction.',
  },
  {
    question: 'Can you integrate custom features or existing business tools?',
    answer:
      'Yes. Depending on project scope, custom websites can include tailored inquiry or booking flows, custom sections, databases, or third-party API integrations.',
  },
  {
    question: 'How do we start a custom website project?',
    answer:
      'Share what your business does, what limitations you face currently, key features or pages you need, and your target timeline via the contact page.',
  },
];

export default function CustomWebsiteDevelopmentPage() {
  usePageMeta(
    'Custom Website Development Services | Suraj Negi',
    'Custom website development with tailored layouts, clean code, SEO-friendly structure, and custom features for growing businesses.',
    '/services/development/custom-website-development'
  );

  return (
    <>
      <PageHero
        eyebrow="Web Development"
        title="Custom Website Development"
        subtitle="Custom-built websites tailored to your brand, workflows, and growth goals when standard templates or off-the-shelf layouts are not enough."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Custom Requirements <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/compare/custom-web-vs-wordpress"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          Custom Web vs. WordPress <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development/website-development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Website Development
        </Link>
      </PageHero>

      {/* AIO + SEO Direct Answer & Scope */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
                Overview
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                When Does Custom Website Development Make Sense?
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Custom website development is the right choice when your business needs layouts, user journeys, or
                features built specifically around your operations rather than forcing your content into a generic
                theme. It gives you cleaner control over structure, performance, and how visitors move toward an
                inquiry.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                At the same time, every feature is scoped against practical business value—so you get a site that
                scales smoothly without unnecessary overhead.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What a Custom Build Covers</h3>
              <ul className="mt-5 space-y-3">
                {includedDeliverables.map((item) => (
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

      {/* Core Capabilities */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              Advantages
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Tailored Structure, Flexibility, and Search Readiness
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Built with clean markup, intentional user flows, and clear content hierarchy so visitors and search
              systems can understand your offerings quickly.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {customCapabilities.map((item) => (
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

      {/* Process & Tech Stack */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
              Process
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How Custom Website Development Works
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {customProcess.map((item) => (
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
              <h3 className="text-lg font-bold text-slate-900">Technologies Used Based on Project Scope</h3>
              <Link
                to="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                All Technologies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-2 text-base leading-7 text-slate-600">
              The stack is selected around your required features, performance goals, and maintenance plan:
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

      {/* Left-Aligned FAQ Header for Consistent Flow */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Custom Website Development Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={customFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Scope Your Build
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Need a Website Built Around Custom Requirements?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share what you want to build, which features or pages matter most, and your timeline—we can discuss a
              practical custom approach.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Custom Build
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