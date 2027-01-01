import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FALLBACK_CAREERS } from '../data/fallbackContent';
import Seo from '../components/Seo';
import ApplyModal from '../components/ApplyModal';
import CareersCarousels from '../components/CareersCarousels';
import JourneySteps from '../components/JourneySteps';
import { CAREER_TRACKS } from '../data/careerTracks';

const TABS = [['', 'All roles'], ['Internship', 'Internships'], ['Freelance', 'Freelance']];
const STEPS = [
  { title: 'Register', text: 'Create your free account.' },
  { title: 'Apply', text: 'Pick a role and add your resume.' },
  { title: 'Talk with us', text: 'A short chat about your skills.' },
  { title: 'Start', text: 'Join a real project.' }
];

export default function CareersPage({ services }) {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [applyJob, setApplyJob] = useState(null);
  const kind = params.get('type') || '';

  // /careers/apply/:slug opens the application form
  useEffect(() => {
    setApplyJob(FALLBACK_CAREERS.find((j) => j.slug === slug) || null);
  }, [slug]);

  const chooseKind = (value) => setParams(value ? { type: value } : {}, { replace: true, preventScrollReset: true });

  const filteredTracks = kind
    ? CAREER_TRACKS.filter((t) => t.badge.toLowerCase() === kind.toLowerCase())
    : CAREER_TRACKS;

  return (
    <div className="route-fade">
      <Seo
        title="Internships & Freelance Work in Chennai | Grow With Us | PYD"
        description="Internship and freelance opportunities in IT, cybersecurity and digital marketing at Pydinfinity Solutions LLP, Chennai."
        canonicalPath="/careers"
      />

      <section className="career-hero">
        <img src="/images/slots/career-3.jpg" alt="Young professionals working together on a project" />
        <Link to="/" className="back-link career-hero__back">
          <ArrowLeft size={18} /> Back to home
        </Link>
        <div className="container">
          <h1>Grow With Us</h1>
          <p>Internships and freelance projects in IT, cybersecurity and digital marketing.</p>
          <a
            href="#openings"
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('openings')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            See open roles <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section id="openings" className="band cc-band openings">
        <div className="container cc-band__container">
          <div className="seg-tabs" role="group" aria-label="Type of opportunity" style={{ marginBottom: 40 }}>
            {TABS.map(([value, label]) => (
              <button key={label} type="button" className={kind === value ? 'is-active' : ''} aria-pressed={kind === value} onClick={() => chooseKind(value)}>
                {label}
              </button>
            ))}
          </div>

          <CareersCarousels tracks={filteredTracks} />
        </div>
      </section>

      <section className="band band--navy">
        <div className="container">
          <div className="section-header">
            <h2>From application to first project</h2>
          </div>
          <JourneySteps steps={STEPS} />
        </div>
      </section>

      <ApplyModal
        open={Boolean(applyJob)}
        initialJob={applyJob}
        onClose={() => {
          setApplyJob(null);
          if (slug) navigate(`/careers/${slug}`, { replace: true });
        }}
      />
    </div>
  );
}
