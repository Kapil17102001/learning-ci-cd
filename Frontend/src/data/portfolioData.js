export const PROFILE = {
  name: 'Kapil Dev Saini',
  monogram: 'KDS',
  role: 'Full Stack Developer',
  company: 'Wissen Technology',
  location: 'Bengaluru, Karnataka',
  phone: '701-561-1204',
  email: 'sail7102001@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/kapil-dev-saini-1b10a0251',
  linkedinLabel: 'linkedin.com/in/kapil-dev-saini-1b10a0251',
  positioning:
    'I engineer full-stack backend systems and LLM-assisted browser automation that replace brittle manual workflows with resilient 24×7 pipelines.',
  summary:
    'Results-driven Full Stack Developer with 1+ year of hands-on experience building and deploying production applications across Java, Spring Boot, React, and Python. Focused on backend architecture, Azure deployments, RAG retrieval systems, and browser automation.',
  specs: [
    { label: 'Current Assignment', value: 'Morgan Stanley (via Wissen Technology)' },
    { label: 'Core Stack', value: 'Java 8+ · Spring Boot · Python · React.js' },
    { label: 'Cloud & Auth', value: 'Microsoft Azure · GCP · OIDC · Docker' },
    { label: 'Location', value: 'Bengaluru, Karnataka, IN' },
  ],
};

export const PROJECTS = [
  {
    id: '01',
    title: 'Modern Online IDE',
    context: 'Personal Project · Full-Stack Systems',
    problem:
      'Setting up isolated Python environments slows down rapid prototyping, especially when testing live HTTP servers and API endpoints.',
    contribution:
      'Designed and built a browser-based Python IDE with an isolated runtime execution engine supporting Flask and FastAPI backend servers, live endpoint testing, and an extensible architecture for multi-language containerized execution.',
    stack: ['Python', 'Flask / FastAPI', 'React.js', 'Isolated Runtime', 'Containers'],
    metric: 'Live API server execution in-browser',
    architecture: [
      'Browser code editor dispatches source & server commands over structured API calls',
      'Isolated execution sandbox enforces runtime boundaries around user Python processes',
      'Live proxy layer routes requests to user-built Flask/FastAPI endpoints for instant inspection',
    ],
    inquirySubject: 'Walkthrough Request: Modern Online IDE',
  },
  {
    id: '02',
    title: 'Playwright & LLM Browser Agent',
    context: 'Personal / Internship Project · AI Automation',
    problem:
      'Deterministic automation scripts break frequently on dynamic multi-step web portals where DOM structures and edge states shift.',
    contribution:
      'Built an intelligent browser automation platform that decomposes high-level goals into discrete Playwright actions—navigation, form filling, and scraping—paired with human-in-the-loop checkpoints when the agent encounters ambiguity.',
    stack: ['Python', 'Playwright', 'LLM Agents', 'Human-in-the-Loop'],
    metric: 'Task decomposition + HITL fallback',
    architecture: [
      'Goal planner converts natural-language objectives into ordered browser action steps',
      'Playwright runner executes DOM inspection, form entry, and multi-tab navigation',
      'Confidence/failure guard pauses execution and hands control to an operator before resuming',
    ],
    inquirySubject: 'Walkthrough Request: Playwright & LLM Browser Agent',
  },
  {
    id: '03',
    title: '24×7 Prior-Authorization Automation Platform',
    context: 'Wissen Technology · Client: IKS Health',
    problem:
      'Healthcare prior-authorization requests required 10–15 minutes of manual portal navigation per case and heavy operator dependency.',
    contribution:
      'Built the Python automation backend, API layer, and responsive React.js monitoring interface, collaborating on a scalable architecture deployed on Azure App Services for continuous unattended execution.',
    stack: ['Python', 'React.js', 'Azure App Services', 'Browser Automation', 'REST APIs'],
    metric: '10–15 min → 5–6 min per request',
    architecture: [
      'React.js operational dashboard tracks live queue throughput and exception states',
      'Python orchestration service coordinates APIs and headless browser workers 24×7',
      'Hosted on Microsoft Azure App Services with decoupled scaling for workload spikes',
    ],
    inquirySubject: 'Walkthrough Request: Prior-Authorization Automation',
  },
  {
    id: '04',
    title: 'Liquidity Risk RAG & OIDC Migration',
    context: 'Wissen Technology · Client: Morgan Stanley',
    problem:
      'Critical internal documentation across Liquidity Risk was slow to search manually, while legacy SMSDK authentication hindered maintainability.',
    contribution:
      'Designed and partially implemented a Retrieval-Augmented Generation (RAG) system for contextual document search, automated documentation workflows, and migrated authentication infrastructure from SMSDK to OIDC.',
    stack: ['RAG', 'VectorDB', 'Python', 'OIDC', 'Prompt Engineering'],
    metric: 'SMSDK → OIDC + RAG retrieval',
    architecture: [
      'Document ingestion pipeline indexes internal technical & risk artifacts into a VectorDB',
      'RAG query layer retrieves grounded context to accelerate cross-team knowledge lookup',
      'Auth layer migrated from legacy SMSDK tokens to standards-compliant OIDC flows',
    ],
    inquirySubject: 'Walkthrough Request: RAG & OIDC Architecture',
  },
];

export const EXPERIENCE = [
  {
    period: 'Jun 2026 – Present',
    company: 'Wissen Technology Pvt.',
    client: 'Client: Morgan Stanley',
    role: 'Trainee Analyst / Prompt Engineer',
    location: 'Bengaluru, Karnataka',
    highlights: [
      'Working within the Liquidity Risk domain at Morgan Stanley, developing AI-powered solutions to streamline internal workflows and knowledge management.',
      'Automated documentation-related processes, reducing manual effort and improving information accessibility across teams.',
      'Designed and partially implemented a Retrieval-Augmented Generation (RAG) system for intelligent document search and contextual information retrieval.',
      'Migrated authentication infrastructure from SMSDK-based authentication to OIDC, improving security, maintainability, and integration capabilities.',
    ],
  },
  {
    period: 'Apr 2025 – Jun 2026',
    company: 'Wissen Technology Pvt.',
    client: 'Client: IKS Health',
    role: 'Software Engineer Intern',
    location: 'Bengaluru, Karnataka',
    highlights: [
      'Developed a browser automation platform for IKS Health, automating their Prior Authorizations process into a fully automated 24×7 system.',
      'Optimized workflow efficiency, cutting processing time per request from 10–15 minutes down to 5–6 minutes.',
      'Built responsive frontend monitoring interfaces using React.js to improve operational visibility and usability.',
      'Designed and implemented the Python backend integrating automation logic and REST APIs, deployed on Microsoft Azure App Services.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages & Frameworks',
    items: ['Java (8+)', 'Python', 'Spring Boot', 'React.js', 'Next.js', 'C/C++'],
  },
  {
    category: 'Architecture & API Design',
    items: ['Monolithic', 'Microservices', 'RESTful APIs', 'Event-Driven Design'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'VectorDB'],
  },
  {
    category: 'Messaging & Streaming',
    items: ['Apache Kafka', 'Google Pub/Sub'],
  },
  {
    category: 'Testing & QA',
    items: ['JUnit', 'Mockito', 'PyTest', 'Test-Driven Development (TDD)'],
  },
  {
    category: 'DevOps & CI/CD',
    items: ['Git', 'GitLab CI/CD', 'Docker', 'Kubernetes (basic)', 'SonarQube'],
  },
  {
    category: 'Cloud & Deployment',
    items: [
      'Microsoft Azure (App Services, Container Instances, VMs)',
      'Google Cloud Platform (GCP)',
    ],
  },
  {
    category: 'Automation & AI Tools',
    items: ['Playwright', 'Selenium', 'AI Agents', 'Scripted Workflows'],
  },
];

export const EDUCATION = {
  institution: 'Chandigarh Groups of Colleges',
  degree: 'Bachelor of Engineering in Computer Science Engineering',
  period: 'Apr 2022 – Jun 2026',
  location: 'Landran, Punjab',
};

export const CERTIFICATIONS = [
  {
    name: 'Snowflake SnowPro Specialty: Gen AI Certification',
    code: 'GES-CO1',
    id: 'S125493-260112-GES',
  },
  {
    name: 'Snowflake SnowPro Core Certification',
    code: 'COF-CO2',
    id: 'S125493-251204-COF',
  },
  {
    name: 'Microsoft Azure Developer Associate Certification',
    code: 'AZ-204',
    id: 'H72505-32536E',
  },
];

