import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '@/lib/data';
import JsonLd from './JsonLd';
import { buildFaqPageGraph, type FaqSchemaItem } from '@/lib/schema/builders';

interface FaqProps {
  includeSchema?: boolean;
  schemaId?: string;
}

function toCleanFaqSchemaItems(
  items: ReadonlyArray<{ question: string; answer: string }>
): FaqSchemaItem[] {
  return items
    .map((item) => ({
      question: item.question.replace(/\s+/g, ' ').trim(),
      answer: item.answer.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
    }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);
}

export default function Faq({
  includeSchema = true,
  schemaId = 'home-faq-jsonld',
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const validFaqs = includeSchema ? toCleanFaqSchemaItems(faqs) : [];
  const currentPath =
    typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/';
  const pageTitle =
    typeof document !== 'undefined'
      ? document.title || 'Suraj Negi | Web Development & Digital Marketing'
      : 'Suraj Negi | Web Development & Digital Marketing';
  const pageDescription =
    typeof document !== 'undefined'
      ? document.querySelector('meta[name="description"]')?.getAttribute('content') ||
        'Frequently asked questions about web development, SEO, GEO, and digital marketing.'
      : 'Frequently asked questions about web development, SEO, GEO, and digital marketing.';

  const faqSchemaGraph =
    validFaqs.length > 0
      ? buildFaqPageGraph({
          title: pageTitle,
          description: pageDescription,
          path: currentPath,
          faqs: validFaqs,
        })
      : null;

  return (
    <section id="faq" className="bg-slate-50 py-20 sm:py-28">
      {faqSchemaGraph && <JsonLd id={schemaId} graph={faqSchemaGraph} />}

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">FAQ</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Frequently asked questions.</h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => {
            const open = openIndex === i;
            return (
              <div
                key={f.question}
                className={`overflow-hidden rounded-2xl bg-white transition-shadow ${
                  open ? 'shadow-lg ring-1 ring-brand-200' : 'shadow-sm'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900">{f.question}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300 ${
                      open ? 'rotate-45' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-slate-500">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}