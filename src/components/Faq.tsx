import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '@/lib/data';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 py-20 sm:py-28">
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
