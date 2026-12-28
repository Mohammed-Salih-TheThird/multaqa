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

Implementation status: Early application shell. Partly verified.

Last updated: 2026-12-28

Evidence words used here:

- **Verified:** shown by pasted terminal output or screenshots.
- **Reported:** stated by the student, output not shown.

## 2. Current Development Position

Current phase: Phase 1 — Core map experience (audit of existing work)

Current major step: 02 — Application shell and design foundations

Current substep: Audit of the existing shell (testing only)

Next action: Run the six Step 02 tests in section 15.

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
| Playfair Display (Fontsource) | Not canonical, see D-015 | ^5.3.0 (package.json) |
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

- [~] 02 Application shell and design foundations
- [ ] 03 World map and Libya highlighting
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

- The development server runs.
- The Map, Archive and About pages load (screenshots).
- The header shows the active page.
- No red console errors were reported during that page check.
- A production build succeeded and produced `/`, `/about`, `/archive` and `/style-test`. This was before the type-check packages were added.

## 6. Mock Functionality

- The home page has a map placeholder, not a map.
- A search box is visible. Search behaviour has not been tested and belongs to Step 07.
- Archive is a placeholder page.

## 7. Implemented but Unverified Changes

- Type check, build, commit and push after moving `@astrojs/check` and TypeScript to development dependencies: **reported** clean.
- React island: a commit records it, but it has not been tested in this audit.
- Design tokens, fonts and layout: commits exist. Themes, right-to-left, keyboard, zoom and phone width are not tested.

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
| Production build | Verified before the package change; reported clean after it |
| Type checking | Reported clean |
| Automated tests | Not configured or not verified |
| Fresh clone setup | Not tested |
| Mobile layout | Not tested |
| Keyboard and zoom | Not tested |
| Dark theme | Not tested |
| Arabic right-to-left | Not tested |

## 13. Pending Decisions

- Demo date.
- D-013: Supabase publishable and secret keys, plus explicit grants (proposed).
- D-014: protected `user_roles` table (proposed).
- D-015: display font.
- D-016: map tile provider.
- D-017: navigation labels.

## 14. Learning Progress

### Concepts understood

- One place holds many media items.
- The visitor journey through the map and a place.
- Working directory, and what happens when `cd` fails.
- The order: add, commit, push.
- Reading and writing Git settings.
- The `dev` script lives in `package.json`.

### Concepts requiring more practice

- Commit (saved on this computer) versus push (uploaded).
- A build can succeed while type errors exist.
- Why tools go in development dependencies.
- What `code .` opens.

## 15. Next Learning Task

Step 02 audit (testing only, no code changes):

1. Click the counter on `/style-test`, if there is one.
2. Phone width 360 px: no sideways scrolling or overlap.
3. Tab key: focus is visible.
4. Browser zoom 200%: nothing is cut off.
5. Dark theme: `document.documentElement.dataset.theme = 'dark'`
6. Right-to-left: `document.documentElement.dir = 'rtl'`

## 16. Handoff Notes

- Continue from the latest verified task.
- Do not assume that suggested code was applied.
- Do not restart completed work.
- Consult the approved handbook before changing architecture.
- Group small tasks into one reply to save the free-plan quota.
- Use simple English.

## How I want to work
Group small tasks into one reply to save my free quota.