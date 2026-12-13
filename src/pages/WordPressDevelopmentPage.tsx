import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileEdit,
  Gauge,
  LayoutTemplate,
  MessageCircle,
  Puzzle,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const wordpressCapabilities = [
  {
    icon: LayoutTemplate,
    title: 'Custom & Tailored Theme Setup',
    description:
      'Page layouts, sections, and visual components structured around your brand and content needs instead of heavy, cluttered themes.',
  },
  {
    icon: FileEdit,
    title: 'Easy Content & Page Editing',
    description:
      'Intuitive editing workflows so your team can publish pages, service updates, or blog articles without touching code.',
  },
  {
    icon: Puzzle,
    title: 'Plugin Selection & Custom Functionality',
    description:
      'Carefully chosen plugins and custom WordPress hooks/features tailored to forms, SEO, or specific business workflows.',
  },
  {
    icon: Gauge,
    title: 'Speed & Mobile Responsiveness',
    description:
      'Clean layout structure, responsive spacing, and practical performance hygiene so pages load reliably across devices.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Maintenance Hygiene',
    description:
      'Sensible configuration, clean plugin footprint, and clear update practices to keep the site stable over time.',
  },
  {
    icon: CheckCircle2,
    title: 'SEO & AIO-Friendly Content Structure',
    description:
      'Clear H1–H3 headings, clean permalinks, and well-organized sections that search engines and AI search tools can read easily.',
  },
];

const includedDeliverables = [
  'WordPress setup, theme configuration, and responsive page templates',
  'Core business, service, about, blog, and contact page layouts',
  'Essential plugins and custom functionality matched to project scope',
  'SEO-friendly URLs, heading structure, and metadata readiness',
  'Mobile, tablet, and desktop layout and form testing before launch',
  'Basic team walkthrough and guidance for managing content smoothly',
];

const wordpressProcess = [
  {
    step: '01',
    title: 'Discovery & Content Plan',
    description: 'Review your goals, target audience, required pages, and who will update content day to day.',
  },
  {
    step: '02',
    title: 'Theme & Feature Scope',
    description: 'Decide between custom theme work, lightweight setup, and required plugins before building.',
  },
  {
    step: '03',
    title: 'Build & Customization',
    description: 'Develop responsive templates, sections, and custom features aligned with your brand.',
  },
  {
    step: '04',
    title: 'QA & Speed Check',
    description: 'Test responsiveness, forms, navigation, and page structure across viewports.',
  },
  {
    step: '05',
    title: 'Launch & Handover',
    description: 'Publish cleanly and outline ongoing content, SEO, or maintenance options.',
  },
];

const techOptions = [
  { name: 'WordPress', to: '/technologies/wordpress' },
  { name: 'PHP', to: '/technologies/php' },
  { name: 'MySQL', to: '/technologies/mysql' },
  { name: 'React', to: '/technologies/react' },
  { name: 'Next.js', to: '/technologies/nextjs' },
  { name: 'Laravel', to: '/technologies/laravel' },
  { name: 'Node.js', to: '/technologies/nodejs' },
];

const wordpressFaqs = [
  {
    question: 'When is WordPress a good choice for a business website?',
    answer:
      'WordPress works well when your business needs a flexible content management system (CMS) to publish pages, service updates, or articles regularly while keeping design and inquiry flows clear.',
  },
  {
    question: 'Do you build custom WordPress layouts or only use off-the-shelf themes?',
    answer:
      'Work can be tailored to your requirements—ranging from clean theme customization and structured page layouts to custom functionality when standard options do not fit.',
  },
  {
    question: 'Can a WordPress website be set up for SEO and AI search visibility?',
    answer:
      'Yes. Clean permalink structure, logical heading hierarchy, clear service answers, fast loading, and proper metadata support both traditional search engines and AI-assisted answers.',
  },
  {
    question: 'Will my team be able to update content after launch?',
    answer:
      'Yes. Pages, sections, and posts are structured so your team can make routine text or content updates easily without relying on developers for every small edit.',
  },
  {
    question: 'How do we get started on a WordPress project?',
    answer:
      'Share what your business does, whether you are starting fresh or rebuilding an existing site, key features needed, and your timeline via the contact page.',
  },
];

export default function WordPressDevelopmentPage() {
  usePageMeta(
    'WordPress Development Services for Businesses | Suraj Negi',
    'WordPress website development and customization focused on manageable content, responsive design, and SEO clarity for growing businesses.',
    '/services/development/wordpress-development'
  );

  return (
    <>
      <PageHero
        eyebrow="Web Development"
        title="WordPress Development"
        subtitle="WordPress websites and customization for businesses that need a manageable content platform, flexible layouts, and practical functionality."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Your WordPress Site <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/compare/custom-web-vs-wordpress"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          Custom Web vs. WordPress <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development/custom-website-development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Custom Website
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
                When Does WordPress Fit Your Business Goals?
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                WordPress development is ideal when you want a dependable website paired with an easy-to-use content
                management system so your team can publish pages, case notes, or articles without friction. The key is
                keeping layouts structured, avoiding unnecessary plugin bloat, and focusing on clear visitor journeys.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Whether you are launching a new WordPress site or cleaning up an existing setup that feels slow or
                hard to manage, planning starts with your actual content and lead goals.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What a WordPress Build Includes</h3>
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
              Key Focus Areas
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Manageable Content Without Sacrificing Structure
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Planned so your team can update content easily while preserving clean layout hierarchy, mobile
              usability, and search discoverability.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {wordpressCapabilities.map((item) => (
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
              Workflow
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How a WordPress Project Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {wordpressProcess.map((item) => (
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
              <h3 className="text-lg font-bold text-slate-900">Core Stack & Supporting Technologies</h3>
              <Link
                to="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                All Technologies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Built around WordPress, PHP, and MySQL, alongside modern web technologies where projects require them:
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
              WordPress Development Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={wordpressFaqs} />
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
              Ready to Build or Improve a WordPress Website?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your content needs, key pages, and timeline—we can map out a clean, manageable WordPress
              setup for your business.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss WordPress Scope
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