import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Sparkles, ShieldCheck, Clock, MessageSquare } from 'lucide-react';

type PackageCategory = 'development' | 'seo-growth' | 'ai-automation';

interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  price: string;
  billing: string;
  delivery: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
  ctaQuery: string;
}

const CATEGORIES: Array<{ id: PackageCategory; label: string; subtitle: string }> = [
  {
    id: 'development',
    label: 'Web & App Development',
    subtitle: 'One-time milestone-based builds with full code, domain, and analytics ownership.',
  },
  {
    id: 'seo-growth',
    label: 'SEO, Local SEO & GEO',
    subtitle: 'Transparent monthly retainers focused on search visibility, AI citations, and leads.',
  },
  {
    id: 'ai-automation',
    label: 'AI & Workflow Automation',
    subtitle: 'Practical AI setups that save team hours and improve how visitors convert.',
  },
];

const PACKAGES: Record<PackageCategory, PackageTier[]> = {
  development: [
    {
      id: 'dev-starter',
      name: 'Starter Website',
      tagline: 'Best for freelancers, clinics, and local businesses launching online.',
      price: '₹14,999',
      billing: 'One-time starting price',
      delivery: '7–14 days delivery',
      features: [
        'Up to 5 responsive, mobile-first pages',
        'Clean modern UI tailored to your brand',
        'WhatsApp & lead inquiry form integration',
        'Basic On-Page SEO (titles, meta, alt tags)',
        'SSL, speed check & Google Search Console setup',
      ],
      ctaLabel: 'Select Starter Plan',
      ctaQuery: 'Starter Website (₹14,999)',
    },
    {
      id: 'dev-growth',
      name: 'Growth Business Site',
      tagline: 'Ideal for growing brands needing strong SEO, CMS editing, or custom React UI.',
      price: '₹29,999',
      billing: 'One-time starting price',
      delivery: '2–4 weeks delivery',
      popular: true,
      features: [
        'Up to 12 custom-designed pages + Blog setup',
        'Choice of Custom React/Next.js or clean WordPress',
        'Technical SEO, XML Sitemap & JSON-LD Schema',
        'Core Web Vitals & mobile performance optimization',
        'GA4, GTM & conversion event tracking',
        '15 days post-launch handover support',
      ],
      ctaLabel: 'Select Growth Plan',
      ctaQuery: 'Growth Business Site (₹29,999)',
    },
    {
      id: 'dev-pro',
      name: 'E-Commerce / Web App',
      tagline: 'For online stores, booking platforms, client portals, and custom workflows.',
      price: '₹54,999+',
      billing: 'Scoped by features',
      delivery: '4–8+ weeks delivery',
      features: [
        'Full e-commerce store or custom web application',
        'Payment gateway integration (UPI / Razorpay / Stripe)',
        'Admin dashboard, user roles & database architecture',
        'API & third-party CRM / webhook integrations',
        'SEO-ready dynamic metadata & security hardening',
        '30 days priority post-launch support',
      ],
      ctaLabel: 'Discuss Custom Scope',
      ctaQuery: 'E-Commerce / Web App (₹54,999+)',
    },
  ],
  'seo-growth': [
    {
      id: 'seo-local',
      name: 'Local SEO Visibility',
      tagline: 'For clinics, studios, and service providers targeting nearby customers.',
      price: '₹9,999',
      billing: 'Per month (no lock-in)',
      delivery: 'Weekly tracking & updates',
      features: [
        'Google Business Profile full optimization',
        'Local keyword & service-area mapping',
        'NAP consistency & key local citations',
        'Monthly Google Maps & call/click report',
        'On-page tweaks for core service pages',
      ],
      ctaLabel: 'Start Local SEO',
      ctaQuery: 'Local SEO Visibility (₹9,999/mo)',
    },
    {
      id: 'seo-growth',
      name: 'Growth SEO + GEO/AEO',
      tagline: 'Built to rank on Google and get cited accurately inside AI search tools.',
      price: '₹19,999',
      billing: 'Per month',
      delivery: 'Bi-weekly progress check-ins',
      popular: true,
      features: [
        'Complete Technical SEO audit & crawl fixes',
        '4 search-intent optimized blog or service pages',
        'GEO/AEO structuring (clear answers, FAQs, schema)',
        'Internal linking & topical authority planning',
        'GA4 + Search Console monthly lead & traffic report',
      ],
      ctaLabel: 'Start Growth SEO',
      ctaQuery: 'Growth SEO + GEO/AEO (₹19,999/mo)',
    },
    {
      id: 'seo-authority',
      name: 'Authority & Lead Engine',
      tagline: 'For competitive niches wanting consistent organic and paid lead flow.',
      price: '₹34,999',
      billing: 'Per month',
      delivery: 'Dedicated sprint cadence',
      features: [
        'Everything in Growth SEO + GEO/AEO',
        '8 content assets / landing page optimizations',
        'Conversion Rate Optimization (CRO) on key pages',
        'Google / Meta Ads campaign & funnel alignment',
        'Priority WhatsApp & strategy call support',
      ],
      ctaLabel: 'Scale With Authority',
      ctaQuery: 'Authority & Lead Engine (₹34,999/mo)',
    },
  ],
  'ai-automation': [
    {
      id: 'ai-audit',
      name: 'AI & GEO Readiness Audit',
      tagline: 'A practical roadmap before investing in full automation or AI features.',
      price: '₹12,999',
      billing: 'One-time deliverable',
      delivery: '5–7 days turnaround',
      features: [
        'Website AI search & GEO citation readiness audit',
        'Workflow bottleneck & repetitive task review',
        'Recommended tool stack & human-approval checkpoints',
        'Step-by-step 90-day implementation roadmap',
        '1-on-1 walkthrough call (45 mins)',
      ],
      ctaLabel: 'Book AI Audit',
      ctaQuery: 'AI & GEO Readiness Audit (₹12,999)',
    },
    {
      id: 'ai-workflow',
      name: 'Lead & Workflow Automation',
      tagline: 'Stop losing leads—automate triage, follow-ups, and team updates.',
      price: '₹24,999',
      billing: 'One-time setup',
      delivery: '1–2 weeks delivery',
      popular: true,
      features: [
        'Automated lead qualification & smart routing',
        'WhatsApp, Email & Google Sheets / CRM sync',
        'Instant inquiry acknowledgment & brief formatting',
        'Human-in-the-loop approval flow before critical actions',
        'Testing, documentation & team handover',
      ],
      ctaLabel: 'Automate Workflows',
      ctaQuery: 'Lead & Workflow Automation (₹24,999)',
    },
    {
      id: 'ai-custom',
      name: 'Custom AI Integration',
      tagline: 'Embed smart search or approved-knowledge assistants directly in your app.',
      price: '₹44,999+',
      billing: 'Scoped by complexity',
      delivery: '3–6 weeks delivery',
      features: [
        'FAQ / Knowledge-base assistant grounded in your docs',
        'Custom AI feature inside React, Next.js or Node.js',
        'Prompt guardrails, rate limits & cost controls',
        'Analytics logging to review real user questions',
        'Post-launch tuning & support window',
      ],
      ctaLabel: 'Discuss AI Build',
      ctaQuery: 'Custom AI Integration (₹44,999+)',
    },
  ],
};

export default function Packages() {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('development');

  useEffect(() => {
    document.title = 'Packages & Pricing | Web Development, SEO, GEO & AI | Suraj Negi';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Transparent, value-driven packages for website development, custom web apps, SEO, Local SEO, GEO/AEO, and AI workflow automation by Suraj Negi.'
      );
    }

    const scriptId = 'packages-page-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const allOffers = Object.values(PACKAGES)
      .flat()
      .map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        description: pkg.tagline,
        priceCurrency: 'INR',
        price: pkg.price.replace(/[^\d]/g, ''),
        availability: 'https://schema.org/InStock',
      }));

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'Suraj Negi Digital Services & Packages',
      itemListElement: allOffers,
    });

    return () => {
      script?.remove();
    };
  }, []);

  const currentMeta = CATEGORIES.find((c) => c.id === activeCategory)!;
  const currentPackages = PACKAGES[activeCategory];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <header className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 text-xs font-medium tracking-wider uppercase rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Honest &amp; Transparent Pricing
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Simple Packages Built for Real Value
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            No bloated agency markups, no hidden fees. Clear starting prices so you know exactly what you get before we hop on a call.
          </p>
        </header>

        {/* Category Switcher */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-4">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition border ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
        <p className="text-center text-sm text-slate-400 mb-12">{currentMeta.subtitle}</p>

        {/* Package Cards */}
        <section className="grid gap-6 lg:grid-cols-3 items-stretch">
          {currentPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-8 border transition ${
                pkg.popular
                  ? 'bg-gradient-to-b from-indigo-950/60 to-slate-900 border-indigo-500/60 shadow-2xl shadow-indigo-950/40'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-600 text-white shadow">
                  Most Popular
                </span>
              )}

              <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-2">{pkg.name}</h2>
                <p className="text-sm text-slate-400 min-h-[40px]">{pkg.tagline}</p>
              </div>

              <div className="mb-6 pb-6 border-b border-slate-800/80">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {pkg.price}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5">{pkg.billing}</p>
                <p className="inline-flex items-center gap-1.5 text-xs text-indigo-300 mt-2">
                  <Clock className="w-3.5 h-3.5" />
                  {pkg.delivery}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/free-consultation?package=${encodeURIComponent(pkg.ctaQuery)}`}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition ${
                  pkg.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }`}
              >
                {pkg.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </section>

        {/* Trust Strip */}
        <section className="mt-14 grid gap-4 sm:grid-cols-3 text-sm">
          <div className="flex items-start gap-3 p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-white mb-1">100% Ownership</h3>
              <p className="text-slate-400">Domain, hosting, source code, GA4 &amp; Search Console stay in your name.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <Clock className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-white mb-1">Milestone Billing</h3>
              <p className="text-slate-400">Pay in clear stages as you review work on live staging links—no surprises.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <MessageSquare className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-white mb-1">Direct Communication</h3>
              <p className="text-slate-400">Work directly with Suraj on WhatsApp, Meet, and email—no middlemen.</p>
            </div>
          </div>
        </section>

        {/* Bottom Custom Scope Note */}
        <section className="mt-12 p-6 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Need a Custom Mix or Ongoing Retainer?
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-6">
            Domain, hosting, paid ad spend, and third-party API/plugin licenses are billed directly at actual cost. Share your exact goal and I will send a tailored, line-by-line quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/free-consultation"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition"
            >
              Get a Custom Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium border border-slate-700 transition"
            >
              Read Pricing FAQs
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}