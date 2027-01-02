import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function TestimonialSlider({ testimonials }) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className="testimonial-grid-2">
      {testimonials.map((item) => (
        <article key={item.id} className="testimonial-card">
          <span className="eyebrow">{item.category}</span>
          <h3 style={{ margin: '6px 0 12px', fontSize: 21 }}>{item.company}</h3>
          {item.quote && item.rating && (
            <div className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
              <span style={{ position: 'relative', display: 'inline-block', color: '#D5DBE8' }} aria-hidden="true">
                ★★★★★
                <span style={{ position: 'absolute', left: 0, top: 0, width: `${item.rating * 20}%`, overflow: 'hidden', whiteSpace: 'nowrap', color: '#F5B301' }}>
                  ★★★★★
                </span>
              </span>
            </div>
          )}
          <p className="testimonial-card__text">{item.quote ? `“${item.quote}”` : item.summary}</p>
          {item.quote && item.client_name && <strong style={{ display: 'block', marginBottom: 12 }}>— {item.client_name}</strong>}
          <Link to={item.detail_url} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
            View the work <ArrowRight size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}
