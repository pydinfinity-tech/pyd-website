import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { FALLBACK_CAREERS } from '../data/fallbackContent';
import Seo from '../components/Seo';
import ImageSlot from '../components/ImageSlot';
import ApplyModal from '../components/ApplyModal';
import Button from '../components/Button';

export default function CareersPage() {
  const { slug } = useParams();
  const [jobs, setJobs] = useState(FALLBACK_CAREERS);
  const [applyOpen, setApplyOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.getJobs().then((r) => r.jobs?.length && setJobs(r.jobs)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!slug) return;
    const match = jobs.find((j) => j.slug === slug);
    if (match) {
      setSelectedJob(match);
      setApplyOpen(true);
    }
  }, [slug, jobs]);

  const q = query.trim().toLowerCase();
  const visibleJobs = jobs.filter((j) => !q || `${j.title} ${j.author} ${(j.skills || []).join(' ')}`.toLowerCase().includes(q));

  return (
    <div className="route-fade">
      <Seo
        title="Careers | Find Your Opportunity | Pydinfinity Solutions LLP Chennai"
        description="Explore open full-stack developer, SEO strategist, UI/UX designer, and automation roles at Pydinfinity Solutions LLP in Mogappair, Chennai."
        canonicalPath="/careers"
      />

      <section className="band band--navy" style={{ paddingBlock: '56px 64px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--slate-400)' }}>
            <Link to="/" style={{ color: '#93C5FD' }}>Home</Link>
            <span>/</span>
            <span aria-current="page" style={{ color: '#ffffff' }}>Careers</span>
          </nav>
          <h1 style={{ color: '#ffffff' }}>Find your opportunity at Pydinfinity Solutions LLP</h1>
          <p style={{ maxWidth: '58ch', marginTop: 14 }}>
            Join our collaborative team in Mogappair, Chennai building high-speed web experiences, search growth engines, and automated client workflows.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div className="field job-search">
            <label htmlFor="job-search">Search jobs by title or skill</label>
            <input id="job-search" type="search" placeholder="e.g. Python, Java, Power BI" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          {visibleJobs.length === 0 && <p>No openings match “{query}”.</p>}
          <div className="careers-grid-3">
            {visibleJobs.map((job, idx) => (
              <article
                key={job.slug || job.id || job.title}
                className="career-card"
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 14,
                  padding: 18,
                  background: 'var(--card-soft)'
                }}
              >
                <ImageSlot
                  src={job.image_url || `/images/slots/career-${(idx % 3) + 1}.jpg`}
                  alt={job.title}
                  slotName={`career-${idx + 1}`}
                  className="career-card__img"
                />
                <div className="career-card__meta">
                  <span>{job.location}</span>
                  <span>{job.type}</span>
                </div>
                <h2 style={{ fontSize: 20, marginBottom: 10 }}>
                  <Link to={`/careers/${job.slug}`}>{job.title}</Link>
                </h2>
                <p style={{ fontSize: 14.5, flex: 1 }}>{job.description}</p>
                <Button variant="primary" size="sm" to={`/careers/${job.slug}`}>
                  View Details &amp; Apply
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ApplyModal
        open={applyOpen}
        initialJob={selectedJob}
        onClose={() => {
          setApplyOpen(false);
          setSelectedJob(null);
          if (slug) navigate(`/careers/${slug}`, { replace: true });
        }}
      />
    </div>
  );
}
