import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { profile } from '@/lib/data';

const serviceLinks = [
  'SEO & Content',
  'Social Marketing',
  'Website Development',
  'Lead Generation',
  'Performance Marketing',
  'Branding & Strategy',
];

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 pb-8 pt-16 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 font-bold text-white">
                S
              </span>
              <span className="text-lg font-bold text-white">{profile.name}</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed">
              Digital marketing, SEO, social media, lead generation and website development support.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              {profile.emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className="flex items-center gap-3 hover:text-white">
                  <Mail className="h-4 w-4 text-brand-400" /> {email}
                </a>
              ))}
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-white">
                <Phone className="h-4 w-4 text-brand-400" /> {profile.phone}
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-brand-400" /> {profile.location}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link to="/services" className="transition hover:text-brand-300">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-brand-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
          <p>Built with care to grow your business.</p>
        </div>
      </div>
    </footer>
  );
}