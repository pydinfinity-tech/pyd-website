import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { getWhatsAppUrl } from '../api/client';
import Seo from '../components/Seo';
import Button from '../components/Button';
import JourneySteps from '../components/JourneySteps';
import { STEPS } from '../components/AboutHighlights';
import { WhatsAppIcon } from '../components/Icons';
import { SERVICE_STORIES } from '../data/serviceStories';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage({ offering }) {
  const story = offering && SERVICE_STORIES[offering.slug];
  if (!story) return <NotFoundPage />;

  return (
    <div className="route-fade">
      <Seo
        title={offering.metaTitle}
        description={offering.metaDescription}
        canonicalPath={offering.path}
        service={{
          title: offering.title,
          summary: offering.description,
          meta_description: offering.metaDescription
        }}
      />

      <section className="band story">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/#services">Services</Link>
            <span>/</span>
            <span aria-current="page">{offering.title}</span>
          </nav>

          <div className="story__grid">
            <div>
              <p className="story__category">{offering.categoryLabel}</p>
              <h1>{story.headline}</h1>
              <p className="story__intro">{story.intro}</p>
              <ul className="story__features">
                {story.features.map((feature) => (
                  <li key={feature}><span><Check size={15} strokeWidth={3} /></span>{feature}</li>
                ))}
              </ul>
              <div className="story__actions">
                <Button variant="primary" to="/contact">Contact us</Button>
                <Button
                  variant="secondary"
                  href={getWhatsAppUrl(`Hi Pydinfinity Solutions LLP, I'm interested in ${offering.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp us</span>
                </Button>
              </div>
              {story.proof && (
                <Link to={story.proof.to} className="story__proof">
                  {story.proof.text} <ArrowRight size={16} />
                </Link>
              )}
            </div>

            <div className="story__art">
              <img src={story.image} alt={offering.title} width="1200" height="675" />
            </div>
          </div>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div className="section-header">
            <h2>What we do for you</h2>
          </div>
          <div className="part-grid">
            {story.parts.map((part) => (
              <article key={part.title} className="part-card">
                <img src={part.image} alt={part.title} width="900" height="506" loading="lazy" />
                <div>
                  <h3>{part.title}</h3>
                  <p>{part.text}</p>
                  <ul>
                    {part.points.map((point) => (
                      <li key={point}><Check size={15} strokeWidth={3} />{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--soft">
        <div className="container">
          <div className="section-header">
            <h2>How it helps your business</h2>
          </div>
          <div className="benefit-grid">
            {story.benefits.map((b) => (
              <article key={b.title} className="benefit-card">
                <img src={b.image} alt="" loading="lazy" />
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--navy">
        <div className="container">
          <div className="section-header">
            <h2>Hand us your project. Here is what happens.</h2>
          </div>
          <JourneySteps steps={STEPS} />
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 40 }}>
            <Button variant="primary" to="/contact">Start your project</Button>
            <Button variant="outline-nav" to={offering.parentSegmentPath}>Explore {offering.parentSegmentLabel}</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
