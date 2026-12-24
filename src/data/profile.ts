import type { ContactLinkItem, EducationItem, LearningArtifact } from './types';

export const PROFILE = {
  brandName: 'ROHIT.WORLD',
  tagline: 'An Interactive Engineering Universe.',
  fullName: 'Rohit D. Sable',
  headline: 'Computer Engineering Student & Aspiring Software Engineer',
  roles: [
    'Computer Engineering Student',
    'Aspiring Software Engineer',
    'Full-Stack Developer',
    'Product-Oriented Developer',
  ],
  graduationYear: '2027',
  currentStage: 'Final Year B.E. Computer Engineering',
  location: 'Akurdi, Pune, India',
  introGreeting: "Hi, I'm Rohit D. Sable.",
  introLead:
    'A Computer Engineering student interested in building meaningful software products, exploring modern technologies, and solving real-world problems.',
  introClosing: 'Welcome to my engineering universe.',
  positioningStatement:
    'I enjoy turning practical ideas into functional full-stack and mobile applications, learning from real engineering constraints, and continuously strengthening my fundamentals as an emerging software engineer.',
  /**
   * Asset placeholders — update paths after adding files to /public/
   * See public/ASSET_GUIDE.md for exact folder locations.
   */
  avatarImageUrl: '/images/profile/unnamed.jpg' as string | null,
  resumeUrl: '/resume/Resume_Rohit_Sable_02.pdf' as string | null,

  contactMessage:
    "Have an idea, opportunity, or interesting problem to solve? Let's connect.",

  /**
   * Contact form endpoint configuration.
   * Leave as null until you configure Formspree, EmailJS, or your own API endpoint.
   * The UI transparently displays setup instructions instead of faking a submission.
   */
  contactFormConfig: {
    provider: 'formspree-or-custom' as const,
    endpoint: null as string | null, // e.g. 'https://formspree.io/f/your-form-id'
    setupNote:
      'Set `PROFILE.contactFormConfig.endpoint` in src/data/profile.ts (for example, a Formspree endpoint or serverless Vercel API route using Resend/Nodemailer) to activate live email delivery.',
  },
};

export const CONTACT_LINKS: ContactLinkItem[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'rohitsable504@gmail.com',
    href: 'mailto:rohitsable504@gmail.com',
    placeholderHint: 'Direct email link',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/rohit-sable-9b8164321',
    href: 'https://www.linkedin.com/in/rohit-sable-9b8164321/',
    placeholderHint: 'LinkedIn profile',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/rohitsable123',
    href: 'https://github.com/rohitsable123',
    placeholderHint: 'GitHub profile',
  },
  {
    id: 'resume',
    label: 'Resume PDF',
    value: 'Resume_Rohit_Sable_02.pdf',
    href: '/resume/Resume_Rohit_Sable_02.pdf',
    placeholderHint: 'Download latest resume PDF',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-ce',
    degree: 'B.E. Computer Engineering',
    institution: 'Dr. D. Y. Patil Institute of Engineering, Management and Research',
    location: 'Akurdi, Pune',
    period: 'August 2023 – June 2027',
    scoreLabel: 'Aggregate CGPA',
    scoreValue: '9.06',
    details:
      'Final year of engineering. CGPA recorded after six semesters. Core focus on full-stack engineering, software design, databases, data structures, and applied AI systems.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Indrayni Junior College',
    period: 'Completed prior to B.E.',
    scoreLabel: 'Percentage',
    scoreValue: '81.17%',
    details: 'Built strong analytical foundations in mathematics, physics, and computer science concepts.',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Pragati Vidya Mandir',
    period: 'Secondary Education',
    scoreLabel: 'Percentage',
    scoreValue: '83.64%',
    details: 'Completed secondary schooling with consistent academic performance.',
  },
];

/**
 * Add real certificates, technical courses, workshops, or milestones here.
 * No fabricated entries are included.
 */
export const LEARNING_ARTIFACTS: LearningArtifact[] = [];

export const SECRET_NOTE = {
  title: 'Transmission Log // 01',
  message:
    'Thanks for exploring beyond the surface. Every building on this island started the same way every good piece of software does — as a simple question, broken into smaller systems, built step by step, and improved through iteration.',
  signature: '— Rohit D. Sable',
};
