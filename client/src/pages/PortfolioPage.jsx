import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { FALLBACK_PORTFOLIO } from '../data/fallbackContent';
import Seo from '../components/Seo';
import Button from '../components/Button';

export default function PortfolioPage() {
  const [projects, setProjects] = useState(FALLBACK_PORTFOLIO);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.getPortfolio(false).then((r) => r.projects?.length && setProjects(r.projects)).catch(() => {});
  }, []);

  return (
    <div className="route-fade">
      <Seo
        title="Our Works | Pydinfinity Solutions LLP"
        description="See the website and local SEO work Pydinfinity Solutions LLP has delivered for Bon Voyage Travels and Bharath Computer Systems."
        canonicalPath="/portfolio"
      />

      <section className="band band--navy" style={{ paddingBlock: '56px 64px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>Our Works</span>
          </nav>
          <h1 style={{ color: '#ffffff' }}>Our Works: Websites, Branding &amp; Marketing Projects</h1>
          <p style={{ maxWidth: '56ch', marginTop: 14 }}>
            Client projects we have delivered, from website design to local SEO.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div className="portfolio-grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 480px))', justifyContent: 'center' }}>
            {projects.map((project, idx) =>
              project.detail_url ? (
                <Link
                  key={project.id || project.name}
                  to={project.detail_url}
                  className="portfolio-tile"
                  data-rgb-slot={`portfolio-${idx + 1}`}
                >
                  <img src={project.image_url} alt={`${project.name} — ${project.category}`} loading="lazy" />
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
                  <img src={project.image_url} alt={`${project.name} — ${project.category}`} loading="lazy" />
                  <div className="portfolio-tile__overlay">
                    <div className="portfolio-tile__cat">{project.category}</div>
                    <div className="portfolio-tile__name">{project.name}</div>
                  </div>
                </button>
              )
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: 42 }}>
            <Button variant="primary" to="/contact">
              Start a Project With Us
            </Button>
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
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
              <button type="button" className="icon-btn" aria-label="Close modal" onClick={() => setSelected(null)}>
                ✕
              </button>
            </div>
            <img src={selected.image_url} alt={selected.name} style={{ width: '100%', borderRadius: 12, marginBottom: 16 }} />
            <p>{selected.summary}</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              <Button variant="primary" to="/contact" onClick={() => setSelected(null)}>
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
