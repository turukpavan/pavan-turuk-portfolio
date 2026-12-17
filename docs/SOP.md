# Portfolio Engineering Standard Operating Procedure (SOP)

This portfolio is built around a **100% Centralized Data & Content Configuration** architecture. All personal copy, descriptions, skills, projects, experience entries, service offerings, UI labels, and external links live in **one TypeScript file**:

`src/config/portfolio.config.ts`

Components under `src/sections/` and `src/components/` contain **zero hardcoded copy**—they render dynamically from `PORTFOLIO_CONFIG` and `src/config/selectors.ts`.

---

## 1. Architecture Overview

| File | Purpose |
| --- | --- |
| `src/types/portfolio.ts` | Strict TypeScript interfaces for `PortfolioConfig` |
| `src/config/portfolio.config.ts` | Single source of truth (`PORTFOLIO_CONFIG`) for all data & UI labels |
| `src/config/selectors.ts` | Derived selectors (`getFeaturedProjects`, `getSkillsByCategory`, `getAllUniqueTechTags`, etc.) |
| `public/resume/` | Static directory where `Pavan_Turuk_Resume.pdf` is placed |

---

## 2. Common Content Edits (Single-File Workflow)

### A. Update Bio, Headline, or Availability Status
Open `src/config/portfolio.config.ts` and edit `PORTFOLIO_CONFIG.profile`:
- **Toggle availability badge:** Change `profile.availability.isAvailable` between `true` (emerald pulse) and `false` (amber status using `unavailableText`).
- **Update hero copy:** Edit `profile.hero.greeting`, `headline`, or `subheadline`.
- **Update About highlights:** Edit `profile.about.paragraphs` or `profile.about.highlights`.

### B. Add or Edit a Skill
Locate `PORTFOLIO_CONFIG.skills` and add an object inside the desired category's `items` array:
```ts
{ name: "GraphQL", level: "Proficient", years: "1 yr" }
```
Allowed `level` values (enforced by `SkillLevel` in `src/types/portfolio.ts`): `"Core" | "Proficient" | "Familiar"`.
The category tab count, skill grid, total skill counter, and `Complete Stack Index` update automatically.

### C. Add a New Project or Plug In a Live Demo URL
Locate `PORTFOLIO_CONFIG.projects`:
1. **Add a Live Demo or GitHub URL later:** Set `links.liveUrl: "https://your-app.vercel.app"` or `links.githubUrl: "https://github.com/..."`.
   - The **Live Demo** and **GitHub** buttons appear automatically on both the project card and the Case Study modal whenever the string is non-empty.
2. **Add a new project:** Append a `ProjectItem` object to `projects`.
   - Any new `category` string automatically generates a filter tab in the Projects section via `getProjectCategories()`.
   - Set `links.isPrivateCaseStudy: true` for NDA work to display the private notice badge in the card and modal.

### D. Add a New Work Experience or Education Entry
- Append or prepend an `ExperienceItem` in `PORTFOLIO_CONFIG.experience`. Set `current: true` on your active role to render the highlighted timeline node and current badge.
- Update degrees in `PORTFOLIO_CONFIG.education`.

### E. Update Resume PDF
Drop your updated PDF into `public/resume/Pavan_Turuk_Resume.pdf` (or update `PORTFOLIO_CONFIG.meta.resumeUrl` and `resumeFileName` if the filename changes).

---

## 3. Animation & Accessibility Rules
- Root `<MotionConfig reducedMotion="user">` in `src/App.tsx` respects OS-level `prefers-reduced-motion`.
- Scroll reveals in `src/components/motion/Reveal.tsx` use `viewport={{ once: true, amount: 0.2 }}` so animations trigger cleanly without re-hiding content.
- Category tabs use Framer Motion `layoutId` springs paired with `AnimatePresence` transitions.
- Only transform/opacity-friendly properties are animated to preserve 60fps performance.

---

## 4. Verification & Deployment

### Local Development & Type-Safe Build
```bash
npm install
npm run dev
npm run build
```
Always run `npm run build` (`tsc -b && vite build`) after editing `portfolio.config.ts` to verify strict TypeScript compliance.

### Docker Production Build
```bash
docker compose up --build -d
```
The multi-stage `Dockerfile` builds the Vite bundle and serves it via Nginx on port `8080` (mapped in `docker-compose.yml`).

### Vercel / Static Deployment
1. Push changes to GitHub.
2. Connect the repository to Vercel (`npm run build`, output directory `dist`).
3. Every push to `main` automatically rebuilds and deploys.
