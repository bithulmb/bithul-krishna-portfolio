export const profile = {
  name: 'Bithul Krishna M B',
  role: 'Software Engineer',
  location: 'India',
  email: 'bithulmb07@gmail.com',
  github: 'https://github.com/bithulmb',
  linkedin: 'https://www.linkedin.com/in/bithulmb/',
  resume: '/bithul-krishna-resume.pdf',
  intro: 'I build Python services for real-time voice, web and mobile payments, and privacy-aware financial tools.',
};

export const aiTutor = {
  id: 'ai-tutor',
  href: '/work/ai-tutor',
  category: 'EdTech · Real-time AI',
  title: 'AI Tutor for PTE & IELTS',
  description: 'A learning platform for English exam practice that combines live AI voice conversations and mock-test feedback.',
  proof: '3 client platforms',
  proofDetail: 'Web · iOS · Android',
  challenge: 'Learners needed live speaking practice, mock-test feedback and access to paid features across web, iOS and Android.',
  contribution: [
    'Implemented mobile purchase validation, refund handling and store webhooks alongside Stripe checkout.',
    'Connected real-time voice sessions to ElevenLabs using client-side WebSockets.',
    'Built promo-code support across the backend, web and mobile clients.',
  ],
  outcome: 'Learners can practise speaking with AI, receive mock-test feedback and use paid features on all three platforms.',
  decision: 'Voice sessions run over a WebSocket between the client and ElevenLabs. Mobile purchase validation, refund handling and store webhooks run on the server. Stripe supports web checkout alongside the mobile billing flows.',
  stack: ['Django', 'Django REST Framework', 'Celery', 'Redis', 'React', 'React Native', 'OpenAI', 'ElevenLabs', 'Stripe'],
  flow: [['Web / iOS / Android', 'Practice and purchases'], ['Django / DRF', 'Application and billing APIs'], ['Celery / Redis', 'Background processing']],
  side: 'Live voice follows a direct WebSocket connection from the client to ElevenLabs.',
};

export const projects = [
  aiTutor,
  {
    id: 'financial-assistant', category: 'FinTech · Applied AI', title: 'Local LLM Financial Assistant',
    description: 'A cross-platform desktop workspace for financial questions and document analysis, combining local and cloud models.',
    proof: '2 model paths', proofDetail: 'Local · Cloud',
    challenge: 'Make AI useful for financial documents without unnecessarily transferring sensitive content to external model services.',
    contribution: [
      'Implemented privacy-aware routing so sensitive document queries can remain on the local model path.',
      'Built an Electron desktop client backed by FastAPI for financial research workflows.',
      'Integrated Ollama for local inference alongside cloud-based language models.',
    ],
    outcome: 'The application supports document-based research while reducing the need to transmit private material to external LLM providers.',
    stack: ['Electron', 'FastAPI', 'Python', 'Ollama', 'LLMs'],
    flow: [['Electron', 'Desktop interface'], ['FastAPI', 'Privacy-aware routing']], branches: [['Ollama', 'Local inference'], ['Cloud LLM', 'External inference']],
    side: 'Sensitive document queries → local path',
  },
  {
    id: 'wealth-platform', category: 'FinTech · Secure APIs', title: 'Wealth Management Platform',
    description: 'Secure integration with financial-data providers to enable aggregation and access within a wealth management application.',
    proof: '2 API providers', proofDetail: 'OneMoney · MFCentral',
    challenge: 'Exchange financial information with external providers while meeting cryptographic verification requirements.',
    contribution: [
      'Integrated OneMoney’s Account Aggregator API and MFCentral interfaces.',
      'Implemented RSA-based encryption and digital signing for sensitive API exchanges.',
      'Used JSON Web Signatures (JWS) to support message verification.',
    ],
    outcome: 'The platform can access and aggregate financial data through integrations that include encryption and signature verification.',
    stack: ['Django', 'Python', 'REST APIs', 'RSA', 'JWS', 'OneMoney', 'MFCentral'],
    flow: [['Django', 'Integration layer'], ['RSA / JWS', 'Cryptographic controls']], branches: [['OneMoney', 'Account Aggregator'], ['MFCentral', 'Financial data']],
    side: 'Signed and encrypted API exchanges',
  },
];

export const experience = [
  {company:'Reckonsys Tech Labs', role:'Software Engineer', period:'Jun 2025 — Present', location:'Bengaluru, Karnataka', bullets:['Build Python APIs for education and financial products, including workflows for language models, payments and secure data exchange.','Support containerised services and troubleshoot production issues.']},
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
