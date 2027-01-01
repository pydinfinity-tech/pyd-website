import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { getWhatsAppUrl } from '../api/client';
import Seo from '../components/Seo';
import Button from '../components/Button';
import SegmentCard from '../components/SegmentCard';
import { SEGMENT_STYLE, TYPE_ICONS } from '../components/serviceIcons';
import { WhatsAppIcon } from '../components/Icons';
import NotFoundPage from './NotFoundPage';

function TypeDialog({ segment, item, onClose }) {
  const Icon = TYPE_ICONS[item.slug];
  const { accent, deep } = SEGMENT_STYLE[segment.slug];

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="svc-dialog" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="svc-dialog__card" role="dialog" aria-modal="true" aria-labelledby="svc-title" style={{ '--accent': accent, '--deep': deep }}>
        <header className="svc-dialog__head">
          <button type="button" className="svc-dialog__close" aria-label="Close" onClick={onClose} autoFocus>
            <X size={20} />
          </button>
          <span className="svc-dialog__icon"><Icon size={34} strokeWidth={1.6} /></span>
          <span className="svc-dialog__segment">{segment.title}</span>
          <h2 id="svc-title">{item.title}</h2>
          <p>{item.description}</p>
        </header>
        <div className="svc-dialog__body">
          <h3>What you get</h3>
          <ul>
            {item.includes.map((line) => (
              <li key={line}><span><Check size={15} strokeWidth={3} /></span>{line}</li>
            ))}
          </ul>
          <div className="svc-dialog__actions">
            <Button variant="primary" to={`/quote?service=${item.slug}`}>Book a quote</Button>
            <Button
              variant="secondary"
              href={getWhatsAppUrl(`Hi Pydinfinity Solutions LLP, I'm interested in ${item.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp us</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage({ services }) {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const segment = slug ? services.find((s) => s.slug === slug) : services[0];

  if (!segment) return <NotFoundPage />;

  const open = segment.items.find((t) => t.slug === params.get('type'));
  const setType = (type) => setParams(type ? { type } : {}, { replace: true, preventScrollReset: true });
  const { accent } = SEGMENT_STYLE[segment.slug];

  return (
    <div className="route-fade">
      <Seo
        title={slug ? segment.meta_title : 'IT, Cybersecurity & Digital Marketing Services | PYD Chennai'}
        description={slug ? segment.meta_description : 'Explore IT solutions, cybersecurity and digital marketing services by Pydinfinity Solutions LLP in Chennai.'}
        canonicalPath={slug ? `/services/${segment.slug}` : '/services'}
        service={slug ? segment : null}
      />

      <section className="band band--navy svc-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Services</span>
          </nav>
          <h1>Build. Protect. Grow.</h1>
          <div className="seg-grid">
            {services.map((s) => (
              <SegmentCard key={s.slug} segment={s} active={s.slug === segment.slug} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="band band--soft">
        <div className="container">
          <div className="section-header">
            <h2>{segment.heading}</h2>
          </div>
          <div className="tile-grid" style={{ '--accent': accent }}>
            {segment.items.map((item) => {
              const Icon = TYPE_ICONS[item.slug];
              return (
                <button key={item.slug} type="button" className="tile" onClick={() => setType(item.slug)} aria-haspopup="dialog">
                  <span className="tile__icon"><Icon size={30} strokeWidth={1.6} /></span>
                  <span className="tile__title">{item.title}</span>
                  <ArrowUpRight className="tile__arrow" size={18} />
                </button>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Button variant="primary" to={`/quote?service=${segment.slug}`}>Book a quote</Button>
          </div>
        </div>
      </section>

      {open && <TypeDialog segment={segment} item={open} onClose={() => setType(null)} />}
    </div>
  );
}
