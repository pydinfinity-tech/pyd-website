import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { FALLBACK_CAREERS } from '../data/fallbackContent';
import Seo from '../components/Seo';
import Button from '../components/Button';
import { SEGMENT_STYLE } from '../components/serviceIcons';
import NotFoundPage from './NotFoundPage';

export default function JobDetailPage() {
  const { slug } = useParams();
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const [applied, setApplied] = useState(false);
  const job = FALLBACK_CAREERS.find((j) => j.slug === slug);

  useEffect(() => {
    setApplied(false);
    if (!user) return;
    api
      .getMyApplications()
      .then((res) => setApplied((res.applications || []).some((a) => a.job_slug === slug)))
      .catch(() => {});
  }, [user, slug]);

  if (!job) return <NotFoundPage />;

  const apply = () => {
    const target = `/careers/apply/${job.slug}`;
    if (user) {
      navigate(target);
      return;
    }
    navigate('/signin', {
      state: { from: target, prompt: `Please sign in to apply for ${job.title}. New here? Sign up first.` }
    });
  };

  const applyButton = applied ? (
    <Button variant="secondary" to="/my-applications">Applied ✓ View status</Button>
  ) : (
    <Button variant="primary" onClick={apply} disabled={!ready}>Apply Now</Button>
  );

  const info = [
    ['Opportunity', job.kind],
    ['Service area', SEGMENT_STYLE[job.segment].title],
    ['Duration', job.duration],
    ['Location', job.location]
  ];

  return (
    <div className="route-fade">
      <Seo title={`${job.title} | Careers | Pydinfinity Solutions LLP`} description={job.description} canonicalPath={`/careers/${job.slug}`} />

      <section className="band band--soft">
        <div className="container job-detail">
          <Link to="/careers" className="job-detail__back">← All opportunities</Link>

          <article className="job-detail__card">
            <header className="job-detail__head">
              <h1>{job.title}</h1>
              <p>{job.location}</p>
              <span className="job-detail__badge">{job.kind}</span>
              <div>{applyButton}</div>
            </header>

            <h2 className="job-detail__title">About the role</h2>
            <p>{job.description}</p>

            <h3>What you will do</h3>
            <ul>{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>

            <h3>Who can apply</h3>
            <ul>
              {job.qualifications.map((q) => <li key={q}>{q}</li>)}
            </ul>

            <h2 className="job-detail__title">Required Skills</h2>
            <div className="job-detail__skills">{job.skills.map((s) => <span key={s}>{s}</span>)}</div>

            <div className="job-detail__apply">{applyButton}</div>

            <h2 className="job-detail__title">Details</h2>
            <dl className="job-detail__info">
              {info.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </article>
        </div>
      </section>
    </div>
  );
}
