import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight, ExternalLink } from 'lucide-react';
import { profile } from '@/lib/data';

const LINKEDIN_URL = 'https://www.linkedin.com/in/suraj-negi-digital-marketer/';

const serviceLinks = [
  { label: 'SEO & Content', to: '/services/digital-marketing/seo' },
  { label: 'Social Marketing', to: '/services/digital-marketing/social-media-marketing' },
  { label: 'Website Development', to: '/services/development/website-development' },
  { label: 'Lead Generation', to: '/services/digital-marketing/lead-generation' },
  { label: 'Performance Marketing', to: '/services/digital-marketing/performance-marketing' },
  { label: 'Branding & Strategy', to: '/services/digital-marketing/branding-strategy' },
];

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'LinkedIn Hub', to: '/linkedin-suraj-negi' },
  { label: 'How We Work', to: '/how-we-work' },
  { label: 'Services', to: '/services' },
  { label: 'Packages', to: '/packages' },
  { label: 'AI Solutions', to: '/ai' },
  { label: 'Industries', to: '/industries' },
  { label: 'Technologies', to: '/technologies' },
  { label: 'Blog', to: '/blog' },
  { label: 'Posts', to: '/posts' },
  { label: 'Free Consultation', to: '/free-consultation' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
];

const compareLinks = [
  { label: 'SEO vs. GEO', to: '/compare/seo-vs-geo' },
  { label: 'Custom Web vs. WordPress', to: '/compare/custom-web-vs-wordpress' },
];

const techLinks = [
  { label: 'React', to: '/technologies/react' },
  { label: 'Next.js', to: '/technologies/nextjs' },
  { label: 'PHP', to: '/technologies/php' },
  { label: 'Laravel', to: '/technologies/laravel' },
  { label: 'WordPress', to: '/technologies/wordpress' },
  { label: 'Node.js', to: '/technologies/nodejs' },
  { label: 'MySQL', to: '/technologies/mysql' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800 bg-slate-900 pb-8 pt-16 text-slate-400">
      {/* Subtle Top Indigo Accent Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-2">
            <Link to="/" className="group inline-flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt={profile.name}
                className="h-9 w-auto max-w-[140px] object-contain transition group-hover:scale-105"
              />
              <span className="text-lg font-bold text-white transition group-hover:text-brand-300">
                {profile.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-slate-400">
              Digital marketing, SEO, social media, lead generation and website development support.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              {profile.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-slate-300 transition hover:text-brand-300"
                >
                  <Mail className="h-4 w-4 text-brand-400" /> {email}
                </a>
              ))}
              <a
                href={`tel:${profile.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-slate-300 transition hover:text-brand-300"
              >
                <Phone className="h-4 w-4 text-brand-400" /> {profile.phone}
              </a>
              <p className="flex items-center gap-3 text-slate-400">
                <MapPin className="h-4 w-4 text-emerald-400" /> {profile.location}
              </p>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 text-sky-400 transition hover:text-sky-300"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-xs bg-[#0A66C2] text-[10px] font-bold text-white">
                  in
                </span>
                <span>LinkedIn Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="group inline-flex items-center gap-1 transition hover:text-brand-300"
                  >
                    <span>{service.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Technologies</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {techLinks.map((tech) => (
                <li key={tech.to}>
                  <Link
                    to={tech.to}
                    className="group inline-flex items-center gap-1 transition hover:text-brand-300"
                  >
                    <span>{tech.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 whitespace-nowrap transition hover:text-brand-300"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Comparisons</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {compareLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 transition hover:text-brand-300"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
          <p className="text-slate-400">
            Built with care to grow your business.
          </p>
        </div>
      </div>
    </footer>
  );
}