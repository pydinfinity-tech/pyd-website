import { SERVICE_PHOTOS, photo } from './servicePhotos.js';
// Page content for each service: headline, feature checklist, images and client benefits.
const S = '/images/slots/';

const bharath = { text: 'See the Bharath Computer Systems results', to: '/work/bharath-computer-systems' };

const story = (headline, intro, features, benefits, proof) => ({
  headline,
  intro,
  features,
  benefits: benefits.map(([title, text, image]) => ({ title, text, image })),
  proof
});

// In-depth sections shown on each service page: [title, text, points]
const PARTS = {
  'web-app-ecommerce': [
    ['Website design & development', 'We plan, design and build a website that explains your business clearly and brings enquiries.', ['Business, portfolio and landing pages', 'Mobile-friendly design', 'Enquiry forms and WhatsApp button', 'On-page SEO and speed setup']],
    ['Mobile app development', 'Android and iOS apps for bookings, orders or your own team, starting with a focused first version.', ['App planning and screen design', 'Android and iOS builds', 'Login, notifications and payments', 'Backend and admin panel']],
    ['E-commerce stores', 'A complete online shop where customers browse, pay and track, and you manage everything.', ['Product catalogue and search', 'Cart, checkout and payment gateway', 'Shipping integration', 'Order and stock management']],
    ['Maintenance & support', 'We stay after launch to keep your website or app updated, backed up and running.', ['Content and feature updates', 'Backups and restore checks', 'Security patches', 'Bug fixes and speed checks']],
  ],
  'custom-software': [
    ['ERP & operations software', 'Billing, stock and purchases managed in one place instead of separate sheets.', ['Inventory and stock alerts', 'Billing and purchase records', 'Multi-user access', 'Export and print reports']],
    ['CRM & sales management', 'Every lead is captured, assigned and followed up until it is closed.', ['Lead capture from forms', 'Sales pipeline stages', 'Follow-up reminders', 'Customer history']],
    ['Dashboards & reports', 'See sales, performance and trends without preparing reports by hand.', ['Business overview screen', 'Sales and performance tracking', 'Sales forecasting', 'Historical analysis']],
    ['Workflow & user roles', 'Your approval steps built into the system, so each person sees what they need.', ['Role-based permissions', 'Approval flows', 'Activity records', 'Training and handover notes']],
  ],
  'ai-automation': [
    ['AI chatbots', 'A website assistant that answers common questions and collects enquiry details.', ['Trained on your content', 'Lead qualification', 'Multilingual replies', 'Handover to your team']],
    ['Answers from your documents (RAG)', 'Ask a question in plain language and get an answer drawn from your own files.', ['Document upload and indexing', 'Hybrid search', 'Context-aware answers', 'Controlled access']],
    ['Business process automation', 'Connect the tools you already use so routine steps happen on their own.', ['Form to CRM', 'Automatic emails and alerts', 'MCP tool integrations', 'Error notifications']],
    ['Data analysis & forecasting', 'Turn your records, audio and data into summaries and forward-looking insight.', ['Data summaries', 'Trend forecasting', 'Audio transcription', 'Research summarisation']],
  ],
  'advanced-technology': [
    ['IoT connectivity', 'Connect sensors, meters and machines so their data reaches you automatically.', ['Device connection', 'Secure data transfer', 'Status monitoring', 'Alerts on limits']],
    ['Live telemetry dashboards', 'Watch readings as they arrive and compare them over time.', ['Real-time charts', 'History and trends', 'Threshold alerts', 'Web and mobile view']],
    ['Prototypes & proof of concept', 'Test an idea with a working model before committing a larger budget.', ['Requirement study', 'Design and architecture', 'Working prototype', 'Testing and review']],
    ['System integration', 'Bring devices, software and web platforms together as one solution.', ['Sensor to web platform', 'Third-party connections', 'Data pipelines', 'Deployment support']],
  ],
  'cloud-devops-security': [
    ['Cloud setup & migration', 'We plan your hosting, set up servers and move your application carefully.', ['Architecture planning', 'Server and database setup', 'Migration with checks', 'Domain and HTTPS']],
    ['CI/CD pipelines', 'Code is built, tested and released automatically, with fewer manual mistakes.', ['Automated builds', 'Testing before release', 'One-step deployment', 'Rollback plan']],
    ['Monitoring & maintenance', 'We keep an eye on your application and servers and act on warning signs.', ['Uptime monitoring', 'Error and performance logs', 'Planned updates', 'Alerting']],
    ['Security & backup', 'Practical protection for your systems and a tested way to recover.', ['Security hardening', 'Access reviews', 'Authorised vulnerability assessment', 'Backup and restore testing']],
  ],
  'api-integration': [
    ['API design & development', 'Clean, documented REST APIs that your apps and partners can rely on.', ['API design', 'Secure authentication', 'Documentation', 'Testing']],
    ['Payment & shipping integration', 'Take payments and book deliveries from inside your website or app.', ['Payment gateway setup', 'Courier integration', 'Order status updates', 'Invoice data flow']],
    ['CRM & tool connections', 'Website, CRM, email and messaging share the same information.', ['CRM sync', 'Email webhooks', 'Messaging connections', 'Data mapping']],
    ['Integration maintenance', 'We watch the connections and fix them when a third party changes.', ['Error handling', 'Retry logic', 'Log reviews', 'Version updates']],
  ],
  'seo': [
    ['Technical & on-page SEO', 'We find what stops search engines from reading your site and fix it.', ['Site audit', 'Titles and descriptions', 'Speed and mobile fixes', 'Sitemap and indexing']],
    ['Keyword & content planning', 'We target the words your customers actually type.', ['Keyword research', 'Page-level planning', 'Content recommendations', 'Off-page SEO']],
    ['Local SEO & Google Business Profile', 'Help people nearby find, call and visit you.', ['Profile setup and optimisation', 'Categories and services', 'Photos and posts', 'Review response guidance']],
    ['Reporting & tracking', 'You see what changed and what it did, every month.', ['Search Console setup', 'Calls and clicks tracking', 'Monthly report', 'Next-step plan']],
  ],
  'social-media-marketing': [
    ['Content planning', 'A monthly calendar agreed with you before anything goes out.', ['Monthly calendar', 'Topic ideas', 'Festival and offer posts', 'Publishing schedule']],
    ['Post design & captions', 'On-brand creatives with captions and hashtags written for each post.', ['Static post design', 'Carousels', 'Captions', 'Hashtags']],
    ['Reels & short videos', 'Short videos edited from the footage you share with us.', ['Reel editing', 'Titles and subtitles', 'Cover images', 'Format for each platform']],
    ['Community management', 'Comments and messages answered so interest does not go cold.', ['Comment replies', 'Message handling', 'Lead hand-off', 'Performance report']],
  ],
  'content-marketing': [
    ['Content strategy', 'We decide what to write, for whom and when.', ['Audience questions', 'Topic research', 'Content calendar', 'Messaging guide']],
    ['Blogs & articles', 'Researched articles that answer real customer questions.', ['Blog posts', 'Educational guides', 'Search-friendly structure', 'Internal links']],
    ['Website & landing copy', 'Page text that explains your offer and guides visitors to act.', ['Home and service pages', 'Landing pages', 'Calls to action', 'Editorial revisions']],
    ['Search-focused content', 'Content planned around what people search, to support your SEO.', ['Keyword mapping', 'Page updates', 'FAQ sections', 'Performance review']],
  ],
  'paid-advertising': [
    ['Google Ads', 'Show your offer to people who are already searching for it.', ['Campaign structure', 'Keyword selection', 'Ad copy', 'Location targeting']],
    ['Meta Ads (Facebook & Instagram)', 'Reach the right audience with image and video ads.', ['Audience targeting', 'Ad creatives', 'Lead forms', 'Retargeting']],
    ['Tracking & targeting', 'Measure the path from an ad to a customer.', ['Pixel and tag setup', 'Conversion tracking', 'Landing page guidance', 'Audience building']],
    ['Optimisation & reporting', 'We adjust campaigns around results and report clearly. Ad spend is paid directly by you.', ['Budget control', 'A/B testing', 'Regular optimisation', 'Performance report']],
  ],
  'branding': [
    ['Visual identity', 'A consistent set of colours, type and style for your business.', ['Colour palette', 'Font choices', 'Logo usage guidance', 'Brand style sheet']],
    ['Campaign creatives', 'Graphics for offers, launches and social pages.', ['Social posts', 'Offer banners', 'Ad creatives', 'Source files priced separately']],
    ['Website consistency', 'Your website looks and sounds like the rest of your brand.', ['Visual alignment', 'Image selection', 'Tone of voice', 'Page updates']],
    ['Online profiles', 'Accurate, well-presented profiles where customers look you up.', ['Google Business Profile', 'Social page setup', 'Regular updates', 'Review response guidance']],
  ],
  'marketing-analytics': [
    ['Tracking setup', 'Know which actions on your website matter, and count them properly.', ['GA4 setup', 'Search Console', 'Conversion events', 'Call and form tracking']],
    ['Reports & dashboards', 'One view of where your visitors and enquiries come from.', ['Lead-source reports', 'Campaign comparison', 'Simple dashboards', 'Monthly summary']],
    ['Email marketing', 'Planned emails that keep customers informed and coming back.', ['Email calendar', 'Templates', 'Audience segments', 'Open and click reports']],
    ['Lead automation', 'New enquiries get a reply and a reminder without manual effort. Third-party platform fees are billed separately.', ['Lead capture', 'Welcome messages', 'Follow-up sequences', 'Team alerts']],
  ],
};

export const SERVICE_STORIES = {
  'web-app-ecommerce': story(
    'Websites, Apps & Online Stores That Win Customers',
    'Give us your idea and we turn it into a fast, easy-to-use website, app or store that helps people discover you, trust you and get in touch.',
    ['Responsive business websites', 'Online store with cart and checkout', 'Payment and shipping integration', 'Mobile app first version (MVP)', 'Easy content updates (CMS)', 'Enquiry forms and WhatsApp button', 'Client portals with user logins', 'Landing pages for campaigns', 'On-page SEO setup', 'Website maintenance'],
    [['Sell around the clock', 'Customers can browse, enquire and order even after office hours.', S + 'portfolio-3.jpg'],
      ['Look right on every screen', 'Mobile, tablet or desktop, your pages stay clear and fast.', S + 'portfolio-1.jpg'],
      ['Update it yourself', 'Change text, photos and products without waiting for a developer.', S + 'career-1.jpg']]
  ),
  'custom-software': story(
    'Custom ERP & CRM Software Built Around Your Business',
    'Replace scattered spreadsheets with one system designed for the way your team already works.',
    ['Business overview dashboard', 'Sales and performance tracking', 'Inventory management', 'Sales forecasting', 'CRM with sales pipelines', 'Lead capture and follow-ups', 'User roles and permissions', 'Reports and history', 'Testing and deployment', 'Handover documentation'],
    [['One place for everything', 'Sales, stock and customers live in a single system.', S + 'portfolio-4.jpg'],
      ['Less manual work', 'Repeated entry and copy-paste give way to automatic updates.', S + 'about-2.jpg'],
      ['Decide with clarity', 'Live dashboards show what is selling and what needs attention.', S + 'career-2.jpg']]
  ),
  'ai-automation': story(
    'AI Assistants & Automation That Save Your Team Time',
    'Let AI answer routine questions, search your documents and move data between tools, so your people can focus on customers.',
    ['AI chatbot for your website', 'Lead qualification', 'Answers from your documents (RAG)', 'Hybrid document search', 'MCP tool integrations', 'Audio transcription', 'Multilingual support', 'Data analysis and forecasting', 'Workflow automation', 'Testing and integration support'],
    [['Reply faster', 'Visitors get an answer immediately, at any hour.', S + 'portfolio-1.jpg'],
      ['Find knowledge quickly', 'Ask a question instead of digging through files.', S + 'about-1.jpg'],
      ['Reduce repetitive tasks', 'Routine follow-ups and data entry run on their own.', S + 'career-3.jpg']]
  ),
  'advanced-technology': story(
    'IoT & Innovation Projects From Idea to Working Prototype',
    'Bring us a complex problem. We plan it, prototype it and connect devices, data and software into something you can test.',
    ['IoT device connectivity', 'Live telemetry dashboards', 'Proof-of-concept builds', 'Intelligent system prototypes', 'Sensor data integration', 'Web platform integration', 'Architecture planning', 'Iterative testing', 'Deployment support', 'Documentation'],
    [['Test before you invest', 'A working prototype shows whether the idea holds up.', S + 'career-3.jpg'],
      ['See your data live', 'Dashboards turn sensor readings into something readable.', S + 'portfolio-2.jpg'],
      ['Grow step by step', 'Start small and add features once they prove useful.', S + 'about-1.jpg']]
  ),
  'cloud-devops-security': story(
    'Secure Cloud & DevOps That Keeps You Running',
    'We set up, deploy and watch over your systems so releases are smooth and your data is better protected.',
    ['Cloud setup and migration', 'CI/CD deployment pipelines', 'Server and app monitoring', 'Security hardening', 'HTTPS and access review', 'Authorised vulnerability assessment', 'Backup policy setup', 'Restore testing', 'Planned maintenance', 'Security dashboards'],
    [['Fewer surprises', 'Monitoring flags problems so they can be fixed early.', S + 'portfolio-2.jpg'],
      ['Safer releases', 'Automated pipelines cut manual deployment mistakes.', S + 'career-1.jpg'],
      ['Recover with confidence', 'Tested backups mean your data can be restored.', S + 'about-2.jpg']]
  ),
  'api-integration': story(
    'API & System Integration That Connects Your Tools',
    'Make your website, CRM, payment gateway and internal tools share data reliably.',
    ['REST API design', 'API documentation', 'Payment gateway integration', 'Shipping integration', 'CRM connections', 'Email and messaging webhooks', 'Secure authentication', 'Data synchronisation', 'Error handling', 'Integration maintenance'],
    [['No double entry', 'Enter data once and let it flow to the other systems.', S + 'career-2.jpg'],
      ['Smoother orders', 'Payments, orders and messages stay in step.', S + 'portfolio-3.jpg'],
      ['Ready to grow', 'Documented APIs make the next integration easier.', S + 'about-2.jpg']]
  ),
  seo: story(
    'SEO That Helps Local Customers Find You',
    'We fix what holds your website back and improve your Google Business Profile, so more of the right people can find and call you.',
    ['Technical SEO audit', 'On-page fixes', 'Keyword research', 'Page-level planning', 'Local SEO', 'Google Business Profile', 'Off-page SEO', 'Content recommendations', 'Monthly reporting', 'Search Console setup'],
    [['Be found nearby', 'Show up when people search for your service in your area.', S + 'career-2.jpg'],
      ['More calls and visits', 'A stronger profile makes it easier for customers to contact you.', S + 'about-1.jpg'],
      ['Know what is working', 'Monthly reports show progress in plain language.', S + 'career-3.jpg']],
    bharath
  ),
  'social-media-marketing': story(
    'Social Media Marketing That Keeps Your Brand Visible',
    'A planned, consistent presence with posts and reels your audience actually wants to see.',
    ['Monthly content calendar', 'Post design', 'Reel editing', 'Captions and hashtags', 'Scheduling', 'Comment handling', 'Message handling', 'Campaign planning', 'Performance reports', 'Brand-consistent style'],
    [['Stay remembered', 'Regular posting keeps your business in front of people.', S + 'career-3.jpg'],
      ['Save your time', 'We plan, design and publish while you run the business.', S + 'about-1.jpg'],
      ['Talk to customers', 'Timely replies turn followers into enquiries.', S + 'career-2.jpg']]
  ),
  'content-marketing': story(
    'Content Marketing That Answers Questions & Builds Trust',
    'Clear, researched writing that explains what you do and gives visitors a reason to choose you.',
    ['Topic research', 'Content calendar', 'Blog articles', 'Educational guides', 'Website copy', 'Landing page copy', 'Messaging alignment', 'Editorial revisions', 'Search-friendly structure', 'Clear calls to action'],
    [['Earn trust early', 'Helpful answers show you know your work.', S + 'about-1.jpg'],
      ['Support your SEO', 'Useful pages give search engines more to show.', S + 'career-1.jpg'],
      ['Guide the next step', 'Good copy leads readers towards contacting you.', S + 'career-2.jpg']]
  ),
  'paid-advertising': story(
    'Google & Meta Ads Managed Around Your Budget',
    'Reach people ready to act, with tracking in place so you can see what your spend brings back.',
    ['Google Ads campaigns', 'Meta Ads campaigns', 'Campaign structure', 'Audience targeting', 'Pixel and tag setup', 'Conversion tracking', 'Ongoing optimisation', 'Performance reports', 'Landing page guidance', 'Ad spend paid directly by you'],
    [['Get seen quickly', 'Ads can put your offer in front of buyers without waiting for rankings.', S + 'career-2.jpg'],
      ['Control your spend', 'You set the budget and pay the platform directly.', S + 'about-1.jpg'],
      ['Measure enquiries', 'Tracking shows which ads lead to contact.', S + 'portfolio-6.jpg']]
  ),
  branding: story(
    'Branding That Makes Your Business Look Trustworthy',
    'A consistent identity across your website, social pages and Google profile.',
    ['Social media creatives', 'Campaign graphics', 'Consistent colours and style', 'Website visual alignment', 'Profile optimisation', 'Google Business Profile setup', 'Review response guidance', 'Brand collateral', 'Regular profile updates', 'Source files (priced separately)'],
    [['Be recognised', 'The same look everywhere helps people remember you.', S + 'about-1.jpg'],
      ['Look professional', 'Polished visuals build confidence before the first call.', S + 'portfolio-3.jpg'],
      ['Stay consistent', 'Your team has one style to follow.', S + 'career-3.jpg']]
  ),
  'marketing-analytics': story(
    'Marketing Analytics & Automation You Can Act On',
    'Track where enquiries come from and follow up automatically, so fewer leads slip away.',
    ['Analytics setup', 'Search Console setup', 'Conversion event tracking', 'Lead-source reports', 'Reporting dashboards', 'Email campaigns', 'Email templates', 'Audience segmentation', 'Lead capture', 'Automated follow-ups'],
    [['Spend where it works', 'See which channels bring enquiries.', S + 'career-2.jpg'],
      ['Follow up on time', 'Automated messages reach leads while interest is fresh.', S + 'portfolio-1.jpg'],
      ['Read simple reports', 'Clear numbers without digging through tools.', S + 'about-2.jpg']],
    bharath
  )
};

for (const [slug, parts] of Object.entries(PARTS)) {
  const [hero, ...ids] = SERVICE_PHOTOS[slug];
  const story = SERVICE_STORIES[slug];
  story.image = photo(hero, 1200);
  story.parts = parts.map(([title, text, points], i) => ({ title, text, points, image: photo(ids[i]) }));
  story.benefits = story.benefits.map((b, i) => ({ ...b, image: photo(ids[4 + i], 700) }));
}
