import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import PageHero from '@/components/PageHero';
import FaqList from '@/components/FaqList';
import { usePageMeta } from '@/lib/usePageMeta';
import { aboutImage, profile } from '@/lib/data';

const LINKEDIN_URL = 'https://www.linkedin.com/in/suraj-negi-digital-marketer/';

const webDevPoints = [
  'Business and corporate website development',
  'Custom website development',
  'WordPress development and customization',
  'E-commerce website development',
  'Web applications, portals and dashboards',
];

const marketingPoints = [
  'Search Engine Optimization (SEO)',
  'Local SEO',
  'Technical SEO',
  'Content marketing',
  'Social media marketing',
];

const techStack = [
  { name: 'PHP', to: '/technologies/php' },
  { name: 'Laravel', to: '/technologies/laravel' },
  { name: 'React', to: '/technologies/react' },
  { name: 'Next.js', to: '/technologies/nextjs' },
  { name: 'WordPress', to: '/technologies/wordpress' },
  { name: 'Node.js', to: '/technologies/nodejs' },
  { name: 'MySQL', to: '/technologies/mysql' },
];

const approach = [
  {
    title: 'Understand the objective',
    description: 'I start by learning about the business, its audience, the problem to solve and the outcome expected.',
  },
  {
    title: 'Plan the right solution',
    description: 'I define the project scope, information structure, priorities and suitable technical or marketing approach.',
  },
  {
    title: 'Focus on usability and clarity',
    description: 'I consider navigation, content, responsiveness and the visitor journey so the experience is straightforward.',
  },
  {
    title: 'Build with purpose',
    description: 'I work towards the agreed requirements, keeping functionality, performance and maintainability in mind.',
  },
  {
    title: 'Review and refine',
    description: 'I review the work against the brief and identify improvements that support the intended goal.',
  },
];

const principles = [
  { title: 'Clarity before execution', description: 'Understand the requirement before choosing a solution.' },
  { title: 'Purposeful decisions', description: 'Select tools and strategies based on project needs.' },
  { title: 'User-first thinking', description: 'Make websites and digital experiences easier to use.' },
  { title: 'Honest communication', description: 'Set clear expectations about scope, timelines and deliverables.' },
  { title: 'Continuous improvement', description: 'Treat digital work as something that can be reviewed and improved over time.' },
];

const audience = [
  'Startups preparing to establish their online presence.',
  'Small and medium-sized businesses looking for a professional website.',
  'Established businesses planning a website redesign or new digital platform.',
  'Businesses seeking to improve their search visibility and online communication.',
  'Organizations that need portals, dashboards or tailored web functionality.',
];

const faqs = [
  {
    question: 'Who is Suraj Negi?',
    answer:
      'Suraj Negi is a web development and digital marketing professional focused on building websites, web-based solutions and improving businesses’ online visibility.',
  },
  {
    question: 'What does Suraj Negi specialize in?',
    answer:
      'The primary focus is web development, including business websites, custom websites, WordPress development, e-commerce websites and web applications. Digital marketing services include SEO, local SEO, technical SEO, content marketing and social media marketing.',
  },
  {
    question: 'Which technologies does Suraj Negi work with?',
    answer:
      'The listed technology stack includes PHP, Laravel, React, Next.js, WordPress, Node.js and MySQL. The tools used for a project depend on its requirements.',
  },
  {
    question: 'Does Suraj Negi work with international clients?',
    answer:
      'The website is intended to serve clients in India and international markets. Project requirements, communication arrangements and delivery expectations can be discussed before starting.',
  },
  {
    question: 'Can I hire Suraj Negi for website development and SEO?',
    answer:
      'You can get in touch to discuss website development, SEO or a combination of both. The recommended scope will depend on your business goals and current digital presence.',
  },
  {
    question: 'How can I contact Suraj Negi?',
    answer:
      'Use the contact page or the contact details listed on the website to share your project requirements.',
  },
];

export default function AboutPage() {
  usePageMeta(
    'About Suraj Negi | Web Developer & Digital Marketing Professional',
    'Meet Suraj Negi, a web development and digital marketing professional building responsive websites, practical web solutions, and stronger SEO visibility.',
    '/about'
  );

  return (
    <>
      <PageHero
        eyebrow="About"
        title="Suraj Negi"
        subtitle="A Web Development & Digital Marketing Professional — I work at the intersection of technology and digital growth, helping businesses build useful websites and strengthen their online presence."
      >
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Explore My Services <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/linkedin-suraj-negi"
          className="inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/30 bg-[#EBF4FD] px-6 py-3 font-semibold text-[#0A66C2] shadow-xs transition hover:border-[#0A66C2] hover:bg-[#dcebfb]"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#0A66C2] text-[11px] font-bold text-white">
            in
          </span>
          LinkedIn Hub
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700"
        >
          Discuss a Project
        </Link>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
                Professional Introduction
              </span>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Turning Business Requirements into Practical Digital Solutions
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
                <p>
                  I’m Suraj Negi, a web development and digital marketing professional focused on creating digital
                  experiences that serve real business needs. My work brings together website planning, development,
                  user experience and online visibility.
                </p>
                <p>
                  I believe a website should do more than present information. It should help visitors understand a
                  business, find what they need and take the next step with confidence. That requires a thoughtful
                  structure, dependable functionality, clear content and an experience that works across devices.
                </p>
                <p>
                  Alongside web development, I work on digital marketing activities that help businesses become easier
                  to discover online — search engine optimization, local SEO, content marketing and social media
                  marketing, depending on the goals of a project.
                </p>
                <p>
                  My focus is to understand the objective first, choose a suitable approach and deliver work that is
                  useful, clear and maintainable.
                </p>
              </div>

              {/* LinkedIn Hub & Direct Profile Strip */}
              <div className="mt-8 rounded-2xl border border-[#CFE4FA] bg-[#F8FBFF] p-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0A66C2] text-xs font-bold text-white">
                    in
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    Connect & Explore Professional Updates on LinkedIn
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  View my experience timeline, featured SEO/GEO & web architecture insights, or connect directly on LinkedIn.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    to="/linkedin-suraj-negi"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0A66C2] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#004182]"
                  >
                    <span>Open LinkedIn Profile Hub</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2]/40 bg-white px-4 py-2 text-xs font-semibold text-[#0A66C2] transition hover:border-[#0A66C2] hover:bg-[#EBF4FD]"
                  >
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="mx-auto max-w-md rounded-3xl bg-gradient-to-br from-brand-50 to-emerald-50/60 p-2.5 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200/80">
                <img
                  src={aboutImage}
                  alt="Suraj Negi, Web Development and Digital Marketing Professional"
                  className="w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50/90 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              What I Do
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">My Core Areas of Work</h2>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200/80 transition hover:shadow-md sm:p-10">
              <span className="inline-block rounded-lg bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-600">
                Engineering & Build
              </span>
              <h3 className="mt-3 text-2xl font-bold text-slate-900">Web Development</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                I plan and develop websites and web-based solutions around a business’s goals, audience and functional
                requirements. The work can range from business websites and WordPress builds to custom web
                applications, portals and dashboards.
              </p>
              <ul className="mt-6 space-y-3">
                {webDevPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200/80 transition hover:shadow-md sm:p-10">
              <span className="inline-block rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                Growth & Visibility
              </span>
              <h3 className="mt-3 text-2xl font-bold text-slate-900">Digital Marketing</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                I help businesses improve their online discoverability and communicate more effectively with their
                target audience. The right activities depend on the market, competition, website condition and
                business objectives.
              </p>
              <ul className="mt-6 space-y-3">
                {marketingPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Light Airy Technologies Section */}
      <section className="border-y border-brand-100/80 bg-gradient-to-r from-brand-50/70 via-white to-emerald-50/40 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 shadow-sm ring-1 ring-brand-200/70">
            Technologies
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Tools and Technologies I Work With
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Different projects require different tools. My technology stack includes programming languages, frameworks,
            content management systems and databases used to create and manage modern websites and web solutions.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {techStack.map((tech) => (
              <Link
                key={tech.to}
                to={tech.to}
                className="rounded-full border border-slate-200/90 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50/40 hover:text-brand-600 hover:shadow"
              >
                {tech.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              My Approach
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">How I Approach Every Project</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approach.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-50/90 p-8 ring-1 ring-slate-200/70 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md hover:ring-brand-200"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-xs font-bold text-brand-700">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-gradient-to-br from-brand-600 via-indigo-600 to-blue-700 p-8 text-white shadow-lg shadow-brand-600/20 transition hover:-translate-y-0.5 hover:shadow-xl">
              <h3 className="text-xl font-bold text-white">Let’s work together</h3>
              <p className="mt-3 text-brand-100">
                Share your goals and requirements, and let’s discuss the right next step for your project.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-brand-700"
              >
                Contact Me <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50/90 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
                Working Together
              </span>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Building the Platform and Supporting Its Visibility
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
                <p>
                  A website and its marketing strategy should not operate in isolation. A well-developed website gives
                  visitors a clear and useful place to learn about a business, while digital marketing helps relevant
                  audiences discover it.
                </p>
                <p>
                  Website structure, page speed, mobile usability and content organization all influence the quality of
                  the visitor experience. SEO and content marketing help search engines and people understand what a
                  business offers. When these areas are planned together, they create a more connected digital presence.
                </p>
                <p>
                  My work is guided by this relationship: build a strong digital foundation and support it with
                  relevant ways to reach and serve the right audience.
                </p>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200/80 sm:p-10">
              <h3 className="text-2xl font-bold text-slate-900">Supporting Businesses at Different Stages</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                I aim to work with businesses and teams that need a practical approach to their digital presence.
                This may include:
              </p>
              <ul className="mt-6 space-y-3">
                {audience.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-500">
                Projects can be discussed with businesses in India and international markets. Scope, communication,
                timelines and delivery expectations are agreed before work begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              My Principles
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">What Guides My Work</h2>
          </div>
          <div className="mt-12 space-y-5">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="flex gap-5 rounded-2xl bg-slate-50/90 p-6 ring-1 ring-slate-200/70 transition hover:bg-white hover:shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 font-bold text-white shadow-sm shadow-brand-600/20">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-600">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50/90 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">About Page FAQs</h2>
          </div>
          <div className="mt-12">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200/80 bg-slate-100/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-xs sm:px-12 sm:py-14">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Start a Project
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Let’s Build Something Useful
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              If you are planning a new website, improving an existing platform or looking for a clearer digital
              marketing direction, share your goals and requirements. We can discuss the right next step for your
              project.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Discuss Your Project <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}