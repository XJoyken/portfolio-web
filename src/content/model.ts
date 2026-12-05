export const locales = ['en', 'ru', 'kk'] as const;
export type Locale = (typeof locales)[number];

export const projects = [
  { slug: 'almatynest', title: 'AlmatyNest', repository: 'https://github.com/XJoyken/ML-Project', stack: ['Python', 'LightGBM', 'FastAPI', 'Next.js'] },
  { slug: 'nir', title: 'NPC Intent Router (NIR)', repository: 'https://github.com/XJoyken/NIR', stack: ['Python', 'NLP', 'Unreal Engine'] },
  { slug: 'university-management-system', title: 'University Management System', repository: 'https://github.com/XJoyken/OOP-Project', stack: ['Java'] },
  { slug: 'online-chess-platform', title: 'Online Chess Platform', repository: 'https://github.com/sayenooo/chess', stack: ['Python', 'Django', 'WebSockets', 'Angular'] },
] as const;
export type ProjectSlug = (typeof projects)[number]['slug'];

export const stackGroups = {
  languages: ['Python', 'C++', 'Java', 'TypeScript'],
  ml: ['PyTorch', 'LightGBM', 'FastText'],
  web: ['Django', 'Angular', 'FastAPI'],
  data: ['PostgreSQL'],
  game: ['Unreal Engine'],
  tools: ['Git'],
} as const;
export type StackGroup = keyof typeof stackGroups;

export const contacts = {
  github: 'https://github.com/XJoyken',
  linkedin: 'https://www.linkedin.com/in/daniel-abdurakhmanov-44b630418/',
  email: 'daniel.abdurakhmanovx@gmail.com',
} as const;

export interface LocaleCopy {
  name: string;
  intro: string;
  education: readonly {
    title: string;
    description: string;
    note: string;
  }[];
  subjects: readonly {
    title: string;
    description: string;
  }[];
  projects: Record<ProjectSlug, { description: string; artAlt: string }>;
  competitions: string;
  hobbies: string;
  future: string;
  privacy: string;
  meta: {
    homeTitle: string;
    homeDescription: string;
    privacyDescription: string;
    notFoundDescription: string;
  };
  ui: {
    skip: string;
    home: string;
    menu: string;
    navigation: string;
    language: string;
    projects: string;
    selectedProjects: string;
    learning: string;
    education: string;
    subjects: string;
    stack: string;
    beyond: string;
    future: string;
    contact: string;
    email: string;
    privacy: string;
    projectDetails: string;
    allProjects: string;
    nextProject: string;
    projectStack: string;
    conceptArt: string;
    pauseMotion: string;
    playMotion: string;
    notFoundTitle: string;
    notFoundMessage: string;
    backHome: string;
    competitions: string;
    hobbies: string;
    breadcrumbs: string;
    stackGroups: Record<StackGroup, string>;
  };
}
