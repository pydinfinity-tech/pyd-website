import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEGMENT_STYLE } from './serviceIcons';

/** Photo card for one of the three service segments. */
export default function SegmentCard({ segment, active = false, compact = false }) {
  const { Icon, image, accent, deep } = SEGMENT_STYLE[segment.slug];
  return (
    <Link
      to={`/services/${segment.slug}`}
      preventScrollReset={compact}
      className={`seg-card${compact ? ' seg-card--compact' : ''}${active ? ' seg-card--active' : ''}`}
      style={{ '--accent': accent, '--deep': deep }}
      aria-current={active ? 'true' : undefined}
    >
      <img src={image} alt="" loading="lazy" />
      <span className="seg-card__body">
        <span className="seg-card__icon"><Icon size={26} strokeWidth={1.8} /></span>
        <span className="seg-card__title">{segment.title}</span>
        <span className="seg-card__count">
          {segment.items.length} services <ArrowRight size={15} />
        </span>
      </span>
    </Link>
  );
}
