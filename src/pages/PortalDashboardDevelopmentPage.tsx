import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  Filter,
  Lock,
  MessageCircle,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const portalCapabilities = [
  {
    icon: BarChart3,
    title: 'Clear KPI & Reporting Dashboards',
    description:
      'Summarize metrics, statuses, trends, and daily priorities in structured views so decision-makers see what matters without digging through raw sheets.',
  },
  {
    icon: Users,
    title: 'Client, Partner & Internal Portals',
    description:
      'Dedicated self-service portals where clients, vendors, or internal teams log in to view updates, submit requests, download documents, and track progress.',
  },
  {
    icon: Filter,
    title: 'Searchable Tables, Filters & Exports',
    description:
      'Fast filtering by date, status, category, or owner along with clean CSV/report exports for operational reviews.',
  },
  {
    icon: Lock,
    title: 'Granular Role & Visibility Controls',
    description:
      'Permission boundaries ensuring each user group sees only the metrics, records, and actions relevant to their responsibility.',
  },
  {
    icon: Database,
    title: 'Unified Data & Status Synchronization',
    description:
      'Bring scattered records, form submissions, and workflow statuses into one consistent interface with clear audit trails.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Actionable Workflows Inside the Interface',
    description:
      'Move beyond read-only charts—let authorized users approve items, update statuses, assign tasks, or respond directly from the dashboard.',
  },
];

const includedDeliverables = [
  'Information architecture for dashboard views, user roles, and navigation hierarchy',
  'Responsive portal and dashboard UI designed for clarity on desktop and tablet/mobile',
  'Role-based login, permission rules, and protected data views',
  'Structured tables, status badges, filters, summaries, and export workflows',
  'Backend APIs and database integration tailored to your operational data',
  'End-to-end permission, data accuracy, and usability testing before handover',
];

const portalProcess = [
  {
    step: '01',
    title: 'Metrics & Role Discovery',
    description: 'Identify who uses the portal or dashboard, what decisions they make, and what data they need.',
  },
  {
    step: '02',
    title: 'View & Data Architecture',
    description: 'Structure screens, filters, permissions, and data sources into a clean, uncluttered layout.',
  },
  {
    step: '03',
    title: 'Portal & Dashboard Build',
    description: 'Develop responsive views, interactive tables, summaries, and role-based backend endpoints.',
  },
  {
    step: '04',
    title: 'Data & Permission QA',
    description: 'Verify calculations, filters, access boundaries, and empty/loading states across user roles.',
  },
  {
    step: '05',
    title: 'Launch & Team Onboarding',
    description: 'Deploy cleanly and walk your team or clients through daily portal and reporting workflows.',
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

const portalFaqs = [
  {
    question: 'What is the difference between a portal and a dashboard?',
    answer:
      'A portal is a role-based gateway where clients, partners, or staff log in to access documents, submit requests, and track statuses, while a dashboard organizes metrics, records, and operational summaries into visual views for faster decisions. Many platforms combine both.',
  },
  {
    question: 'What kinds of portals and dashboards can you build?',
    answer:
      'Examples include client service portals, internal operations and task trackers, sales or lead reporting dashboards, vendor or partner portals, and custom admin panels built around your business data.',
  },
  {
    question: 'Can different user roles see different data and actions?',
    answer:
      'Yes. Role-based permissions control which pages, metrics, records, and edit or approval actions are visible to admins, managers, staff, or external clients.',
  },
  {
    question: 'Can a portal or dashboard connect to our existing website or database?',
    answer:
      'Yes. Depending on your setup, the portal can connect to an existing MySQL database, website inquiry forms, or structured APIs so data stays synchronized without manual re-entry.',
  },
  {
    question: 'How do we scope a portal or dashboard project?',
    answer:
      'Share the user roles involved, the main records or metrics you want to display or manage, any existing spreadsheets or systems used today, and your target timeline.',
  },
];

export default function PortalDashboardDevelopmentPage() {
  usePageMeta(
    'Portal & Dashboard Development Services | Suraj Negi',
    'Structured client portals and operational dashboards that organize data, user permissions, and workflows into clear browser interfaces.',
    '/services/development/portal-dashboard-development'
  );

  return (
    <>
      <PageHero
        eyebrow="Web Development"
        title="Portal & Dashboard Development"
        subtitle="Structured portals and dashboards that organize information, workflows, and operational data into clear, role-based interfaces."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Your Portal or Dashboard <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development/web-application-development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Web Application Development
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
                Turn Scattered Data and Status Updates Into Clear Interfaces
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                When business data lives across disconnected spreadsheets, email threads, and manual reports, both
                internal teams and clients lose time searching for simple status answers. Portal and dashboard
                development brings records, metrics, documents, and everyday actions into one structured workspace.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Each view is designed around clarity—highlighting key statuses first, keeping tables searchable and
                filterable, and enforcing clean role permissions so every user sees exactly what they need.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What a Portal or Dashboard Includes</h3>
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
              Key Capabilities
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Structured Views, Role Access, and Actionable Workflows
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Designed so teams and clients can inspect statuses, filter records, and complete routine actions
              without visual clutter.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portalCapabilities.map((item) => (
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
              How Portal & Dashboard Development Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {portalProcess.map((item) => (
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
              <h3 className="text-lg font-bold text-slate-900">Technologies Used for Portals & Dashboards</h3>
              <Link
                to="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                All Technologies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Selected around data volume, real-time filtering needs, role rules, and existing system integrations:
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
              Portal & Dashboard Development Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={portalFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Organize Your Workflows
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Need a Client Portal or Internal Operations Dashboard?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share what data you want to organize, who needs access, and the key actions inside the system—we can
              plan a clean, practical interface.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Portal Scope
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