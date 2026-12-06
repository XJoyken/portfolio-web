import type { LocaleCopy } from './model.ts';

export const en = {
  name: 'Daniel Abdurakhmanov',
  intro: 'I’m a third-year Information Systems student at KBTU. I specialize in machine learning, deep learning, NLP and LLM system design. I build applied AI solutions, from training my own models to integrating them into real products.',
  education: [
    {
      title: 'Kazakh-British Technical University (KBTU)',
      description: 'Bachelor’s program in Information Systems',
      note: 'Third year',
    },
    {
      title: 'Shokan Ualikhanov Gymnasium No. 2 (Konaev)',
      description: 'Graduated in 2024',
      note: '2024',
    },
  ],
  subjects: [
    {
      title: 'Object-Oriented Programming (Java)',
      description: 'OOP principles, software architecture and design patterns. The final project was a university management system.',
    },
    {
      title: 'Machine Learning',
      description: 'Classical machine learning algorithms, working with data and building predictive models for business.',
    },
    {
      title: 'Natural Language Processing (NLP)',
      description: 'Natural language processing, intent classification, sentiment analysis and working with language models.',
    },
    {
      title: 'Web Development',
      description: 'Building client-server web applications with Django and Angular.',
    },
    {
      title: 'Databases',
      description: 'Designing relational databases, writing complex queries and administering PostgreSQL.',
    },
    {
      title: 'Competitive Programming (ICPC)',
      description: 'Algorithms, data structures and computational optimization in C++.',
    },
  ],
  projects: {
    almatynest: {
      description: 'An ML platform for real estate valuation and investment analysis in Almaty. It predicts whether a property purchase will be worthwhile and how long it will take to pay back, taking location and air quality data into account.',
      artAlt: 'Abstract city blocks, location pins and contour lines',
    },
    nir: {
      description: 'An NLP module for Unreal Engine that detects a player’s intentions and emotional tone in real time. It runs locally on a CPU with millisecond latency and selects suitable predefined NPC responses without using heavyweight LLMs.',
      artAlt: 'Abstract branching network of connected points',
    },
    'university-management-system': {
      description: 'A console-based system for managing academic processes, designed according to object-oriented programming principles and built with classic design patterns.',
      artAlt: 'Abstract arrangement of linked modules',
    },
    'online-chess-platform': {
      description: 'A web application for playing chess in real time, with user accounts and support for online matches.',
      artAlt: 'Abstract chessboard with paired connection lines',
    },
  },
  competitions: 'I took part in the Decentraton hackathon and the ICPC and KBTU Open competitive programming contests.',
  hobbies: 'Outside my studies, I enjoy running, learning Chinese and developing game mods.',
  future: 'I aim to develop as an ML / AI engineer, focusing on applied neural network solutions and natural language processing. In the longer term, I’m considering moving into game development to build intelligent behavior systems for non-player characters (NPC AI).',
  privacy: 'This website is for informational purposes only. It uses no analytics trackers and does not collect or store visitors’ personal data.',
  meta: {
    homeTitle: 'Daniel Abdurakhmanov | Portfolio',
    homeDescription: 'Daniel Abdurakhmanov’s portfolio, with projects in applied AI and software development, education and contact details.',
    privacyDescription: 'How Daniel Abdurakhmanov’s portfolio handles visitor data.',
    notFoundDescription: 'This portfolio page could not be found.',
  },
  ui: {
    skip: 'Skip to content',
    home: 'Home',
    menu: 'Menu',
    navigation: 'Main navigation',
    language: 'Language',
    projects: 'Projects',
    selectedProjects: 'Selected projects',
    learning: 'Studies',
    education: 'Education',
    subjects: 'Completed courses',
    stack: 'Tech stack',
    beyond: 'Beyond engineering',
    future: 'Future direction',
    contact: 'Contact',
    email: 'Email',
    privacy: 'Privacy statement',
    projectDetails: 'View project',
    allProjects: 'All projects',
    nextProject: 'Next project',
    projectStack: 'Project technologies',
    conceptArt: 'Conceptual illustration',
    pauseMotion: 'Pause neural animation',
    playMotion: 'Resume neural animation',
    notFoundTitle: 'Page not found',
    notFoundMessage: 'The page you’re looking for is unavailable.',
    backHome: 'Back to home',
    competitions: 'Competitions',
    hobbies: 'Hobbies',
    breadcrumbs: 'Breadcrumbs',
    stackGroups: {
      languages: 'Languages',
      ml: 'ML and NLP',
      web: 'Web and backend',
      data: 'Data',
      game: 'Game development',
      tools: 'Tools',
    },
  },
} satisfies LocaleCopy;
