import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Expertise from '@/components/Expertise';
import About from '@/components/About';
import LatestVisualPosts from '@/components/LatestVisualPosts';
import Portfolio from '@/components/Portfolio';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import { usePageMeta } from '@/lib/usePageMeta';

const LINKEDIN_URL = 'https://www.linkedin.com/in/suraj-negi-digital-marketer/';

const homeIndustryCards = [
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

export default function HomePage() {
  usePageMeta(
    'Web Developer & Digital Marketing Strategist | Suraj Negi',
    'Web development, SEO, performance marketing, and lead generation solutions for growing businesses by Suraj Negi.',
    '/'
  );

  return (
    <>
      <Hero />
      <Services />

      {/* Industries We Serve */}
      <section className="border-t border-slate-200/80 bg-slate-50/90 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
                Industries We Serve
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Tailored Web & Growth Solutions by Industry
              </h2>
              <p className="mt-2.5 text-base leading-7 text-slate-600">
                Every sector has different buyer journeys, workflows, and search intent—explore how websites, web apps,
                and digital marketing align with each industry.
              </p>
            </div>

            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
            >
              All Industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {homeIndustryCards.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition hover:border-brand-300 hover:shadow-md"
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

                  <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-brand-700">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Explore {item.shortLabel}{' '}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Expertise />
      <About />

      {/* LinkedIn Profile Hub & Social Proof Strip */}
      <section className="border-y border-[#CFE4FA] bg-[#F4F8FD] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#DCE8F8] bg-white p-6 shadow-2xs sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EBF4FD] px-3 py-1 text-xs font-bold text-[#0A66C2]">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-xs bg-[#0A66C2] text-[10px] font-bold text-white">
                  in
                </span>
                <span>LinkedIn Profile & Insights Hub</span>
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Connect & Follow Practical Web, SEO & GEO Notes on LinkedIn
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                Explore my experience timeline, featured breakdowns on search & web architecture, or connect with me
                directly on LinkedIn before starting a project.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/linkedin-suraj-negi"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A66C2] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004182]"
              >
                <span>Open LinkedIn Hub</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2]/40 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A66C2] transition hover:border-[#0A66C2] hover:bg-[#EBF4FD]"
              >
                <span>Connect on LinkedIn</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <LatestVisualPosts />
      <Portfolio />
      <Process />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact showLeftInfo />
    </>
  );
}