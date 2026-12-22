import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  MessageCircle,
  ChevronDown,
  Code2,
  TrendingUp,
  Cpu,
  ArrowRight,
  BookOpen,
  FileText,
  Building2,
  Package,
} from 'lucide-react';
import { profile } from '@/lib/data';

const primaryLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
];

const resourceMenuLinks = [
  {
    label: 'Blog',
    description: 'Long-form SEO & web dev guides',
    to: '/blog',
    icon: BookOpen,
  },
  {
    label: 'Posts',
    description: 'Quick updates & short notes',
    to: '/posts',
    icon: FileText,
  },
  {
    label: 'Industries',
    description: 'Solutions by business sector',
    to: '/industries',
    icon: Building2,
  },
  {
    label: 'Packages',
    description: 'Transparent web, SEO & AI pricing',
    to: '/packages',
    icon: Package,
  },
];

const developmentMenuLinks = [
  { label: 'Website Development', to: '/services/development/website-development' },
  { label: 'Custom Website Development', to: '/services/development/custom-website-development' },
  { label: 'WordPress Development', to: '/services/development/wordpress-development' },
  { label: 'E-commerce Development', to: '/services/development/ecommerce-website-development' },
  { label: 'Web Application Development', to: '/services/development/web-application-development' },
  { label: 'Portal & Dashboard Development', to: '/services/development/portal-dashboard-development' },
];

const digitalMarketingMenuLinks = [
  { label: 'Search Engine Optimization (SEO)', to: '/services/digital-marketing/seo' },
  { label: 'Local SEO', to: '/services/digital-marketing/local-seo' },
  { label: 'Technical SEO', to: '/services/digital-marketing/technical-seo' },
  { label: 'Content Marketing', to: '/services/digital-marketing/content-marketing' },
  { label: 'Social Media Marketing', to: '/services/digital-marketing/social-media-marketing' },
  { label: 'Lead Generation', to: '/services/digital-marketing/lead-generation' },
  { label: 'Performance Marketing', to: '/services/digital-marketing/performance-marketing' },
  { label: 'Branding & Strategy', to: '/services/digital-marketing/branding-strategy' },
];

const techMenuLinks = [
  { label: 'React', to: '/technologies/react' },
  { label: 'Next.js', to: '/technologies/nextjs' },
  { label: 'PHP', to: '/technologies/php' },
  { label: 'Laravel', to: '/technologies/laravel' },
  { label: 'WordPress', to: '/technologies/wordpress' },
  { label: 'Node.js', to: '/technologies/nodejs' },
  { label: 'MySQL', to: '/technologies/mysql' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const megaTimeoutRef = useRef<number | null>(null);
  const resourcesTimeoutRef = useRef<number | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setResourcesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setResourcesOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
        setResourcesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const clearTimer = (ref: { current: number | null }) => {
    if (ref.current) {
      window.clearTimeout(ref.current);
      ref.current = null;
    }
  };

  const openMegaMenu = () => {
    clearTimer(megaTimeoutRef);
    setResourcesOpen(false);
    setMegaOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    clearTimer(megaTimeoutRef);
    megaTimeoutRef.current = window.setTimeout(() => setMegaOpen(false), 150);
  };

  const openResourcesMenu = () => {
    clearTimer(resourcesTimeoutRef);
    setMegaOpen(false);
    setResourcesOpen(true);
  };

  const scheduleCloseResourcesMenu = () => {
    clearTimer(resourcesTimeoutRef);
    resourcesTimeoutRef.current = window.setTimeout(() => setResourcesOpen(false), 150);
  };

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const isServicesSectionActive =
    pathname === '/services' ||
    pathname.startsWith('/services/') ||
    pathname === '/technologies' ||
    pathname.startsWith('/technologies/') ||
    pathname === '/ai' ||
    pathname.startsWith('/ai/');

  const isResourcesSectionActive = resourceMenuLinks.some((item) => isActive(item.to));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-md shadow-slate-900/5 backdrop-blur-md'
          : 'border-slate-200/60 bg-white/80 backdrop-blur-md'
      }`}
    >
      <style>{`
        @keyframes aiEarthContinuousSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>

      <nav
        ref={navRef}
        aria-label="Primary"
        className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Logo + Name */}
        <Link to="/" className="group flex shrink-0 items-center gap-2.5">
          <img
            src="/logo.png"
            alt={profile.name}
            className="h-9 w-auto max-w-[140px] object-contain transition group-hover:scale-105"
          />
          <span className="whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 transition group-hover:text-brand-600">
            {profile.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden shrink-0 items-center gap-6 lg:flex">
          {primaryLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  active ? 'font-semibold text-brand-600' : 'text-slate-600 hover:text-brand-600'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-brand-600" />
                )}
              </Link>
            );
          })}

          {/* Services Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services"
                onFocus={openMegaMenu}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isServicesSectionActive
                    ? 'font-semibold text-brand-600'
                    : 'text-slate-600 hover:text-brand-600'
                }`}
              >
                Services
                {isServicesSectionActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-brand-600" />
                )}
              </Link>
              <button
                type="button"
                aria-label="Toggle Services menu"
                aria-expanded={megaOpen}
                onClick={() => {
                  setResourcesOpen(false);
                  setMegaOpen((prev) => !prev);
                }}
                onFocus={openMegaMenu}
                className={`rounded p-0.5 transition ${
                  isServicesSectionActive || megaOpen
                    ? 'text-brand-600'
                    : 'text-slate-500 hover:text-brand-600'
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={openResourcesMenu}
            onMouseLeave={scheduleCloseResourcesMenu}
          >
            <button
              type="button"
              aria-label="Toggle Resources menu"
              aria-expanded={resourcesOpen}
              onClick={() => {
                setMegaOpen(false);
                setResourcesOpen((prev) => !prev);
              }}
              onFocus={openResourcesMenu}
              className={`relative flex items-center gap-1 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                isResourcesSectionActive || resourcesOpen
                  ? 'font-semibold text-brand-600'
                  : 'text-slate-600 hover:text-brand-600'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180' : ''
                }`}
              />
              {isResourcesSectionActive && (
                <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-brand-600" />
              )}
            </button>

            {resourcesOpen && (
              <div
                onMouseEnter={openResourcesMenu}
                onMouseLeave={scheduleCloseResourcesMenu}
                style={{ top: '100%', right: '-165px' }}
                className="absolute z-50 pt-6"
              >
                <div className="w-64 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200/70">
                  {resourceMenuLinks.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setResourcesOpen(false)}
                        className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition ${
                          active
                            ? 'bg-brand-50 text-brand-700'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-brand-600'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                            active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold">{item.label}</span>
                          <span className="block text-xs text-slate-500">{item.description}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/contact"
            className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
              isActive('/contact')
                ? 'font-semibold text-brand-600'
                : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            Contact Us
            {isActive('/contact') && (
              <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-brand-600" />
            )}
          </Link>

          <Link
            to="/free-consultation"
            className="shrink-0 whitespace-nowrap rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
          >
            Get Free Consultation
          </Link>
        </div>

        {/* Desktop Mega Menu Panel */}
        {megaOpen && (
          <div
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
            className="absolute inset-x-4 top-full hidden pt-3 lg:block xl:inset-x-8"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10">
              <div className="grid grid-cols-12 divide-x divide-slate-100">
                {/* Column 1: Development */}
                <div className="col-span-4 p-6">
                  <Link
                    to="/services/development"
                    onClick={() => setMegaOpen(false)}
                    className="group flex items-center justify-between rounded-xl bg-brand-50/70 px-3.5 py-2.5 transition hover:bg-brand-50"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                        <Code2 className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-slate-900 group-hover:text-brand-700">
                          Development
                        </span>
                        <span className="block text-xs text-slate-500">
                          Websites, Apps &amp; Portals
                        </span>
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand-600 transition group-hover:translate-x-0.5" />
                  </Link>

                  <ul className="mt-4 space-y-1">
                    {developmentMenuLinks.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setMegaOpen(false)}
                          className={`block rounded-lg px-3 py-1.5 text-sm transition ${
                            pathname === item.to
                              ? 'bg-brand-50 font-semibold text-brand-700'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-brand-600'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Digital Marketing */}
                <div className="col-span-5 p-6">
                  <Link
                    to="/services/digital-marketing"
                    onClick={() => setMegaOpen(false)}
                    className="group flex items-center justify-between rounded-xl bg-emerald-50/70 px-3.5 py-2.5 transition hover:bg-emerald-50"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                        <TrendingUp className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                          Digital Marketing
                        </span>
                        <span className="block text-xs text-slate-500">
                          SEO, Content, Leads &amp; Growth
                        </span>
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-emerald-700 transition group-hover:translate-x-0.5" />
                  </Link>

                  <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1">
                    {digitalMarketingMenuLinks.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setMegaOpen(false)}
                          className={`block rounded-lg px-2.5 py-1.5 text-sm transition ${
                            pathname === item.to
                              ? 'bg-emerald-50 font-semibold text-emerald-700'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-700'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Services by Tech + Full-Circle Continuous Spinning AI Image + Explore */}
                <div className="col-span-3 flex flex-col justify-between bg-slate-50/70 p-6">
                  <div>
                    <div className="flex items-center gap-2 px-1">
                      <Cpu className="h-4 w-4 text-brand-600" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Services by Tech
                      </span>
                    </div>
                    <p className="mt-1 px-1 text-xs text-slate-500">
                      Explore builds &amp; capabilities by stack
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {techMenuLinks.map((tech) => (
                        <Link
                          key={tech.to}
                          to={tech.to}
                          onClick={() => setMegaOpen(false)}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                            pathname === tech.to
                              ? 'border-brand-300 bg-brand-50 text-brand-700'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-600'
                          }`}
                        >
                          {tech.label}
                        </Link>
                      ))}
                    </div>

                    <div className="mt-4 border-t border-slate-200/80 pt-3">
                      <Link
                        to="/technologies"
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
                      >
                        All Technologies &amp; Tools <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Full-Circle Continuous 360° Spinning AI Image + Explore Button */}
                  <div className="mt-4 flex flex-col items-center pt-2 text-center">
                    <Link
                      to="/ai"
                      onClick={() => setMegaOpen(false)}
                      aria-label="Open AI page"
                      className="group flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-indigo-200/80 shadow-md transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <img
                        src="/ai-logo.png"
                        alt="AI"
                        className="h-full w-full rounded-full object-cover [animation:aiEarthContinuousSpin_8s_linear_infinite] motion-reduce:animate-none"
                      />
                    </Link>

                    <Link
                      to="/ai"
                      onClick={() => setMegaOpen(false)}
                      className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-600"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/90 px-6 py-3 text-xs text-slate-600">
                <span>Not sure which service or tech stack fits your goal?</span>
                <div className="flex items-center gap-4">
                  <Link
                    to="/services"
                    onClick={() => setMegaOpen(false)}
                    className="font-semibold text-slate-800 hover:text-brand-600"
                  >
                    View All Services
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Discuss Your Project <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-slate-800 transition hover:bg-slate-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200/80 bg-white/98 px-4 pb-6 pt-3 shadow-lg backdrop-blur-md lg:hidden">
          <div className="space-y-1">
            {primaryLinks.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-brand-50 font-semibold text-brand-700'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-brand-600'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Mobile Services Accordion */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/60">
              <div className="flex items-center justify-between pr-2">
                <Link
                  to="/services"
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isServicesSectionActive
                      ? 'font-semibold text-brand-700'
                      : 'text-slate-700 hover:text-brand-600'
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  aria-label="Expand Services"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="rounded-lg p-2 text-slate-600 hover:bg-slate-200/60"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {mobileServicesOpen && (
                <div className="space-y-4 border-t border-slate-200/70 px-3.5 py-3">
                  <div>
                    <Link
                      to="/services/development"
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-bold uppercase tracking-wider text-brand-700"
                    >
                      Development →
                    </Link>
                    <ul className="mt-1.5 space-y-1">
                      {developmentMenuLinks.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg py-1 text-sm text-slate-600 hover:text-brand-600"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <Link
                      to="/services/digital-marketing"
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-bold uppercase tracking-wider text-emerald-700"
                    >
                      Digital Marketing →
                    </Link>
                    <ul className="mt-1.5 space-y-1">
                      {digitalMarketingMenuLinks.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg py-1 text-sm text-slate-600 hover:text-emerald-700"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <Link
                      to="/technologies"
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-bold uppercase tracking-wider text-slate-800"
                    >
                      Services by Tech →
                    </Link>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {techMenuLinks.map((tech) => (
                        <Link
                          key={tech.to}
                          to={tech.to}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          {tech.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-2.5">
                    <Link
                      to="/ai"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3"
                    >
                      <img
                        src="/ai-logo.png"
                        alt="AI"
                        className="h-10 w-10 rounded-full border border-indigo-200/80 object-cover shadow [animation:aiEarthContinuousSpin_8s_linear_infinite] motion-reduce:animate-none"
                      />
                      <span className="text-sm font-bold text-slate-900">AI</span>
                    </Link>
                    <Link
                      to="/ai"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-600"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Resources Accordion */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/60">
              <button
                type="button"
                aria-label="Expand Resources"
                aria-expanded={mobileResourcesOpen}
                onClick={() => setMobileResourcesOpen((prev) => !prev)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isResourcesSectionActive
                    ? 'font-semibold text-brand-700'
                    : 'text-slate-700 hover:text-brand-600'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileResourcesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileResourcesOpen && (
                <div className="space-y-1 border-t border-slate-200/70 px-3.5 py-2.5">
                  {resourceMenuLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg py-1.5 text-sm text-slate-600 hover:text-brand-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive('/contact')
                  ? 'bg-brand-50 font-semibold text-brand-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-brand-600'
              }`}
            >
              Contact Us
            </Link>
          </div>

          <Link
            to="/free-consultation"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700"
          >
            <MessageCircle className="h-4 w-4" />
            Get Free Consultation
          </Link>
        </div>
      )}
    </header>
  );
}