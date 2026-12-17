import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  MapPin,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  Users,
  Globe,
  MessageSquare,
  Sparkles,
  FileText,
  Layers,
} from 'lucide-react';
import { profile } from '@/lib/data';

const LINKEDIN_URL = 'https://www.linkedin.com/in/suraj-negi-digital-marketer/';
const REAL_PROFILE_PHOTO = '/suraj-negi-linkedin.jpg';

const linkedinServices = [
  { label: 'Web Development', to: '/services/development/website-development' },
  { label: 'Search Engine Optimization (SEO)', to: '/services/digital-marketing/seo' },
  { label: 'AI Search & GEO Optimization', to: '/ai/search-aio-geo' },
  { label: 'Lead Generation', to: '/services/digital-marketing/lead-generation' },
  { label: 'Content Marketing', to: '/services/digital-marketing/content-marketing' },
  { label: 'Social Media Marketing', to: '/services/digital-marketing/social-media-marketing' },
  { label: 'WordPress Development', to: '/services/development/wordpress-development' },
  { label: 'Performance Marketing', to: '/services/digital-marketing/performance-marketing' },
];

const featuredTopics = [
  {
    tag: 'SEO & AI Search (GEO)',
    title: 'How Businesses Can Structure Pages for Both Google Search & AI Answers',
    summary:
      'Breaking down practical differences between traditional keyword rankings and Generative Engine Optimization (GEO)—clear entity signals, direct answers, and structured schema.',
    linkText: 'Read full comparison guide',
    to: '/compare/seo-vs-geo',
  },
  {
    tag: 'Web Architecture',
    title: 'Custom Website Development vs. WordPress: Picking the Right Stack',
    summary:
      'When a lightweight custom React/Next.js build outperforms template setups, and when a well-structured WordPress CMS makes more sense for fast content teams.',
    linkText: 'Explore the breakdown',
    to: '/compare/custom-web-vs-wordpress',
  },
  {
    tag: 'Growth & Execution',
    title: 'Inside Our Step-by-Step Digital Growth & Web Delivery Process',
    summary:
      'From initial goal discovery and technical audits to clean implementation and measurable reporting—how structured execution prevents wasted ad and dev spend.',
    linkText: 'See how we work',
    to: '/how-we-work',
  },
];

const experienceItems = [
  {
    role: 'Digital Marketing Executive',
    company: 'CloudActive Labs',
    type: 'Full-time',
    period: 'Present',
    location: 'New Delhi, India',
    highlights:
      'Driving organic search visibility, SEO strategy, WordPress & web optimization, and digital growth initiatives.',
  },
  {
    role: 'Digital Marketing Associate & Intern',
    company: 'Whisskers Marketing Private Limited',
    type: 'Full-time',
    period: '2023 – 2024',
    location: 'New Delhi, India',
    highlights:
      'Executed on-page/technical SEO, Google Ads campaigns, WordPress site updates, and lead generation workflows.',
  },
  {
    role: 'Independent Web & Digital Growth Consultant',
    company: 'Suraj Negi Digital',
    type: 'Consulting & Projects',
    period: 'Ongoing',
    location: 'India · Working with clients worldwide',
    highlights:
      'Helping businesses build fast, SEO/GEO-ready websites, custom web apps, and practical lead generation systems.',
  },
];

export default function LinkedInPage() {
  const [imgSrc, setImgSrc] = useState(REAL_PROFILE_PHOTO);

  return (
    <div className="min-h-screen bg-[#F4F2EE] pb-16 pt-24 text-[#191919]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top LinkedIn Notice Bar */}
        <div className="mb-5 flex flex-col justify-between gap-2.5 rounded-xl border border-[#E0DFDC] bg-white px-4 py-3 shadow-xs sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2.5 text-sm text-[#434343]">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0A66C2] text-xs font-bold text-white">
              in
            </span>
            <span className="truncate">
              Official LinkedIn Profile Hub — Connect directly on LinkedIn or explore services here.
            </span>
          </div>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#0A66C2] hover:underline sm:text-sm"
          >
            <span>Open LinkedIn Profile</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Main 2-Column LinkedIn Grid */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* LEFT / MAIN COLUMN */}
          <div className="min-w-0 space-y-4 lg:col-span-8">
            {/* 1. PROFILE HEADER CARD */}
            <section className="rounded-xl border border-[#E0DFDC] bg-white shadow-xs">
              {/* Cover Banner */}
              <div className="relative z-0 h-36 rounded-t-xl bg-gradient-to-r from-[#0A66C2] via-[#004182] to-[#1D2226] px-6 py-4 text-white sm:h-40">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-xs">
                      Web Development · SEO & GEO · Digital Growth
                    </span>
                    <span className="hidden truncate text-xs text-white/80 sm:inline">
                      linkedin.com/in/suraj-negi-digital-marketer
                    </span>
                  </div>

                  {/* Right-aligned Banner Tagline so Left Profile Photo Never Overlaps */}
                  <div className="flex justify-end">
                    <p className="max-w-sm text-right text-xs leading-relaxed text-white/95 sm:max-w-md sm:text-sm">
                      Building fast websites, search-first architectures, and practical AI & growth systems.
                    </p>
                  </div>
                </div>
              </div>

              {/* Avatar + Info */}
              <div className="px-6 pb-6">
                <div className="relative z-20 -mt-12 mb-4 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
                  <div className="h-[120px] w-[120px] shrink-0 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-md">
                    <img
                      src={imgSrc}
                      width={400}
                      height={400}
                      alt={`${profile.name} — LinkedIn Profile Photo`}
                      onError={() => {
                        if (imgSrc !== '/logo.png') {
                          setImgSrc('/logo.png');
                        }
                      }}
                      className={
                        imgSrc === '/logo.png'
                          ? 'h-full w-full object-contain p-3'
                          : 'h-full w-full object-cover object-[50%_15%]'
                      }
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:pb-1">
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0A66C2] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#004182]"
                    >
                      <span>Connect on LinkedIn</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2] bg-white px-5 py-2 text-sm font-semibold text-[#0A66C2] transition hover:bg-[#EBF4FD]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Direct Inquiry</span>
                    </Link>
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold text-[#191919]">{profile.name}</h1>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E0DFDC] bg-[#F8FAFC] px-2 py-0.5 text-xs font-medium text-[#434343]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0A66C2]" /> Verified Profile
                    </span>
                  </div>

                  <p className="mt-1.5 text-[15px] leading-snug text-[#191919]">
                    Digital Marketer & Web Developer | SEO, GEO (AI Search), Lead Generation & Practical Growth Systems
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#666666]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#666666]" />
                      New Delhi, Delhi, India
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0A66C2]">
                      <Users className="h-3.5 w-3.5 shrink-0" />
                      2,500+ followers · 500+ connections
                    </span>
                    <Link to="/contact" className="font-semibold text-[#0A66C2] hover:underline">
                      Contact info
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. ABOUT CARD */}
            <section className="rounded-xl border border-[#E0DFDC] bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#191919]">About</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#333333]">
                <p>
                  I’m a Digital Marketing & Web Development professional focused on helping businesses turn their websites into reliable search and lead-generation assets. With hands-on experience across SEO, paid campaigns, WordPress, and modern React/Next.js builds, I bridge technical execution with clear marketing outcomes.
                </p>
                <p>
                  Alongside my full-time digital marketing work, I collaborate with founders, clinics, service businesses, and growing brands on website development, technical SEO, AI search readiness (GEO), and structured conversion workflows—always focusing on practical clarity over buzzwords.
                </p>
              </div>
            </section>

            {/* 3. SERVICES PROVIDED CARD */}
            <section className="rounded-xl border border-[#E0DFDC] bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#191919]">Services</h2>
                <Link
                  to="/services"
                  className="text-xs font-semibold text-[#0A66C2] hover:underline"
                >
                  View all services →
                </Link>
              </div>
              <p className="mt-1 text-xs text-[#666666]">
                Click any service area below to inspect deliverables, process, and fit.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {linkedinServices.map((service) => (
                  <Link
                    key={service.to}
                    to={service.to}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D7DE] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#191919] transition hover:border-[#0A66C2] hover:bg-[#EBF4FD] hover:text-[#0A66C2]"
                  >
                    <span>{service.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

            {/* 4. FEATURED & INSIGHTS CARD */}
            <section className="rounded-xl border border-[#E0DFDC] bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#191919]">Featured Insights & Guides</h2>
                  <p className="mt-0.5 text-xs text-[#666666]">
                    Core topics I share on LinkedIn and break down in detail across this site.
                  </p>
                </div>
                <a
                  href={`${LINKEDIN_URL}recent-activity/all/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#0A66C2] px-3.5 py-1 text-xs font-semibold text-[#0A66C2] transition hover:bg-[#EBF4FD]"
                >
                  <span>View LinkedIn Activity</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {featuredTopics.map((item) => (
                  <div
                    key={item.to}
                    className="flex min-w-0 flex-col justify-between rounded-lg border border-[#E0DFDC] bg-[#FAFAFA] p-4 transition hover:border-[#0A66C2]/50 hover:bg-white"
                  >
                    <div>
                      <span className="inline-block rounded bg-[#EBF4FD] px-2 py-0.5 text-[11px] font-semibold text-[#0A66C2]">
                        {item.tag}
                      </span>
                      <h3 className="mt-2.5 text-sm font-bold leading-snug text-[#191919]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#555555]">
                        {item.summary}
                      </p>
                    </div>
                    <Link
                      to={item.to}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0A66C2] hover:underline"
                    >
                      <span>{item.linkText}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. EXPERIENCE CARD */}
            <section className="rounded-xl border border-[#E0DFDC] bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#191919]">Experience</h2>
              <div className="mt-4 divide-y divide-[#EBEBEB]">
                {experienceItems.map((exp) => (
                  <div key={`${exp.role}-${exp.company}`} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E0DFDC] bg-[#F4F2EE] text-[#0A66C2]">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#191919]">{exp.role}</h3>
                        <p className="text-xs font-medium text-[#333333]">
                          {exp.company} · {exp.type}
                        </p>
                        <p className="mt-0.5 text-xs text-[#666666]">
                          {exp.period} · {exp.location}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#434343]">
                          {exp.highlights}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. EDUCATION CARD */}
            <section className="rounded-xl border border-[#E0DFDC] bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#191919]">Education</h2>
              <div className="mt-4 flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E0DFDC] bg-[#F4F2EE] text-[#0A66C2]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#191919]">
                    Bharathiar University, Coimbatore
                  </h3>
                  <p className="text-xs text-[#333333]">Bachelor of Science (B.Sc.)</p>
                  <p className="mt-0.5 text-xs text-[#666666]">2017 – 2020</p>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            {/* Public Profile URL Card */}
            <div className="rounded-xl border border-[#E0DFDC] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#191919]">Public profile & URL</h3>
                <Globe className="h-4 w-4 text-[#666666]" />
              </div>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block break-all text-xs text-[#0A66C2] hover:underline"
              >
                {LINKEDIN_URL}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#0A66C2] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#004182]"
              >
                <span>Follow / Connect on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Decision Aids & Comparisons Card */}
            <div className="rounded-xl border border-[#E0DFDC] bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#0A66C2]" />
                <h3 className="text-sm font-bold text-[#191919]">Helpful Decision Guides</h3>
              </div>
              <p className="mt-1 text-xs text-[#666666]">
                Compare options before starting a project:
              </p>
              <ul className="mt-3 space-y-2.5 text-xs">
                <li>
                  <Link
                    to="/compare/seo-vs-geo"
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#EBEBEB] p-2.5 font-semibold text-[#191919] transition hover:border-[#0A66C2] hover:text-[#0A66C2]"
                  >
                    <span>SEO vs. GEO (AI Search)</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/compare/custom-web-vs-wordpress"
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#EBEBEB] p-2.5 font-semibold text-[#191919] transition hover:border-[#0A66C2] hover:text-[#0A66C2]"
                  >
                    <span>Custom Web vs. WordPress</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-we-work"
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#EBEBEB] p-2.5 font-semibold text-[#191919] transition hover:border-[#0A66C2] hover:text-[#0A66C2]"
                  >
                    <span>Step-by-Step Work Process</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Latest Blog Articles Card */}
            <div className="rounded-xl border border-[#E0DFDC] bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#0A66C2]" />
                <h3 className="text-sm font-bold text-[#191919]">Recent Articles</h3>
              </div>
              <ul className="mt-3 space-y-2.5 text-xs">
                <li>
                  <Link
                    to="/blog/wordpress-vs-custom-website-development"
                    className="block font-medium text-[#333333] hover:text-[#0A66C2] hover:underline"
                  >
                    WordPress vs. Custom Website Development →
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/seo-vs-google-ads-which-is-better-for-small-business"
                    className="block font-medium text-[#333333] hover:text-[#0A66C2] hover:underline"
                  >
                    SEO vs. Google Ads for Small Business →
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog/how-much-does-a-website-cost-in-india-in-2026"
                    className="block font-medium text-[#333333] hover:text-[#0A66C2] hover:underline"
                  >
                    How Much Does a Website Cost in India in 2026? →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct Project CTA Card */}
            <div className="rounded-xl border border-[#CFE4FA] bg-[#EBF4FD] p-5">
              <div className="flex items-center gap-2 text-[#0A66C2]">
                <Sparkles className="h-4 w-4" />
                <h3 className="text-sm font-bold">Need Help With a Project?</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#333333]">
                Whether you want to connect on LinkedIn first or discuss a website, SEO, or AI workflow project directly, feel free to reach out.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#191919] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#333333]"
              >
                Start a Conversation
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}