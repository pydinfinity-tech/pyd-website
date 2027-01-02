import { SERVICES } from './services.js';
import { JOB_LIST } from './jobs.js';

export const FALLBACK_SERVICES = SERVICES;

export const FALLBACK_PORTFOLIO = [
  {
    id: 2,
    name: 'Bon Voyage Travels & Tours',
    category: 'TRAVEL · WEBSITE',
    summary: 'Travel agency website with an immersive design and an engaging booking experience.',
    image_url: '/images/travel-website.png',
    project_url: 'https://bonvoyagetourism.in/',
    detail_url: '/work/bon-voyage',
    is_featured: true,
    sort_order: 1
  },
  {
    id: 7,
    name: 'Bharath Computer Systems',
    category: 'LOCAL SEO · GOOGLE BUSINESS PROFILE',
    summary: 'Profile optimisation that took monthly calls from 51 to 74 in two months.',
    image_url: '/images/bharath-card.jpg',
    project_url: 'https://pydsolution.com',
    detail_url: '/work/bharath-computer-systems',
    is_featured: true,
    sort_order: 2
  }
];

// Add a client's own words as `quote`, `client_name` and `rating` (1-5) once they send them. Never write these for them.
export const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    company: 'Bon Voyage Travels & Tours',
    category: 'Website',
    summary: 'Travel agency website with an immersive design and an engaging booking experience.',
    detail_url: '/work/bon-voyage',
    quote: 'Bon Voyage Travel Club made our travel experience truly memorable! Their team provides excellent support, well-planned travel packages, and personalized services. From destination selection to travel arrangements, everything feels smooth and convenient. A great choice for anyone looking to explore the world with confidence. Highly recommended!',
    rating: 4.5
  },
  {
    id: 2,
    company: 'Bharath Computer Systems',
    category: 'Local SEO',
    summary: 'Google Business Profile optimisation that helped more customers find and call the business.',
    detail_url: '/work/bharath-computer-systems',
    quote: 'Before PYD, our Google calls never crossed 51. After PYD started handling our GMB from October, we got 69 calls in October and 84 calls in November. Really happy with the results. They regularly update our profile, post and keep everything active. Genuine team, good support. Highly recommended if you want more calls from Google.',
    client_name: 'Bharath Computer Systems',
    rating: 5
  }
];

export const FALLBACK_CAREERS = JOB_LIST;

export const FALLBACK_HOME_FAQS = [
  {
    id: 1,
    question: 'How long does it take to build a business website with PYD?',
    answer: 'Most 5-to-8 page business websites launch within 3 to 4 weeks from content kickoff. Custom web applications or eCommerce stores typically take 5 to 8 weeks.'
  },
  {
    id: 2,
    question: 'Do you only work with businesses in Chennai?',
    answer: 'Our office is in Mogappair, Chennai, and we meet local founders across Tamil Nadu while also collaborating smoothly with clients across India and overseas.'
  },
  {
    id: 3,
    question: 'Will my website be optimised for Google Search and mobile devices?',
    answer: 'Yes. Every build is responsive from 360px upward and includes semantic HTML, fast loading assets, XML sitemaps, schema markup, and GA4 + Search Console setup.'
  },
  {
    id: 4,
    question: 'Who owns the domain, hosting, and website source code?',
    answer: 'You retain 100% ownership of your domain, hosting account, ad accounts, and source code upon project handover.'
  }
];
