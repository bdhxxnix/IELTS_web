# Repository Guidelines

## Project Structure

Next.js 15, React 19, TypeScript, Tailwind CSS 4. Put routes in `src/app/`, components in `src/components/`, and helpers in `src/lib/`. The dictation tool is in `wanglu-dictation-app/`; source PDFs in `exams/`; browser-ready exam data and images in `public/exam/`. Keep `/IELTS_web` in asset URLs.

## Development and Build

Run from the repository root with Node.js 22:

- `npm ci` installs dependencies.
- `npm run dev` starts the local site.
- `npm run build` builds the static site into `out/`.
- `npm run lint` runs ESLint and may require initial setup.

Edit source files, not generated output.

## Code Style

Use two-space indentation, double quotes, semicolons, and `@/` imports. Name components in PascalCase, hooks in camelCase with a `use` prefix, and data modules in kebab-case. Keep browser state in focused client components; prefer Server Components where possible.

## Learner-Facing UI

Show students only what helps them navigate, learn, answer, or review. Keep indexing rationale, source metadata, storage behavior, and implementation notes in this guide, not the interface. Remove repeated labels. Keep subnavs in normal document flow below the fixed main nav. Avoid nested scrollbars: let embedded practice grow to its content and use the page scrollbar. Put site-wide preferences in the main navigation and apply them across embedded practice too. Give each practice card a focus mode. Merge contiguous same-type blocks within one test Part when they share audio.

## Exam Transcription and Classification

Store each Cambridge paper in `public/exam/{volume}{test}.json` (for example, `181.json`). Use listening keys `l1`–`l4`, reading prompts `r1`–`r3`, passages `r1a`–`r3a`, writing `w1`–`w2`, and speaking `s1`. Preserve source order, headings, and directions. Mark answer locations with one-based tokens such as `{1}`; use `@chart` or `@map` for figures and add their assets in `public/exam/`. Store source pages and listening audio under `public/c{volume}/`.

Align `listeningControls`, `readingControls`, answer keys, and unordered-pair indexes by question number. Do not put answer keys in learner-facing text.

Listening and reading real-exam practice keeps editable text as the default exercise view. Preserve the per-Test redo action and retain only the latest three checked attempts per book/Test, including completion time, elapsed time, student answers, correct answers, and score. Keep attempts in local storage and do not show source scans as an alternate exercise view.

For every new Cambridge listening test, add it to real-exam practice and extract each authentic question block into targeted practice. Keep the five types in `listeningCategories`: fill-in, choice, multiple-choice, map, and matching. Classify using source directions and controls. Aggregate all tests under their question type; show volume and Test only as source labels in code or data. Preserve question numbering, correct answer controls, audio, and checking. Load practice papers with bounded concurrency and a small shared cache; lazy-load page scans and maps. Remove invented or inaccurate exercises.

## Testing and Changes

No test runner is configured. Check affected routes and run a production build when validating changes. Use short imperative commit subjects, optionally with `feat:`. Pull requests should describe user-visible changes, affected routes, checks, and layout screenshots.

## Development Branches

Use `main` for integration and releases. Before editing, check the current branch and working tree. Develop and test each area only on its matching branch:

- `listening` for listening, audio, and dictation.
- `reading` for reading passages and exercises.
- `writing` for essays, feedback, and grading.
- `speaking` for speaking lessons and practice.
- `accounts` for login, profiles, classroom management, and account sync.

Start each area from the latest integrated changes. Keep shared code changes with the feature that requires them. Split independent changes across their respective branches and merge verified work into `main`. Use separate Git worktrees for concurrent work.
