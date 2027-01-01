import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/Button';

const CHECKLIST_ITEMS = [
  '20 Google Business posts',
  'Review management',
  'Monthly keyword research',
  'Profile visual refresh',
  'Local area targeting',
  'New shop and job photos',
  'Event and offer posts',
  'Keyword-based descriptions'
];

const BAR_DATA = [
  { id: 'sept', label: 'Sept (before)', value: 51, pct: Math.round((51 / 74) * 100), isHighlight: false },
  { id: 'oct', label: 'Oct', value: 69, pct: Math.round((69 / 74) * 100), isHighlight: true },
  { id: 'nov', label: 'Nov', value: 74, pct: 100, isHighlight: true }
];

const PROOF_IMAGES = [
  {
    src: '/images/bharath-proof-sept.png',
    caption: 'September: 51 calls',
    alt: 'Google Business Profile Performance screenshot showing 51 calls in September 2026',
    width: 486,
    height: 244
  },
  {
    src: '/images/bharath-proof-oct.png',
    caption: 'October: 69 calls',
    alt: 'Google Business Profile Performance screenshot showing 69 calls in October 2026',
    width: 490,
    height: 267
  },
  {
    src: '/images/bharath-proof-nov.png',
    caption: 'November: 74 calls',
    alt: 'Google Business Profile Performance screenshot showing 74 calls in November 2026',
    width: 490,
    height: 284
  }
];

export default function BharathCaseStudyPage() {
  const [activeProofIndex, setActiveProofIndex] = useState(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  const openLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl || null;
    setActiveProofIndex(index);
  };

  const closeLightbox = () => {
    setActiveProofIndex(null);
    if (lastTriggerRef.current) {
      window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
    }
  };

  useEffect(() => {
    if (activeProofIndex === null) return undefined;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveProofIndex((prev) => (prev + 1) % PROOF_IMAGES.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveProofIndex((prev) => (prev - 1 + PROOF_IMAGES.length) % PROOF_IMAGES.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProofIndex]);

  const activeProof = activeProofIndex !== null ? PROOF_IMAGES[activeProofIndex] : null;

  return (
    <div className="route-fade bcs-page">
      <Seo
        title="Bharath Computer Systems: Google Business Profile Optimisation | Pydinfinity Solutions LLP"
        description="Local SEO and Google Business Profile optimisation for Bharath Computer Systems in Mogappair West, Chennai — growing monthly calls from 51 to 74 (+45%) in two months."
        canonicalPath="/work/bharath-computer-systems"
      />

      <section className="bcs-section">
        <div className="container bcs-container">
          <nav className="bcs-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#portfolio">Our Work</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Bharath Computer Systems</span>
          </nav>

          {/* 1–4. Client name, Heading, Intro, Checklist + Sample Post Creative */}
          <div className="bcs-hero">
            <div className="bcs-hero__text">
              <div className="bcs-client-name">Bharath Computer Systems</div>
              <span className="bcs-accent-bar" aria-hidden="true" />
              <h1 className="bcs-heading">Google Business Profile Optimisation</h1>
              <p className="bcs-intro">
                A computer service shop in Mogappair West, Chennai, partnered with us to grow calls. Over October and November 2026, we improved its Business Profile with regular posts, keyword research and local targeting. Monthly calls rose from 51 to 74.
              </p>

              <ul className="bcs-checklist" aria-label="Optimisation checklist">
                {CHECKLIST_ITEMS.map((item) => (
                  <li key={item} className="bcs-checklist__item">
                    <span className="bcs-checklist__icon" aria-hidden="true">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bcs-hero__media">
              <div className="bcs-post-card">
                <img
                  src="/images/bharath-post.png"
                  alt="Sample Google Business Profile post creative for Bharath Computer Systems showcasing Windows 10 installation before and after photos"
                  width={598}
                  height={747}
                />
              </div>
            </div>
          </div>

          {/* 5. Results Panel with real HTML/CSS bar chart */}
          <section className="bcs-results" aria-labelledby="bcs-results-heading">
            <div className="bcs-results__copy">
              <h2 id="bcs-results-heading" className="bcs-results__title">
                Calls from the Business Profile
              </h2>
              <div className="bcs-results__stat">+45%</div>
              <p className="bcs-results__sub">November vs September 2026</p>
            </div>

            <figure
              className="bcs-chart"
              aria-label="Monthly calls from Google Business Profile: September before 51 calls, October 69 calls, November 74 calls"
            >
              <div className="bcs-chart__bars">
                {BAR_DATA.map((bar) => (
                  <div key={bar.id} className="bcs-chart__col">
                    <span className="bcs-chart__value">{bar.value}</span>
                    <div className="bcs-chart__track">
                      <div
                        className={`bcs-chart__bar${bar.isHighlight ? ' bcs-chart__bar--yellow' : ' bcs-chart__bar--before'}`}
                        style={{ height: `${bar.pct}%` }}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="bcs-chart__label">{bar.label}</span>
                  </div>
                ))}
              </div>
            </figure>
          </section>

          {/* 6. Proof from Google Business Profile (clickable to enlarge) */}
          <section className="bcs-proof" aria-labelledby="bcs-proof-heading">
            <h2 id="bcs-proof-heading" className="bcs-proof__heading">
              Proof from Google Business Profile
            </h2>

            <div className="bcs-proof__grid">
              {PROOF_IMAGES.map((proof, idx) => (
                <figure key={proof.caption} className="bcs-proof__item">
                  <button
                    type="button"
                    className="bcs-proof__btn"
                    onClick={(e) => openLightbox(idx, e.currentTarget)}
                    aria-label={`Enlarge screenshot: ${proof.caption}`}
                  >
                    <img
                      src={proof.src}
                      alt={proof.alt}
                      width={proof.width}
                      height={proof.height}
                      loading="lazy"
                    />
                    <span className="bcs-proof__zoom" aria-hidden="true">
                      <ZoomIn size={16} />
                      <span>Enlarge</span>
                    </span>
                  </button>
                  <figcaption className="bcs-proof__caption">{proof.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* 7. Back link & Start your project CTA */}
          <div className="bcs-footer-bar">
            <Link to="/#portfolio" className="bcs-back-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to our work</span>
            </Link>

            <Button variant="primary" to="/contact" className="bcs-cta-btn">
              Start your project
            </Button>
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal for GBP Proof Screenshots */}
      {activeProof && (
        <div
          className="bcs-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged proof screenshot: ${activeProof.caption}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="bcs-lightbox__panel">
            <div className="bcs-lightbox__head">
              <div className="bcs-lightbox__caption">{activeProof.caption}</div>
              <button
                ref={closeBtnRef}
                type="button"
                className="bcs-lightbox__close"
                aria-label="Close enlarged screenshot"
                onClick={closeLightbox}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="bcs-lightbox__media">
              <img
                src={activeProof.src}
                alt={activeProof.alt}
                className="bcs-lightbox__img"
              />
            </div>

            <div className="bcs-lightbox__nav">
              <button
                type="button"
                className="bcs-lightbox__nav-btn"
                aria-label="Previous screenshot"
                onClick={() =>
                  setActiveProofIndex((prev) => (prev - 1 + PROOF_IMAGES.length) % PROOF_IMAGES.length)
                }
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="bcs-lightbox__counter">
                {activeProofIndex + 1} / {PROOF_IMAGES.length}
              </span>
              <button
                type="button"
                className="bcs-lightbox__nav-btn"
                aria-label="Next screenshot"
                onClick={() => setActiveProofIndex((prev) => (prev + 1) % PROOF_IMAGES.length)}
              >
                <span>Next</span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
