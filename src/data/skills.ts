import type { SkillCategory } from './types';

/**
 * Organized honestly by category — NO fake percentages or progress bars.
 * Selecting any skill highlights projects that genuinely reference its `id` in projects.ts.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    shortName: 'Languages',
    description: 'Core languages used for software logic, web/mobile apps, and querying data.',
    color: '#22d3ee',
    skills: [
      { id: 'java', name: 'Java' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'python', name: 'Python', note: 'Basic' },
      { id: 'cpp', name: 'C++', note: 'Basic' },
      { id: 'sql', name: 'SQL' },
      { id: 'html', name: 'HTML' },
      { id: 'css', name: 'CSS' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    shortName: 'Frontend',
    description: 'Building responsive web and cross-platform mobile interfaces.',
    color: '#38bdf8',
    skills: [
      { id: 'react', name: 'React.js' },
      { id: 'react-native', name: 'React Native' },
      { id: 'expo', name: 'Expo' },
      { id: 'vite', name: 'Vite' },
      { id: 'tailwind', name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    shortName: 'Backend',
    description: 'Designing server-side application logic and REST APIs.',
    color: '#a78bfa',
    skills: [
      { id: 'nodejs', name: 'Node.js' },
      { id: 'express', name: 'Express.js' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases and Services',
    shortName: 'Databases',
    description: 'Relational, real-time, and managed backend services.',
    color: '#34d399',
    skills: [
      { id: 'supabase', name: 'Supabase' },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'mysql', name: 'MySQL' },
      { id: 'firebase', name: 'Firebase' },
      { id: 'firestore', name: 'Firestore' },
    ],
  },
  {
    id: 'tools',
    name: 'Development Tools',
    shortName: 'Tools',
    description: 'Version control, editors, and database workflow tools.',
    color: '#94a3b8',
    skills: [
      { id: 'git', name: 'Git' },
      { id: 'github', name: 'GitHub' },
      { id: 'vscode', name: 'VS Code' },
      { id: 'cursor', name: 'Cursor' },
      { id: 'mysql-workbench', name: 'MySQL Workbench' },
    ],
  },
  {
    id: 'ai',
    name: 'AI Technologies',
    shortName: 'AI',
    description: 'Integrating language model APIs and modern AI-assisted workflows.',
    color: '#c084fc',
    skills: [
      { id: 'gemini', name: 'Gemini API' },
      { id: 'openai', name: 'OpenAI API' },
      { id: 'ai-tools', name: 'AI-Assisted Development Tools' },
    ],
  },
  {
    id: 'concepts',
    name: 'Engineering Concepts',
    shortName: 'Concepts',
    description: 'Foundational computer science and software engineering principles.',
    color: '#67e8f9',
    skills: [
      { id: 'fullstack', name: 'Full-Stack Development' },
      { id: 'oop', name: 'Object-Oriented Programming' },
      { id: 'dsa', name: 'Data Structures & Algorithms' },
      { id: 'dbms', name: 'Database Management' },
      { id: 'api', name: 'API Development' },
      { id: 'problem-solving', name: 'Problem Solving' },
    ],
  },
];

export const ALL_SKILLS = SKILL_CATEGORIES.flatMap((cat) =>
  cat.skills.map((skill) => ({ ...skill, categoryId: cat.id, categoryName: cat.name, color: cat.color }))
);
