import { Link } from 'react-router-dom';
import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  GitBranch,
  Lock,
  MessageCircle,
  Plug,
  Users,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const webAppCapabilities = [
  {
    icon: GitBranch,
    title: 'Workflow-Driven Application Logic',
    description:
      'Browser-based tools built around real operational steps—approvals, bookings, requests, tracking, and status updates—rather than static brochures.',
  },
  {
    icon: Users,
    title: 'Role-Based Access & User Permissions',
    description:
      'Structured accounts and permissions so admins, staff, partners, or customers each see and act only on what belongs to their role.',
  },
  {
    icon: Database,
    title: 'Structured Data Models & Reporting',
    description:
      'Clean relational database design so records stay consistent, searchable, and easy to filter or export as usage grows.',
  },
  {
    icon: Plug,
    title: 'API & Third-Party System Integrations',
    description:
      'Connect payment gateways, email/SMS notifications, CRMs, or existing internal tools with predictable data flows and error handling.',
  },
  {
    icon: Lock,
    title: 'Authentication & Input Validation Hygiene',
    description:
      'Secure sign-in sessions, server-side validation, and sensible access checks built into core workflows from the start.',
  },
  {
    icon: AppWindow,
    title: 'Responsive & Accessible Interfaces',
    description:
      'Clear loading, empty, confirmation, and error states so users complete tasks smoothly across desktop and mobile browsers.',
  },
];

const includedDeliverables = [
  'User journey mapping, role definitions, and functional scope documentation',
  'Responsive frontend interface with clear task flows and feedback states',
  'Backend business logic, REST/JSON APIs, and relational database schema',
  'Role-based authentication, form validation, and core security controls',
  'End-to-end workflow, edge-case, and cross-browser QA verification',
  'Production deployment support, environment setup, and handover documentation',
];

const webAppProcess = [
  {
    step: '01',
    title: 'Workflow Discovery',
    description: 'Identify user types, current bottlenecks, manual steps to replace, and core release goals.',
  },
  {
    step: '02',
    title: 'Data & Scope Architecture',
    description: 'Define database entities, permissions, integrations, and a focused Release 1 scope.',
  },
  {
    step: '03',
    title: 'Iterative Build',
    description: 'Develop frontend screens, backend APIs, and core workflows in testable milestones.',
  },
  {
    step: '04',
    title: 'Role & Edge-Case QA',
    description: 'Test permissions, validations, failure states, and real task scenarios across devices.',
  },
  {
    step: '05',
    title: 'Deployment & Iteration',
    description: 'Launch cleanly with backups and monitoring, then plan phase-two improvements from real usage.',
  },
];

const techOptions = [
  { name: 'React', to: '/technologies/react' },
  { name: 'Next.js', to: '/technologies/nextjs' },
  { name: 'Node.js', to: '/technologies/nodejs' },
  { name: 'PHP', to: '/technologies/php' },
  { name: 'Laravel', to: '/technologies/laravel' },
  { name: 'MySQL', to: '/technologies/mysql' },
  { name: 'WordPress', to: '/technologies/wordpress' },
];

const webAppFaqs = [
  {
    question: 'What is the difference between a standard website and a web application?',
    answer:
      'A standard website mainly presents information and captures inquiries, whereas a web application lets users log in, submit or manage records, follow multi-step workflows, and interact with live data directly in the browser.',
  },
  {
    question: 'What types of web applications can be built?',
    answer:
      'Common examples include internal workflow and approval tools, booking or scheduling systems, client service platforms, inventory or order trackers, and custom SaaS MVPs tailored to specific business rules.',
  },
  {
    question: 'Can we start with a focused MVP or Release 1 first?',
    answer:
      'Yes. Scoping a focused first release around your highest-priority user workflow gets a working product into real hands faster and lets future features be guided by actual usage.',
  },
  {
    question: 'Which technologies are used for web application development?',
    answer:
      'The stack is chosen around data structure, interactivity, and long-term maintenance—commonly using React or Next.js on the frontend with Node.js, PHP, Laravel, and MySQL on the backend.',
  },
  {
    question: 'What should I share before starting a web application discussion?',
    answer:
      'Share the problem you want to solve, who the main user roles are, the key actions each user needs to perform, any existing tools or spreadsheets involved, and your target timeline.',
  },
];

export default function WebApplicationDevelopmentPage() {
  usePageMeta(
    'Web Application Development Services | Suraj Negi',
    'Custom web application development built around business workflows, user roles, clean databases, and reliable browser interfaces.',
    '/services/development/web-application-development'
  );

  return (
    <>
      <PageHero
        eyebrow="Web Development"
        title="Web Application Development"
        subtitle="Browser-based tools and platforms engineered around your business workflows, user roles, and operational requirements."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Your Web App <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development/ecommerce-website-development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          E-commerce Development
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
                When Does a Business Need a Custom Web Application?
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                A custom web application makes sense when spreadsheets, manual email handoffs, or generic off-the-shelf
                tools start slowing down daily operations. Instead of forcing your team or customers into rigid workarounds,
                a browser-based application organizes user roles, data rules, and step-by-step tasks into one dependable system.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Development begins by mapping real user journeys and defining a clear first release—so the interface stays
                intuitive and the underlying data model remains clean as your usage scales.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What a Web App Build Covers</h3>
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
              Architecture & UX
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built Around Real Workflows, Clear Permissions, and Reliable Data
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Every screen, permission rule, and API flow is planned so users can complete tasks without confusion
              and administrators keep full visibility.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {webAppCapabilities.map((item) => (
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
              How a Web Application Project Moves From Scope to Launch
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {webAppProcess.map((item) => (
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
              <h3 className="text-lg font-bold text-slate-900">Frontend, Backend & Database Stack</h3>
              <Link
                to="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                All Technologies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Selected based on workflow complexity, integrations, and long-term maintainability:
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
              Web Application Development Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={webAppFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Plan Your Application
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Have a Custom Web Tool or Platform in Mind?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your workflow, user roles, and core goals—we can scope a practical Release 1 plan tailored to
              your operations.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Web App Scope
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