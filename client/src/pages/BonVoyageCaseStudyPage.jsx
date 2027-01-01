import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/Button';

const LIVE_URL = 'https://bonvoyagetourism.in/';

const FEATURES = [
  'Dynamic Travel Package Listings',
  'Advanced Destination & Category Filters',
  'Interactive Destination Navigation',
  'Responsive Travel Website Design',
  'Custom Trip Planning Requests',
  'Corporate Travel & MICE Solutions',
  'WhatsApp Enquiry Integration',
  'Custom Travel Enquiry Forms',
  'Flight Search Interface',
  'Seasonal Offers & Promotional Sections',
  'On-Page SEO & Keyword Optimisation',
  'Search Engine Indexing & Sitemap Configuration'
];

export default function BonVoyageCaseStudyPage() {
  return (
    <div className="route-fade bv-page">
      <Seo
        title="Travel Agency Website Design & Booking Enquiry Experience | Bon Voyage Travels & Tours"
        description="Bon Voyage Travels & Tours offers holidays, flights and travel services. We designed a bright, easy-to-browse website that helps travellers discover packages, search flights, view seasonal deals and send an enquiry in a few taps."
        canonicalPath="/work/bon-voyage"
      />

      <section className="bv-section">
        <div className="container bv-container">
          <nav className="bv-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#portfolio">Our Work</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Bon Voyage Travels &amp; Tours</span>
          </nav>

          <div className="bv-layout">
            {/* Left column: logo, heading, description, checklist, CTAs */}
            <div className="bv-content">
              <div className="bv-logo-card">
                <img
                  src="/images/bon-voyage-logo.png"
                  alt="Bon Voyage Travels & Tours — Your Gateway to the World"
                  className="bv-logo"
                  width={215}
                  height={110}
                />
              </div>

              <h1 className="bv-heading">
                Travel Agency Website Design &amp; Booking Enquiry Experience
              </h1>

              <p className="bv-description">
                Bon Voyage Travels &amp; Tours offers holidays, flights and travel services. We designed a bright, easy-to-browse website that helps travellers discover packages, search flights, view seasonal deals and send an enquiry in a few taps.
              </p>

              <ul className="bv-checklist" aria-label="Project features">
                {FEATURES.map((item) => (
                  <li key={item} className="bv-checklist__item">
                    <span className="bv-checklist__icon" aria-hidden="true">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bv-actions">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bv-btn-visit"
                  aria-label="Visit website for Bon Voyage Travels & Tours (opens in a new tab)"
                >
                  <span>Visit website</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <Button variant="secondary" to="/contact">
                  Start your project
                </Button>
              </div>

              <Link to="/#portfolio" className="bv-back-link">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to our work</span>
              </Link>
            </div>

            {/* Right column: website screenshot showcase */}
            <div className="bv-gallery" aria-label="Bon Voyage Travels & Tours website screenshots">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bv-shot bv-shot--hero"
                aria-label="Open the Bon Voyage Travels & Tours live website — Hero and Services dropdown (opens in a new tab)"
              >
                <img
                  src="/images/bon-voyage-shot-hero.png"
                  alt="Bon Voyage Travels & Tours homepage hero slider with navigation bar and Services dropdown menu"
                  width={640}
                  height={342}
                />
              </a>

              <div className="bv-gallery__bottom">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bv-shot bv-shot--deals"
                  aria-label="Open the Bon Voyage Travels & Tours live website — Flight search and seasonal deals (opens in a new tab)"
                >
                  <img
                    src="/images/bon-voyage-shot-deals.png"
                    alt="Flight search panel and Deals this season cards with seasonal offer codes"
                    width={378}
                    height={219}
                  />
                </a>

                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bv-shot bv-shot--packages"
                  aria-label="Open the Bon Voyage Travels & Tours live website — Holiday package listings (opens in a new tab)"
                >
                  <img
                    src="/images/bon-voyage-shot-packages.png"
                    alt="Holiday package listings with category filter tabs, Get best price requests, and WhatsApp enquiry buttons"
                    width={298}
                    height={236}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
