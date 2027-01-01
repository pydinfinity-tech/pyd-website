import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { FALLBACK_PORTFOLIO } from '../data/fallbackContent';
import { VIDEO_DEMOS } from '../data/videoDemos';
import VideoDemoCard from '../components/VideoDemoCard';
import Seo from '../components/Seo';
import Button from '../components/Button';

export default function ShowcasePage() {
  const [projects, setProjects] = useState(FALLBACK_PORTFOLIO);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api
      .getPortfolio(false)
      .then((r) => r.projects?.length && setProjects(r.projects))
      .catch(() => {});
  }, []);

  return (
    <div className="route-fade">
      <Seo
        title="Live Demos & Project Showcase | Pydinfinity Solutions LLP"
        description="Explore our project work and video demos across web, app, software, AI, advanced technology, and cloud services."
        canonicalPath="/showcase"
      />

      <section className="band band--navy service-offering-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/#services">Services</Link>
            <span>/</span>
            <span aria-current="page">Live Demos &amp; Project Showcase</span>
          </nav>

          <p className="service-offering-hero__category">IT services</p>
          <h1>Live Demos &amp; Project Showcase</h1>
          <p className="service-offering-hero__desc">
            Watch our demos and explore our project work across websites, custom software, AI automation, advanced technology, and cloud systems.
          </p>
          <Button variant="primary" to="/contact">Contact us</Button>
        </div>
      </section>

      <section className="band band--soft" aria-labelledby="showcase-demos-heading">
        <div className="container">
          <div className="showcase-section-head">
            <h2 id="showcase-demos-heading">Live demos</h2>
            <p>Choose a project, read what it does and watch it in action.</p>
          </div>

          <div className="demo-grid">
            {VIDEO_DEMOS.map((demo) => (
              <VideoDemoCard key={demo.videoId} demo={demo} />
            ))}
          </div>
        </div>
      </section>

      <section className="band band--white" aria-labelledby="showcase-projects-heading">
        <div className="container">
          <div className="showcase-section-head">
            <h2 id="showcase-projects-heading">Project work</h2>
            <p>Projects featured in our portfolio.</p>
          </div>

          <div className="portfolio-grid-3">
            {projects.map((project, idx) =>
              project.detail_url ? (
                <Link
                  key={project.id || project.name}
                  to={project.detail_url}
                  className="portfolio-tile"
                  data-rgb-slot={`portfolio-${idx + 1}`}
                >
                  <img
                    src={project.image_url}
                    alt={`${project.name} — ${project.category}`}
                    loading="lazy"
                  />
                  <div className="portfolio-tile__overlay">
                    <div className="portfolio-tile__cat">{project.category}</div>
                    <div className="portfolio-tile__name">{project.name}</div>
                  </div>
                </Link>
              ) : (
                <button
                  key={project.id || project.name}
                  type="button"
                  className="portfolio-tile"
                  data-rgb-slot={`portfolio-${idx + 1}`}
                  onClick={() => setSelected(project)}
                >
                  <img
                    src={project.image_url}
                    alt={`${project.name} — ${project.category}`}
                    loading="lazy"
                  />
                  <div className="portfolio-tile__overlay">
                    <div className="portfolio-tile__cat">{project.category}</div>
                    <div className="portfolio-tile__name">{project.name}</div>
                  </div>
                </button>
              )
            )}
          </div>

          <div className="service-offering-cta" style={{ justifyContent: 'center', borderTop: 0, paddingTop: 12 }}>
            <Button variant="primary" to="/contact">Contact us</Button>
            <Link to="/portfolio" className="service-offering-back">
              View full portfolio →
            </Link>
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="modal-card">
            <div className="modal-card__head">
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--blue-600)', textTransform: 'uppercase' }}>
                  {selected.category}
                </div>
                <h3 style={{ marginTop: 4 }}>{selected.name}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
            </div>
            <img
              src={selected.image_url}
              alt={selected.name}
              style={{ width: '100%', borderRadius: 12, marginBottom: 16 }}
            />
            <p>{selected.summary}</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
              <Button variant="primary" to="/contact" onClick={() => setSelected(null)}>
                Contact us
              </Button>
              <Button variant="secondary" to="/portfolio" onClick={() => setSelected(null)}>
                See All Our Works
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
