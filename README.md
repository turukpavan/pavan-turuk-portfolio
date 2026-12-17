# Pavan Turuk — Developer & Freelance Portfolio

Production-grade developer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**, architected around **100% Centralized Content Configuration**.

## Key Features
- **Single Source of Truth (`src/config/portfolio.config.ts`)**: Zero hardcoded text in UI or section components; all copy, skills, projects, experience, metrics, links, and labels are typed and centralized.
- **Derived Selectors (`src/config/selectors.ts`)**: Automatic filtering and aggregations (`getFeaturedProjects`, `getProjectCategories`, `getSkillsByCategory`, `getAllUniqueTechTags`, `getTotalSkillCount`).
- **Interactive Framer Motion System**: Scroll progress indicator, staggered hero entrance + live terminal card, cursor-tracking spotlight cards, spring `layoutId` category tabs, scroll-linked experience timeline, and animated Case Study modals.
- **Accessible & Production-Ready**: Wrapped in `<MotionConfig reducedMotion="user">` with multi-stage Docker + Nginx configuration.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

See [docs/SOP.md](docs/SOP.md) for instructions on updating content, adding projects/skills, and deploying.
