# ROHIT.WORLD

**An Interactive Engineering Universe.**  
Interactive 3D portfolio website for **Rohit D. Sable** — final-year B.E. Computer Engineering student (2023–2027), aspiring software engineer, and full-stack developer.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6
- **3D Engine:** Three.js, React Three Fiber, React Three Drei
- **State Management:** Zustand
- **Animation:** Motion (Framer Motion)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Deployment:** Vercel

---

## Project Architecture

```text
Portfolio/
├── public/
│   ├── ASSET_GUIDE.md          # Exact folder guide for real photos/PDFs/certificates
│   ├── images/
│   │   ├── profile/            # Personal portrait photo
│   │   └── projects/<id>/      # Project screenshots
│   ├── certificates/           # Hackathon & course certificates / event photos
│   ├── resume/                 # Resume PDF
│   ├── models/                 # Optional future GLB/GLTF models
│   ├── textures/               # Optional future PBR textures
│   ├── audio/                  # Optional custom ambient audio
│   └── environment/            # Optional HDRI environments
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── WorldExperience.tsx
│   ├── world/
│   │   ├── World.tsx           # R3F Canvas + scene composer
│   │   ├── terrain.ts          # Grounded river-valley elevation & monument pads
│   │   ├── textures.ts         # Procedural CanvasTexture PBR sandstone/marble/wood/plates
│   │   ├── architecture/
│   │   │   └── IndianArchKit.tsx # Carved pillars, chhatri domes, jharokhas, stairs, lamps
│   │   ├── Island.tsx          # Valley terrain, distant mountains, river, bridge, stepwell
│   │   ├── NatureProps.tsx     # Banyan/cypress trees, shrubs, boulders & soaring birds
│   │   ├── Atmosphere.tsx      # Golden-hour sky / lantern-lit dusk & soft clouds
│   │   ├── Lighting.tsx        # Warm sunlight & courtyard oil-lamp fill lighting
│   │   ├── CameraRig.tsx       # 4-state camera machine + OrbitControls + WASD/E/ESC
│   │   ├── Pathways.tsx        # Dressed sandstone royal causeways linking all monuments
│   │   └── locations/          # Rajya Dwar, Shilpa Mandap, Vidya Kendra, Gurukul, Vijay Mandap, Sampark Dwar
│   ├── interface/
│   │   ├── HUD.tsx
│   │   ├── Navigation.tsx
│   │   ├── LocationPanel.tsx
│   │   ├── ProjectPanel.tsx
│   │   ├── RecruiterMode.tsx
│   │   ├── DeveloperTerminal.tsx
│   │   ├── Settings.tsx
│   │   ├── Lightbox.tsx
│   │   ├── SecretModal.tsx
│   │   ├── Fallback2D.tsx
│   │   └── LoadingScreen.tsx
│   ├── components/
│   │   ├── BrandLogo.tsx       # Custom geometric ROHIT.WORLD SVG mark
│   │   └── WebGLErrorBoundary.tsx
│   ├── store/worldStore.ts
│   ├── data/                   # Single source of truth for all content
│   │   ├── types.ts
│   │   ├── profile.ts
│   │   ├── locations.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── achievements.ts
│   ├── hooks/
│   │   ├── useAmbientAudio.ts  # Subtle procedural Web Audio (disabled by default)
│   │   └── useMediaHooks.ts
│   ├── styles/index.css
│   └── main.tsx
├── index.html
├── vercel.json
└── package.json
```

---

## Local Development

```bash
npm install
npm run dev
```

Type-check and create a production build:

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Replacing Placeholders With Your Real Assets & Links

All content is intentionally isolated inside `src/data/` so you never need to edit UI or 3D components when updating links or media.

1. **Personal Photo & Resume PDF**  
   - Place portrait at `public/images/profile/rohit-portrait.jpg`  
   - Place resume PDF at `public/resume/Rohit_D_Sable_Resume.pdf`  
   - Update `avatarImageUrl` and `resumeUrl` in `src/data/profile.ts`.

2. **Contact Links (Email, LinkedIn, GitHub)**  
   - Update `href` and `value` inside `CONTACT_LINKS` in `src/data/profile.ts`.

3. **Project Screenshots, GitHub URLs & Live Demos**  
   - Add images inside `public/images/projects/<project-id>/`  
   - Update `screenshots`, `githubUrl`, and `liveDemoUrl` in `src/data/projects.ts`.

4. **Achievement Certificates & Event Photos**  
   - Add files inside `public/certificates/`  
   - Update `certificateUrl` and `photoUrl` in `src/data/achievements.ts`.

5. **Courses, Workshops & Learning Milestones**  
   - Append verified entries to `LEARNING_ARTIFACTS` in `src/data/profile.ts`.

---

## Activating the Contact Form (No Fake Submissions)

The contact form transparently informs visitors when no email backend is configured rather than simulating a sent email.

To enable live email delivery:
1. Create a form endpoint on [Formspree](https://formspree.io/), or create a Vercel serverless function (`api/contact.ts`) using Resend/Nodemailer.
2. Set `PROFILE.contactFormConfig.endpoint` in `src/data/profile.ts` to that endpoint URL.
3. Rebuild and redeploy.

---

## Deploying to Vercel

This project includes a ready-to-use `vercel.json`.

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel auto-detects **Vite**, runs `npm run build`, and publishes `dist/`.
4. Zero backend services or environment variables are required for the initial release.

---

## Keyboard Controls

- **Click building / marker:** Focus location and open details
- **Drag / Scroll:** Controlled orbit & zoom
- **W / A / S / D:** Optional camera movement (toggleable in Settings)
- **Arrow Left / Right + E:** Cycle & explore destinations
- **ESC:** Close top overlay or return to world overview
- **`` ` `` (Backtick):** Toggle interactive Developer Terminal
