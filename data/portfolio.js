export const profile = {
  name: 'Bithul Krishna M B',
  role: 'Software Engineer',
  headline: 'Python Backend Engineer',
  focus: 'Applied AI',
  location: 'India',
  email: 'bithulmb07@gmail.com',
  github: 'https://github.com/bithulmb',
  linkedin: 'https://www.linkedin.com/in/bithulmb/',
  resume: '/bithul-krishna-resume.pdf',
  intro: 'I build Python APIs with Django and FastAPI. At Reckonsys Tech Labs, my work spans live AI speaking practice, billing across web, iOS and Android, and secure financial data integrations.',
};

export const aiTutor = {
  id: 'ai-tutor',
  href: '/work/ai-tutor',
  category: 'EdTech · Real-time AI',
  title: 'AI Tutor for PTE & IELTS',
  description: 'A learning platform for English exam practice that combines live AI voice conversations and mock-test feedback.',
  challenge: 'Learners needed live speaking practice, mock-test feedback and access to paid features across web, iOS and Android.',
  contribution: [
    'Implemented mobile purchase validation, refund handling and store webhooks alongside Stripe checkout.',
    'Connected real-time voice sessions to ElevenLabs using client-side WebSockets.',
    'Built promo-code support across the backend, web and mobile clients.',
  ],
  outcome: 'Learners can practise speaking with AI, get mock-test feedback and access paid features on web, iOS and Android.',
  decision: 'The client streams audio directly to ElevenLabs over a WebSocket, so live audio stays out of the Django request path. Django handles the application and mobile billing APIs, while Stripe handles web checkout.',
  refundFlow: 'When an app store sends a refund notification, it reaches Django through a store webhook. The backend processes that notification and also handles mobile purchase validation.',
  stack: ['Django', 'Django REST Framework', 'Celery', 'Redis', 'React', 'React Native', 'OpenAI', 'ElevenLabs', 'Stripe'],
  flow: [['Web / iOS / Android', 'Practice and purchases'], ['Django / DRF', 'Application and billing APIs'], ['Celery / Redis', 'Background processing']],
  side: 'Clients connect directly to ElevenLabs for live voice. App stores send billing webhooks to Django.',
};

export const projects = [
  aiTutor,
  {
    id: 'financial-assistant', category: 'FinTech · Applied AI', title: 'Local LLM Financial Assistant',
    description: 'A cross-platform desktop workspace for financial questions and document analysis, combining local and cloud models.',
    challenge: 'Make AI useful for financial documents without unnecessarily transferring sensitive content to external model services.',
    contribution: [
      'Built FastAPI routing for sensitive document queries to use local inference with Ollama.',
      'Built an Electron desktop client backed by FastAPI for financial research workflows.',
      'Integrated Ollama for local inference alongside cloud-based language models.',
    ],
    outcome: 'Financial document queries can run locally in Ollama, with cloud models available for other queries.',
    stack: ['Electron', 'FastAPI', 'Python', 'Ollama', 'LLMs'],
    flow: [['Electron', 'Desktop interface'], ['FastAPI', 'Privacy-aware routing']], branches: [['Ollama', 'Local inference'], ['Cloud LLM', 'External inference']],
    side: 'Sensitive document queries → local path',
  },
  {
    id: 'wealth-platform', category: 'FinTech · Secure APIs', title: 'Wealth Management Platform',
    description: 'Secure integration with financial-data providers to enable aggregation and access within a wealth management application.',
    challenge: 'Exchange financial information with external providers while meeting cryptographic verification requirements.',
    contribution: [
      'Integrated OneMoney and MFCentral APIs using RSA encryption and JSON Web Signatures (JWS).',
      'Implemented digital signing and message verification for sensitive exchanges with financial data providers.',
    ],
    outcome: 'The platform can aggregate financial data from both providers through integrations that support encryption and signature verification.',
    stack: ['Django', 'Python', 'REST APIs', 'RSA', 'JWS', 'OneMoney', 'MFCentral'],
    flow: [['Django', 'Integration layer'], ['RSA / JWS', 'Cryptographic controls']], branches: [['OneMoney', 'Account Aggregator'], ['MFCentral', 'Financial data']],
    side: 'Signed and encrypted API exchanges',
  },
];

export const experience = [
  {
    company: 'Reckonsys Tech Labs',
    role: 'Software Engineer',
    period: 'Jun 2025 — Present',
    location: 'Bengaluru, Karnataka',
    bullets: [
      'Implemented mobile purchase validation, refund handling and store webhooks for an AI exam-prep platform with Stripe checkout on the web.',
      'Integrated ElevenLabs live voice over WebSockets and built promo-code support across web, iOS and Android.',
      'Built a FastAPI routing layer for a desktop financial assistant so sensitive document queries can use local inference with Ollama.',
      'Integrated OneMoney and MFCentral financial APIs using RSA encryption and JWS for message verification.',
    ],
  },
  {company:'Brototype', role:'Full Stack Developer · Training', period:'May 2024 — May 2025', location:'Kochi, Kerala', bullets:['Completed an immersive development programme, building and deploying Django, React and PostgreSQL applications.']},
  {company:'Government of Kerala', role:'Clerk', period:'Nov 2022 — Mar 2024', location:'Thrissur, Kerala', bullets:['Maintained digital records and supported day-to-day office IT operations.']},
  {company:'Sami-Sabinsa Group', role:'Chemical Engineer', period:'Dec 2017 — Sep 2022', location:'Bengaluru, Karnataka', bullets:['Worked with production, R&D and quality teams on process improvement and compliance.']},
];

export const skills = [
  {title:'Backend engineering', items:['Python', 'Django', 'Django REST Framework', 'FastAPI', 'Celery']},
  {title:'Applied AI', items:['OpenAI', 'ElevenLabs', 'Ollama']},
  {title:'Data & infrastructure', items:['PostgreSQL', 'Redis', 'Docker']},
  {title:'Payments & integrations', items:['Stripe', 'Google Play Billing', 'Apple In-App Purchase', 'WebSockets', 'RSA', 'JWS']},
];

export const education = {
  degree: 'B.Tech, Chemical Engineering',
  school: 'Government Engineering College, Thrissur',
  period: '2013–2017',
};

export const milestones = {leetcodeProblems: 350, leetcodeBadgeDays: 100};
