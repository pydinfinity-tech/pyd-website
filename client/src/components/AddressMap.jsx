import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../api/client';

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE_CONFIG.address)}`;

export default function AddressMap() {
  return (
    <section className="office" aria-labelledby="office-heading">
      <div className="office__card">
        <div className="office__info">
          <span className="office__icon" aria-hidden="true">
            <MapPin size={28} />
          </span>
          <span className="office__eyebrow">Visit our office</span>
          <h2 id="office-heading">Trinity Towers, Mogappair (W)</h2>
          <address>
            {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
          </address>
          <div className="office__actions">
            <a className="office__btn office__btn--solid" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              Get Directions <ArrowUpRight size={17} />
            </a>
            <a className="office__btn" href={SITE_CONFIG.phoneHref}>
              <Phone size={16} /> Call Us
            </a>
          </div>
        </div>

        <div className="office__map">
          <iframe
            title="Pydinfinity Solutions LLP office location on Google Maps"
            src={SITE_CONFIG.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a className="office__open" href={SITE_CONFIG.mapOpenUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={17} /> Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
