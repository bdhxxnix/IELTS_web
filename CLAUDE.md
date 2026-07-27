# CLAUDE.md — IELTS Prep Platform

## Project Overview

Chinese IELTS preparation website (Next.js 15, App Router, TypeScript, Tailwind v4, Motion).
Brand name and prices are editable placeholders — no real student data, no real payments yet.

## Essential Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
```

## Key Architecture Decisions

### Server/Client Boundary

- **Server by default.** Only `'use client'` when a component needs interactivity or motion.
- **Motion isolation:** All `motion/react` imports are in leaf `'use client'` components (e.g., `ScrollReveal`, `Accordion`, `NavBar`, `AssessmentForm`).
- **`ScrollReveal`** is the single client wrapper for scroll animations — homepage sections stay server-renderable.

### State Management

- **Assessment:** React Context (`AssessmentProvider`) + `useLocalStorage` hook. No external state library.
- **Draft persistence:** localStorage key `ielts-assessment-draft`.
- **Audio:** In-memory only (Object URLs). Metadata saved to localStorage.

### Animation Rules (from DESIGN.md)

- MOTION_INTENSITY: 3 (subtle). No GSAP scroll-jacking.
- `motion/react` only. All gated behind `prefers-reduced-motion`.
- Button press: `scale(0.97)`, 160ms `ease-out`.
- Scroll reveal: `opacity 0→1` + `translateY 16px→0`, 500ms, 60ms stagger.
- Card hover: `translateY(-2px)` gated by `@media (hover: hover)`.

### Design System (from DESIGN.md)

- Light mode, bright/airy. Blue `#3B82F6` primary, Orange `#F97316` CTA.
- Fonts: Geist Sans (display) + Noto Sans SC (Chinese) + Geist Mono (scores/data).
- Cards: 16px radius (`rounded-2xl`), white bg, subtle border + shadow.
- Buttons: all `rounded-full`.
- Full-width orange section for Final CTA.

### All Placeholders in One Place

`src/lib/constants.ts` — edit this single file to update brand name, prices, contact info.

### Mock Data

All in `src/lib/mock-data.ts`. Every mock function has a `// MOCK DATA` comment. Service interfaces in `src/lib/` are ready for real backend replacement.

### Forbidden Patterns

- No em-dashes (`—`) — use `-` or periods
- No Inter font — Geist Sans is default
- No `h-screen` — use `min-h-[100dvh]`
- No `window.addEventListener('scroll')` — use IntersectionObserver or Motion `whileInView`
- No `transition: all` — specify exact properties
- No `scale(0)` animations — start from `scale(0.95)`
- No hand-rolled SVG icons — Phosphor only
- No 3-equal-column feature cards — use bento grids
- No scroll cues ("Scroll to explore")
- No GSAP scroll-jacking

## File Naming

- Components: PascalCase (`HeroSection.tsx`)
- Hooks: camelCase with `use` prefix (`useAssessment.ts`)
- Utilities: kebab-case or camelCase (`cn.ts`, `mock-data.ts`)
- Pages: `page.tsx` per route directory

## Quick Orientation

| User wants to... | Edit this file |
|---|---|
| Change brand name/price | `src/lib/constants.ts` |
| Change design tokens | `src/app/globals.css` (`@theme` block) |
| Add a homepage section | `src/components/home/` + import in `src/app/page.tsx` |
| Modify assessment flow | `src/components/assessment/` + `src/lib/assessment-schema.ts` |
| Change mock data | `src/lib/mock-data.ts` |
| Replace with real backend | Implement interfaces in `src/lib/*-service.ts` |
| Change animations | `DESIGN.md` Section 7 + `src/components/shared/ScrollReveal.tsx` |
