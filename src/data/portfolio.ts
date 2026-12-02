import type {
  ArchiveProject,
  CaseStudy,
  CredentialItem,
  ExperienceRole,
  ImpactMetric,
  SkillGroup,
} from '@/types/portfolio';

export const PROFILE = {
  name: 'Manoj Kumar D',
  monogram: 'MK',
  title: 'Senior Software Engineer',
  headlineLead: 'Turning 5-day manual bottlenecks into',
  headlineAccent: 'audited, 8-hour automated pipelines.',
  location: 'Bangalore, India',
  experienceYears: '4.5+ Years',
  email: 'manoj17.mkdt@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manoj-mkd/',
  domain: 'Manojkd.netlify.app',
  resumeDriveUrl:
    'https://drive.google.com/file/d/1UUuxwzs1ESJ0zs6MKz5km1zcAmX5cCe7/view?usp=sharing',
  photoPath: '/images/profile.jpg',
  summary:
    'Senior Software Engineer with 4.5 years of experience building multi-tenant US healthcare platforms in C#, ASP.NET Core, and SQL Server, paired with Python/Django and Playwright automation.',
  aboutStory:
    'I love building practical tools that bring communities together, like creating a domain-restricted web portal for my college’s innovation club (GUSAC) to manage events and announcements. Outside of work, I’m energized by science fests, brainstorming new ideas, and turning campus-level concepts into real software.',
  availability: 'Open to senior backend, full-stack & platform automation roles',
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '40h → 8.5h',
    label: 'HEDIS Cycle Time',
    detail: 'Replaced 5-day manual validation with automated control plane',
  },
  {    
    value: '570,000+',
    label: 'Patients / Month',
    detail: 'Processed across 32 HEDIS measures per monthly cycle',
  },
  {
    value: '3–4 FTE',
    label: 'Operational Effort Saved',
    detail: 'Across 10+ centralized multi-tenant healthcare clients',
  },
  {
    value: '+60%',
    label: 'QA Efficiency Boost',
    detail: 'Playwright & PyTest stability checks across 6+ client apps',
  },
];

export const PRODUCTION_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'qualityops-hub',
    era: 'production',
    yearRange: '2023 – Present',
    role: 'Software Product Engineer',
    title: 'QualityOps Hub: HEDIS & eCQM Automation',
    subtitle: 'Django Control Plane + C# Windows Service Worker',
    problem:
      'Monthly HEDIS certification and eCQM validation across 10 client tenants previously required a 5-day manual workflow (8 hours/day), creating operational strain and compliance deadline risk.',
    architecture:
      'Architected a Django control plane authenticated via Entra ID SSO paired with a C# .NET Windows Service worker and Celery scheduling. Built a 5-step pipeline across 3 optimized phases with 5-second polling, worker heartbeats, pause/resume/cancel controls, and conflict-aware scheduling.',
    impact:
      'Cut the 5-day manual validation cycle down to a single 8 to 9 hour automated run covering 570,000+ patients across 32 HEDIS measures monthly—directly safeguarding NCQA ratings and client health plan reimbursements. Earned the “Out-of-the-Box-Thinker” award.',
    metrics: [
      { label: 'Runtime Reduction', value: '5d → 8–9h' },
      { label: 'Patient Volume', value: '570,000+ / mo' },
      { label: 'Measures Covered', value: '32 HEDIS' },
    ],
    stack: ['Python / Django', 'C# .NET', 'SQL Server', 'Celery', 'Entra ID SSO', 'Windows Service'],
    previewType: 'qualityops',
  },
  {
    id: 'build-stability-framework',
    era: 'production',
    yearRange: '2024 – Present',
    role: 'Senior Software Engineer',
    title: 'Build Stability Validation Framework',
    subtitle: 'Multi-Tenant Playwright & PyTest Release Gate',
    problem:
      'Deploying frequent releases across 6+ distinct client healthcare web applications created regression risk across logins, menus, dashboards, APIs, and underlying data models.',
    architecture:
      'Built an automated daily validation framework using Python, PyTest, pyodbc, MS-SQL, and Django REST Framework. Implemented Playwright UI automation with per-application selector maps and automatic failure screenshot capture.',
    impact:
      'Boosted QA efficiency by 60% by optimizing three core validation mechanisms—shrinking test runs from hours to minutes and catching regressions before reaching production clients.',
    metrics: [
      { label: 'QA Efficiency', value: '+60%' },
      { label: 'Apps Validated', value: '6+ Tenants' },
      { label: 'Feedback Loop', value: 'Hours → Min' },
    ],
    stack: ['Python', 'PyTest', 'Playwright', 'pyodbc', 'MS SQL Server', 'Django REST'],
    previewType: 'stability',
  },
  {
    id: 'scratchpad-task-module',
    era: 'production',
    yearRange: '2022 – 2023',
    role: 'Associate Software Product Engineer',
    title: 'Scratchpad Task Management Module',
    subtitle: 'RBAC-Governed Cross-App Care Coordination',
    problem:
      'Care-coordination teams lacked unified, audit-traceable task handoffs across applications, creating compliance exposure and manual assignment overhead on patient workflows.',
    architecture:
      'Engineered a cross-application task management module in C# .NET and SQL Server featuring granular Role-Based Access Control (RBAC), real-time audit trails, document association, bulk patient assignment, and reversible actions.',
    impact:
      'Eliminated untracked handoffs, improved system security posture by 40%, and increased workflow efficiency by 35% for teams handling sensitive patient data.',
    metrics: [
      { label: 'Security Posture', value: '+40%' },
      { label: 'Workflow Efficiency', value: '+35%' },
      { label: 'Auditability', value: '100% Traceable' },
    ],
    stack: ['C# .NET', 'SQL Server', 'RBAC', 'JavaScript', 'HTML5 / CSS3'],
    previewType: 'scratchpad',
  },
];

export const UNIVERSITY_ARCHIVE: ArchiveProject[] = [
  {
    id: 'gusac-portal',
    era: 'university',
    year: '2021 – 2022',
    context: 'GITAM University · College Innovation Club',
    title: 'GUSAC Innovation Club Web Portal',
    summary:
      'Designed and shipped a domain-restricted portal for GITAM University’s GUSAC club in 2 months to centralize event registrations, member onboarding, and campus announcements.',
    stack: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery / AJAX', 'PHP', 'SQL'],
    highlight: 'Domain-restricted campus community platform',
  },
  {
    id: 'brain-tumor-detection',
    era: 'university',
    year: '2021 – 2022',
    context: 'GITAM University · Academic ML Project',
    title: 'Automated Brain Tumor Detection & Classification',
    summary:
      'Built an automated medical imaging workflow to detect the presence of brain tumors from MRI scans and classify tumor categories.',
    stack: ['Python', 'Computer Vision', 'Deep Learning'],
    highlight: 'Automated MRI scan classification',
  },
  {
    id: 'placement-prediction',
    era: 'university',
    year: '2020 – 2021',
    context: 'GITAM University · Data Mining Project',
    title: 'Campus Placement Prediction Model',
    summary:
      'Developed a data-mining and machine learning model using historical placement statistics and student academic datasets to model company recruitment outcomes.',
    stack: ['Python', 'Data Mining', 'Machine Learning'],
    highlight: 'Historical recruitment pattern modeling',
  },
];

export const EXPERIENCE: ExperienceRole = {
  company: 'Garage Solutions Pvt Ltd',
  platform: 'Bridge – US Population Health Platform',
  location: 'Bangalore, India',
  period: 'Jun 2022 – Present',
  progression: [
    {
      title: 'Senior Software Engineer',
      focus: 'Build stability automation, multi-tenant platform architecture & SQL performance',
    },
    {
      title: 'Software Product Engineer',
      focus: 'QualityOps Hub HEDIS/eCQM control plane, Celery/Windows Service orchestration & SSO',
    },
    {
      title: 'Associate Software Product Engineer',
      focus: 'Scratchpad cross-application RBAC task management & care-coordination workflows',
    },
  ],
  highlights: [
    'Migrated 10+ client tenants from dedicated infrastructure onto centralized multi-tenant platforms, eliminating an estimated 3 to 4 FTE of recurring manual operational overhead.',
    'Owned end-to-end custom production deployments—from Windows Server provisioning (NSSM / Nginx) and SSL architecture to targeted client release management.',
    'Refactored MS SQL Server stored procedures to boost processing efficiency by 35%, auditing system performance to enforce 100% compliance adherence and reduce regulatory risk.',
  ],
  stack: ['C#', 'ASP.NET Core', 'SQL Server', 'Django', 'Python', 'PyTest', 'Playwright', 'NSSM / Nginx'],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['C#', 'SQL (T-SQL)', 'Python', 'TypeScript', 'JavaScript', 'XML', 'JSON', 'Windows Batch'],
  },
  {
    category: 'Backend & Architecture',
    items: [
      '.NET Core',
      'ASP.NET Core Web API',
      'Entity Framework',
      'ADO.NET',
      'LINQ',
      'WCF',
      'Django 5.0',
      'Django REST Framework',
      'Multi-Tenant Architecture',
      'Microservices',
      'MSAL (Azure AD SSO)',
      'OAuth 2.0 / JWT',
      'RBAC',
      'MVC / WPF / WinForms',
    ],
  },
  {
    category: 'Frontend',
    items: ['React', 'Angular', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'jQuery', 'AJAX'],
  },
  {
    category: 'Data, Cloud & AI',
    items: [
      'Microsoft SQL Server',
      'Stored Procedures',
      'SqlBulkCopy',
      'pyodbc',
      'Pandas',
      'AWS S3',
      'OpenAI API',
      'Claude',
      'Devin',
      'Copilot',
    ],
  },
  {
    category: 'DevOps & QA Automation',
    items: [
      'Playwright',
      'PyTest',
      'NUnit',
      'Windows Service (NSSM)',
      'IIS',
      'Nginx',
      'CI/CD Pipelines',
      'Linux',
      'Postman',
      'Git / GitHub',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: '“Out-of-the-Box-Thinker” Award',
    issuer: 'Garage Solutions Pvt Ltd',
    year: 'Recognition',
    type: 'award',
    detail:
      'Awarded for independently architecting QualityOps Hub and cutting a 5-day manual HEDIS/eCQM process to an 8–9 hour automated run across 10 tenants.',
  },
  {
    title: 'HIPAA Compliance 2026',
    issuer: 'Intraprise Health',
    year: '2026',
    type: 'certification',
    detail:
      'Certified in healthcare data privacy, security safeguards, and compliant handling of US patient health information (PHI).',
  },
  {
    title: 'B.Tech, Computer Science & Engineering',
    issuer: 'GITAM University, Bangalore, India',
    year: 'May 2022',
    type: 'education',
    detail:
      'Coursework: Data Structures & Algorithms, Design Patterns, Operating Systems, Object-Oriented Programming.',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    number: '01',
    title: 'Automate the bottleneck, keep humans in control',
    body: 'Great enterprise automation isn’t a black box. QualityOps Hub pairs background orchestration with 5-second heartbeats, pause/resume/cancel controls, and manual overrides.',
  },
  {
    number: '02',
    title: 'Multi-tenant & compliance by design',
    body: 'From MS SQL stored procedure tuning to Entra ID SSO and granular RBAC, security and tenant isolation are built into the schema and API contract—never bolted on later.',
  },
  {
    number: '03',
    title: 'Shift regression detection left of production',
    body: 'Daily Playwright and PyTest stability gates with automatic failure screenshots catch UI, auth, and data-model regressions before they ever touch a client health plan.',
  },
];
