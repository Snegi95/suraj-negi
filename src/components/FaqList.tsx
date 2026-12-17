import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import JsonLd from './JsonLd';
import { buildFaqPageGraph, type FaqSchemaItem } from '@/lib/schema/builders';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqListProps {
  items: FaqItem[];
  includeSchema?: boolean;
  schemaId?: string;
}

function toCleanFaqSchemaItems(items: FaqItem[]): FaqSchemaItem[] {
  return items
    .map((item) => ({
      question: item.question.replace(/\s+/g, ' ').trim(),
      answer: item.answer.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
    }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);
}

export default function FaqList({
  items,
  includeSchema = true,
  schemaId = 'faq-jsonld',
}: FaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const validFaqs = includeSchema ? toCleanFaqSchemaItems(items) : [];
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
    <div className="space-y-4">
      {faqSchemaGraph && <JsonLd id={schemaId} graph={faqSchemaGraph} />}

      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 transition"
          >
            <button
              type="button"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-slate-900 transition hover:bg-slate-50"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-slate-100 px-6 pb-5 pt-4 leading-relaxed text-slate-600">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}