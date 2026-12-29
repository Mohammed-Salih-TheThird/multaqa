# Multaqa — Project State

## 1. Project Information

Project: Multaqa (ملتقى)

Type: University software engineering project

Architecture: Jamstack

Framework: Astro

Development environment: Windows + VS Code + PowerShell

Package manager: npm

Primary specification: Multaqa SDLC Build Handbook v2.0 (21 December 2026)

Roadmap status: Approved (26 steps, 00–25)

Implementation status: Application shell and design foundations completed; Step 03 learning underway. No map implementation yet.

Last updated: 2026-12-29

Evidence words used here:

- **Verified:** shown by pasted terminal output or screenshots.
- **Reported:** stated by the student, output not shown.

## 2. Current Development Position

Current phase: Phase 1 — Core map experience (audit of existing work)

Current major step: 03 — World map and Libya highlighting

Current substep: 03.1 — Understand geographical coordinates and interactive maps (learning)

Next action: Complete Step 03.1, then begin 03.2 — Understand Leaflet and map tile providers. No implementation task has started.

## 3. Approved Technology Stack

| Technology | Decision | Installed version |
|---|---|---|
| Node.js | Required | 24.15.0 |
| npm | Required | 11.12.1 |
| Git | Required | 2.56.1.windows.2 |
| VS Code | Required | 1.151.1 |
| Astro | Approved | 7.4.13 |
| @astrojs/react | Approved | ^7.1.9 (package.json) |
| React and React DOM | Approved | ^19.3.1 (package.json) |
| TypeScript | Approved | 6.0.3 |
| @astrojs/check | Approved tooling | 0.9.12 |
| Tailwind CSS | Approved | ^4.3.5 (package.json) |
| Inter (Fontsource) | Approved | ^5.3.0 (package.json) |
| Cormorant Garamond (Fontsource) | Approved display font | Installed; version to confirm from package.json |
| Leaflet | Approved | Not verified |
| Supabase / PostgreSQL | Approved | Not verified |
| Zustand | Conditional | Not verified |
| TensorFlow.js | Required later | Not verified |
| WebRTC | Required later | Not verified |
| Astro PWA integration | Approved | Not verified |

## 4. Roadmap Progress

- [ ] Not completed
- [~] In progress
- [x] Verified
- [!] Blocked
- [-] Deferred

### Phase 0 — Planning and setup

- [x] 00 Environment verification
- [~] 01 Astro, React and Git setup

### Phase 1 — Core map experience

- [x] 02 Application shell and design foundations
- [~] 03 World map and Libya highlighting (learning only; no map implementation)
- [ ] 04 Place markers and selection
- [ ] 05 Floating location archive
- [ ] 06 Photograph, YouTube and story viewers
- [ ] 07 Unified search and category filters
- [ ] 08 Responsive behaviour and core-map acceptance

### Phase 2 — Backend

- [ ] 09 Headless service layer
- [ ] 10 Supabase database
- [ ] 11 RLS and storage policies
- [ ] 12 Authentication, profiles and saved content

### Phase 3 — Community

- [ ] 13 User submissions
- [ ] 14 Administrator moderation
- [ ] 15 Comments and reporting

### Phase 4 — Cultural archive

- [ ] 16 Discover, place pages and collections

### Phase 5 — PWA and preferences

- [ ] 17 PWA and selective offline support
- [ ] 18 Preference cookies

### Phase 6 — Recommendations and help

- [ ] 19 Recommendation signals and baseline
- [ ] 20 TensorFlow.js model and evaluation
- [ ] 21 Optional place-aware chatbot

### Phase 7 — Consultations

- [ ] 22 Historian profiles and appointments
- [ ] 23 Private WebRTC consultations

### Phase 8 — Release

- [ ] 24 Complete testing and final review
- [ ] 25 Deployment, documentation and maintenance

## 5. Verified Implemented Functionality

- Step 02 application shell and design foundations are complete.
- Production build completed without errors after the Step 02 changes (reported by the student).
- Home page loads.
- At 360 px width, no horizontal scrolling, overlap or cut-off was observed in the reviewed screenshot.
- Keyboard focus was visible.
- At 200% browser zoom, the layout remained usable (reported by the student).
- Dark theme was checked and reported working.
- Right-to-left layout was checked and reported working.
- Step 02 changes were committed and pushed to GitHub in commit `6537678` (`02 changes add token file and new font`).
- After the push, `git status` showed the branch up to date with `origin/master` and a clean working tree.

## 6. Mock Functionality

- The home page has a map placeholder, not an interactive map.
- A search box is visible. Search behaviour has not been tested and belongs to Step 07.
- Archive is a placeholder page.

## 7. Implemented but Unverified Changes

- No new Step 03 implementation has been applied.
- Leaflet, tile provider and Libya GeoJSON have not been installed, selected or integrated.

## 8. Current Project Structure

```text
multaqa/
  .astro/
  .git/
  .vscode/
  docs/
    PROJECT_STATE.md
  node_modules/
  public/
  src/
  .gitignore
  AGENTS.md
  astro.config.mjs
  package-lock.json
  package.json
  README.md
  tsconfig.json
```

The contents of `src/` have not been inspected.

## 9. Important Architectural Decisions

- Astro is the application framework, with static output.
- No separate Vite React application.
- One primary React island for the connected map experience.
- Strict TypeScript.
- Tailwind CSS with semantic CSS custom properties.
- Leaflet with validated GeoJSON.
- One marker per geographical place. A place holds many media items.
- Mock data before Supabase. Typed services separate UI and data.
- Public browsing needs no account.
- Unified search sits beneath the map.
- Parchment and warm-charcoal themes.
- English and Arabic (right-to-left).
- ML and WebRTC are required. The chatbot is optional.

## 10. Git Status

Repository location: C:\Users\HP\Desktop\multaqa

Git initialized: Yes

GitHub repository: https://github.com/Mohammed-Salih-TheThird/multaqa

Current branch: master

Last commit shown in output: 13b1e92 "docs: record environment baseline"

Later commit: "chore: add Astro type checking" (reported, hash not shown)

Uncommitted changes: Not confirmed since this file was created.

## 11. Current Known Issues

- Headings appear to use Playfair Display. The design system specifies Cormorant Garamond.
- The search placeholder mentions "people", which is outside the approved search scope.
- The old `/style-test` page is included in the build.

Resolved: Git was updated, and the Node.js version meets Astro's requirement.

## 12. Latest Verification Results

| Check | Result |
|---|---|
| Development server | Verified |
| Production build | Reported successful after Step 02 changes |
| Type checking | Reported clean |
| Automated tests | Not configured or not verified |
| Fresh clone setup | Not tested |
| Mobile layout (360 px) | Verified from reviewed screenshot; no horizontal overflow or overlap |
| Keyboard focus | Reported working |
| Dark theme | Reported working |
| Arabic right-to-left | Reported working |

## 13. Pending Decisions

- Demo date.
- D-013: Supabase publishable and secret keys, plus explicit grants (proposed).
- D-014: protected `user_roles` table (proposed).
- D-016: map tile provider (to evaluate in Step 03).
- D-017: navigation labels (retain existing approved decision unless handbook review requires otherwise).

## 14. Learning Progress

### Concepts understood

- One place holds many media items.
- The visitor journey through the map and a place.
- Working directory, and what happens when `cd` fails.
- The order: add, commit, push.
- Reading and writing Git settings.
- The `dev` script lives in `package.json`.

### Concepts understood in Step 03.1

- Raster map tiles are small square images that form a larger map.
- Vector graphics can be resized without becoming pixelated.
- Latitude measures north/south; longitude measures east/west.
- GeoJSON coordinate order is `[longitude, latitude]`.
- Leaflet coordinate order is `[latitude, longitude]`.

### Concepts requiring more practice

- Commit (saved on this computer) versus push (uploaded).
- A build can succeed while type errors exist.
- Why tools go in development dependencies.
- What `code .` opens.
- Practise distinguishing GeoJSON coordinate order from Leaflet coordinate order.

## 15. Next Learning Task

Continue Step 03 learning:

1. Finish Step 03.1 — understand interactive maps, raster tiles, vector data and geographic coordinates.
2. Begin Step 03.2 — understand Leaflet as a mapping library and distinguish it from a map tile provider.
3. Do not install dependencies or write map code until the learning and provider-evaluation tasks call for it.

## 16. Handoff Notes

- Continue from the latest verified task.
- Do not assume that suggested code was applied.
- Do not restart completed work.
- Consult the approved handbook before changing architecture.
- Teach one small, understandable learning task at a time.
- Use simple English and ask one question at a time.

## How I want to work
Use short, beginner-friendly lessons, simple English, and one question at a time. Inspect repository files directly when possible; do not ask the student to inspect files that can be read through GitHub.