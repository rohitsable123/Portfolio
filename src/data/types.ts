export type LocationId =
  | 'hub'
  | 'lab'
  | 'core'
  | 'archive'
  | 'tower'
  | 'portal';

export type CameraState =
  | 'OVERVIEW'
  | 'TRANSITIONING'
  | 'LOCATION_FOCUS'
  | 'RETURNING';

export type ThemeMode = 'night' | 'day';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface LocationDef {
  id: LocationId;
  order: number;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  tourNote: string;
  position: Vec3;
  markerOffset: Vec3;
  cameraPosition: Vec3;
  cameraTarget: Vec3;
  accentHex: string;
}

export interface ProjectScreenshot {
  label: string;
  caption: string;
  url: string | null; // Replace null with '/images/projects/<id>/<file>.jpg' when ready
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  statusNote?: string;
  badge?: string;
  description: string;
  technologies: string[]; // Display names
  skillIds: string[]; // Links directly to skills.ts for interactive graph
  features: string[];
  contribution: string[];
  architectureNote?: string;
  screenshots: ProjectScreenshot[];
  githubUrl: string | null; // Clearly marked placeholder until supplied
  liveDemoUrl: string | null; // Clearly marked placeholder until supplied
  accentColor: string;
}

export interface SkillItem {
  id: string;
  name: string;
  note?: string; // e.g., "Basic"
}

export interface SkillCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  color: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
}

export interface LearningArtifact {
  id: string;
  type: 'Certificate' | 'Course' | 'Workshop' | 'Milestone';
  title: string;
  issuer: string;
  date: string;
  imageUrl: string | null;
  note: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  tier: string;
  summary: string;
  relatedProjectId?: string;
  certificateUrl: string | null; // Place real image in /public/certificates/
  photoUrl: string | null; // Place real event photo in /public/certificates/
  placeholderNote: string;
}

export interface ContactLinkItem {
  id: 'email' | 'linkedin' | 'github' | 'resume';
  label: string;
  value: string;
  href: string | null; // null = placeholder not yet configured
  placeholderHint: string;
}
