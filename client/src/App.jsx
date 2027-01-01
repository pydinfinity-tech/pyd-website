import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { api } from './api/client';
import { FALLBACK_SERVICES } from './data/fallbackContent';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ShowcasePage from './pages/ShowcasePage';
import { ALL_SERVICE_OFFERINGS } from './data/serviceOfferings';
import PortfolioPage from './pages/PortfolioPage';
import BonVoyageCaseStudyPage from './pages/BonVoyageCaseStudyPage';
import BharathCaseStudyPage from './pages/BharathCaseStudyPage';
import CareersPage from './pages/CareersPage';
import QuotePage from './pages/QuotePage';
import ContactPage from './pages/ContactPage';
import SignInPage from './pages/SignInPage';
import JobDetailPage from './pages/JobDetailPage';
import RoleDetailPage from './pages/RoleDetailPage';
import MyApplicationsPage from './pages/MyApplicationsPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

// Links from the earlier six-service layout
const OLD_SERVICE_LINKS = [
  ['/website-development', '/services/it-solutions'],
  ['/services/website-development', '/services/it-solutions'],
  ['/services/workflow-automation', '/services/it-solutions?type=process-automation'],
  ['/services/support-and-maintenance', '/services/it-solutions?type=it-support'],
  ['/services/brand-identity', '/services/digital-marketing?type=graphic-creatives'],
  ['/services/ads-and-social-media', '/services/digital-marketing?type=social-media']
];

const HOME_SECTION_IDS = ['top', 'services', 'portfolio', 'about', 'testimonials', 'careers', 'contact'];

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const location = useLocation();
  const activeSection = useActiveSection(HOME_SECTION_IDS, location.pathname === '/');

  useEffect(() => {
    api
      .getServices()
      .then((res) => {
        if (res.services?.length) {
          setServices(res.services);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar services={services} activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage services={services} />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/quote" element={<QuotePage services={services} />} />
          <Route path="/services" element={<ServicesPage services={services} />} />
          {ALL_SERVICE_OFFERINGS.map((offering) => (
            <Route
              key={offering.slug}
              path={offering.path}
              element={<ServiceDetailPage offering={offering} />}
            />
          ))}
          <Route path="/services/:slug" element={<ServicesPage services={services} />} />
          {OLD_SERVICE_LINKS.map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/work/bon-voyage" element={<BonVoyageCaseStudyPage />} />
          <Route path="/work/bharath-computer-systems" element={<BharathCaseStudyPage />} />
          <Route path="/careers" element={<CareersPage services={services} />} />
          <Route path="/careers/role/:id" element={<RoleDetailPage />} />
          <Route path="/careers/:slug" element={<JobDetailPage />} />
          <Route path="/careers/apply/:slug" element={<CareersPage services={services} />} />
          <Route path="/my-applications" element={<MyApplicationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/signin" element={<SignInPage key="signin" />} />
          <Route path="/signup" element={<SignInPage key="signup" mode="register" />} />
          <Route path="/support" element={<LegalPage type="support" />} />
          <Route path="/blog" element={<LegalPage type="blog" />} />
          <Route path="/seo-checklist" element={<LegalPage type="seoChecklist" />} />
          <Route path="/faqs" element={<LegalPage type="faqs" />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/cookies" element={<LegalPage type="cookies" />} />
          <Route path="/refund-policy" element={<LegalPage type="refund" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <FloatingActions />
      <CookieBanner />
    </>
  );
}
