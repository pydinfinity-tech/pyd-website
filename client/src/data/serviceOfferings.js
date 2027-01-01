// Single source of truth for the two-panel "Our services" section, its service pages, and /showcase.

export const IT_SERVICE_OFFERINGS = [
  {
    slug: 'web-app-ecommerce',
    category: 'it',
    categoryLabel: 'IT services',
    title: 'Website, App & E-commerce Development',
    subtitle: 'Websites, mobile apps and online stores.',
    path: '/services/web-app-ecommerce',
    description:
      'Responsive business websites, custom web applications, mobile apps, and online stores built around your workflow and customers.',
    metaTitle: 'Website, App & E-commerce Development | Pydinfinity Solutions LLP',
    metaDescription:
      'Business websites, web applications, mobile app MVPs, and e-commerce stores from Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'Business websites with responsive layout and enquiry forms',
      'CMS setup so your team can update pages easily',
      'E-commerce product catalogues, cart, checkout, payment and shipping integrations',
      'Custom web applications and client portals with user roles',
      'Mobile app MVP planning, design, development and backend integration',
      'Conversion-focused landing pages and ongoing website maintenance'
    ],
    parentSegmentPath: '/services/it-solutions',
    parentSegmentLabel: 'IT Solutions'
  },
  {
    slug: 'custom-software',
    category: 'it',
    categoryLabel: 'IT services',
    title: 'Custom Software Solutions & Technologies',
    subtitle: 'CRM, ERP and business management systems.',
    path: '/services/custom-software',
    description:
      'Software tailored to how your business operates, including CRM, ERP, and internal management systems that replace scattered spreadsheets.',
    metaTitle: 'Custom Software Solutions & Technologies | Pydinfinity Solutions LLP',
    metaDescription:
      'Custom software, CRM, ERP, and business management systems built by Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'Workflow discovery and technical specification',
      'Custom business management software built around your process',
      'CRM configuration with sales pipelines, user roles and lead capture',
      'ERP modules and internal operations dashboards',
      'Testing, deployment and handover documentation'
    ],
    parentSegmentPath: '/services/it-solutions',
    parentSegmentLabel: 'IT Solutions'
  },
  {
    slug: 'ai-automation',
    category: 'it',
    categoryLabel: 'IT services',
    title: 'AI & Intelligent Automation',
    subtitle: 'AI chatbots, RAG and MCP integration.',
    path: '/services/ai-automation',
    description:
      'Practical AI assistants, document-grounded RAG workflows, MCP integrations, and intelligent automation that reduce repetitive manual work.',
    metaTitle: 'AI & Intelligent Automation | Pydinfinity Solutions LLP',
    metaDescription:
      'AI chatbots, RAG workflows, MCP integrations, and intelligent business automation from Pydinfinity Solutions LLP.',
    offers: [
      'AI chatbots for website support and lead qualification',
      'Retrieval-Augmented Generation (RAG) workflows over your knowledge base',
      'MCP integrations connecting AI assistants to approved tools and data',
      'Business process automation linking the software you already use',
      'Workflow design, testing and integration support'
    ],
    parentSegmentPath: '/services/it-solutions',
    parentSegmentLabel: 'IT Solutions'
  },
  {
    slug: 'advanced-technology',
    category: 'it',
    categoryLabel: 'IT services',
    title: 'Advanced Technology & Innovation',
    subtitle: 'IoT, intelligent systems and advanced projects.',
    path: '/services/advanced-technology',
    description:
      'Emerging technology builds covering IoT systems, intelligent software, and custom proof-of-concept projects for complex operational needs.',
    metaTitle: 'Advanced Technology & Innovation | Pydinfinity Solutions LLP',
    metaDescription:
      'IoT, intelligent systems, and advanced technology projects from Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'IoT device connectivity and telemetry dashboards',
      'Intelligent system prototyping and proof-of-concept builds',
      'Custom sensor, data and web platform integration',
      'Architecture planning for emerging technology initiatives',
      'Iterative testing and deployment support'
    ],
    parentSegmentPath: '/services/it-solutions',
    parentSegmentLabel: 'IT Solutions'
  },
  {
    slug: 'cloud-devops-security',
    category: 'it',
    categoryLabel: 'IT services',
    title: 'Cloud, DevOps & Security',
    subtitle: 'Cloud deployment, CI/CD and security dashboards.',
    path: '/services/cloud-devops-security',
    description:
      'Cloud architecture, automated CI/CD deployment pipelines, monitoring, and practical security controls to keep your systems reliable and protected.',
    metaTitle: 'Cloud, DevOps & Security | Pydinfinity Solutions LLP',
    metaDescription:
      'Cloud deployment, CI/CD pipelines, monitoring, and security reviews from Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'Cloud architecture planning, server setup and migration',
      'CI/CD deployment pipelines and planned maintenance support',
      'Application and infrastructure monitoring',
      'Security hardening, HTTPS and access configuration reviews',
      'Vulnerability assessment on systems authorised in writing',
      'Backup and recovery policy setup and restore testing'
    ],
    parentSegmentPath: '/services/it-solutions',
    parentSegmentLabel: 'IT Solutions'
  }
];

export const SHOWCASE_ITEM = {
  slug: 'showcase',
  title: 'Live Demos & Project Showcase',
  subtitle: 'Try our demos and explore our project work.',
  path: '/showcase'
};

export const IT_PANEL_ITEMS = [...IT_SERVICE_OFFERINGS, SHOWCASE_ITEM];

export const DIGITAL_MARKETING_OFFERINGS = [
  {
    slug: 'seo',
    category: 'digital-marketing',
    categoryLabel: 'Digital marketing services',
    title: 'Search Engine Optimization (SEO)',
    subtitle: 'Help customers find you on search engines.',
    path: '/services/seo',
    description:
      'Technical, on-page, and local SEO work that helps people looking for your services find your website on Google.',
    metaTitle: 'Search Engine Optimization (SEO) | Pydinfinity Solutions LLP',
    metaDescription:
      'Technical SEO, on-page fixes, keyword planning, local SEO, and Google Business Profile optimisation by Pydinfinity Solutions LLP.',
    offers: [
      'Technical and on-page SEO audits and fixes',
      'Keyword research and page-level planning',
      'Local SEO and Google Business Profile optimisation',
      'Off-page SEO and content recommendations',
      'Monthly progress reporting'
    ],
    parentSegmentPath: '/services/digital-marketing',
    parentSegmentLabel: 'Digital Marketing'
  },
  {
    slug: 'social-media-marketing',
    category: 'digital-marketing',
    categoryLabel: 'Digital marketing services',
    title: 'Social Media Marketing',
    subtitle: 'Content and campaigns for your social channels.',
    path: '/services/social-media-marketing',
    description:
      'A consistent, on-brand social media presence across the platforms your audience uses, built around planned content and community engagement.',
    metaTitle: 'Social Media Marketing | Pydinfinity Solutions LLP',
    metaDescription:
      'Social media planning, scheduling, short-form video editing, and community management by Pydinfinity Solutions LLP.',
    offers: [
      'Monthly post and reel content planning',
      'Captions, hashtags and publishing schedule management',
      'Community management and comment/message handling',
      'Short-form video editing from your provided footage',
      'Campaign planning and performance reporting'
    ],
    parentSegmentPath: '/services/digital-marketing',
    parentSegmentLabel: 'Digital Marketing'
  },
  {
    slug: 'content-marketing',
    category: 'digital-marketing',
    categoryLabel: 'Digital marketing services',
    title: 'Content Marketing & Strategy',
    subtitle: 'Planned content that answers customer questions.',
    path: '/services/content-marketing',
    description:
      'Clear, researched content and page copy that answer customer questions, build trust, and support search visibility.',
    metaTitle: 'Content Marketing & Strategy | Pydinfinity Solutions LLP',
    metaDescription:
      'Content strategy, researched articles, and website or landing page copywriting from Pydinfinity Solutions LLP.',
    offers: [
      'Topic research and content calendar planning',
      'Researched blog posts and educational articles',
      'Website and landing page copywriting',
      'Messaging alignment and editorial revisions'
    ],
    parentSegmentPath: '/services/digital-marketing',
    parentSegmentLabel: 'Digital Marketing'
  },
  {
    slug: 'paid-advertising',
    category: 'digital-marketing',
    categoryLabel: 'Digital marketing services',
    title: 'Paid Advertising & Campaign Management',
    subtitle: 'Search and social ads, set up and managed.',
    path: '/services/paid-advertising',
    description:
      'Structured Google and Meta advertising campaigns managed carefully around your budget, tracking, and enquiry goals.',
    metaTitle: 'Paid Advertising & Campaign Management | Pydinfinity Solutions LLP',
    metaDescription:
      'Google and Meta Ads campaign setup, tracking, and ongoing management by Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'Campaign structure for Google Ads and Meta Ads',
      'Pixel, tag and conversion tracking setup',
      'Ongoing campaign management and optimisation',
      'Clear performance reporting (ad spend is paid directly by you)'
    ],
    parentSegmentPath: '/services/digital-marketing',
    parentSegmentLabel: 'Digital Marketing'
  },
  {
    slug: 'branding',
    category: 'digital-marketing',
    categoryLabel: 'Digital marketing services',
    title: 'Branding & Online Presence',
    subtitle: 'A consistent identity across your website and profiles.',
    path: '/services/branding',
    description:
      'Cohesive visual assets and optimised online profiles that help your business present a clear, trustworthy identity across digital channels.',
    metaTitle: 'Branding & Online Presence | Pydinfinity Solutions LLP',
    metaDescription:
      'Brand graphics, visual consistency, and online profile optimisation by Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'Static graphic creatives for social posts and campaigns',
      'Consistent visual presentation across website and social channels',
      'Google Business Profile setup, updates and review response guidance',
      'Supporting brand collateral (source files priced separately)'
    ],
    parentSegmentPath: '/services/digital-marketing',
    parentSegmentLabel: 'Digital Marketing'
  },
  {
    slug: 'marketing-analytics',
    category: 'digital-marketing',
    categoryLabel: 'Digital marketing services',
    title: 'Marketing Analytics & Automation',
    subtitle: 'Performance tracking, reports and automated follow-ups.',
    path: '/services/marketing-analytics',
    description:
      'Tracking, reporting, email campaigns, and automated follow-up workflows so you can measure what works and respond to enquiries faster.',
    metaTitle: 'Marketing Analytics & Automation | Pydinfinity Solutions LLP',
    metaDescription:
      'GA4 analytics, reporting, email marketing, and lead automation from Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'Analytics, Search Console and conversion event tracking setup',
      'Campaign and lead-source reporting dashboards',
      'Email marketing calendars, templates, segmentation and reports',
      'Lead capture and automated follow-up workflow setup (third-party platform fees billed separately)'
    ],
    parentSegmentPath: '/services/digital-marketing',
    parentSegmentLabel: 'Digital Marketing'
  }
];

// Preserved existing service page route (not shown in the 6-row IT panel)
const LEGACY_PRESERVED_OFFERINGS = [
  {
    slug: 'api-integration',
    category: 'it',
    categoryLabel: 'IT services',
    title: 'API Development & System Integration',
    path: '/services/api-integration',
    description:
      'Reliable APIs and system integrations that connect your websites, apps, CRMs, payment gateways, and internal tools seamlessly.',
    metaTitle: 'API Development & System Integration | Pydinfinity Solutions LLP',
    metaDescription:
      'Custom API development, webhooks, and third-party system integration from Pydinfinity Solutions LLP in Chennai.',
    offers: [
      'Custom REST API design, development and documentation',
      'Third-party platform, payment gateway and shipping integrations',
      'CRM, email and messaging webhook connections',
      'Secure authentication and data synchronisation between systems',
      'Testing, error handling and integration maintenance'
    ],
    parentSegmentPath: '/services/it-solutions',
    parentSegmentLabel: 'IT Solutions'
  }
];

export const ALL_SERVICE_OFFERINGS = [
  ...IT_SERVICE_OFFERINGS,
  ...DIGITAL_MARKETING_OFFERINGS,
  ...LEGACY_PRESERVED_OFFERINGS
];

export function findServiceOffering(slug) {
  return ALL_SERVICE_OFFERINGS.find((item) => item.slug === slug) || null;
}
