import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, ArrowRight, MessageSquare } from 'lucide-react';

type FaqCategory =
  | 'All'
  | 'Services & Tech'
  | 'Process & Timeline'
  | 'Pricing & Support'
  | 'SEO, AEO & Growth';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  // Services & Tech
  {
    id: 'services-offered',
    category: 'Services & Tech',
    question: 'What exact services do you offer for businesses and startups?',
    answer:
      'I build fast business websites, custom React/Next.js web applications, WordPress sites, e-commerce stores, and client portals. On the growth side, I handle Technical SEO, Local SEO, Generative Engine Optimization (GEO/AEO), content structure, lead generation, and AI workflow automation.',
  },
  {
    id: 'custom-vs-wordpress',
    category: 'Services & Tech',
    question: 'Should I choose a custom React/Next.js website or WordPress?',
    answer:
      'Choose WordPress if your team wants to frequently edit blog posts, pages, and basic content without developer help. Choose a custom React, Next.js, or Laravel build if you need top-tier performance, custom user flows, dashboards, portals, or complex integrations without plugin bloat.',
  },
  {
    id: 'redesign-existing-site',
    category: 'Services & Tech',
    question: 'Can you redesign my existing website without losing my Google rankings?',
    answer:
      'Yes. During a redesign, I preserve high-performing URLs, set up proper 301 redirects for any changed routes, migrate meta titles/descriptions and structured data, and fix technical bottlenecks so your existing SEO equity stays intact or improves.',
  },
  {
    id: 'mobile-speed-seo-ready',
    category: 'Services & Tech',
    question: 'Will my website be mobile-friendly, fast, and SEO-ready from day one?',
    answer:
      'Every build is mobile-first, Core Web Vitals-focused, and structured with clean semantic HTML, canonical URLs, dynamic meta tags, Open Graph social previews, XML sitemaps, and JSON-LD schema markup.',
  },
  {
    id: 'ai-automation-help',
    category: 'Services & Tech',
    question: 'How can AI and workflow automation practically help my website or business?',
    answer:
      'Practical AI setups save time on repetitive tasks—like qualifying leads before they hit your WhatsApp or inbox, automating inquiry routing, building approved knowledge/FAQ assistants, and optimizing pages so AI search engines accurately cite your business.',
  },

  // Process & Timeline
  {
    id: 'project-timeline',
    category: 'Process & Timeline',
    question: 'How long does it typically take to build a website or web application?',
    answer:
      'A standard business website takes 2 to 4 weeks. WordPress or e-commerce builds usually take 3 to 5 weeks. Custom web applications, dashboards, or portals take 6 to 10+ weeks depending on features, integrations, and feedback speed.',
  },
  {
    id: 'how-we-start',
    category: 'Process & Timeline',
    question: 'How does the process start if I have an idea but no detailed brief yet?',
    answer:
      'You can start with the Free Consultation page to outline your basic goal, timeline, and budget in 2 minutes. From there, we align on scope, recommended tech stack, milestones, and deliverables before any development begins.',
  },
  {
    id: 'content-and-images',
    category: 'Process & Timeline',
    question: 'Do I need to provide all the text content and images before we begin?',
    answer:
      'If you already have brand assets and copy, great—we will refine them for clarity and SEO. If not, I can structure the page hierarchy, write conversion-focused draft copy, and guide you on the exact visuals needed so your project does not stall.',
  },
  {
    id: 'revisions-policy',
    category: 'Process & Timeline',
    question: 'How do revisions and feedback work during the project?',
    answer:
      'Work is delivered in clear milestones (wireframe/layout, development staging link, and final pre-launch QA). You get structured review rounds at each stage via a live preview link so changes happen early and cleanly.',
  },
  {
    id: 'remote-collaboration',
    category: 'Process & Timeline',
    question: 'Do you work with clients outside Delhi or internationally?',
    answer:
      'Yes. I work remotely with founders, clinics, agencies, and businesses across India and globally using WhatsApp, Google Meet, email, and shared staging links for clear async updates.',
  },

  // Pricing & Support
  {
    id: 'pricing-structure',
    category: 'Pricing & Support',
    question: 'How is pricing calculated—fixed project cost or monthly retainer?',
    answer:
      'Websites, redesigns, and web applications are typically scoped on a fixed milestone-based price so there are no surprise bills. Ongoing SEO, AEO/GEO, content optimization, and site maintenance work on transparent monthly retainers.',
  },
  {
    id: 'payment-terms',
    category: 'Pricing & Support',
    question: 'What are your payment terms and milestones?',
    answer:
      'Most projects follow a standard milestone split—typically an advance to kick off planning and design, a mid-project milestone on staging approval, and the final balance before production launch and handover.',
  },
  {
    id: 'ownership-and-access',
    category: 'Pricing & Support',
    question: 'Will I own 100% of my domain, hosting, source code, and data?',
    answer:
      'Yes. You retain full ownership of your domain, hosting account, analytics properties (GA4, Search Console), CMS, and project deliverables once the project is completed.',
  },
  {
    id: 'post-launch-support',
    category: 'Pricing & Support',
    question: 'Do you provide support and maintenance after the website goes live?',
    answer:
      'Yes. Every launch includes a short post-launch handover window for bug fixes and minor tweaks. For ongoing updates, security patches, speed checks, and new pages, you can opt into a monthly support plan.',
  },

  // SEO, AEO & Growth
  {
    id: 'seo-results-time',
    category: 'SEO, AEO & Growth',
    question: 'How long does it take to see real results from SEO and Local SEO?',
    answer:
      'Technical fixes and Google Business Profile improvements can show visibility gains within 4 to 8 weeks. Competitive organic rankings and consistent inbound leads typically build strongly over 3 to 6 months of structured execution.',
  },
  {
    id: 'geo-aeo-difference',
    category: 'SEO, AEO & Growth',
    question: 'What is the difference between traditional SEO and GEO / AI Search optimization?',
    answer:
      'Traditional SEO focuses on ranking your links on search result pages. GEO (Generative Engine Optimization) and AEO focus on structuring clear answers, entities, FAQs, and schema so AI tools and answer engines accurately understand and cite your business.',
  },
  {
    id: 'guarantee-rankings',
    category: 'SEO, AEO & Growth',
    question: 'Can you guarantee #1 rankings on Google?',
    answer:
      'No honest SEO specialist can guarantee #1 rankings because search algorithms and competitors constantly evolve. What I do guarantee is clean technical execution, search-intent structure, transparent tracking, and ethical white-hat work.',
  },
  {
    id: 'tracking-and-reporting',
    category: 'SEO, AEO & Growth',
    question: 'How will we measure if the website or marketing is actually working?',
    answer:
      'I configure Google Search Console, GA4, and Google Tag Manager to track real business metrics—organic clicks, keyword visibility, form submissions, WhatsApp clicks, and conversion paths—rather than vanity traffic numbers.',
  },
];

const CATEGORIES: FaqCategory[] = [
  'All',
  'Services & Tech',
  'Process & Timeline',
  'Pricing & Support',
  'SEO, AEO & Growth',
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  useEffect(() => {
    document.title = 'Frequently Asked Questions (FAQ) | Suraj Negi';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Honest answers to 18 common questions about web development, React/WordPress, SEO, AI/GEO optimization, pricing, timelines, and working with Suraj Negi.'
      );
    }

    const scriptId = 'faq-page-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });

    return () => {
      script?.remove();
    };
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <header className="text-center mb-12">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider uppercase rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            Clear Answers, Zero Fluff
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Genuine answers on timelines, pricing, tech stack, SEO/GEO, ownership, and how we work together.
          </p>
        </header>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. WordPress, pricing, SEO, timeline, AI)..."
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition border ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <p className="text-slate-300 mb-3">
                No exact match found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden transition hover:border-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-5"
                  >
                    <div>
                      <span className="block text-xs font-medium text-indigo-400 mb-1">
                        {item.category}
                      </span>
                      <h2 className="text-base sm:text-lg font-semibold text-white">
                        {item.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/60">
                      <p className="pt-4">{item.answer}</p>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>

        {/* Bottom CTA */}
        <section className="mt-16 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-indigo-950/70 to-slate-900 border border-indigo-500/20 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-500/15 text-indigo-400 mb-4">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Still have a specific question?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-6">
            Share your project goal, website URL, or challenge and get a practical answer directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/free-consultation"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition"
            >
              Start Free Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium border border-slate-700 transition"
            >
              Go to Contact Page
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}