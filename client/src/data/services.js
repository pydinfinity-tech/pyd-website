// Three service segments, each with its own types. Prices are deliberately not published.
const type = (slug, title, description, includes) => ({ id: slug, slug, title, description, includes });

export const SERVICES = [
  {
    id: 1,
    slug: 'it-solutions',
    title: 'IT Solutions',
    heading: 'IT Solutions That Scale Your Business',
    icon: 'globe',
    summary: 'Websites, apps, automation, support and cloud services built around the way your business works.',
    meta_title: 'IT Solutions Company in Chennai | Web, App & Cloud | PYD',
    meta_description: 'E-commerce websites, web and mobile apps, CRM, automation, IT support and cloud services from Pydinfinity Solutions, Chennai.',
    items: [
      type('ecommerce-websites', 'E-commerce Websites', 'Business websites and online stores that look sharp on every screen and turn visitors into customers.', ['Business websites with responsive layout and contact form', 'CMS setup so your team can edit content', 'Product catalogue, cart and checkout', 'Payment and shipping integrations', 'Basic on-page SEO setup']),
      type('landing-pages', 'Landing Pages', 'A single focused page designed to convert your campaign traffic into enquiries.', ['Conversion-focused design', 'Page copy', 'Lead form and tracking setup']),
      type('website-maintenance', 'Website Maintenance', 'Keep your website updated, backed up and monitored.', ['Software updates', 'Regular backups', 'Uptime monitoring', 'Limited development support']),
      type('website-care-support', 'Website Care & Support', 'Priority support for websites that your business depends on.', ['Higher support allowance', 'Uptime checks', 'Content changes', 'Priority response']),
      type('web-applications', 'Web Applications & Portals', 'Custom portals and web applications for your customers and teams.', ['Discovery and specification', 'User roles and workflows', 'Third-party integrations', 'Testing and deployment']),
      type('mobile-app-mvp', 'Mobile App MVP', 'Launch the first version of your app quickly and learn from real users.', ['Platform and feature planning', 'App design and development', 'Backend and integrations']),
      type('custom-software', 'Custom Software & Automation', 'Software shaped to your workflow instead of the other way around.', ['Workflow discovery', 'Custom development', 'Integrations', 'Testing']),
      type('crm-implementation', 'CRM Implementation', 'Track every lead and follow-up in one place.', ['CRM configuration', 'Sales pipelines and user roles', 'Lead capture forms', 'Basic automation (licence cost extra)']),
      type('process-automation', 'Business Process Automation', 'Remove repetitive manual work by connecting the tools you already use.', ['Workflow design', 'App and API integrations', 'Third-party subscriptions billed separately']),
      type('it-support', 'Remote IT Support', 'Dependable help for your users and devices, wherever they are.', ['Agreed number of users and devices', 'Defined support hours', 'Remote troubleshooting']),
      type('cloud-server-setup', 'Cloud & Server Setup', 'Move to the cloud or set up a new server the right way.', ['Architecture planning', 'Migration and deployment', 'Security hardening']),
      type('cloud-devops', 'Cloud & DevOps Support', 'Keep deployments smooth and your infrastructure healthy.', ['Monitoring', 'Deployment support', 'Planned maintenance'])
    ]
  },
  {
    id: 2,
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    heading: 'Cybersecurity Services to Reduce Business Risk',
    icon: 'shield',
    summary: 'Practical security checks, monitoring and training that make your website, cloud and team more resilient.',
    meta_title: 'Cybersecurity Services in Chennai | Website & Cloud Security | PYD',
    meta_description: 'Website security, vulnerability assessment, backup and recovery, cloud security review and staff awareness from PYD, Chennai.',
    items: [
      type('website-security-baseline', 'Website Security Baseline', 'A one-time check and hardening of your website’s essentials.', ['Configuration review', 'HTTPS and security header checks', 'Admin hardening', 'Backup review']),
      type('website-security-care', 'Website Security Care', 'Ongoing watch over your website’s health and security.', ['Security updates', 'Malware monitoring with agreed tools', 'Backup checks', 'Incident escalation']),
      type('vulnerability-assessment', 'Vulnerability Assessment', 'Find weak points before someone else does. Testing is done only on systems you authorise in writing.', ['Agreed assets and scope', 'Non-destructive checks', 'Written findings', 'Prioritised fixes']),
      type('endpoint-protection', 'Endpoint Protection Setup', 'Protect the laptops and desktops your team works on.', ['Deployment and configuration', 'Security licence billed separately']),
      type('security-awareness', 'Security Awareness Training', 'Help your staff spot phishing and handle data safely.', ['Staff workshop', 'Basic security checklist', 'Phishing simulation available separately']),
      type('backup-recovery', 'Backup & Recovery Setup', 'Make sure you can get your data back when it matters.', ['Backup policy', 'Configuration', 'Restore test', 'Storage cost extra']),
      type('cloud-security-review', 'Cloud Security Review', 'Check who can access your cloud and what is exposed.', ['Identity and access review', 'Configuration review', 'Exposure review']),
      type('incident-response', 'Incident Response Support', 'Help when something goes wrong. Availability and response times are confirmed for each engagement.', ['Initial assessment', 'Containment guidance', 'Recovery support'])
    ]
  },
  {
    id: 3,
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    heading: 'Digital Marketing That Brings Enquiries',
    icon: 'megaphone',
    summary: 'SEO, social media, ads and content that help the right customers find and choose you.',
    meta_title: 'Digital Marketing Company in Chennai | SEO, Social & Ads | PYD',
    meta_description: 'SEO, Google Business Profile, social media, Google and Meta ads, email and content marketing by PYD in Chennai.',
    items: [
      type('seo', 'SEO', 'Get found on Google by people already looking for what you offer.', ['Technical and on-page fixes', 'Keyword planning', 'Local and off-page SEO', 'Content recommendations', 'Monthly reporting']),
      type('google-business-profile', 'Google Business Profile', 'Stand out on Google Search and Maps in your area.', ['Profile optimisation', 'Regular updates', 'Review response guidance', 'Insights (paid ads not included)']),
      type('social-media', 'Social Media Management', 'A consistent, on-brand presence on the platforms your customers use.', ['Monthly post and reel plan', 'Captions and scheduling', 'Community management', 'Campaign planning and reports']),
      type('content-writing', 'Content Writing', 'Clear, researched articles that answer your customers’ questions.', ['Topic research', 'Writing', 'Revisions']),
      type('graphic-creatives', 'Graphic Creatives', 'Eye-catching static designs for posts and campaigns.', ['Static designs', 'Infographics and source files priced separately']),
      type('video-editing', 'Short-form Video Editing', 'Turn your footage into reels and shorts people watch.', ['Editing of your footage', 'Filming and animation available as extras']),
      type('ads-management', 'Google & Meta Ads', 'Paid campaigns managed with a close eye on your budget.', ['Campaign management and optimisation', 'Performance reports', 'Ad spend paid directly by you']),
      type('campaign-setup', 'Campaign Setup', 'Start your ads with tracking and structure in place.', ['Campaign structure', 'Pixel and tag tracking', 'Initial setup']),
      type('email-marketing', 'Email Marketing', 'Stay in touch with leads and customers.', ['Campaign calendar', 'Email templates', 'Segmentation and reporting', 'Platform fees extra']),
      type('landing-page-copy', 'Website & Landing Page Copy', 'Words that explain your offer and prompt action.', ['Page research', 'Website and landing page copy'])
    ]
  }
];
