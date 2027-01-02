# DESIGN.md — IELTS Prep Platform Design System

> Extracted from reference image (light-mode SaaS page mockup) + `prompt.md` spec.
> Enforced by installed skills: `design-taste-frontend`, `emil-design-eng`, `high-end-visual-design`.
>
> **Design Read:** "Reading this as: premium SaaS landing + diagnostic platform for Chinese university students, with a bright academic-modern language, blue gradient hero, bold orange section anchors, white card-based content, and restrained motion."

---
## 学习界面设计原则

平衡练习效率与趣味性，以帮助学生持续回访、完成练习和复习错题为目标。优先保证开始、继续、返回、重播和检查随手可用。章节使用轻量风景图帮助辨认，答题区保持安静。用稳定的颜色区分操作和指标，同时保留文字或图标。趋势只使用真实记录，数据不足时明确说明。评估留存时同时关注复练完成率和下次独立答对率，避免用点击量代替学习效果。


## 0. DIAL CONFIGURATION

```
DESIGN_VARIANCE:  5    — slight asymmetry, centered hero, bento content grids
MOTION_INTENSITY: 3    — subtle scroll-reveal, button feedback, accordion; no scroll-jacking
VISUAL_DENSITY:   2    — art-gallery airy, generous whitespace, cards breathe
```

The reference image is clean, bright, and calm. Content sections are separated by generous whitespace. Motion is subtle — cards enter on scroll, buttons have press feedback. No cinematic effects.

---

## 1. COLOR SYSTEM

### 1.1 Primary Palette

| Token | Hex | Tailwind Approx | Usage |
|---|---|---|---|
| **Page background** | `#F8FAFC` | `slate-50` | Main page background |
| **Surface white** | `#FFFFFF` | `white` | Cards, elevated containers |
| **Surface warm** | `#FDFBF7` | Custom | Alternate card tint, testimonial cards |
| **Border default** | `#E2E8F0` | `slate-200` | Card borders, dividers |
| **Border hover** | `#CBD5E1` | `slate-300` | Hover state borders |
| **Text primary** | `#0F172A` | `slate-900` | Headlines, body text |
| **Text secondary** | `#475569` | `slate-600` | Descriptions, labels |
| **Text muted** | `#94A3B8` | `slate-400` | Captions, metadata, placeholders |
| **Blue brand** | `#3B82F6` | `blue-500` | Hero gradient, primary buttons, links, chart accents |
| **Blue deep** | `#2563EB` | `blue-600` | Button hover, active states |
| **Blue light** | `#60A5FA` | `blue-400` | Hero gradient top, focus rings |
| **Orange accent** | `#F97316` | `orange-500` | CTA buttons, section backgrounds, highlights |
| **Orange deep** | `#EA580C` | `orange-600` | CTA hover |
| **Green success** | `#22C55E` | `green-500` | Score indicators, completion badges |
| **Amber warning** | `#F59E0B` | `amber-500` | Bottleneck flags, attention markers |
| **Red critical** | `#EF4444` | `red-500` | Error states, critical bottlenecks |

### 1.2 Section-Specific Backgrounds (from reference image)

```
Hero:          gradient from blue-400/80 → white (top-to-bottom, fading out)
Content:       white (#FFFFFF) or slate-50 (#F8FAFC) alternating
Orange block:  solid orange-500 (#F97316) — full-width feature/CTA section
Footer:        warm gray (#F1F5F9) or darker
```

### 1.3 Color Rules

- **ONE brand accent: Blue (`#3B82F6`).** It's the button fill, the link color, the chart stroke. Consistent everywhere.
- **Orange is the CTA/section anchor**, matching the reference image's bold orange block. Used for: primary CTAs, one featured section background, key highlights. Not sprinkled randomly.
- **Color Consistency Lock:** If blue-500 is the button in the hero, it's the button in the footer. No drift to indigo or sky blue mid-page.
- **No purple/indigo.** The project spec originally said indigo but the reference image uses a clear blue (#3B82F6 range). Blue wins — it's friendlier and more academic.
- **No AI purple glows.** No `box-shadow` neon. Subtle `ring` or `border` for focus states only.
- **Page Theme Lock:** Light mode throughout. One warm tint per page at most.

---

## 2. TYPOGRAPHY

### 2.1 Font Stack

| Role | Font | Weight | Source |
|---|---|---|---|
| Display / Headlines | **Geist Sans** | 500–700 | `next/font/google` |
| Chinese text | **Noto Sans SC** | 400–700 | `next/font/google` |
| Mono / Scores | **Geist Mono** | 400–500 | `next/font/google` |

### 2.2 Type Scale

| Level | Desktop | Mobile | Weight | Line-height |
|---|---|---|---|---|
| Hero headline | `text-5xl` (3rem) | `text-3xl` | 600 | 1.15 |
| Section headline | `text-3xl` (1.875rem) | `text-2xl` | 600 | 1.25 |
| Sub-headline | `text-xl` | `text-lg` | 500 | 1.35 |
| Card title | `text-lg` | `text-base` | 600 | 1.35 |
| Body | `text-base` | `text-base` | 400 | 1.65 |
| Body (Chinese) | `text-base` | `text-base` | 400 | 1.75 |
| Caption / eyebrow | `text-xs` | `text-xs` | 500 | 1.4 |
| Button label | `text-sm` | `text-sm` | 600 | 1 |
| Score numbers | `text-3xl` | `text-2xl` | 700 | 1 |

### 2.3 Typography Rules

- **Geist Sans default.** Never Inter. Per taste-skill 4.1 and reference image's clean modern sans.
- **No serif.** This is a diagnostic tool, not editorial. Serif is banned.
- **Chinese body text:** `Noto Sans SC` at `text-base` minimum, `leading-relaxed` (1.75), never below weight 400.
- **Eyebrow restraint:** Max 1 eyebrow (`text-xs uppercase tracking-[0.08em]`) per 3 sections on the page.
- **No em-dashes.** Zero. Non-negotiable per taste-skill 9.G.
- **Hero headline:** Max 2 lines on desktop, max ~12 words. The reference image has a concise, punchy hero.
- **Italic descender clearance:** If italic appears on display type, `leading-[1.1]` minimum + `pb-1` reserve.

---

## 3. SPACING SYSTEM

### 3.1 Base Grid

- **Base unit:** 8px (`0.5rem`)
- **Section padding (desktop):** `py-20` to `py-28` — spacious but not excessive
- **Section padding (mobile):** `py-16`
- **Page max-width:** `max-w-7xl` (1280px), centered `mx-auto`
- **Content measure:** `max-w-[65ch]` for body paragraphs
- **Card padding:** `p-6` default, `p-8` for hero-adjacent feature cards
- **Card gap:** `gap-6` for grids, `gap-8` for section-level bento
- **Section gap:** `gap-20` between sections

### 3.2 Spacing Rules

- **Hero top padding:** `pt-20` to `pt-24` desktop max.
- **No `h-screen` ever.** Use `min-h-[100dvh]` for full-height sections.
- **Grid over flex-math:** Always CSS Grid. Never `w-[calc(33%-1rem)]`.
- **Section-Layout-Repetition Ban:** No two consecutive sections share the same layout family.

---

## 4. CARD ARCHITECTURE

### 4.1 Default Card

The reference image uses clean, light cards with subtle borders:

```css
.card {
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}
.card:hover {
  border-color: #CBD5E1;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  transform: translateY(-2px);
  transition: all 250ms cubic-bezier(0.23, 1, 0.32, 1);
}
```

### 4.2 Featured Card (in orange section)

```css
.card-on-orange {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
```

### 4.3 Card Rules

- **Single corner-radius system:** `rounded-2xl` (16px) for cards. `rounded-xl` (12px) for inner elements. `rounded-full` for buttons and pills only.
- **Shape Consistency Lock:** No mixing sharp cards with round buttons.
- **Minimal shadows:** Light, tinted to the background. No pure-black `rgba(0,0,0,0.3)`.
- **Cards only for hierarchy.** Grouping via whitespace is preferred where elevation isn't needed.
- **Hover:** Gentle lift (`translateY(-2px)`) with subtle shadow increase. Gated behind `@media (hover: hover) and (pointer: fine)`.

---

## 5. LAYOUT SYSTEM

### 5.1 Section Layout Rotation

The reference image varies layouts. For the homepage's 11 sections, minimum 5 different families:

| # | Section | Layout Family |
|---|---|---|
| 1 | Nav | Sticky white bar, `backdrop-blur`, `border-b` |
| 2 | Hero | Centered text + right diagnostic mockup (split, or stack on mobile) |
| 3 | Benefits | 2×2 bento grid — 1 large card + 2 stacked + 1 stat card |
| 4 | Audience (使用人群) | 4-column equal card row → horizontal scroll on mobile |
| 5 | Features | Alternating left-right split (max 2 in a row, then break) |
| 6 | Testimonials | 3-column quote cards |
| 7 | Tools | Horizontal step chain (desktop) → vertical stack (mobile) |
| 8 | Pricing | 4-column card row with free tier visually distinct |
| 9 | FAQ | Single-column accordion stack, max 65ch wide, centered |
| 10 | Final CTA | Full-width orange background block (matching reference image) |
| 11 | Footer | Multi-column link grid |

### 5.2 The Orange Section

The reference image has a bold full-width orange section. Used for the **Final CTA** on the homepage. Rules:

- Background: `bg-orange-500`
- Text: white or near-white
- Cards inside: white with subtle shadow
- CTAs inside: white outline or deep orange
- One per page maximum
- Spans full viewport width, content constrained to `max-w-7xl`

### 5.3 Layout Rules

- **No 3 consecutive zigzag sections.** Max 2 alternating left-right splits.
- **No split-header pattern.** Stack headline + subtext vertically, not left-right.
- **No 3-equal-column feature cards.** Banned by taste-skill 9.C. Use bento.
- **Bento has exact cell count:** N items → N cells. Never empty cells.
- **Mobile collapse:** All multi-column layouts → single column `w-full px-4` below `768px`.
- **Zigzag Alternation Cap:** Max 2 sections in a row with image+text split.

---

## 6. BUTTON SYSTEM

### 6.1 Button Variants

```
Primary (Blue):    bg-blue-500, text-white, rounded-full, px-6 py-3, hover:bg-blue-600
CTA (Orange):      bg-orange-500, text-white, rounded-full, px-6 py-3, hover:bg-orange-600
Secondary:         bg-white, border border-slate-300, text-slate-700, rounded-full, hover:bg-slate-50
Ghost:             text-blue-500, hover:bg-blue-50, rounded-full
White (on orange): bg-white, text-orange-600, rounded-full, px-6 py-3
```

### 6.2 Button Rules

- **All buttons `rounded-full`.** This is the reference image style.
- **`:active { transform: scale(0.97); }`** on every pressable element. 160ms `ease-out`.
- **Button text single line at desktop.** Max 3 words for primary CTAs.
- **No duplicate CTA intent.** "免费诊断" appears once as primary, never duplicated.
- **WCAG AA:** 4.5:1 text contrast, 3:1 for large labels (18px+).

---

## 7. ANIMATION SYSTEM

### 7.1 Easing Tokens

```css
--ease-out:     cubic-bezier(0.23, 1, 0.32, 1);     /* UI enters — snappy */
--ease-in-out:  cubic-bezier(0.77, 0, 0.175, 1);     /* On-screen movement */
--ease-standard: cubic-bezier(0.16, 1, 0.3, 1);      /* General transitions */
```

### 7.2 Duration Scale

| Element | Duration | Easing |
|---|---|---|
| Button press (`:active`) | 160ms | `ease-out` |
| Hover transitions | 200ms | `ease-out` |
| Card hover lift | 250ms | `ease-out` |
| Accordion open/close | 200ms | `ease-standard` |
| Scroll reveal per item | 500ms | `ease-standard` |
| Scroll reveal stagger delay | 60ms | — |
| Progress bar fill | 600ms | `ease-standard` |
| Modal/drawer | 300ms | `ease-out` |
| Toast notification | 400ms | `ease-out` |

### 7.3 Animation Map

| Element | What Happens | Why |
|---|---|---|
| All buttons/links | `scale(0.97)` on `:active` | Feedback — interface hears you |
| Cards (hover) | `translateY(-2px)` + shadow increase | Feedback — element is interactive |
| Section content (below fold) | `opacity: 0→1` + `translateY: 16px→0` on scroll enter | Hierarchy — draws attention in sequence |
| FAQ accordion | Smooth height + opacity transition | State transition |
| Assessment steps | Crossfade between steps | State transition |
| Progress bars (on mount) | Width animates from 0 to value | Hierarchy — shows measurement |
| Nav scroll background | `backdrop-blur` + bg opacity on scroll | State indication |
| Mobile menu | Overlay fade + link stagger | State transition |
| Diagnostic report | Staggered card reveal | Hierarchy |

### 7.4 Never Animate

- Keyboard-initiated actions
- Content the user is actively reading
- Score numbers while visible
- `window.addEventListener('scroll')` — banned. Use `IntersectionObserver` or Motion `whileInView`.
- `transition: all` — always specify exact properties.
- `scale(0)` entry — always `scale(0.95)` + `opacity: 0`.

### 7.5 Accessibility

- **`prefers-reduced-motion`:** All transform animation collapses to static. Opacity/color transitions preserved.
- **`@media (hover: hover) and (pointer: fine)`:** All hover effects gated.
- **Animation library:** `motion/react`. All motion code in `'use client'` leaf components.

---

## 8. HERO SECTION

### 8.1 Structure

```
┌──────────────────────────────────────────────┐
│  Blue gradient (blue-400/50 → transparent)    │
│                                              │
│  ┌──────────────┐    ┌──────────────────┐    │
│  │  Eyebrow     │    │                  │    │
│  │  Headline    │    │  Diagnostic      │    │
│  │  Subtext     │    │  Report          │    │
│  │  [CTA Blue]  │    │  Mockup Card     │    │
│  │  [CTA Ghost] │    │                  │    │
│  └──────────────┘    └──────────────────┘    │
│                                              │
└──────────────────────────────────────────────┘
```

### 8.2 Hero Rules

- **Top padding:** `pt-20` to `pt-24` max.
- **Headline:** Max 2 lines, max 12 words.
- **Subtext:** Max 20 words, max 4 lines.
- **CTA visible without scroll.**
- **Hero stack:** Max 4 text elements — eyebrow (optional), headline, subtext, CTAs.
- **No tagline below CTAs, no trust strip, no social proof in hero.**
- **Right column:** Diagnostic report mockup card (real component preview, not a fake div).
- **Gradient:** `bg-gradient-to-b from-blue-400/30 to-transparent` — subtle, fades out by ~y=200.
- **Mark the mockup clearly as "报告示例"**.

---

## 9. THE ORANGE SECTION (Final CTA)

The reference image's boldest feature — a full-width orange block. Mapped to the **Final CTA** section.

```
┌──────────────────────────────────────────────────┐
│  bg-orange-500, py-20, full-width                │
│                                                  │
│           Headline (white, text-3xl)              │
│           Subtext (white/90, max 65ch)            │
│                                                  │
│      ┌──────────────────────────┐                │
│      │  White card with:        │                │
│      │  - Diagnostic preview    │                │
│      │  - Score visualization   │                │
│      │  - CTA button (orange)   │                │
│      └──────────────────────────┘                │
│                                                  │
│           "约8分钟完成" (white/70)                │
└──────────────────────────────────────────────────┘
```

Rules:
- White text on orange. High contrast, readable.
- Optional white card inside for the diagnostic preview.
- One orange section per page.
- No other section competes with this visual weight.

---

## 10. COMPONENT PRIMITIVES

### 10.1 Progress Bars (Diagnostic Scores)

```css
.progress-track {
  background: #F1F5F9;           /* slate-100 */
  border-radius: 9999px;
  height: 8px;
}
.progress-fill {
  background: #3B82F6;           /* blue-500 */
  border-radius: 9999px;
  height: 100%;
  transition: width 600ms cubic-bezier(0.16, 1, 0.3, 1);
}
```

No filled background tracks as comparison visuals. Clean, thin, modern.

### 10.2 Pill Badges

```css
.badge {
  border-radius: 9999px;
  padding: 4px 12px;
  font-size: 0.75rem;
  font-weight: 500;
}
.badge-critical { background: #FEE2E2; color: #991B1B; }   /* red-100, red-800 */
.badge-warning  { background: #FEF3C7; color: #92400E; }   /* amber-100, amber-800 */
.badge-good     { background: #DCFCE7; color: #166534; }   /* green-100, green-800 */
```

Used sparingly for diagnostic flags (bottleneck severity, score gaps).

### 10.3 Icons

- **Library:** `@phosphor-icons/react` — thin, precise, modern.
- **Stroke width:** `1.5` globally.
- **One family only.** No Phosphor + Lucide mixing.
- **Never hand-rolled SVG icons.**
- **Size:** `20px` for UI, `24px` for feature cards, `32px` for hero accents.

### 10.4 Inputs

```css
.input {
  background: white;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 1rem;
  color: #0F172A;
}
.input:focus {
  border-color: #3B82F6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  outline: none;
}
```

- Label above input. Never placeholder-as-label.
- Error below input, in `text-red-500`.
- All text passes WCAG AA.

---

## 11. NAVIGATION

### 11.1 Desktop Nav

- Sticky top, `bg-white/90`, `backdrop-blur-lg`
- `border-b border-slate-200`
- Height: 60–64px
- Single line, never wraps
- Left: `[BRAND_NAME]` wordmark (Geist Sans, weight 600, text-slate-900)
- Center: nav links (text-slate-600, hover:text-blue-500)
- Right: "登录" (ghost) + primary CTA pill (blue-500, rounded-full)
- Active section: `text-blue-500` + subtle bottom indicator

### 11.2 Mobile Nav

- Hamburger icon → morphs to X
- Full-screen overlay: `bg-white/95`, `backdrop-blur-xl`
- Links: stagger reveal (80ms delay between items)
- CTA always visible

---

## 12. RESPONSIVE BREAKPOINTS

```
sm:  640px   — mobile landscape
md:  768px   — tablet; all multi-column → single column, bento → stack
lg:  1024px  — nav switches to desktop, bento grids activate
xl:  1280px  — max-width container
```

**Universal mobile rule:** All multi-column layouts collapse to `w-full px-4` at `< 768px`.

---

## 13. FORBIDDEN PATTERNS

From taste-skill Section 9, enforced:

- No em-dashes (`—`) anywhere — zero tolerance
- No Inter font — Geist Sans is default
- No 3-equal-column feature cards — bento grids instead
- No AI-purple glows — no neon `box-shadow`
- No `h-screen` — always `min-h-[100dvh]`
- No `window.addEventListener('scroll')` — IntersectionObserver or Motion
- No scroll cues ("Scroll to explore")
- No decoration text strips at hero bottom
- No section-numbering eyebrows
- No locale/time/weather strips
- No version labels in hero
- No hand-rolled SVG icons
- No `transition: all`
- No `scale(0)` entry animations
- No serif fonts
- No marquee elements
- No pure black (`#000`) or pure white (`#FFF`) — use off-white/off-black
- No GSAP scroll-jacking

---

## 14. TECH STACK

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Animation | Motion (`motion/react`) |
| Icons | `@phosphor-icons/react` |
| Fonts | `next/font` — Geist Sans + Noto Sans SC + Geist Mono |
| Forms | React Hook Form + Zod |
| Audio | Web Audio API / MediaRecorder |
| Deployment | Vercel |

---

## 15. PRE-FLIGHT CHECKLIST

Run before declaring any page done:

- [ ] Color Consistency Lock: blue-500 is the only accent, all sections
- [ ] Shape Consistency Lock: 16px cards, full-round buttons, 12px inner
- [ ] Page Theme Lock: light mode throughout
- [ ] Zero em-dashes anywhere
- [ ] Geist Sans in use, not Inter
- [ ] No `h-screen` — `min-h-[100dvh]`
- [ ] Eyebrow count ≤ ceil(sections/3)
- [ ] No duplicate CTA intent on page
- [ ] No 3 consecutive same-layout sections
- [ ] Button text single-line at desktop, max 3 words
- [ ] `:active { scale(0.97) }` on all pressable elements
- [ ] Progress bars: thin 8px, no background track
- [ ] Bento grids: N cells for N items, at least 2 with visual variety
- [ ] All layouts document mobile collapse
- [ ] `prefers-reduced-motion` handled
- [ ] `@media (hover: hover)` gates hover effects
- [ ] All icons from Phosphor, strokeWidth 1.5
- [ ] Motion in `'use client'` leaf components
- [ ] Hero fits viewport (max 2 headline lines, max 20 subtext words, CTA visible)
- [ ] Hero top padding ≤ `pt-24`
- [ ] One orange section maximum
- [ ] Nav single line, height ≤ 64px
- [ ] No lorem ipsum — all Chinese copy is real from prompt.md
