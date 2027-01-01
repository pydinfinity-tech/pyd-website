// Details shown on /careers/role/:id. Keys match the role ids in careerTracks.js.
const role = (about, skills, tasks, needs) => ({ about, skills, tasks, needs });

export const ROLE_DETAILS = {
  'intern-software-development': role(
    'Work alongside our developers on real websites and business software. You will learn how a feature goes from a requirement to a tested release.',
    ['Java or Python basics', 'OOP concepts', 'HTML, CSS and JavaScript', 'SQL basics', 'Git', 'Problem solving'],
    ['Build small features with guidance', 'Write and run tests', 'Find and fix bugs', 'Document what you build'],
    ['Comfortable with at least one programming language', 'A college or personal project you can explain']
  ),
  'intern-ai-automation': role(
    'Learn to build AI assistants and automation workflows that save people repetitive work.',
    ['Python', 'REST APIs and JSON', 'Prompt writing', 'Basics of LLMs and RAG', 'SQL basics', 'Git'],
    ['Prepare data and documents', 'Connect tools through APIs', 'Build and test chatbot flows', 'Record results and failures'],
    ['Good Python fundamentals', 'Curiosity about AI tools']
  ),
  'intern-cybersecurity-cloud': role(
    'Get hands-on with securing and running systems, working only on assets we are authorised to test.',
    ['Networking fundamentals', 'Linux commands', 'OWASP Top 10 awareness', 'Cloud basics', 'Git', 'Report writing'],
    ['Assist with security reviews', 'Check updates and backups', 'Help monitor servers', 'Write up findings'],
    ['Interest in security and networking', 'Willingness to follow authorisation rules strictly']
  ),
  'intern-digital-marketing': role(
    'Learn SEO, social media and paid campaigns on real business accounts.',
    ['SEO basics', 'Keyword research', 'Meta Ads basics', 'Canva', 'Google Analytics basics', 'Clear writing'],
    ['Research keywords and competitors', 'Plan and schedule posts', 'Help set up campaigns', 'Prepare simple reports'],
    ['Active interest in social media and search', 'Good written English']
  ),
  'intern-ui-ux-graphic-design': role(
    'Design screens and brand visuals that are clear, consistent and easy to use.',
    ['Figma', 'Canva', 'Layout and typography', 'Colour basics', 'Wireframing', 'Responsive design'],
    ['Create wireframes and mockups', 'Design social creatives', 'Refine designs from feedback', 'Organise design files'],
    ['A small portfolio or sample work', 'Open to feedback']
  ),
  'intern-data-analytics': role(
    'Turn raw business data into dashboards and insight people can act on.',
    ['SQL', 'Excel', 'Power BI or similar', 'Basic statistics', 'Data cleaning', 'Presenting findings'],
    ['Clean and organise data', 'Write queries', 'Build dashboards', 'Explain what the numbers show'],
    ['Comfortable with numbers', 'Attention to detail']
  ),
  'intern-business-development': role(
    'Help us find and talk to businesses that need IT and marketing services.',
    ['Spoken and written communication', 'Research', 'CRM basics', 'Email outreach', 'Follow-up discipline', 'Presentation'],
    ['Research potential clients', 'Reach out by email and phone', 'Update the CRM', 'Schedule discussions'],
    ['Confident talking to people', 'Organised and persistent']
  ),
  'intern-content-media': role(
    'Write and create the posts, reels and pages that tell our clients’ stories.',
    ['Copywriting', 'Reel editing', 'Canva', 'Basic SEO writing', 'Storytelling', 'Proofreading'],
    ['Draft captions and articles', 'Edit short videos', 'Help plan the content calendar', 'Proofread before publishing'],
    ['Writing or video samples', 'Good command of English']
  ),
  'freelance-web-app-development': role(
    'Take up website and mobile app projects with an agreed scope and milestones.',
    ['React', 'Node.js', 'WordPress or Shopify', 'React Native or Flutter', 'REST APIs', 'Git'],
    ['Confirm scope and timeline', 'Build and demo each milestone', 'Integrate payments and forms', 'Hand over clean code and notes'],
    ['Live websites or apps you have built', 'Able to meet agreed dates']
  ),
  'freelance-ai-solutions-automation': role(
    'Build AI features and automation workflows for client businesses.',
    ['Python', 'LLM APIs', 'RAG and vector search', 'n8n or similar', 'API integration', 'Deployment basics'],
    ['Study the client process', 'Design and build the solution', 'Test accuracy and failure cases', 'Document and hand over'],
    ['Previous AI or automation work', 'Careful handling of client data']
  ),
  'freelance-cybersecurity-services': role(
    'Carry out authorised security assessments and explain how to fix what you find.',
    ['VAPT', 'OWASP', 'Burp Suite', 'Network security', 'Hardening', 'Report writing'],
    ['Test only the agreed, authorised assets', 'Record findings with evidence', 'Recommend fixes', 'Retest after changes'],
    ['Practical testing experience', 'Agreement to written authorisation and confidentiality']
  ),
  'freelance-digital-marketing-seo': role(
    'Run SEO and campaigns for client businesses on a retainer.',
    ['Technical and local SEO', 'Google Ads', 'Meta Ads', 'GA4 and Search Console', 'Keyword research', 'Reporting'],
    ['Audit and plan', 'Run and optimise campaigns', 'Track leads and conversions', 'Share a monthly report'],
    ['Campaigns you have managed', 'Honest, evidence-based reporting']
  ),
  'freelance-ui-ux-graphic-design': role(
    'Design brand material and product screens project by project.',
    ['Figma', 'Photoshop or Illustrator', 'UI and UX principles', 'Brand identity', 'Prototyping', 'Design handover'],
    ['Understand the brief', 'Share drafts for feedback', 'Deliver final files', 'Support developers during build'],
    ['A portfolio of past work', 'Able to meet agreed dates']
  ),
  'freelance-data-business-analytics': role(
    'Build dashboards and reports that answer a client’s business questions.',
    ['SQL', 'Power BI or Tableau', 'Excel', 'Python (good to have)', 'Data modelling', 'Communication'],
    ['Agree the questions to answer', 'Prepare and model data', 'Build dashboards', 'Walk the client through results'],
    ['Dashboard samples', 'Careful handling of client data']
  ),
  'freelance-content-writing-copywriting': role(
    'Write articles and website copy that are clear, original and useful.',
    ['Copywriting', 'SEO writing', 'Topic research', 'Editing', 'Tone of voice', 'Meeting deadlines'],
    ['Research the topic', 'Write drafts', 'Revise from feedback', 'Deliver original, proofread copy'],
    ['Writing samples', 'Original work only']
  ),
  'freelance-video-editing-creative-media': role(
    'Edit reels, promos and simple motion graphics for client campaigns.',
    ['Premiere Pro, CapCut or similar', 'Motion graphics basics', 'Colour and sound', 'Subtitles', 'Platform formats', 'Storytelling'],
    ['Edit from supplied footage', 'Add titles and subtitles', 'Export for each platform', 'Apply revisions'],
    ['A showreel or sample edits', 'Able to deliver on time']
  )
};
