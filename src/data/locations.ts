import type { LocationDef, LocationId, Vec3 } from './types';

export const OVERVIEW_CAMERA: { position: Vec3; target: Vec3 } = {
  position: { x: 0, y: 26.5, z: 48.0 },
  target: { x: 0, y: 1.5, z: -2.0 },
};

/**
 * Six thematic destinations of the Ancient Indian Civilisation world.
 * These are creative portfolio venue names inspired by traditional Indian architecture —
 * not claims of historical sites or religious locations.
 */
export const LOCATIONS: LocationDef[] = [
  {
    id: 'hub',
    order: 1,
    name: 'Rajya Dwar',
    shortName: 'Rajya Dwar',
    subtitle: 'Grand Gateway · Introduction',
    description:
      'Monumental sandstone entrance gateway welcoming visitors into Rohit D. Sable’s engineering portfolio and background.',
    tourNote:
      'Welcome to Rajya Dwar, the grand sandstone entrance presenting Rohit D. Sable — emerging software engineer, full-stack developer, and product builder.',
    position: { x: 0, y: 0.0, z: 10.6 },
    markerOffset: { x: 0, y: 11.2, z: 0 },
    cameraPosition: { x: 6.5, y: 6.2, z: 24.5 },
    cameraTarget: { x: 0, y: 3.1, z: 10.6 },
    accentHex: '#b45309',
  },
  {
    id: 'lab',
    order: 2,
    name: 'Shilpa Mandap',
    shortName: 'Projects',
    subtitle: 'Exhibition Hall · Six Builds',
    description:
      'Carved pillared sandstone mandapa housing six exhibition kiosks for EcoFarming, Menuora, RideNet, Academic AI, Menuora Notifier, and ReRead.',
    tourNote:
      'Inside Shilpa Mandap stand six carved exhibition plaques — click any kiosk or card to inspect each project’s architecture, stack, and features.',
    position: { x: -16.5, y: 0.25, z: -2.0 },
    markerOffset: { x: 0, y: 10.8, z: 0 },
    cameraPosition: { x: -6.2, y: 5.8, z: 8.8 },
    cameraTarget: { x: -16.5, y: 2.6, z: -2.0 },
    accentHex: '#9a3412',
  },
  {
    id: 'core',
    order: 3,
    name: 'Vidya Kendra',
    shortName: 'Skills',
    subtitle: 'Knowledge Centre · Tech Stack',
    description:
      'Traditional courtyard seat of learning featuring seven carved stone steles linked directly to the technologies used in real projects.',
    tourNote:
      'Vidya Kendra organizes Rohit’s real technical stack without fake percentages — select any technology to illuminate the stone domain and matching projects.',
    position: { x: 16.5, y: 0.25, z: -2.0 },
    markerOffset: { x: 0, y: 8.6, z: 0 },
    cameraPosition: { x: 6.5, y: 5.6, z: 8.5 },
    cameraTarget: { x: 16.5, y: 2.1, z: -2.0 },
    accentHex: '#b45309',
  },
  {
    id: 'archive',
    order: 4,
    name: 'Gurukul',
    shortName: 'Education',
    subtitle: 'Garden Sanctuary · Academics',
    description:
      'Peaceful terracotta-roofed learning sanctuary showcasing B.E. Computer Engineering (9.06 CGPA), HSC (81.17%), and SSC (83.64%).',
    tourNote:
      'Surrounded by shade trees and a tranquil water tank, the Gurukul preserves Rohit’s academic timeline — highlighted by a 9.06 CGPA across six semesters.',
    position: { x: -12.5, y: 0.65, z: -17.5 },
    markerOffset: { x: 0, y: 6.6, z: 0 },
    cameraPosition: { x: -20.5, y: 6.2, z: -7.5 },
    cameraTarget: { x: -12.5, y: 2.0, z: -17.5 },
    accentHex: '#15803d',
  },
  {
    id: 'tower',
    order: 5,
    name: 'Vijay Mandap',
    shortName: 'Awards',
    subtitle: 'Royal Hall · Achievements',
    description:
      'Elevated marble-and-sandstone assembly palace celebrating SIH 2025 Winner, Vortexa 2.0 (9th Rank), and Aavishkar 2025 Zonal Selection.',
    tourNote:
      'Crowning the highest northern ridge, Vijay Mandap honours Rohit’s key recognitions — click any stone stele to open the certificate viewer.',
    position: { x: 6.5, y: 2.15, z: -19.5 },
    markerOffset: { x: 0, y: 12.2, z: 0 },
    cameraPosition: { x: 15.5, y: 9.8, z: -5.5 },
    cameraTarget: { x: 6.5, y: 4.4, z: -19.5 },
    accentHex: '#a16207',
  },
  {
    id: 'portal',
    order: 6,
    name: 'Sampark Dwar',
    shortName: 'Contact',
    subtitle: 'Riverfront Pavilion · Connect',
    description:
      'Open octagonal baradari pavilion and stepped river ghat offering direct contact links, resume download, and an honest contact form.',
    tourNote:
      'Finally, Sampark Dwar overlooks the winding river and hills — a calm spot to connect about opportunities, collaborations, or ideas.',
    position: { x: 12.6, y: 0.15, z: 13.0 },
    markerOffset: { x: 0, y: 8.4, z: 0 },
    cameraPosition: { x: 22.8, y: 5.5, z: 22.5 },
    cameraTarget: { x: 12.6, y: 2.3, z: 13.0 },
    accentHex: '#9a3412',
  },
];

export const LOCATION_MAP: Record<LocationId, LocationDef> = LOCATIONS.reduce(
  (acc, loc) => {
    acc[loc.id] = loc;
    return acc;
  },
  {} as Record<LocationId, LocationDef>
);
