import { FileCheck2, Handshake, ShieldCheck } from 'lucide-react';

const trustStandards = [
  {
    icon: FileCheck2,
    title: 'Clear scope before we start',
    description: 'You get a simple plan for what will be delivered, what it will solve, and what happens next.',
  },
  {
    icon: Handshake,
    title: 'Direct communication',
    description: 'You work directly with me for decisions, feedback and progress instead of being passed between teams.',
  },
  {
    icon: ShieldCheck,
    title: 'Your business stays in control',
    description: 'Your website, ad accounts, content and data remain yours. I help you improve them without locking you in.',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Why Work With Me</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">A professional process you can trust.</h2>
          <p className="mt-4 text-lg text-slate-500">
            Good work starts with clarity, honest communication and a plan you can understand.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {trustStandards.map((standard) => {
            const Icon = standard.icon;
            return (
              <article
                key={standard.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{standard.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-500">{standard.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
