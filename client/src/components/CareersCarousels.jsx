import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Mail,
  MapPin,
  TrendingUp,
  Users,
  Wallet,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { CAREERS_EMAIL, CAREER_TRACKS } from '../data/careerTracks';
import { isEmail, isHttpUrl, normalizeContactPhone } from '../utils/validators';
import Button from './Button';

export function getRoleMetaItems(role) {
  if (role.kind === 'Freelance') {
    return [
      { Icon: Briefcase, label: 'Type', text: role.engagement },
      { Icon: Clock, label: 'Duration', text: role.duration },
      { Icon: Wallet, label: 'Pay', text: role.pay },
      { Icon: MapPin, label: 'Location', text: role.location }
    ];
  }
  return [
    { Icon: Calendar, label: 'Duration', text: role.duration },
    { Icon: Users, label: 'Eligibility', text: role.eligibility },
    { Icon: Code2, label: 'Skills', text: role.skills },
    { Icon: MapPin, label: 'Location', text: role.location }
  ];
}

function RoleCard({ role, onViewDetails }) {
  const metaItems = getRoleMetaItems(role);

  return (
    <article className="cc-card cc-card--role" onClick={() => onViewDetails(role)}>
      <div className="cc-card__top">
        <span className="cc-open-pill">
          <TrendingUp size={15} strokeWidth={2.2} aria-hidden="true" />
          <span>Open to apply</span>
        </span>
      </div>

      <div className="cc-card__head">
        <h3 className="cc-card__title">{role.title}</h3>
        <p className="cc-card__subtitle">{role.subtitle}</p>
      </div>

      <hr className="cc-card__divider" />

      <ul className="cc-card__meta">
        {metaItems.map(({ Icon, label, text }) => (
          <li key={label}>
            <Icon size={15} strokeWidth={1.75} className="cc-meta-icon" aria-hidden="true" />
            <span>{text}</span>
          </li>
        ))}
      </ul>

      <div className="cc-card__footer">
        <span className="cc-type-badge">{role.kind}</span>
        <button
          type="button"
          className="cc-action-link"
          aria-label={`View details: ${role.title} ${role.kind}`}
        >
          <span>View details</span>
          <ChevronRight size={15} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function IntroCard({ track, onExploreAll }) {
  return (
    <article className="cc-card cc-card--intro">
      <div className="cc-card__head">
        <h3 className="cc-card__title">{track.introTitle}</h3>
        <p className="cc-card__subtitle">{track.introSubtitle}</p>
        <p className="cc-intro-count">{track.roles.length} areas open to explore</p>
      </div>

      <hr className="cc-card__divider" />

      <ol className="cc-intro-steps">
        {track.steps.map((step, i) => (
          <li key={step}>
            <span className="cc-intro-steps__num">{i + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="cc-card__footer">
        <span className="cc-type-badge">{track.badge}</span>
        <button
          type="button"
          className="cc-action-link"
          onClick={onExploreAll}
        >
          <span>Explore all</span>
          <ChevronRight size={15} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function TrackCarousel({ track, onViewDetails }) {
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const dragRef = useRef({ active: false, dragging: false, startX: 0, startScrollLeft: 0 });
  const suppressClickRef = useRef(false);

  const [showAll, setShowAll] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1
  const [thumbWidthPct, setThumbWidthPct] = useState(25);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const syncScrollMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    const visibleRatio = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;

    setProgress(ratio);
    setThumbWidthPct(Math.max(18, Math.round(visibleRatio * 100)));
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    if (showAll) return undefined;
    syncScrollMetrics();
    const el = trackRef.current;
    const onResize = () => syncScrollMetrics();
    window.addEventListener('resize', onResize, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(syncScrollMetrics) : null;
    if (ro && el) ro.observe(el);
    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [showAll, syncScrollMetrics]);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncScrollMetrics();
    });
  }, [syncScrollMetrics]);

  const scrollByCards = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstSlide = el.querySelector('.cc-slide');
    const slideStep = firstSlide ? firstSlide.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: direction * slideStep,
      behavior: reduced ? 'auto' : 'smooth'
    });
  };

  const handleProgressClick = (e) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      left: clickRatio * maxScroll,
      behavior: reduced ? 'auto' : 'smooth'
    });
  };

  // Mouse drag-to-scroll on desktop
  useEffect(() => {
    if (showAll) return undefined;
    const onMove = (e) => {
      const state = dragRef.current;
      if (!state.active || !trackRef.current) return;
      const dx = e.clientX - state.startX;
      if (!state.dragging && Math.abs(dx) > 6) {
        state.dragging = true;
        setIsDragging(true);
      }
      if (state.dragging) {
        e.preventDefault();
        trackRef.current.scrollLeft = state.startScrollLeft - dx;
      }
    };
    const onUp = () => {
      const state = dragRef.current;
      if (!state.active) return;
      const wasDragging = state.dragging;
      state.active = false;
      state.dragging = false;
      setIsDragging(false);
      if (wasDragging) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [showAll]);

  const handleMouseDown = (e) => {
    if (e.button !== 0 || e.target.closest('button, a') || !trackRef.current) return;
    dragRef.current = {
      active: true,
      dragging: false,
      startX: e.clientX,
      startScrollLeft: trackRef.current.scrollLeft
    };
    suppressClickRef.current = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByCards(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByCards(1);
    } else if (e.key === 'Home' && trackRef.current) {
      e.preventDefault();
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (e.key === 'End' && trackRef.current) {
      e.preventDefault();
      trackRef.current.scrollTo({ left: trackRef.current.scrollWidth, behavior: 'smooth' });
    }
  };

  const handleViewDetailsSafe = (role) => {
    if (suppressClickRef.current) return;
    onViewDetails(role);
  };

  const thumbLeftPct = progress * (100 - thumbWidthPct);

  return (
    <div className="cc-track-block" id={`careers-${track.id}`}>
      <div className="cc-track-header">
        <h2 className="cc-track-header__title">{track.heading}</h2>
        <p className="cc-track-header__sub">{track.subtitle}</p>
      </div>

      {showAll ? (
        <div className="cc-grid-view">
          <div className="cc-grid-bar">
            <span className="cc-grid-bar__count">
              Showing all {track.roles.length} {track.badge.toLowerCase()} roles
            </span>
            <button
              type="button"
              className="cc-back-carousel-btn"
              onClick={() => setShowAll(false)}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to carousel</span>
            </button>
          </div>

          <div className="cc-grid">
            {track.roles.map((role) => (
              <RoleCard
                key={role.id}
                role={role}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          className="cc-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label={track.heading}
          onKeyDown={handleKeyDown}
        >
          <div
            ref={trackRef}
            className={`cc-carousel__track${isDragging ? ' is-dragging' : ''}`}
            tabIndex={0}
            aria-label={`${track.heading}. Use left and right arrow keys or swipe to browse.`}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
          >
            <div className="cc-slide">
              <IntroCard
                track={track}
                onExploreAll={() => {
                  if (!suppressClickRef.current) setShowAll(true);
                }}
              />
            </div>

            {track.roles.map((role) => (
              <div key={role.id} className="cc-slide">
                <RoleCard
                  role={role}
                  onViewDetails={handleViewDetailsSafe}
                />
              </div>
            ))}
          </div>

          <div className="cc-controls">
            <button
              type="button"
              className="cc-arrow"
              aria-label={`Previous ${track.badge.toLowerCase()} role`}
              disabled={!canPrev}
              onClick={() => scrollByCards(-1)}
            >
              <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <div
              className="cc-progress"
              role="presentation"
              onClick={handleProgressClick}
              title="Click to scroll carousel"
            >
              <span
                className="cc-progress__thumb"
                style={{
                  width: `${thumbWidthPct}%`,
                  left: `${thumbLeftPct}%`
                }}
              />
            </div>

            <button
              type="button"
              className="cc-arrow"
              aria-label={`Next ${track.badge.toLowerCase()} role`}
              disabled={!canNext}
              onClick={() => scrollByCards(1)}
            >
              <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const EMPTY_FORM = {
  full_name: '',
  email: '',
  phone: '',
  location: '',
  linkedin_url: '',
  github_url: '',
  portfolio_url: '',
  message: '',
  website: ''
};

export function RoleApplyModal({ role, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'fallback' | 'error', text: '' }
  const [copied, setCopied] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    if (!role) return undefined;
    setForm(EMPTY_FORM);
    setResumeFile(null);
    setErrors({});
    setStatus(null);
    setCopied(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => nameRef.current?.focus(), 40);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [role, onClose]);

  if (!role) return null;

  const setField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const buildEmailContent = () => {
    const subject = `${role.kind} Application: ${role.title} — ${form.full_name.trim()}`;
    const body = [
      `Role: ${role.title} (${role.kind})`,
      `Name: ${form.full_name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      form.location.trim() ? `Location: ${form.location.trim()}` : null,
      form.linkedin_url.trim() ? `LinkedIn: ${form.linkedin_url.trim()}` : null,
      form.github_url.trim() ? `GitHub: ${form.github_url.trim()}` : null,
      form.portfolio_url.trim() ? `Portfolio: ${form.portfolio_url.trim()}` : null,
      resumeFile ? `Resume file (please attach): ${resumeFile.name}` : null,
      '',
      'About me:',
      form.message.trim()
    ]
      .filter((line) => line !== null)
      .join('\n');

    return {
      subject,
      body,
      mailto: `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const localErrors = {};

    if (form.full_name.trim().length < 2) localErrors.full_name = 'Please enter your full name.';
    if (!isEmail(form.email)) localErrors.email = 'Please enter a valid email address.';
    if (!normalizeContactPhone(form.phone)) localErrors.phone = 'Enter a valid 10-digit mobile number.';
    if (!form.linkedin_url.trim()) {
      localErrors.linkedin_url = 'LinkedIn link is required.';
    } else if (!isHttpUrl(form.linkedin_url.trim())) {
      localErrors.linkedin_url = 'LinkedIn link must start with http:// or https://';
    }
    if (!form.github_url.trim()) {
      localErrors.github_url = 'GitHub link is required.';
    } else if (!isHttpUrl(form.github_url.trim())) {
      localErrors.github_url = 'GitHub link must start with http:// or https://';
    }
    if (form.portfolio_url.trim() && !isHttpUrl(form.portfolio_url.trim())) {
      localErrors.portfolio_url = 'Portfolio link must start with http:// or https://';
    }
    if (!resumeFile) {
      localErrors.resume = 'Please upload your resume (PDF, DOC or DOCX, max 5 MB).';
    } else if (!/\.(pdf|doc|docx)$/i.test(resumeFile.name)) {
      localErrors.resume = 'Resume must be a PDF, DOC or DOCX file.';
    } else if (resumeFile.size > 5 * 1024 * 1024) {
      localErrors.resume = 'Resume file must be 5 MB or smaller.';
    }
    if (form.message.trim().length < 10) {
      localErrors.message = 'Please add a short note about your skills (at least 10 characters).';
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    const fd = new FormData();
    fd.append('role_title', role.title);
    fd.append('role_kind', role.kind);
    fd.append('full_name', form.full_name.trim());
    fd.append('email', form.email.trim());
    fd.append('phone', form.phone.trim());
    fd.append('location', form.location.trim());
    fd.append('linkedin_url', form.linkedin_url.trim());
    fd.append('github_url', form.github_url.trim());
    fd.append('portfolio_url', form.portfolio_url.trim());
    fd.append('message', form.message.trim());
    fd.append('website', form.website);
    fd.append('resume', resumeFile);

    setSubmitting(true);
    try {
      await api.submitCareerInquiry(fd);
      setStatus({
        type: 'success',
        text: `Thank you! Your application for ${role.title} (${role.kind}) has been sent to ${CAREERS_EMAIL}.`
      });
    } catch {
      setStatus({
        type: 'fallback',
        text: `Direct email sending is not active right now. Click "Send via Email App" below to open your pre-filled application to ${CAREERS_EMAIL}, or copy the details.`
      });
    } finally {
      setSubmitting(false);
    }
  };

  const emailContent = buildEmailContent();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${CAREERS_EMAIL}\nSubject: ${emailContent.subject}\n\n${emailContent.body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cc-apply-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card cc-modal">
        <div className="modal-card__head">
          <div>
            <span className="cc-type-badge cc-type-badge--accent">{role.kind}</span>
            <h3 id="cc-apply-title" style={{ marginTop: 8 }}>
              Apply for {role.title}
            </h3>
            <p className="cc-modal__sub">{role.subtitle} · Sent to {CAREERS_EMAIL}</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close application form"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="cc-modal__meta-row">
          {getRoleMetaItems(role).map(({ Icon, label, text }) => (
            <span key={label} className="cc-modal__meta-item">
              <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>{text}</span>
            </span>
          ))}
        </div>

        {status?.type === 'success' ? (
          <div className="cc-modal__done">
            <div className="alert alert--success" role="status">
              {status.text}
            </div>
            <div className="cc-modal__actions">
              <Button variant="primary" size="sm" onClick={onClose}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit} noValidate>
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="cc-website">Leave blank</label>
              <input
                id="cc-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={setField('website')}
              />
            </div>

            <div className="field">
              <label htmlFor="cc-role">Selected Role</label>
              <input
                id="cc-role"
                type="text"
                value={`${role.title} (${role.kind})`}
                readOnly
                className="cc-readonly-input"
              />
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="cc-full-name">Full Name *</label>
                <input
                  ref={nameRef}
                  id="cc-full-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.full_name}
                  onChange={setField('full_name')}
                  aria-invalid={Boolean(errors.full_name)}
                />
                {errors.full_name && <div className="field__error">{errors.full_name}</div>}
              </div>

              <div className="field">
                <label htmlFor="cc-email">Email *</label>
                <input
                  id="cc-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={setField('email')}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <div className="field__error">{errors.email}</div>}
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="cc-phone">Phone / WhatsApp *</label>
                <input
                  id="cc-phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={setField('phone')}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <div className="field__error">{errors.phone}</div>}
              </div>

              <div className="field">
                <label htmlFor="cc-location">Location</label>
                <input
                  id="cc-location"
                  type="text"
                  placeholder="City, State"
                  value={form.location}
                  onChange={setField('location')}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="cc-linkedin">LinkedIn Profile *</label>
                <input
                  id="cc-linkedin"
                  type="url"
                  required
                  placeholder="https://linkedin.com/in/your-profile"
                  value={form.linkedin_url}
                  onChange={setField('linkedin_url')}
                  aria-invalid={Boolean(errors.linkedin_url)}
                />
                {errors.linkedin_url && <div className="field__error">{errors.linkedin_url}</div>}
              </div>

              <div className="field">
                <label htmlFor="cc-github">GitHub Profile *</label>
                <input
                  id="cc-github"
                  type="url"
                  required
                  placeholder="https://github.com/your-username"
                  value={form.github_url}
                  onChange={setField('github_url')}
                  aria-invalid={Boolean(errors.github_url)}
                />
                {errors.github_url && <div className="field__error">{errors.github_url}</div>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="cc-portfolio">Portfolio Link (optional)</label>
              <input
                id="cc-portfolio"
                type="url"
                placeholder="https://"
                value={form.portfolio_url}
                onChange={setField('portfolio_url')}
                aria-invalid={Boolean(errors.portfolio_url)}
              />
              {errors.portfolio_url && <div className="field__error">{errors.portfolio_url}</div>}
            </div>

            <div className="field">
              <label htmlFor="cc-resume">Resume (PDF, DOC or DOCX, max 5 MB) *</label>
              <input
                id="cc-resume"
                type="file"
                required
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  setResumeFile(e.target.files?.[0] || null);
                  if (errors.resume) setErrors((prev) => ({ ...prev, resume: '' }));
                }}
                aria-invalid={Boolean(errors.resume)}
              />
              {errors.resume && <div className="field__error">{errors.resume}</div>}
            </div>

            <div className="field">
              <label htmlFor="cc-message">Why are you a good fit? *</label>
              <textarea
                id="cc-message"
                rows={4}
                required
                placeholder="Share a short summary of your skills, tools, or projects..."
                value={form.message}
                onChange={setField('message')}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <div className="field__error">{errors.message}</div>}
            </div>

            {status?.type === 'fallback' && (
              <div className="cc-fallback-box" role="status">
                <p>{status.text}</p>
                <div className="cc-fallback-box__actions">
                  <a href={emailContent.mailto} className="btn btn--primary btn--sm">
                    <Mail size={15} aria-hidden="true" />
                    <span>Send via Email App</span>
                  </a>
                  <button type="button" className="btn btn--secondary btn--sm" onClick={handleCopy}>
                    <Copy size={15} aria-hidden="true" />
                    <span>{copied ? 'Copied!' : 'Copy details'}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="cc-modal__actions">
              <Button variant="secondary" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={submitting}>
                {submitting ? 'Sending...' : 'Submit Application'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function CareersCarousels({ tracks = CAREER_TRACKS }) {
  const navigate = useNavigate();
  const handleViewDetails = (role) => navigate(`/careers/role/${role.id}`);

  return (
    <div className="cc-wrapper">
      {tracks.map((track) => (
        <TrackCarousel
          key={track.id}
          track={track}
          onViewDetails={handleViewDetails}
        />
      ))}

    </div>
  );
}
