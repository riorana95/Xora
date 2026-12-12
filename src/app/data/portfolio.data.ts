import {
  NavLink,
  StatItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  AchievementItem,
} from '../models/portfolio.model';

export const PERSON = {
  name: 'Rana Rahul Kumar',
  firstName: 'Rana',
  lastName: 'Rahul Kumar',
  initials: 'RRK',
  title: 'Senior Full Stack Engineer',
  subtitle: 'Angular × Java Spring Boot',
  location: 'Bengaluru, India',
  email: 'riorana95@gmail.com',
  phone: '+91 82109 71525',
  experienceYears: 5,
  tagline: 'Interfaces with depth. Systems that hold.',
  heroParagraph:
    'I build and modernize enterprise applications with Angular and Java Spring Boot — from insurance platforms at Digit to AI-assisted legacy migration at Photon, plus the Xora product suite.',
  links: {
    linkedin: 'https://linkedin.com/in/riorana95',
    github: 'https://github.com/riorana95',
    email: 'mailto:riorana95@gmail.com',
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Index', target: 'hero', index: '01' },
  { label: 'About', target: 'about', index: '02' },
  { label: 'Work', target: 'experience', index: '03' },
  { label: 'Projects', target: 'projects', index: '04' },
  { label: 'Stack', target: 'skills', index: '05' },
  { label: 'Awards', target: 'achievements', index: '06' },
  { label: 'Contact', target: 'contact', index: '07' },
];

export const STATS: StatItem[] = [
  { value: 4, suffix: '+', label: 'Years building', detail: 'enterprise web applications' },
  { value: 30, suffix: '×', label: 'Faster dropdown', detail: '30s to under 1s' },
  { value: 5, suffix: '', label: 'UI engineers led', detail: 'as Acting Tech Lead' },
  { value: 7, suffix: '', label: 'AI agents', detail: 'for legacy migration' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Photon Interactive',
    location: 'Bengaluru, India',
    role: 'Senior Software Engineer I',
    period: 'Jun 2026 — Present',
    highlight:
      'Migrating a legacy Java application to Angular and Spring Boot with AI agent workflows.',
    bullets: [
      'Modernizing a legacy Java monolith into an Angular frontend and Java Spring Boot backend.',
      'Wrote 7 AI agent instruction sets (Discovery, Architect, Orchestrator, Backend Migration, Frontend Migration, Review & Validation, Context Optimizer) run on GitHub Copilot.',
      'Designed the agent workflow for iterative review passes and low token usage.',
      'Handling an SMTP migration to authenticated TLS 1.2+.',
    ],
    tags: ['Angular', 'Java', 'Spring Boot', 'GitHub Copilot', 'AI Agents'],
  },
  {
    company: 'Digit Insurance',
    location: 'Bengaluru, India',
    role: 'Senior Software Engineer — Full Stack',
    period: 'Apr 2024 — May 2026',
    highlight:
      'Led the GMC Dynamic Configuration Platform to production as Acting Tech Lead.',
    bullets: [
      'Stepped up as Acting Tech Lead in 2024: led 5 UI engineers and worked daily with a cross-functional team of ~17 across UI, backend, QA and BA.',
      'Upgraded the GMC platform from Angular 14 to 21 and Java 11 to 25, delivering the end-to-end production release in 2025.',
      'Cut a dropdown load from 30s to under 1s using Angular CDK virtual scroll, filters and pagination.',
      'Moved to the Life Insurance QC & Rule Engine platform, using AI-assisted development with Angular 21.',
    ],
    tags: ['Angular 21', 'Java 25', 'Spring Boot', 'Angular CDK', 'RxJS'],
  },
  {
    company: 'Digit Insurance',
    location: 'Bengaluru, India',
    role: 'Software Engineer — Full Stack',
    period: 'Feb 2023 — Mar 2024',
    highlight:
      'Built the GMC Dynamic Configuration Platform from scratch — a config-driven Angular portal.',
    bullets: [
      'Built a configuration-driven dynamic portal so business rule changes need less code.',
      'Integrated Qlik Sense dashboards into the Life Insurance GTL application to show per-user work statistics.',
      'Upgraded Angular 13 to 14 and started guiding teammates.',
    ],
    tags: ['Angular', 'Spring Boot', 'Qlik Sense', 'REST'],
  },
  {
    company: 'Digit Insurance',
    location: 'Bengaluru, India',
    role: 'Graduate Trainee Engineer',
    period: 'Feb 2022 — Jan 2023',
    highlight:
      'Built the KYC & Underwriting Portal used by agents across India.',
    bullets: [
      'Built the KYC portal from scratch under tight deadlines.',
      'Solo-built the Digit Care portal where users raise KYC concerns.',
      'Moved from Angular to full-stack Angular + Java within about six months and upgraded Angular 11 to 13.',
    ],
    tags: ['Angular', 'Java', 'Reactive Forms', 'REST'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    title: 'Xora',
    tagline: 'Multi-Product Full-Stack Platform',
    description:
      'A modular full-stack platform hosting multiple technical products with shared authentication, reusable frontend architecture, REST APIs, and PostgreSQL persistence.',
    status: 'Live',
    year: '2026',
    stack: ['Angular 21', 'Signals', 'Spring Boot 4', 'Java 21', 'PostgreSQL', 'Flyway', 'AWS'],
    highlights: [
      'Protected Angular routes, HTTP interceptors, token storage, DTO-based REST APIs',
      'Flyway migrations and environment-based deployment configuration',
      'Google OAuth-ready auth provider schema',
    ],
  },
  {
    index: '02',
    title: 'Interview Prep',
    tagline: 'Company-wise Question Engine',
    description:
      'Company-wise question management with tag-based filtering, pagination, rich content support, and add/update workflows.',
    status: 'Live',
    year: '2026',
    stack: ['Angular 21', 'Signals', 'TypeScript', 'SCSS', 'Spring Boot 4', 'PostgreSQL'],
    highlights: [
      'Standalone components + Signals for fine-grained reactivity',
      'Tag-based filtering with paginated virtual scroll',
      'Rich content authoring with validation pipelines',
    ],
  },
  {
    index: '03',
    title: 'Splitwise Clone',
    tagline: 'Group Expense Sharing',
    description:
      'Group creation, member management, equal/exact/percentage expense splitting, balance calculation, simplified debts, and settlement tracking.',
    status: 'Live',
    year: '2026',
    stack: ['Angular 21', 'Spring Boot 4', 'Spring Security', 'JWT', 'PostgreSQL', 'Flyway'],
    highlights: [
      'Equal / exact / percentage split algorithms',
      'Simplified debts graph reduction',
      'JWT-secured settlement workflows',
    ],
  },
  {
    index: '04',
    title: 'AI-Driven Commerce',
    tagline: 'Smart Product Discovery',
    description:
      'Designing product discovery, personalized recommendations, smart search, cart flow, and order management with AI-assisted search and recommendation design.',
    status: 'In Progress',
    year: '2026',
    stack: ['Angular 21', 'Spring Boot 4', 'PostgreSQL', 'AI Search'],
    highlights: [
      'Personalized recommendation architecture',
      'Smart search relevance pipeline',
      'Cart + order management domain',
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '◉',
    skills: [
      { name: 'Angular (v11–21)', level: 96 },
      { name: 'TypeScript', level: 92 },
      { name: 'RxJS', level: 90 },
      { name: 'Signals & Standalone', level: 94 },
    ],
  },
  {
    category: 'Backend',
    icon: '◈',
    skills: [
      { name: 'Java (11–25) / Spring Boot', level: 93 },
      { name: 'Spring Security / JWT', level: 90 },
      { name: 'JPA / Hibernate', level: 90 },
      { name: 'Apache Kafka', level: 80 },
      { name: 'Microservices', level: 86 },
    ],
  },
  {
    category: 'Cloud & DB',
    icon: '◇',
    skills: [
      { name: 'AWS (EC2, RDS, S3)', level: 84 },
      { name: 'PostgreSQL / MySQL', level: 88 },
      { name: 'Kubernetes / Docker', level: 78 },
      { name: 'Jenkins / CI-CD', level: 82 },
    ],
  },
  {
    category: 'Craft',
    icon: '◆',
    skills: [
      { name: 'Architecture & SPA', level: 92 },
      { name: 'Lazy Loading / OnPush', level: 94 },
      { name: 'Tech Leadership', level: 88 },
      { name: 'Mentoring', level: 90 },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2025',
    title: 'Top Gun Award',
    org: 'Digit Insurance',
    description: 'Digit Insurance’s highest individual honour — awarded annually to top performers.',
    weight: 'platinum',
  },
  {
    year: '2025',
    title: 'Wall of Awesomeness',
    org: 'Digit Insurance',
    description: 'Quarterly leadership recognition for sustained impact and delivery.',
    weight: 'gold',
  },
  {
    year: '2024',
    title: 'Super Squad Award',
    org: 'Digit Insurance',
    description: 'Only 3 awarded across the entire organisation.',
    weight: 'gold',
  },
  {
    year: '2023',
    title: 'Tech Titan Award',
    org: 'Digit Insurance',
    description: 'Monthly top technical contributor recognition.',
    weight: 'silver',
  },
];

export const EDUCATION = {
  institution: 'CIT, Ranchi',
  period: '2017 — 2021',
  degree: 'B.Tech in Computer Science',
};
