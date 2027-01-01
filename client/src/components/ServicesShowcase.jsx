import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DIGITAL_MARKETING_OFFERINGS, IT_PANEL_ITEMS } from '../data/serviceOfferings';
import { SERVICE_PHOTOS, photo } from '../data/servicePhotos';

const SERVICE_TABS = [
  { key: 'it', title: 'IT services', items: IT_PANEL_ITEMS },
  { key: 'marketing', title: 'Digital marketing services', items: DIGITAL_MARKETING_OFFERINGS }
];

export default function ServicesShowcase() {
  const [active, setActive] = useState('it');

  return (
    <div className="svc-show">
      <div className="svc-show__tabs" role="tablist" aria-label="Service categories">
        {SERVICE_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            id={`svc-tab-${tab.key}`}
            aria-selected={active === tab.key}
            aria-controls={`svc-panel-${tab.key}`}
            onClick={() => setActive(tab.key)}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {SERVICE_TABS.map((tab) => (
        <ul
          key={tab.key}
          id={`svc-panel-${tab.key}`}
          role="tabpanel"
          aria-labelledby={`svc-tab-${tab.key}`}
          className="svc-show__grid"
          hidden={active !== tab.key}
        >
          {tab.items.map((item) => (
            <li key={item.slug}>
              <Link to={item.path} className="svc-show__card">
                <img src={photo(SERVICE_PHOTOS[item.slug][0], 700)} alt="" loading="lazy" />
                <span className="svc-show__body">
                  <span className="svc-show__title">{item.title}</span>
                  <span className="svc-show__sub">{item.subtitle}</span>
                  <span className="svc-show__cta">
                    {item.slug === 'showcase' ? 'Watch demos' : 'Learn more'} <ArrowRight size={16} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
