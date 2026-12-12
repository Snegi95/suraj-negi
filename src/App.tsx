import { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import AiHub from '@/pages/AiHub';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import IndustriesPage from '@/pages/IndustriesPage';
import IndustryDetailPage from '@/pages/IndustryDetailPage';
import DevelopmentPage from '@/pages/DevelopmentPage';
import DigitalMarketingPage from '@/pages/DigitalMarketingPage';
import TechnologiesPage from '@/pages/TechnologiesPage';
import TechnologyDetailPage from '@/pages/TechnologyDetailPage';
import MarketingToolDetailPage from '@/pages/MarketingToolDetailPage';
import WebsiteDevelopmentPage from '@/pages/WebsiteDevelopmentPage';
import CustomWebsiteDevelopmentPage from '@/pages/CustomWebsiteDevelopmentPage';
import WordPressDevelopmentPage from '@/pages/WordPressDevelopmentPage';
import EcommerceWebsiteDevelopmentPage from '@/pages/EcommerceWebsiteDevelopmentPage';
import WebApplicationDevelopmentPage from '@/pages/WebApplicationDevelopmentPage';
import PortalDashboardDevelopmentPage from '@/pages/PortalDashboardDevelopmentPage';
import SeoPage from '@/pages/SeoPage';
import LocalSeoPage from '@/pages/LocalSeoPage';
import TechnicalSeoPage from '@/pages/TechnicalSeoPage';
import ContentMarketingPage from '@/pages/ContentMarketingPage';
import SocialMediaMarketingPage from '@/pages/SocialMediaMarketingPage';
import LeadGenerationPage from '@/pages/LeadGenerationPage';
import PerformanceMarketingPage from '@/pages/PerformanceMarketingPage';
import BrandingStrategyPage from '@/pages/BrandingStrategyPage';
import ContactPage from '@/pages/ContactPage';
import BlogList from '@/pages/BlogList';
import BlogPost from '@/pages/BlogPost';

function AiSubpagePlaceholder({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-slate-950 px-4 pt-28 pb-20 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-3xl border border-indigo-500/25 bg-slate-900/90 p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
          AI HUB • MODULE IN PROGRESS
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          This dedicated AI service page route is connected. We can build its full interactive UI
          and implementation next.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/ai"
            className="inline-flex items-center rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            Back to AI Hub
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
          >
            Discuss This Service
          </Link>
        </div>
      </div>
    </div>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace(/^#/, '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />

            {/* AI Solutions Hub & Sub-Pages */}
            <Route path="/ai" element={<AiHub />} />
            <Route
              path="/ai/search-aio-geo"
              element={<AiSubpagePlaceholder title="AI Search, AIO & GEO Optimization" />}
            />
            <Route
              path="/ai/workflow-automation"
              element={<AiSubpagePlaceholder title="AI Workflows & Agent Pipelines" />}
            />
            <Route
              path="/ai/custom-ai-integration"
              element={<AiSubpagePlaceholder title="Custom AI & Web App Integration" />}
            />
            <Route
              path="/ai/content-growth-systems"
              element={<AiSubpagePlaceholder title="AI Content & Lead Systems" />}
            />
            <Route
              path="/ai/knowledge-retrieval"
              element={<AiSubpagePlaceholder title="Knowledge Bases & Grounded Retrieval" />}
            />
            <Route
              path="/ai/readiness-guardrails"
              element={<AiSubpagePlaceholder title="AI Readiness, Evals & Guardrails" />}
            />

            {/* Industries Hub & Detail Routes */}
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/industries/:slug" element={<IndustryDetailPage />} />

            {/* Development Category Hub & Nested Routes */}
            <Route path="/services/development" element={<DevelopmentPage />} />
            <Route
              path="/services/development/website-development"
              element={<WebsiteDevelopmentPage />}
            />
            <Route
              path="/services/development/custom-website-development"
              element={<CustomWebsiteDevelopmentPage />}
            />
            <Route
              path="/services/development/wordpress-development"
              element={<WordPressDevelopmentPage />}
            />
            <Route
              path="/services/development/ecommerce-website-development"
              element={<EcommerceWebsiteDevelopmentPage />}
            />
            <Route
              path="/services/development/web-application-development"
              element={<WebApplicationDevelopmentPage />}
            />
            <Route
              path="/services/development/portal-dashboard-development"
              element={<PortalDashboardDevelopmentPage />}
            />

            {/* Digital Marketing Category Hub & Nested Routes */}
            <Route path="/services/digital-marketing" element={<DigitalMarketingPage />} />
            <Route path="/services/digital-marketing/seo" element={<SeoPage />} />
            <Route path="/services/digital-marketing/local-seo" element={<LocalSeoPage />} />
            <Route
              path="/services/digital-marketing/technical-seo"
              element={<TechnicalSeoPage />}
            />
            <Route
              path="/services/digital-marketing/content-marketing"
              element={<ContentMarketingPage />}
            />
            <Route
              path="/services/digital-marketing/social-media-marketing"
              element={<SocialMediaMarketingPage />}
            />
            <Route
              path="/services/digital-marketing/lead-generation"
              element={<LeadGenerationPage />}
            />
            <Route
              path="/services/digital-marketing/performance-marketing"
              element={<PerformanceMarketingPage />}
            />
            <Route
              path="/services/digital-marketing/branding-strategy"
              element={<BrandingStrategyPage />}
            />

            {/* Technologies Hub, Detail & Marketing Tool Routes */}
            <Route path="/technologies" element={<TechnologiesPage />} />
            <Route path="/technologies/:slug" element={<TechnologyDetailPage />} />
            <Route path="/tools" element={<Navigate to="/technologies" replace />} />
            <Route path="/tools/:slug" element={<MarketingToolDetailPage />} />

            {/* Legacy Flat Service URL Redirects */}
            <Route
              path="/services/website-development"
              element={<Navigate to="/services/development/website-development" replace />}
            />
            <Route
              path="/services/custom-website-development"
              element={<Navigate to="/services/development/custom-website-development" replace />}
            />
            <Route
              path="/services/wordpress-development"
              element={<Navigate to="/services/development/wordpress-development" replace />}
            />
            <Route
              path="/services/ecommerce-website-development"
              element={<Navigate to="/services/development/ecommerce-website-development" replace />}
            />
            <Route
              path="/services/web-application-development"
              element={<Navigate to="/services/development/web-application-development" replace />}
            />
            <Route
              path="/services/portal-dashboard-development"
              element={<Navigate to="/services/development/portal-dashboard-development" replace />}
            />
            <Route
              path="/services/seo"
              element={<Navigate to="/services/digital-marketing/seo" replace />}
            />
            <Route
              path="/services/local-seo"
              element={<Navigate to="/services/digital-marketing/local-seo" replace />}
            />
            <Route
              path="/services/technical-seo"
              element={<Navigate to="/services/digital-marketing/technical-seo" replace />}
            />
            <Route
              path="/services/content-marketing"
              element={<Navigate to="/services/digital-marketing/content-marketing" replace />}
            />
            <Route
              path="/services/social-media-marketing"
              element={<Navigate to="/services/digital-marketing/social-media-marketing" replace />}
            />
            <Route
              path="/services/lead-generation"
              element={<Navigate to="/services/digital-marketing/lead-generation" replace />}
            />
            <Route
              path="/services/performance-marketing"
              element={<Navigate to="/services/digital-marketing/performance-marketing" replace />}
            />
            <Route
              path="/services/branding-strategy"
              element={<Navigate to="/services/digital-marketing/branding-strategy" replace />}
            />

            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:uid" element={<BlogPost />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </BrowserRouter>
  );
}

export default App;