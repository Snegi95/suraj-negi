import { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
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

            {/* Web Development Routes */}
            <Route path="/services/website-development" element={<WebsiteDevelopmentPage />} />
            <Route
              path="/services/custom-website-development"
              element={<CustomWebsiteDevelopmentPage />}
            />
            <Route
              path="/services/wordpress-development"
              element={<WordPressDevelopmentPage />}
            />
            <Route
              path="/services/ecommerce-website-development"
              element={<EcommerceWebsiteDevelopmentPage />}
            />
            <Route
              path="/services/web-application-development"
              element={<WebApplicationDevelopmentPage />}
            />
            <Route
              path="/services/portal-dashboard-development"
              element={<PortalDashboardDevelopmentPage />}
            />

            {/* Marketing, SEO & Growth Routes */}
            <Route path="/services/seo" element={<SeoPage />} />
            <Route path="/services/local-seo" element={<LocalSeoPage />} />
            <Route path="/services/technical-seo" element={<TechnicalSeoPage />} />
            <Route path="/services/content-marketing" element={<ContentMarketingPage />} />
            <Route
              path="/services/social-media-marketing"
              element={<SocialMediaMarketingPage />}
            />
            <Route path="/services/lead-generation" element={<LeadGenerationPage />} />
            <Route
              path="/services/performance-marketing"
              element={<PerformanceMarketingPage />}
            />
            <Route path="/services/branding-strategy" element={<BrandingStrategyPage />} />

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