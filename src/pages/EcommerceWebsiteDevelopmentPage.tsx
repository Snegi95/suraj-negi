import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FolderTree,
  MessageCircle,
  PackageCheck,
  SearchCheck,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';

const ecommerceCapabilities = [
  {
    icon: FolderTree,
    title: 'Clear Category & Catalog Architecture',
    description:
      'Logical product categories, subcategories, filters, and search paths so shoppers find the right item in a few clicks.',
  },
  {
    icon: ShoppingBag,
    title: 'Conversion-Ready Product Pages',
    description:
      'Structured product galleries, clear pricing, variant selectors, specifications, and trust details that support buying confidence.',
  },
  {
    icon: CreditCard,
    title: 'Streamlined Cart & Checkout Flows',
    description:
      'Low-friction mobile checkout, transparent shipping and tax summaries, and reliable payment gateway integration.',
  },
  {
    icon: PackageCheck,
    title: 'Order, Stock & Customer Management',
    description:
      'Practical backend workflows to update inventory, manage orders, handle coupons, and track customer inquiries cleanly.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Shopping Experience',
    description:
      'Fast, thumb-friendly browsing and checkout designed for customers shopping primarily on mobile phones.',
  },
  {
    icon: SearchCheck,
    title: 'SEO & AIO Product Discoverability',
    description:
      'Clean product and category URLs, canonical hygiene, structured specifications, and clear headings for search and AI answers.',
  },
];

const includedDeliverables = [
  'Storefront design with homepage, category/collection, product detail, cart, and checkout views',
  'Catalog setup with product variants (size, color, options), pricing, and stock rules',
  'Payment gateway, shipping rate, tax/invoice, and order notification configuration',
  'Mobile-responsive product grids, search, and filtering tailored to your catalog size',
  'SEO-friendly category/product URLs, heading hierarchy, and sitemap readiness',
  'End-to-end test order verification and store admin handover walkthrough',
];

const ecommerceProcess = [
  {
    step: '01',
    title: 'Catalog & Store Discovery',
    description: 'Review your product range, variants, pricing rules, target market, and order workflow.',
  },
  {
    step: '02',
    title: 'Platform & UX Scope',
    description: 'Choose the right store setup (WooCommerce, custom store, or headless) and finalize user flows.',
  },
  {
    step: '03',
    title: 'Storefront & Checkout Build',
    description: 'Develop responsive category/product pages, cart logic, payment gateways, and shipping rules.',
  },
  {
    step: '04',
    title: 'Order & Device Testing',
    description: 'Run test orders across payment modes, mobile screens, and edge cases before launch.',
  },
  {
    step: '05',
    title: 'Go-Live & Growth Plan',
    description: 'Launch cleanly and plan product SEO, category content, or conversion refinements.',
  },
];

const techOptions = [
  { name: 'WordPress', to: '/technologies/wordpress' },
  { name: 'WooCommerce', to: '/services/development/wordpress-development' },
  { name: 'React', to: '/technologies/react' },
  { name: 'Next.js', to: '/technologies/nextjs' },
  { name: 'PHP', to: '/technologies/php' },
  { name: 'Laravel', to: '/technologies/laravel' },
  { name: 'Node.js', to: '/technologies/nodejs' },
  { name: 'MySQL', to: '/technologies/mysql' },
];

const ecommerceFaqs = [
  {
    question: 'Which platforms or technologies do you use for e-commerce websites?',
    answer:
      'The platform depends on catalog size, customization needs, and daily operations—ranging from WordPress with WooCommerce for manageable stores to custom PHP, Laravel, React, or Next.js builds for tailored commerce workflows.',
  },
  {
    question: 'Can you integrate Indian and international payment gateways and shipping?',
    answer:
      'Yes. Stores can be configured with standard payment gateways (supporting UPI, cards, net banking, wallets, or international payments) along with shipping zones, delivery rates, and order notifications.',
  },
  {
    question: 'How do you structure an e-commerce store for SEO and AI shopping discovery?',
    answer:
      'Each category and product page gets clean, readable URLs, clear specifications, unique descriptions, logical internal links, and canonical controls so search engines and AI assistants can compare and surface products accurately.',
  },
  {
    question: 'Will I be able to add products and manage orders myself after launch?',
    answer:
      'Yes. You get an organized admin workflow and walkthrough to add or edit products, update stock counts, manage discounts, and process orders independently.',
  },
  {
    question: 'What details should I share to get an e-commerce project quote?',
    answer:
      'Share approximately how many products and variants you plan to sell, your target regions, preferred payment and shipping setup, and any custom integrations needed.',
  },
];

export default function EcommerceWebsiteDevelopmentPage() {
  usePageMeta(
    'E-commerce Website Development Services | Suraj Negi',
    'E-commerce website development focused on clean product catalogs, mobile checkout, payment integration, and SEO visibility for online stores.',
    '/services/development/ecommerce-website-development'
  );

  return (
    <>
      <PageHero
        eyebrow="Web Development"
        title="E-commerce Website Development"
        subtitle="Online stores built around clear product discovery, mobile-friendly browsing, reliable checkout, and straightforward store management."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Discuss Your Online Store <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/services/development/wordpress-development"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          WordPress Development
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
                What Makes an Online Store Convert and Scale?
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                An effective e-commerce website does three jobs well: it helps shoppers find the right product fast,
                builds trust through clear specifications, pricing, and policies, and keeps checkout simple on mobile
                devices. Behind the scenes, your team also needs an organized way to manage stock, orders, and
                shipping without manual bottlenecks.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Whether you are launching a focused D2C catalog or expanding an existing retail business online, the
                store structure is planned around both buyer experience and search discoverability.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-7 shadow-2xs sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Deliverables
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">What an E-commerce Build Covers</h3>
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
              Store Foundations
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Designed for Product Discovery, Checkout Confidence, and Search
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Every category page, product template, and checkout step is structured to reduce drop-offs and make
              your catalog easy for shoppers and search engines to navigate.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ecommerceCapabilities.map((item) => (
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
              How an E-commerce Store Project Moves Forward
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ecommerceProcess.map((item) => (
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
              <h3 className="text-lg font-bold text-slate-900">Platforms & Technologies Used</h3>
              <Link
                to="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                All Technologies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Selected around your product count, checkout rules, integrations, and long-term maintenance needs:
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
              E-commerce Development Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqList items={ecommerceFaqs} />
          </div>
        </div>
      </section>

      {/* Soft Eye-Friendly Bottom CTA Card */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Launch Your Store
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Planning to Sell Products Online?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Share your product catalog size, target market, and payment or shipping preferences—we can map out
              a practical e-commerce setup for your store.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Discuss Store Scope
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