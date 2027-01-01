import { useState } from 'react';
import { ChevronDown, ExternalLink, Play } from 'lucide-react';

export default function VideoDemoCard({ demo }) {
  const [open, setOpen] = useState(false);
  const panelId = `demo-${demo.videoId}`;

  return (
    <article className="demo-card">
      <img className="demo-card__image" src={demo.image} alt={`${demo.name} preview`} loading="lazy" />
      <div className="demo-card__body">
        <span className="demo-card__tag">{demo.tag}</span>
        <h3>{demo.name}</h3>
        <button type="button" className="demo-card__more" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
          {open ? 'Less info' : 'More info'}
          <ChevronDown size={16} />
        </button>
        {open && (
          <div id={panelId} className="demo-card__panel">
            <p>{demo.description}</p>
            <a className="btn btn--primary" href={demo.url} target="_blank" rel="noopener noreferrer">
              <Play size={16} fill="currentColor" />
              <span>Video Demo</span>
              <ExternalLink size={14} aria-label="(opens in a new tab)" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
