# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A static, single-file web app for IELTS listening dictation practice based on the 王陆语料库 (Wang Lu corpus). No build step, no package manager, no dependencies, no test suite — everything is vanilla HTML/CSS/JS with vocabulary embedded in the page. UI text and user-facing copy are Chinese; README is Chinese.

## Files

- `王陆语料库听写练习_v5.html` — the entire application (~7,700 lines): CSS (lines ~8–254), markup (~255–482), inline `<script>` (~483–7729). Vocabulary data is lines ~486–6435; all application logic is from ~6436 to the end.
- `index.html` — static GitHub Pages landing page. Links to the `_v5.html` file (keep the filename if renaming); its footer still says `v1.2` while README documents v1.4.
- `README.md` — user-facing feature docs and changelog (v1.1–v1.4). Update the changelog and the feature bullet counts there when changing behavior.
- `screenshot.png`, `screenshot-dict.png` — README images.

## Running / deploying

- Open `王陆语料库听写练习_v5.html` directly in a browser, or preview the site locally from the repo root:
  ```bash
  python3 -m http.server 8000
  ```
  (Needed when testing online-only audio fallbacks, since they require network access.)
- Deployment is GitHub Pages from `main` branch root, so `index.html` is served at `/` and the app at `/%E7%8E%8B...v5.html`.
- There is no linter or automated test runner. Verify changes by opening the page and exercising the flow in Chrome/Edge.

## Architecture

### Vocabulary data

`const VOCAB = { "3.2": [...], ... }` at the top of the script. Eight chapter keys: `3.2`, `4.2`, `4.4`, `5.2`, `11.1`, `11.2`, `11.3`, `11.4`. Each word is `{w, p, m}` (word, IPA pronunciation, Chinese meaning). The data block is huge; edit it directly only when correcting entries (e.g. `TTS_FIXES` in the audio section corrects known TTS misreads like `OHPEN` and residue test entries).

### Screens and navigation

Each screen is `<div class="screen" id="sc-...">`: `sc-home`, `sc-import`, `sc-stats`, `sc-dict`, `sc-res`, `sc-wb`. `showScreen(id)` toggles `.on`; `activateTab(id)` updates the topbar tabs. Navigation helpers `toHome()` / `toWb()` re-render and switch screens. A modal (`#modal-overlay`) shows session detail. Handlers are global functions wired via inline `onclick=` attributes — there are no event delegations or modules.

### Main flow

1. `renderHome()` builds chapter cards with sparklines (`drawSparkline`) and progress from history.
2. `openStats(chap)` fills `sc-stats` (chart via `drawMainChart`, history table, start buttons); `toHome`/`openStats` call `showScreen('stats')`.
3. `startDict(chap, words, opts)` sets state (`curChap`, `curWords`, `curWordIdx`, `wbMode`, `curShuffle`), shuffles for wordbook practice or `{shuffle:true}`, then `buildRows()` renders one row per word with input `inp-i`, answer `ans-i`, icon `ico-i`. `Enter` advances (`advanceFrom`). `opts.draft` resumes a saved session instead (see `wl3_draft`); `exitDict()` saves the draft and returns to the chapter stats screen, where `openStats` shows the 继续上次练习 banner and home cards show a 进行中 marker.
4. `checkAll()` grades in place; `finishDict()` grades any unchecked rows, records results via `recordResult()` (skipped in wordbook mode), calls `addToWb()` for wrong/empty answers, then `showResults()` switches to `sc-res` with tabs controlled by `showResView`/`renderResList`.
5. Session numbering comes from `chapSessions(chap)`; wordbook sessions use the pseudo-chapter key `'__wb__'`.

### Grading

`norm()` lowercases and collapses whitespace; `isOk(inp, ans)` accepts exact matches plus UK/US spelling pairs listed in `VARIANTS`. If adding acceptable spellings, extend `VARIANTS` rather than changing word data.

Because inputs are positional against `curWords`, a manual alignment toolbar exists (`insertAlignmentGap`, `shiftInputsUp`, `undoAlignment`, `alignmentValues`, `saveAlignmentSnapshot`) for users who skip or add a line. Keep `buildRows()` ids and `curWords` indices in sync when touching row rendering.

### Persistence (localStorage)

Keys (all JSON via `getLS`/`setLS`):
- `wl3_hist` — per-chapter session history array (`getHist`/`saveHist`, `recordResult`), including `mode` (`normal`/`shuffle`) and wrong-answer details.
- `wl3_wb` — wordbook entries (`getWb`/`saveWb`, `addToWb`), sorted/grouped by chapter.
- `wl3_audio` — audio settings `{auto, rate, rep, gap, voice}` (`AUD_KEY`, `audioSettings`).
- `wl3_audio_urls` — cached dictionary audio URLs (`AURL_KEY`, `audioUrls`).
- `wl3_draft` — saved in-progress chapter practice keyed by chapter (`DRAFT_KEY`; `getDrafts`/`getValidDraft`/`deleteDraft`). Holds `{shuffle, indices, values, graded, alignHistory, activeIdx, savedAt}` where `indices` maps each row back to `VOCAB[chap]` and `curWordIdx` mirrors the current dictation order. `saveDraftNow`/`scheduleDraftSave` are triggered on input/focus, alignment changes, `checkAll`, `exitDict`, `toHome`/`toWb`, and pagehide/visibilitychange; `resumeDict` restores it via `startDict(...,{draft})` + `restoreDraft`. Wordbook practice (`wbMode`) is intentionally not drafted; `finishDict` clears the chapter draft.

The import screen (`sc-import`, `doImport()`, `clearAllData()`) migrates `wl2_hist` / `wl2_wb` from the v2 file. `sc-import` is reached via `toImport()`.

### Audio module (bottom of the script, after `// ── AUDIO（发音模块）──`)

- Playback state and cancellation: each play gets a `playId`; `playbackIsCurrent(playId)` gates stale async callbacks. `stopSpeech()`, `stopBlock()`, `activeAudioCancel`, `activeSpeechCancel` cancel speech/audio. `speakSeq` handles repetition. Status messages go through `showAudioStatus`/`clearAudioStatus`.
- TTS: `ttsPlay` uses `speechSynthesis` with voice selection (`initVoices`, `voiceScore` prefers local English UK voices, `pickVoice`, `waitVoices`). `ttsPlay` falls back through `ttsAudio` → `ttsChain` → `playRemoteAudio`, trying Youdao (`youdaoUrl`) and Google (`googleTtsUrl`) endpoints, per token (`ttsTokens`). `ttsText()` applies `TTS_FIXES` and regex normalization (strips parentheses, `=` alternatives, `sth./sb.`, fixes "a" → "uh") — add new misread fixes there, not in the data.
- Dictionary mode (`audioSettings.voice === 'real'`): `playWordAudio` fetches a real audio URL via `fetchRealUrl` (dictionaryapi.dev phonetics), caches it in `wl3_audio_urls`, and falls back to `ttsChain` for phrases or failures; `fetchRealUrl`/`http(s)` URLs only.
- Row playback: `playRow(i)`, `playActiveWord()`, `speakRowWord(i)`, `toggleAuto()`, `toggleBlockPlay()` / `playBlockFrom(i)` (block play starts at `nextUnanswered` and uses `blockTimer`/`blockRunning`). `initAudioSettingsUI`, `toggleSettings`, `setSeg`, `saveAudioSettings`, `testVoice` drive the ⚙ settings popover. F2 plays the current row.
- UI button ids: `#btn-play`, `#btn-block`, `#btn-auto`, `#btn-settings`; settings segments `#seg-rate`, `#seg-rep`, `#seg-gap`, `#seg-voice`.

### Conventions

- Everything lives in the single `_v5.html` file; edit CSS and markup in place, keep comments in the `// ── SECTION ──` style.
- All globals (functions and state) are declared at top level with `function` / `let` / `const`; inline `onclick` handlers call them by name, so renaming requires updating the markup too.
- UI strings are Chinese; keep new user-facing text in Chinese.
- Data quality: counts in README and `index.html` claim 8 chapters / 5873 words — recount with a quick script after editing `VOCAB` and update those if changed.
- Online audio paths are network-dependent; test with the local HTTP server rather than `file://` when touching `ttsChain`/`fetchRealUrl`.
