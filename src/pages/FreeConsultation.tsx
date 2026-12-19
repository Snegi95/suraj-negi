import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Code2,
  TrendingUp,
  Cpu,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  Loader2,
  Copy,
  Check,
  HelpCircle,
} from 'lucide-react';
import { profile } from '@/lib/data';

type FocusArea = 'development' | 'seo-growth' | 'ai-systems';
type FaqCategory = 'all' | 'process' | 'scope' | 'whatsapp';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  q: string;
  a: string;
  tip?: string;
}

const PAGE_TITLE = `Free Consultation | ${profile.name}`;
const PAGE_DESCRIPTION =
  'Book a free web development, SEO, AEO, or AI consultation with Suraj Negi. Build your scope, check timelines, and send a structured brief on WhatsApp.';

const focusOptions: Array<{
  id: FocusArea;
  title: string;
  subtitle: string;
  deliverable: string;
  icon: typeof Code2;
}> = [
  {
    id: 'development',
    title: 'Website, App or Portal',
    subtitle: 'React, Next.js, WordPress, E-commerce',
    deliverable: 'Architecture review, stack fit & milestone estimate',
    icon: Code2,
  },
  {
    id: 'seo-growth',
    title: 'SEO & AEO Growth Audit',
    subtitle: 'Technical SEO, schema, content clusters',
    deliverable: 'Crawl/indexation snapshot & 90-day priority list',
    icon: TrendingUp,
  },
  {
    id: 'ai-systems',
    title: 'AI Workflows & Custom Builds',
    subtitle: 'Automation, dashboards, integrations',
    deliverable: 'Feasibility check, data flow & MVP roadmap',
    icon: Cpu,
  },
];

const budgetRanges = ['Under ₹50k', '₹50k – ₹1.5L', '₹1.5L – ₹4L', '₹4L+ / Global'];
const timelines = ['ASAP (2–4 weeks)', '1–2 months', 'Exploring / Planning'];

const faqCategories: Array<{ id: FaqCategory; label: string }> = [
  { id: 'all', label: 'All FAQs' },
  { id: 'process', label: 'Call & Process' },
  { id: 'scope', label: 'Scope & Budget' },
  { id: 'whatsapp', label: 'WhatsApp & Privacy' },
];

const faqs: FaqItem[] = [
  {
    id: 'what-happens',
    category: 'process',
    q: 'What happens on the free consultation call?',
    a: 'It is a focused 20–30 minute working session to review your current website or idea, pinpoint bottlenecks, and outline realistic next steps—no scripted sales pitch.',
    tip: 'Keep your live URL, analytics/Search Console notes (if any), and top 1–2 goals handy.',
  },
  {
    id: 'need-prd',
    category: 'scope',
    q: 'Do I need a finalized PRD or exact tech stack before booking?',
    a: 'No. Sharing your business objective, target audience, and rough timeline is enough. We help recommend whether React, Next.js, WordPress, or a phased SEO/AEO sprint fits best.',
  },
  {
    id: 'seo-aeo-included',
    category: 'scope',
    q: 'Can we cover both SEO and AEO (AI Overviews / LLM citations) in one session?',
    a: 'Yes. For existing sites we look at crawlability, canonicals, schema graphs, and answer-first structure; for new builds we plan clean routing and metadata from day one.',
  },
  {
    id: 'budget-flexibility',
    category: 'scope',
    q: 'What if my budget is not finalized or falls between two tiers?',
    a: 'Pick the closest range in the builder and mention your constraint in the notes. We can phase the build into an MVP or high-impact audit first.',
  },
  {
    id: 'whatsapp-flow',
    category: 'whatsapp',
    q: 'How does the WhatsApp brief submission work?',
    a: 'After you fill the form, we format your selected focus, budget, timeline, URL, and notes into a clean summary. Tapping "Send Brief on WhatsApp" opens a pre-filled chat so you can review and hit Send.',
    tip: 'You can also use "Copy Brief Text" if you want to paste it into email or a team chat.',
  },
  {
    id: 'data-stored',
    category: 'whatsapp',
    q: 'Is my brief stored on a server when I use the WhatsApp flow?',
    a: 'By default, brief formatting happens client-side in your browser without a backend database unless you configure a custom endpoint via VITE_CONSULTATION_ENDPOINT.',
  },
  {
    id: 'response-time',
    category: 'process',
    q: 'How fast do you reply after I send the brief?',
    a: 'Most WhatsApp briefs get a response within a few business hours (IST), including 2–3 slot options for a call or a quick async note if that is easier.',
  },
  {
    id: 'contact-vs-consult',
    category: 'process',
    q: 'How is Free Consultation different from Contact Us?',
    a: 'Use Contact Us for general inquiries, partnerships, invoices, or support. Use Free Consultation when you want scoping, audits, architecture advice, or project estimates.',
  },
];

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  const prev = el?.getAttribute('content') ?? null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
  return { el, prev, created: prev === null };
}

export default function FreeConsultation() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic');

  const [focus, setFocus] = useState<FocusArea>(
    initialTopic === 'seo'
      ? 'seo-growth'
      : initialTopic === 'ai'
        ? 'ai-systems'
        : 'development',
  );
  const [budget, setBudget] = useState(budgetRanges[1]);
  const [timeline, setTimeline] = useState(timelines[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const [faqFilter, setFaqFilter] = useState<FaqCategory>('all');
  const [openFaqs, setOpenFaqs] = useState<Record<string, boolean>>({ 'what-happens': true });

  const selectedFocus = useMemo(
    () => focusOptions.find((item) => item.id === focus) ?? focusOptions[0],
    [focus],
  );

  const visibleFaqs = useMemo(
    () => (faqFilter === 'all' ? faqs : faqs.filter((item) => item.category === faqFilter)),
    [faqFilter],
  );

  const whatsappDigits = useMemo(() => {
    const raw = (profile as { whatsapp?: string }).whatsapp ?? '';
    return raw.replace(/\D/g, '');
  }, []);

  const baseWhatsAppHref = useMemo(
    () => (whatsappDigits.length >= 8 ? `https://wa.me/${whatsappDigits}` : ''),
    [whatsappDigits],
  );

  const briefText = useMemo(() => {
    const normalizedSite = normalizeUrl(website);
    return [
      'Hi, I want to book a Free Consultation.',
      `Name: ${name.trim() || '-'}`,
      `Contact: ${email.trim() || '-'}`,
      `Focus: ${selectedFocus.title}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      normalizedSite ? `Website: ${normalizedSite}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [name, email, selectedFocus.title, budget, timeline, website, notes]);

  const whatsappUrl = useMemo(() => {
    if (!baseWhatsAppHref) return '';
    return `${baseWhatsAppHref}?text=${encodeURIComponent(briefText)}`;
  }, [baseWhatsAppHref, briefText]);

  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const canonicalUrl = origin ? `${origin}/free-consultation` : '/free-consultation';
    const prevTitle = document.title;

    document.title = PAGE_TITLE;

    const metaUpdates = [
      upsertMeta('name', 'description', PAGE_DESCRIPTION),
      upsertMeta('name', 'robots', 'index,follow,max-image-preview:large'),
      upsertMeta('property', 'og:type', 'website'),
      upsertMeta('property', 'og:title', PAGE_TITLE),
      upsertMeta('property', 'og:description', PAGE_DESCRIPTION),
      upsertMeta('property', 'og:url', canonicalUrl),
      upsertMeta('name', 'twitter:card', 'summary_large_image'),
      upsertMeta('name', 'twitter:title', PAGE_TITLE),
      upsertMeta('name', 'twitter:description', PAGE_DESCRIPTION),
    ];

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const prevCanonical = canonicalEl?.getAttribute('href') ?? null;
    const createdCanonical = !canonicalEl;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    return () => {
      document.title = prevTitle;
      for (const { el, prev, created } of metaUpdates) {
        if (created) el.remove();
        else if (prev !== null) el.setAttribute('content', prev);
      }
      if (canonicalEl) {
        if (createdCanonical) canonicalEl.remove();
        else if (prevCanonical !== null) canonicalEl.setAttribute('href', prevCanonical);
      }
    };
  }, []);

  const schemaData = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const pageUrl = origin ? `${origin}/free-consultation` : '/free-consultation';

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          inLanguage: 'en',
          mainEntity: { '@id': `${pageUrl}#service` },
        },
        {
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: 'Free Web Development, SEO, AEO & AI Consultation',
          description: PAGE_DESCRIPTION,
          provider: {
            '@type': 'Person',
            name: profile.name,
            ...(origin ? { url: origin } : {}),
          },
          areaServed: 'Worldwide',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    };
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllFaqs = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const item of visibleFaqs) {
      next[item.id] = open;
    }
    setOpenFaqs((prev) => ({ ...prev, ...next }));
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy brief automatically.');
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload = {
      focus: selectedFocus.title,
      budget,
      timeline,
      name: name.trim(),
      contact: email.trim(),
      website: normalizeUrl(website),
      notes: notes.trim(),
    };

    const endpoint = import.meta.env.VITE_CONSULTATION_ENDPOINT as string | undefined;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Submission failed. Please try again or use WhatsApp.');
        }
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit your request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-slate-50 pb-20 pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Context Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200/70">
              <Sparkles className="h-3.5 w-3.5" />
              Dedicated Discovery Session
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Book a Free Consultation
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Get a practical architecture, SEO/AEO, or launch roadmap tailored to your current setup—no
              generic sales deck.
            </p>
          </div>
          <Link
            to="/contact"
            className="text-sm font-medium text-slate-600 underline-offset-4 hover:text-brand-600 hover:underline"
          >
            General inquiry? Go to Contact Us →
          </Link>
        </div>

        {/* Main Split Layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Scope Builder */}
          <section className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Step 1 · Choose Your Primary Focus
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {focusOptions.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === focus;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFocus(item.id)}
                      className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                        active
                          ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-600/15'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${active ? 'text-brand-600' : 'text-slate-500'}`}
                      />
                      <span className="mt-3 text-sm font-semibold text-slate-900">
                        {item.title}
                      </span>
                      <span className="mt-1 text-xs text-slate-500">{item.subtitle}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Estimated Budget
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {budgetRanges.map((range) => (
                      <button
                        key={range}
                        type="button"
                        aria-pressed={budget === range}
                        onClick={() => setBudget(range)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          budget === range
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Target Timeline
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {timelines.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={timeline === item}
                        onClick={() => setTimeline(item)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          timeline === item
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Session Preview */}
              <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                    20–30 min live call or async Loom audit
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Zero obligation
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold">
                  Session Deliverable: {selectedFocus.deliverable}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Selected: {selectedFocus.title} · {budget} · {timeline}
                </p>
              </div>
            </div>
          </section>

          {/* Right: Compact Intake Card */}
          <section className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-8">
              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h2 className="mt-4 text-xl font-bold text-slate-900">Brief Ready</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Thanks{name ? `, ${name}` : ''}. Your {selectedFocus.title} brief ({budget},{' '}
                    {timeline}) is formatted for WhatsApp. Tap below to open WhatsApp and hit Send.
                  </p>

                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Brief on WhatsApp</span>
                    </a>
                  ) : (
                    <p className="mt-4 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800">
                      WhatsApp number is not configured in profile.whatsapp yet.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Brief Copied' : 'Copy Brief Text'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCopied(false);
                    }}
                    className="mt-3 w-full rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    Edit Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <h2 className="text-lg font-bold text-slate-900">Where should we send notes?</h2>

                  <div>
                    <label htmlFor="consult-name" className="block text-xs font-semibold text-slate-700">
                      Your Name
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Suraj Negi"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Work Email or WhatsApp
                    </label>
                    <input
                      id="consult-email"
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com or +91..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-website"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Website / Product URL (optional)
                    </label>
                    <input
                      id="consult-website"
                      type="text"
                      inputMode="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="example.com or https://example.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="consult-notes" className="block text-xs font-semibold text-slate-700">
                      Main Bottleneck or Goal
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Example: Redesigning checkout, fixing Prismic/SEO indexing, or launching an MVP."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs text-rose-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Preparing Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Prepare WhatsApp Brief</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  {baseWhatsAppHref && (
                    <a
                      href={baseWhatsAppHref}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600" />
                      Prefer instant chat on WhatsApp?
                    </a>
                  )}
                </form>
              )}
            </div>
          </section>
        </div>

        {/* Expanded User-Friendly AEO/SEO FAQ Block */}
        <section className="mt-14 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-600">
                <HelpCircle className="h-4 w-4" />
                Quick Answers
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">Consultation FAQs</h2>
              <p className="mt-1 text-sm text-slate-600">
                Filter by topic to check call format, scope flexibility, or WhatsApp privacy.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => setAllFaqs(true)}
                className="rounded-lg px-2.5 py-1.5 hover:bg-slate-100 hover:text-slate-900"
              >
                Expand all
              </button>
              <button
                type="button"
                onClick={() => setAllFaqs(false)}
                className="rounded-lg px-2.5 py-1.5 hover:bg-slate-100 hover:text-slate-900"
              >
                Collapse all
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {faqCategories.map((cat) => {
              const active = faqFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFaqFilter(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 divide-y divide-slate-100">
            {visibleFaqs.map((item) => {
              const isOpen = Boolean(openFaqs[item.id]);
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-2.5 space-y-2 pr-6 text-sm text-slate-600">
                      <p>{item.a}</p>
                      {item.tip && (
                        <p className="rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-700">
                          <strong className="font-semibold text-slate-900">Tip:</strong> {item.tip}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3.5 text-xs text-slate-600">
            <span>Want to inspect past work or technical guides first?</span>
            <div className="flex flex-wrap items-center gap-4 font-semibold text-brand-600">
              <Link to="/services" className="hover:underline">
                Explore Services
              </Link>
              <Link to="/blog" className="hover:underline">
                Read SEO &amp; Dev Blog
              </Link>
              <Link to="/contact" className="hover:underline">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}