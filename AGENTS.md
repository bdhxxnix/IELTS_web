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

Start each area from the latest integrated changes. Keep shared code changes with the feature that requires them. Split independent changes across their respective branches. Leave completed and tested work on its feature branch for user review. Only merge into `main` after the user has reviewed the changes and explicitly authorized the merge. Use separate Git worktrees for concurrent work.

## PRD 与开发流程（所有分支）

- 开发前先读取 [网站总体 PRD](docs/overall-requirements.md)，再按父到子的顺序读取相关模块和页面 PRD。所有分支（包括已有分支）开始新任务前先取得 main 最新的 AGENTS.md 和相关 PRD；跨模块变更需覆盖每条相关需求链。
- 文档树为 docs/overall-requirements.md → docs/<模块>/README.md → docs/<模块>/<页面>.md。模块使用 landing-page、listening、reading、writing、speaking、accounts 等目录。全局规范放 docs/design-system/，历史截图放 docs/design-history/。子文档链接直接父文档，注明适用路由、状态、版本和继承的验收编号。
- 缺少子 PRD 时以最近已存在的父 PRD 为依据，在实现新功能或改变交互前补齐相关需求。子 PRD 细化父级规则；发生冲突时遵循用户最新明确要求，同步修订受影响的父子文档，未明确的冲突提请确认。
- 按总 PRD 第 7 节模板记录流程、设计稿、响应式、异常状态与验收用例。交付时逐项说明对应 PRD、验收证据与未验证项。原型和参考素材不等于验收通过。
- 首页与跨页动效使用 animation 分支。功能与文档变更按范围提交，合并到 main 仍须用户明确授权。

## 待开发清单

1. 对照原题，补齐听力题目中缺少的加粗格式，确保加粗范围与原题一致。
2. 在网站各页面适当加入与内容相关的图片素材，让整个网站更生动、灵动。
3. 在雅思写作批改中分别展示四项得分：任务完成情况（Task 1）或任务回应（Task 2）、连贯与衔接、词汇资源、语法多样性与准确性。
4. 为页面切换和练习互动增加更多动效，提升网站的可玩性和观赏性。
5. 在听力和阅读练习中加入语法检查功能。

## Publish the full site to GitHub Pages

Production is https://andyielts.top/IELTS_web/ from the root of `gh-pages`. A push to `main` alone does not confirm publication. The custom workflow may be blocked even when the branch-based Pages build works. For an authorized full release, push reviewed source to `main` first. From the repository root with Node 22, installed dependencies and the production public key in the root `.env.local`, run in Bash (use fresh temporary worktrees, leave unrelated edits alone):

```bash
set -euo pipefail
root=$PWD
git fetch origin main gh-pages
src=$(mktemp -d)
site=$(mktemp -d)
git worktree add --detach "$src" origin/main
git worktree add --no-checkout "$site" gh-pages
test "$(git rev-parse gh-pages)" = "$(git rev-parse origin/gh-pages)"
ln -s "$root/node_modules" "$src/node_modules"
grep '^NEXT_PUBLIC_CLOUDBASE_KEY=' "$root/.env.local" > "$src/.env.local"
cd "$src"
export PAGES_ORIGIN=https://andyielts.top
release=$(git rev-parse --short HEAD)
npm test
npm run build
npm run package:pages
cd "$site"
git restore --source=HEAD --staged --worktree -- . ':(exclude)IELTS_web/**'
cp -a "$src/pages-dist/." .
test "$(cat CNAME)" = andyielts.top
test -f .nojekyll
test -s IELTS_web/listening/dictation.html
git add -f -- IELTS_web IELTS_web.txt index.html .nojekyll
git diff --cached --stat | tail
git commit -qm "Publish full site from main $release"
git push origin gh-pages
git rev-parse HEAD
```

Use the packaged tree for per-page CSP hashes. Preserve root redirects and CNAME. Never publish raw `out/`, env files or source. If branch tips differ, reconcile before publishing without force. Check the **pages build and deployment** run for the pushed `gh-pages` SHA at https://github.com/bdhxxnix/IELTS_web/actions. After success verify live bytes, including changed routes (retry after CDN propagation if stale):

```bash
for page in index listening/dictation listening/real-exam reading writing speaking account; do
  curl -fsSL "$PAGES_ORIGIN/IELTS_web/$page.html?release=$(git rev-parse HEAD)" | cmp - "IELTS_web/$page.html"
done
cd "$root"
git worktree remove "$site"
git worktree remove "$src"
```
