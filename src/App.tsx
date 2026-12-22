import { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import RouteSchema from '@/components/RouteSchema';
import AiHub from '@/pages/AiHub';
import SearchAioGeoPage from '@/pages/ai/SearchAioGeoPage';
import WorkflowAutomationPage from '@/pages/ai/WorkflowAutomationPage';
import CustomAiIntegrationPage from '@/pages/ai/CustomAiIntegrationPage';
import ContentGrowthSystemsPage from '@/pages/ai/ContentGrowthSystemsPage';
import KnowledgeRetrievalPage from '@/pages/ai/KnowledgeRetrievalPage';
import ReadinessGuardrailsPage from '@/pages/ai/ReadinessGuardrailsPage';
import HowWeWorkPage from '@/pages/HowWeWorkPage';
import SeoVsGeoPage from '@/pages/compare/SeoVsGeoPage';
import CustomWebVsWordPressPage from '@/pages/compare/CustomWebVsWordPressPage';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import LinkedInPage from '@/pages/LinkedInPage';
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
import LocationsHubPage from '@/location/LocationsHubPage';
import LocationServiceLandingPage from '@/location/LocationServiceLandingPage';
import ContactPage from '@/pages/ContactPage';
import FreeConsultation from '@/pages/FreeConsultation';
import Packages from '@/pages/Packages';
import FAQ from '@/pages/FAQ';
import BlogList from '@/pages/BlogList';
import BlogPost from '@/pages/BlogPost';
import PostsFeed from '@/pages/PostsFeed';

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
      <RouteSchema />
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/linkedin-suraj-negi" element={<LinkedInPage />} />
            <Route path="/linkedin" element={<Navigate to="/linkedin-suraj-negi" replace />} />
            <Route path="/how-we-work" element={<HowWeWorkPage />} />
            <Route path="/compare/seo-vs-geo" element={<SeoVsGeoPage />} />
            <Route path="/compare/custom-web-vs-wordpress" element={<CustomWebVsWordPressPage />} />
            <Route path="/services" element={<ServicesPage />} />

            {/* AI Solutions Hub & Sub-Pages */}
            <Route path="/ai" element={<AiHub />} />
            <Route path="/ai/search-aio-geo" element={<SearchAioGeoPage />} />
            <Route path="/ai/workflow-automation" element={<WorkflowAutomationPage />} />
            <Route path="/ai/custom-ai-integration" element={<CustomAiIntegrationPage />} />
            <Route path="/ai/content-growth-systems" element={<ContentGrowthSystemsPage />} />
            <Route path="/ai/knowledge-retrieval" element={<KnowledgeRetrievalPage />} />
            <Route path="/ai/readiness-guardrails" element={<ReadinessGuardrailsPage />} />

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

            {/* Locations Hub & Location + Service Landing Routes */}
            <Route path="/locations" element={<LocationsHubPage />} />
            <Route path="/locations/:locationSlug" element={<LocationServiceLandingPage />} />
            <Route
              path="/locations/:locationSlug/:serviceSlug"
              element={<LocationServiceLandingPage />}
            />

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
            <Route path="/posts" element={<PostsFeed />} />
            <Route path="/free-consultation" element={<FreeConsultation />} />
            <Route path="/consultation" element={<Navigate to="/free-consultation" replace />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/pricing" element={<Navigate to="/packages" replace />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/faqs" element={<Navigate to="/faq" replace />} />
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