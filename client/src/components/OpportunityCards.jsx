import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FALLBACK_CAREERS } from '../data/fallbackContent';

const CARDS = [
  { kind: 'Internship', title: 'Internships', text: 'Start your career on live client projects.', image: '/images/slots/about-2.jpg', cta: 'Explore internships' },
  { kind: 'Freelance', title: 'Freelance Projects', text: 'Bring your skill. Work project by project.', image: '/images/slots/about-1.jpg', cta: 'Explore freelance work' }
];

export default function OpportunityCards() {
  return (
    <div className="opp-grid">
      {CARDS.map((card) => (
        <Link key={card.kind} to={`/careers?type=${card.kind}`} className="opp-card">
          <img src={card.image} alt="" loading="lazy" />
          <span className="opp-card__body">
            <span className="opp-card__count">{FALLBACK_CAREERS.filter((j) => j.kind === card.kind).length} open roles</span>
            <span className="opp-card__title">{card.title}</span>
            <span className="opp-card__text">{card.text}</span>
            <span className="opp-card__cta">{card.cta} <ArrowRight size={16} /></span>
          </span>
        </Link>
      ))}
    </div>
  );
}
