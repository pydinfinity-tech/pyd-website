import { SERVICES } from './services.js';
import { JOB_LIST } from './jobs.js';

export const FALLBACK_SERVICES = SERVICES;

export const FALLBACK_PORTFOLIO = [
  {
    id: 1,
    name: 'CRISMA Healthcare',
    category: 'Healthcare · Digital Marketing',
    summary: 'Patient-first web portal and local SEO funnel driving daily appointment bookings.',
    image_url: '/images/slots/portfolio-1.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 1
  },
  {
    id: 2,
    name: 'Bon Voyage Travels & Tours',
    category: 'TRAVEL · WEBSITE',
    summary: 'Travel agency website with an immersive design and an engaging booking experience.',
    image_url: '/images/travel-website.png',
    project_url: 'https://bonvoyagetourism.in/',
    detail_url: '/work/bon-voyage',
    is_featured: true,
    sort_order: 2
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
    sort_order: 3
  },
  {
    id: 3,
    name: 'Nila Organics Store',
    category: 'D2C Retail · Shopify eCommerce',
    summary: 'Mobile-first online storefront with UPI checkout and WhatsApp order sync.',
    image_url: '/images/slots/portfolio-3.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 4
  },
  {
    id: 4,
    name: 'Vetri Industrial',
    category: 'Manufacturing · React & SEO',
    summary: 'B2B product catalogue with spec sheets and Chennai industrial SEO.',
    image_url: '/images/slots/portfolio-4.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 5
  },
  {
    id: 5,
    name: 'Aura Health App',
    category: 'HealthTech · Branding & UI/UX',
    summary: 'Wearable companion UI and cohesive brand system designed in Figma.',
    image_url: '/images/slots/portfolio-5.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 6
  },
  {
    id: 6,
    name: 'Kovai Realty CRM',
    category: 'Real Estate · Workflow Automation',
    summary: 'Automated WhatsApp lead routing and CRM pipeline integration in 4 seconds.',
    image_url: '/images/slots/portfolio-6.jpg',
    project_url: 'https://pydsolution.com',
    is_featured: true,
    sort_order: 7
  }
];

export const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    client_name: 'Dr. Arvind Rajagopal',
    company: 'CRISMA Healthcare',
    avatar: '/images/slots/avatar-1.svg',
    rating: 5,
    quote: 'PYD restructured our entire patient enquiry flow and local search presence. Within weeks, our clinic started receiving consistent, qualified appointment requests via WhatsApp and phone.'
  },
  {
    id: 2,
    client_name: 'Priya Narayanan',
    company: 'Innefu Labs',
    avatar: '/images/slots/avatar-2.svg',
    rating: 5,
    quote: 'Clean execution from wireframe to launch. Our new website is noticeably faster, effortless for our internal team to update, and presents our enterprise solutions with authority.'
  },
  {
    id: 3,
    client_name: 'Karthik Subramanian',
    company: 'Vetri Industrial Components',
    avatar: '/images/slots/avatar-3.svg',
    rating: 5,
    quote: 'Having a responsive partner in Mogappair who understands B2B SEO and lead generation made all the difference. Our website pays for itself in genuine quote enquiries.'
  },
  {
    id: 4,
    client_name: 'Meenakshi Sundaram',
    company: 'Nila Organics Store',
    avatar: '/images/slots/avatar-4.svg',
    rating: 5,
    quote: 'Our Shopify checkout and WhatsApp order confirmation automation transformed repeat orders. Support replies always land within the same working day.'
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
