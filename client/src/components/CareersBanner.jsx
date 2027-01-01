import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

function GraduationCapBadgeIcon() {
  return (
    <svg
      className="careers-banner__cap-icon"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      {/* Tassel cord and round bob */}
      <line
        x1="50.5"
        y1="26"
        x2="50.5"
        y2="43"
        stroke="#55BAF7"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="50.5" cy="45.5" r="4.2" fill="#55BAF7" />

      {/* Mortarboard top */}
      <path d="M32 13L55.5 24.5L32 36L8.5 24.5L32 13Z" fill="#FFFFFF" />

      {/* Cap crown */}
      <path
        d="M19 33L32 39.5L45 33V43.5L32 50L19 43.5V33Z"
        fill="#CBD5E1"
      />
    </svg>
  );
}

export default function CareersBanner() {
  return (
    <div className="careers-banner">
      <div className="careers-banner__left">
        <h2 id="careers-heading" className="careers-banner__title">
          <span>Explore</span>
          <span>Career</span>
          <span className="careers-banner__accent">Opportunities</span>
        </h2>
      </div>

      <div className="careers-banner__divider" aria-hidden="true">
        <span className="careers-banner__badge">
          <GraduationCapBadgeIcon />
        </span>
      </div>

      <div className="careers-banner__right">
        <p className="careers-banner__text">
          Explore internship and freelance opportunities across technology, AI,
          design, digital marketing and creative media. Discover roles that
          match your skills and grow through real-world projects.
        </p>

        <Link to="/careers" className="careers-banner__cta">
          <span>View openings</span>
          <ChevronRight size={17} strokeWidth={3} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
