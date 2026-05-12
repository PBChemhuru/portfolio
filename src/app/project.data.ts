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
  link?: string;
}

export const FEATURED_PROJECTS: Project[] = [
  {
    id:1,
    title: 'Kingdom Channel',
    status: 'LIVE SYSTEM',
    description:
      'Full-stack publishing platform supporting videos, articles, booklets, user profiles, likes, comments, bookmarks, and scalable cloud media storage.',
    tech: ['Angular', 'ASP.NET Core', 'PostgreSQL', 'Docker'],
    architecture: [
      'Frontend → API → Database',
      'AWS S3 Storage'
    ],
    github: 'https://github.com/PBChemhuru/KingdomChannelSite'
  },
  {
    id:2,
    title: 'Afridam AI',
    status: 'IN DEVELOPMENT',
    description:
      'AI-powered dermatology platform enabling image-based skin assessment, specialist consultation, and structured AI scan management workflows.',
    tech: ['NestJS', 'Prisma ORM', 'PostgreSQL', 'JWT Auth'],
    architecture: [
      'Client → API → AI Processing',
      'Medical Data Pipeline'
    ],
     link: 'https://app.afridamai.com/'

  },
  {
    id:3,
    title: 'HealthChecks Platform',
    status: 'CASE STUDY',
    description:
      'Healthcare monitoring platform providing patient tracking, recommendations, authentication, and secure healthcare data workflows.',
    tech: ['Angular 17+', '.NET Core 6+', 'PostgreSQL', 'OWASP Security'],
    architecture: [
      'Containers → Reverse Proxy',
      'Persistent Cloud Storage'
    ],
     github: 'https://github.com/PBChemhuru/HealthCheck'
  }
];