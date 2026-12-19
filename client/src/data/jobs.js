// Open positions. Keep slugs in sync with server/src/jobs.js
const POSTED = '2026-12-15';
const APPLY_BEFORE = '2027-01-31';
const FRESHER = '0–2 yrs · Freshers welcome';

const COMMON_QUALS = [
  'Good communication skills and willingness to learn',
  'Able to work with a team and meet deadlines'
];

const make = (slug, title, dept, experience, description, details) => ({
  id: slug,
  slug,
  title,
  location: 'Chennai',
  type: `Full-time · ${experience}`,
  experience,
  schedule: 'Full time',
  author: dept,
  published_date: 'Full-time',
  posted: POSTED,
  applyBefore: APPLY_BEFORE,
  description,
  ...details,
  qualifications: [...details.qualifications, ...COMMON_QUALS]
});

export const JOB_LIST = [
  make('junior-python-fullstack-developer', 'Junior Python Full Stack Developer', 'Engineering', FRESHER,
    'Build web applications with Python on the back end and React on the front end, guided by senior developers.',
    {
      responsibilities: ['Develop REST APIs using Python (Django or Flask)', 'Build responsive screens with HTML, CSS, JavaScript and React', 'Write queries for MySQL or PostgreSQL', 'Fix bugs, write unit tests and take part in code reviews'],
      qualifications: ['Degree in CS / IT / MCA or a related field', 'Good knowledge of Python and OOP', 'Basics of HTML, CSS, JavaScript and SQL', 'Academic or personal projects are a plus'],
      skills: ['Python', 'Django', 'Flask', 'React', 'JavaScript', 'MySQL', 'Git']
    }),
  make('senior-python-fullstack-developer', 'Senior Python Full Stack Developer', 'Engineering', '2+ yrs',
    'Own the design and delivery of full stack products and guide junior developers.',
    {
      responsibilities: ['Design application architecture and database schema', 'Build secure, fast APIs and React front ends', 'Review code and mentor junior developers', 'Deploy and monitor applications in the cloud'],
      qualifications: ['2+ years of Python full stack experience', 'Strong in Django or FastAPI and React', 'Experience with SQL optimisation and REST design', 'Familiar with Docker and a cloud platform'],
      skills: ['Python', 'Django', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'AWS']
    }),
  make('django-developer', 'Django Developer', 'Engineering', FRESHER,
    'Develop and maintain Django applications, admin panels and APIs for client projects.',
    {
      responsibilities: ['Build models, views and APIs with Django and DRF', 'Create admin dashboards for clients', 'Integrate payment, email and WhatsApp APIs', 'Keep applications secure and documented'],
      qualifications: ['Knowledge of Python and the Django framework', 'Understanding of ORM, authentication and migrations', 'Basic SQL and Git'],
      skills: ['Python', 'Django', 'Django REST Framework', 'MySQL', 'Git']
    }),
  make('junior-java-fullstack-developer', 'Junior Java Full Stack Developer', 'Engineering', FRESHER,
    'Work on Java and Spring Boot services with a React front end.',
    {
      responsibilities: ['Develop REST services with Spring Boot', 'Build UI components in React', 'Work with MySQL using JPA / Hibernate', 'Test, debug and document your features'],
      qualifications: ['Degree in CS / IT / MCA or a related field', 'Good knowledge of Core Java, OOP and collections', 'Basics of HTML, CSS, JavaScript and SQL'],
      skills: ['Java', 'Spring Boot', 'Hibernate', 'React', 'MySQL', 'Git']
    }),
  make('senior-java-fullstack-developer', 'Senior Java Full Stack Developer', 'Engineering', '2+ yrs',
    'Lead Java full stack modules from design to production.',
    {
      responsibilities: ['Design microservices and database models', 'Build and secure Spring Boot APIs', 'Lead code reviews and mentor the team', 'Improve performance and reliability'],
      qualifications: ['2+ years of Java full stack experience', 'Strong in Spring Boot, JPA and React or Angular', 'Experience with microservices and CI/CD'],
      skills: ['Java', 'Spring Boot', 'Microservices', 'React', 'MySQL', 'Docker', 'Jenkins']
    }),
  make('powerbi-developer', 'Power BI Developer', 'Data', FRESHER,
    'Turn business data into clear Power BI dashboards and reports.',
    {
      responsibilities: ['Build interactive dashboards and reports', 'Model data and write DAX measures', 'Clean and transform data with Power Query', 'Explain insights to clients'],
      qualifications: ['Knowledge of Power BI Desktop, DAX and Power Query', 'Good SQL and Excel skills', 'Interest in business analytics'],
      skills: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel']
    }),
  make('agentic-ai-developer', 'Agentic AI Developer', 'AI', FRESHER,
    'Build AI agents and chatbots that use LLMs to complete real business tasks.',
    {
      responsibilities: ['Build agent workflows with LangChain or LangGraph', 'Create RAG pipelines over client documents', 'Connect agents to APIs, CRMs and WhatsApp', 'Test agent quality and control cost'],
      qualifications: ['Good Python programming skills', 'Understanding of LLMs, prompts and embeddings', 'At least one AI project you can demonstrate'],
      skills: ['Python', 'LLMs', 'LangChain', 'LangGraph', 'RAG', 'Vector DB', 'FastAPI']
    }),
  make('nodejs-backend-developer', 'Node.js Backend Developer', 'Engineering', FRESHER,
    'Build APIs and integrations with Node.js, Express and MySQL.',
    {
      responsibilities: ['Develop REST APIs with Express', 'Design MySQL tables and queries', 'Add authentication and validation', 'Integrate third-party services'],
      qualifications: ['Good knowledge of JavaScript and Node.js', 'Basic SQL and REST concepts', 'Familiar with Git'],
      skills: ['Node.js', 'Express', 'JavaScript', 'MySQL', 'REST API', 'Git']
    }),
  make('junior-data-analyst', 'Junior Data Analyst', 'Data', FRESHER,
    'Collect, clean and analyse data to support marketing and business decisions.',
    {
      responsibilities: ['Prepare and clean datasets', 'Write SQL queries and Excel reports', 'Create charts and weekly summaries', 'Track campaign performance'],
      qualifications: ['Any degree with good analytical skills', 'Knowledge of SQL and Excel', 'Python or Power BI is a plus'],
      skills: ['SQL', 'Excel', 'Python', 'Power BI', 'Statistics']
    }),
  make('qa-test-engineer', 'QA / Software Test Engineer', 'Quality', FRESHER,
    'Make sure every release works well through manual and automated testing.',
    {
      responsibilities: ['Write test cases and test plans', 'Run functional, regression and mobile tests', 'Report and track bugs', 'Automate repeat tests with Selenium or Playwright'],
      qualifications: ['Understanding of SDLC and testing types', 'Attention to detail', 'Basic programming knowledge is a plus'],
      skills: ['Manual Testing', 'Selenium', 'Playwright', 'Postman', 'SQL']
    })
];

/** Details for the five original openings, merged into FALLBACK_CAREERS. */
export const ORIGINAL_DETAILS = {
  'senior-react-developer': {
    experience: '2+ yrs', type: 'Full-time · 2+ yrs',
    responsibilities: ['Build React applications and reusable components', 'Connect front ends to Node.js APIs', 'Improve speed, accessibility and SEO', 'Review code and mentor juniors'],
    qualifications: ['2+ years with React and JavaScript', 'Good knowledge of Node.js and REST APIs', 'Experience with Git and responsive design', ...COMMON_QUALS],
    skills: ['React', 'JavaScript', 'Node.js', 'CSS', 'Git']
  },
  'seo-content-strategist': {
    experience: '2+ yrs',
    responsibilities: ['Plan keyword and content strategy', 'Optimise on-page and technical SEO', 'Report traffic and lead growth'],
    qualifications: ['2+ years in SEO or content', 'Hands-on with Search Console and GA4', ...COMMON_QUALS],
    skills: ['SEO', 'Content Writing', 'GA4', 'Search Console']
  },
  'ui-ux-designer': {
    experience: '2+ yrs',
    responsibilities: ['Create wireframes and prototypes', 'Design web and mobile interfaces', 'Maintain brand and design systems'],
    qualifications: ['2+ years of UI/UX experience', 'Strong portfolio and Figma skills', ...COMMON_QUALS],
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems']
  },
  'automation-engineer': {
    experience: FRESHER, type: `Full-time · ${FRESHER}`,
    responsibilities: ['Build n8n / Zapier workflows', 'Connect CRM, WhatsApp Business and email', 'Monitor and fix failed automations'],
    qualifications: ['Basic knowledge of APIs and webhooks', 'Some JavaScript is a plus', ...COMMON_QUALS],
    skills: ['n8n', 'Zapier', 'APIs', 'Webhooks', 'CRM']
  },
  'digital-marketing-intern': {
    experience: 'Freshers', schedule: 'Internship',
    responsibilities: ['Assist with Google Ads and Meta Ads', 'Prepare social media posts', 'Track results in GA4'],
    qualifications: ['Any degree; freshers can apply', 'Interest in digital marketing', ...COMMON_QUALS],
    skills: ['Google Ads', 'Meta Ads', 'GA4', 'Social Media']
  }
};

export const CAREERS_POSTED = POSTED;
export const CAREERS_APPLY_BEFORE = APPLY_BEFORE;
