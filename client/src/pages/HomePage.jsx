import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import {
  FALLBACK_HOME_FAQS,
  FALLBACK_PORTFOLIO,
  FALLBACK_TESTIMONIALS
} from '../data/fallbackContent';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import { PROMISES } from '../components/AboutHighlights';
import CareersBanner from '../components/CareersBanner';
import ServicesShowcase from '../components/ServicesShowcase';
import TechArcRibbon from '../components/TechArcRibbon';
import TestimonialSlider from '../components/TestimonialSlider';
import WorksCarousel from '../components/WorksCarousel';
import ContactSection from '../components/ContactSection';
import AddressMap from '../components/AddressMap';
import ImageSlot from '../components/ImageSlot';
import Button from '../components/Button';

export default function HomePage({ services }) {
  const [projects, setProjects] = useState(FALLBACK_PORTFOLIO);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    api.getPortfolio(false).then((r) => r.projects?.length && setProjects(r.projects)).catch(() => {});
    api.getTestimonials().then((r) => r.testimonials?.length && setTestimonials(r.testimonials)).catch(() => {});
  }, []);


  return (
    <div className="route-fade">
      <Seo
        title="Pydinfinity Solutions LLP | Digital Marketing & IT Company in Chennai"
        description="Pydinfinity Solutions LLP in Mogappair, Chennai builds websites, branding & UI/UX, local SEO, digital marketing, and CRM automation."
        canonicalPath="/"
        faqs={FALLBACK_HOME_FAQS}
      />

      {/* 1. Hero (Dark Navy) */}
      <Hero />

      {/* 2. Flowy Tech Icon Ribbon */}
      <section className="tech-flow-band" aria-label="Technologies and capabilities">
        <TechArcRibbon />
      </section>

      {/* 3. About us */}
      <section id="about" className="band about-band">
        <div className="container">
          <div className="about-layout">
            <div className="about-collage">
              <ImageSlot
                src="/images/slots/about-2.jpg"
                alt="PYD engineers collaborating on code"
                slotName="about-2"
                className="about-collage__slot about-collage__slot--wide"
                width={900}
                height={560}
              />
              <div className="about-collage__bottom">
                <ImageSlot
                  src="/images/slots/about-1.jpg"
                  alt="PYD designers sketching wireframes"
                  slotName="about-1"
                  className="about-collage__slot"
                  width={600}
                  height={400}
                />
                <ImageSlot
                  src="/images/slots/about-3.jpg"
                  alt="PYD meeting room in Chennai"
                  slotName="about-3"
                  className="about-collage__slot"
                  width={600}
                  height={400}
                />
              </div>
            </div>

            <div className="about-content">
              <h2 className="about-content__title">We build it, protect it and help it grow.</h2>
              <p className="about-content__subtitle">
                A Chennai team for IT, cybersecurity and digital marketing.
              </p>

              <ul className="about-promises">
                {PROMISES.map(({ title, text }) => (
                  <li key={title} className="about-promises__item">
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <Button variant="primary" to="/quote" className="about-content__cta">
                Get a quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Services (Dark Navy with White Two-Column Panel) */}
      <section id="services" className="band band--navy">
        <div className="container">
          <div className="section-header services-board__section-header">
            <h2>Our services</h2>
          </div>

          <ServicesShowcase />
        </div>
      </section>

      {/* 5. Portfolio / Our Works Focus Carousel (White) */}
      <section id="portfolio" className="band band--white works-section">
        <div className="container">
          <div className="section-header works-section__header">
            <h2>Our Works</h2>
          </div>
        </div>

        <WorksCarousel
          projects={projects}
          onSelectProject={setSelectedProject}
        />
      </section>

      {/* 6. Testimonial / What our clients say */}
      <section id="testimonials" className="band band--soft">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Testimonial</span>
            <h2>What our clients say</h2>
          </div>

          <TestimonialSlider testimonials={testimonials} />
        </div>
      </section>

      {/* 7. Careers Banner */}
      <section id="careers" className="band careers-banner-band" aria-labelledby="careers-heading">
        <div className="container careers-banner-band__container">
          <CareersBanner />
        </div>
      </section>

      {/* 8. Validated Contact Form & Address Map */}
      <section id="contact" className="band band--soft" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ paddingBottom: 56 }}>
          <div className="section-header">
            <span className="eyebrow">Contact us</span>
            <h2>Get in touch with our team</h2>
          </div>

          <ContactSection sourcePage="/" />
        </div>

        <AddressMap />
      </section>

      {/* Portfolio Project Quick Preview Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-card">
            <div className="modal-card__head">
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--blue-600)', textTransform: 'uppercase' }}>
                  {selectedProject.category}
                </div>
                <h3 style={{ marginTop: 4 }}>{selectedProject.name}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
            </div>
            <img
              src={selectedProject.image_url}
              alt={selectedProject.name}
              style={{ width: '100%', borderRadius: 12, marginBottom: 16 }}
            />
            <p>{selectedProject.summary}</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
              <Button variant="primary" to="/contact" onClick={() => setSelectedProject(null)}>
                Request Similar Project
              </Button>
              <Button variant="secondary" to="/portfolio" onClick={() => setSelectedProject(null)}>
                See All Our Works
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
