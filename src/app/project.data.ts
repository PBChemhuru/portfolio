export type ProjectStatus = 'LIVE SYSTEM' | 'IN DEVELOPMENT' | 'CASE STUDY';

export interface Project {
  id?: number;
  title: string;
  status: ProjectStatus;
  description: string;
  tech: string[];
  architecture?: string[];
  highlights?: string[];
  live?: string;
  github?: string;
  projectproblem?: string;
  solution?: string;
  images?: string[];
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Kingdom Channel',
    status: 'IN DEVELOPMENT',
    description:
      'Full-stack content publishing and community platform supporting videos, articles, digital booklets, user engagement systems, and scalable cloud-based media delivery.',
    tech: ['Angular', 'ASP.NET Core', 'PostgreSQL', 'Docker', 'AWS S3'],
    architecture: [
      'Angular Frontend → ASP.NET Core API → PostgreSQL Database',
      'AWS S3 Media Storage Pipeline',
      'JWT Authentication and Role-Based Access',
      'Containerized Deployment Workflow',
    ],
    github: 'https://github.com/PBChemhuru/KingdomChannelSite',
    projectproblem:
      'Christian creators and communities lacked a centralized modern platform for publishing long-form content, media, and interactive community-driven engagement.',
    solution:
      'Developed a scalable publishing ecosystem enabling creators to distribute videos, articles, and digital booklets while supporting user interaction through comments, likes, bookmarks, and personalized profiles.',
    highlights: [
      'Implemented reusable comment and engagement systems across multiple content types',
      'Built JWT authentication and refresh token workflows',
      'Integrated AWS S3 cloud storage for scalable media handling',
      'Designed modular Angular frontend architecture with reusable UI components',
      'Containerized application services using Docker',
      'Developed bookmark, like, and profile management systems',
      'Focused on scalable API-driven architecture for future platform growth',
    ],
    featured: true,
  },
  ```javascript
{
  id: 2,
  title: 'Loan Management System',
  status: 'COMPLETED',
  description:
    'Full-lifecycle microfinance management backend supporting customer onboarding and KYC, configurable loan products, loan application workflows, disbursements, repayment processing, payroll deductions, notifications, and financial reporting.',
  tech: ['NestJS', 'Prisma ORM', 'PostgreSQL', 'Docker', 'Docker Compose'],
  architecture: [
    'NestJS Backend → Prisma ORM → PostgreSQL Database',
    'Role-Based Access Control and Permission Management',
    'Loan Application Review and Approval Workflow',
    'Automated Loan Disbursement and Amortisation Scheduling',
    'Payment Allocation and Reconciliation Pipeline',
    'Docker Compose Containerized Deployment',
  ],
  github: '',
  projectproblem:
    'Microfinance institutions require reliable systems to manage the complete loan lifecycle, from customer onboarding and loan applications to approvals, disbursements, repayments, and financial reporting. Manual processes and fragmented workflows can create operational inefficiencies, inconsistent records, and inadequate oversight of financial transactions.',
  solution:
    'Developed a comprehensive microfinance backend that digitizes and manages the entire loan lifecycle. The system supports configurable loan products with multiple interest calculation methods, structured approval workflows, automated amortisation scheduling, flexible payment allocation, payroll processing, and customer payment verification while enforcing strict role-based permissions and segregation of duties.',
  highlights: [
    'Implemented customer onboarding and KYC management workflows',
    'Developed configurable loan products supporting five interest calculation methods',
    'Built loan application submission, review, and approval workflows',
    'Implemented loan disbursement with automated amortisation scheduling',
    'Developed payment allocation logic across penalties, fees, interest, and principal',
    'Implemented batch payroll processing through CSV uploads',
    'Built customer payment claim submission and officer verification workflows',
    'Enforced three-way segregation of duties across loan submission, approval, and disbursement',
    'Integrated multi-channel notifications through in-app and email delivery',
    'Developed reporting dashboards for loan and payment monitoring',
    'Implemented scheduled automation using cron-based jobs',
    'Containerized application services using Docker Compose for streamlined deployment',
  ],
  featured: true,
},
  {
    id: 3,
    title: 'Afridam AI',
    status: 'LIVE SYSTEM',
    description:
      'AI-powered dermatology platform enabling image-based skin analysis, specialist consultation workflows, and structured medical scan management for underserved regions.',
    tech: ['NestJS', 'Prisma ORM', 'PostgreSQL', 'JWT Auth', 'Docker'],
    architecture: [
      'Client Application → REST API → AI Processing Services',
      'Medical Scan Processing Pipeline',
      'Secure Authentication and Session Management',
      'Cloud-Based Data Persistence',
    ],
    live: 'https://app.afridamai.com/',
    projectproblem:
      'Access to dermatology expertise and diagnostic support remains limited in many underserved regions, resulting in delayed assessments and reduced access to specialist care.',
    solution:
      'Built an AI-assisted dermatology platform that streamlines preliminary skin assessments, organizes scan workflows, and connects users with specialist consultation services.',
    highlights: [
      'Implemented structured AI scan management workflows',
      'Built secure JWT-based authentication and authorization systems',
      'Designed scalable backend architecture using NestJS and Prisma ORM',
      'Developed medical workflow APIs for scan tracking and consultation management',
      'Focused on accessibility and usability for healthcare-oriented workflows',
      'Integrated relational medical data handling with PostgreSQL',
    ],
    featured: true,
  },
  {
    id: 4,
    title: 'HealthChecks Platform',
    status: 'CASE STUDY',
    description:
      'Healthcare monitoring and patient management platform designed to centralize patient tracking, recommendations, authentication, and secure medical workflow management.',
    tech: ['Angular 17+', '.NET Core 6+', 'PostgreSQL', 'Docker', 'OWASP Security'],
    architecture: [
      'Angular Client → .NET API → PostgreSQL Database',
      'Containerized Infrastructure with Reverse Proxy',
      'Persistent Cloud-Based Storage',
      'Secure Healthcare Data Workflow Architecture',
    ],
    github: 'https://github.com/PBChemhuru/HealthCheck',
    projectproblem:
      'Healthcare monitoring processes were fragmented across disconnected systems, making secure patient tracking, recommendations, and centralized data management difficult.',
    solution:
      'Designed a secure healthcare management platform enabling healthcare providers to monitor patients, manage healthcare recommendations, and maintain centralized protected medical records.',
    highlights: [
      'Built secure healthcare-focused authentication workflows',
      'Implemented patient monitoring and recommendation management systems',
      'Applied OWASP-oriented security practices for sensitive healthcare data',
      'Designed containerized deployment architecture using Docker',
      'Developed modular Angular frontend integrated with .NET backend services',
      'Focused on scalable and maintainable healthcare workflow design',
    ],
    featured: true,
  },
  {
    id: 5,
    title: 'MiNVENTORY',
    status: 'CASE STUDY',
    description:
      'Drug inventory management system built for clinics to streamline medication tracking, stock transfers, dispensing workflows, and reporting across healthcare facilities.',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    architecture: ['Clinic Portals → Central Inventory System', 'Role-Based Access Control'],
    github: 'https://github.com/PBChemhuru/MInventory',
    projectproblem:
      'Clinics relied on fragmented and manual inventory processes, making it difficult to accurately track medication stock, transfers, and dispensing activities.',
    solution:
      'Centralized inventory management platform enabling real-time stock tracking, request workflows, bulk operations, and exportable audit reporting for healthcare facilities.',
    highlights: [
      'Implemented bulk stock transfer and dispensing workflows',
      'Built dynamic search and filtering across inventory records',
      'Developed CSV export functionality for auditing and reporting',
      'Integrated role-based access control and approval workflows',
      'Supported PDF uploads for delivery verification',
    ],
    featured: false,
  },
  {
    id: 6,
    title: 'Dinner Dropper',
    status: 'CASE STUDY',
    description:
      'Mobile-first restaurant ordering platform enabling online food delivery, table reservations, and promotional offers for small restaurants during the COVID era.',
    tech: ['Java', 'Android', 'Firebase', 'SQLite'],
    architecture: ['Mobile Client → Backend Services', 'Restaurant Order Management Workflow'],
    github: 'https://github.com/PBChemhuru/DinerDropper',
    projectproblem:
      'Smaller restaurants struggled to maintain customer engagement and delivery operations during COVID lockdown restrictions.',
    solution:
      'Digital ordering and restaurant management platform helping small restaurants accept online orders, manage bookings, and reach customers remotely.',
    highlights: [
      'Implemented food ordering and booking workflows',
      'Built customer-facing mobile interfaces',
      'Designed promotional discount functionality',
      'Focused on accessibility for smaller independent restaurants',
    ],
    featured: false,
  },
  {
    id: 7,
    title: 'Rent a Bed',
    status: 'CASE STUDY',
    description:
      'Property rental and short-stay booking platform designed to support informal accommodation hosting within the Zimbabwean travel market.',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    architecture: ['Travelers ↔ Hosts Marketplace', 'Booking and Listing Management System'],
    github: 'https://github.com/PBChemhuru/rentbed-laravel',
    projectproblem:
      'Zimbabwe’s short-stay accommodation market remained largely informal, limiting trust, discoverability, and streamlined booking experiences.',
    solution:
      'Marketplace platform allowing travelers to discover and book short-term accommodation directly from local hosts through a centralized system.',
    highlights: [
      'Implemented property listing and booking workflows',
      'Built host and traveler account management',
      'Designed marketplace-style accommodation discovery',
      'Created booking request and availability features',
    ],
    featured: false,
  },
  {
    id: 8,
    title: 'Sunrise Checklist',
    status: 'LIVE SYSTEM',
    description:
      'Internal operations platform replacing Word-document-based system checks with structured digital workflows, approvals, and sign-off management.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    architecture: ['User Submission Workflow', 'Team Lead Review and Approval Pipeline'],
    github: 'https://github.com/PBChemhuru/morningchecklist',
    projectproblem:
      'Daily operational system checks were handled manually through Word documents, creating inefficiencies, inconsistent tracking, and limited oversight.',
    solution:
      'Web-based checklist platform enabling authenticated users to complete, submit, review, and approve operational checks digitally.',
    highlights: [
      'Digitized manual checklist submission workflows',
      'Implemented authenticated approval and sign-off system',
      'Built structured form handling and record tracking',
      'Improved operational visibility and accountability',
    ],
    featured: false,
  },
];
