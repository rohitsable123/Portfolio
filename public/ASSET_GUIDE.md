# ROHIT.WORLD — Asset Placement Guide

Place your real media files inside the folders below and update the corresponding URL/flag in `src/data/` (single source of truth). No UI component needs to be edited.

## Folders

- `public/images/profile/`
  - `rohit-portrait.jpg` — Your personal photograph (recommended: square or 4:5 portrait, ≥ 600px wide).
  - Reference in `src/data/profile.ts` (`avatarImageUrl`).

- `public/resume/`
  - `Rohit_D_Sable_Resume.pdf` — Your latest resume PDF.
  - Reference in `src/data/profile.ts` (`resumeUrl`).

- `public/images/projects/<project-id>/`
  - Add screenshots for each project (`ecofarming`, `menuora`, `ridenet`, `academic-ai`, `menuora-notifier`, `reread`).
  - Reference in `src/data/projects.ts` (`screenshots`).

- `public/certificates/`
  - Add certificate scans or event photos (e.g., `sih-2025.jpg`, `vortexa-2.jpg`, `aavishkar-2025.jpg`, and any course/workshop certificates).
  - Reference in `src/data/achievements.ts` and `src/data/profile.ts` (`learningArtifacts`).

- `public/models/`
  - Optional future custom `.glb`/`.gltf` architectural models.

- `public/textures/`, `public/audio/`, `public/environment/`
  - Optional future PBR textures, ambient audio tracks, or HDRI environments.
  - The current build uses clean procedural Three.js geometry and Web Audio API synthesis so nothing depends on missing external files.
