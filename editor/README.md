# iPad slide editor

This is a drawing front end for the Slidev decks in this repository. You annotate the rendered slides with an Apple Pencil, sketch new slides and rearrange the deck. Then you press **Update Slidev**. The server hands your edits to Claude Code, validates and renders the result, and shows you the updated slides to draw on again.

```
iPad (Safari)  ──HTTP──▶  editor backend (Node, this folder)
                            ├─ Slidev dev server (127.0.0.1:3031, managed)  ─▶ Playwright screenshots
                            ├─ claude -p  (Claude Code headless, server-side login)
                            └─ .slide-editor/<talk>/  (drafts, renders, jobs, snapshots)
```

## Start

```bash
npm install                       # once
npm run editor                    # newest talk
npm run editor -- 20261202_DiesAcademicus
```

The command builds the client when its sources changed, starts the backend and prints the URL to open on the iPad. On Marc-Tower that is:

```
http://marc-tower.local:3040/
```

The LAN IP address is printed next to it. `npm run dev` (your normal Slidev server) keeps working as before and can run at the same time.

### Configuration (environment variables)

| Variable | Default | Purpose |
|---|---|---|
| `EDITOR_HOST` / `EDITOR_PORT` | `0.0.0.0` / `3040` | Where the editor listens |
| `EDITOR_TOKEN` | *(empty)* | Shared secret. **Set this whenever the editor is reachable beyond your trusted LAN** (e.g. via Tailscale). Open `http://…:3040/?token=<token>` once on the iPad; an HttpOnly cookie keeps you signed in. API clients can send `Authorization: Bearer <token>`. |
| `EDITOR_ALLOWED_HOSTS` | `marc-tower.local,marc-tower.tail3f5ed7.ts.net` | Extra Host names accepted (DNS-rebinding protection). The machine name, `<hostname>.local`, `localhost` and IP addresses are always accepted. |
| `SLIDEV_URL` | *(empty)* | Use an already running Slidev dev server for rendering (e.g. `http://127.0.0.1:3030`) instead of the managed one. It must serve the same talk. |
| `SLIDEV_RENDER_PORT` / `SLIDEV_TEMPLATE_PORT` | `3031` / `3032` | Ports of the managed render servers, bound to 127.0.0.1 only |
| `SLIDEV_PUBLIC_URL` | *(empty)* | Optional link to your presenter Slidev server |
| `CLAUDE_BIN` | `claude` | Claude Code CLI |
| `CLAUDE_MODEL` | *(CLI default)* | e.g. `opus` or `sonnet` |
| `CLAUDE_BARE=1` | off | Use `--bare` mode, which requires `ANTHROPIC_API_KEY` instead of your Claude Code login |
| `CLAUDE_TIMEOUT_MS` | 30 min | Upper bound for one Claude run |
| `CHROMIUM_PATH` | Playwright default | Chromium used for screenshots |
| `RENDER_WIDTH` | `1600` | Background width in px. The height follows the deck's `aspectRatio`. |

### One-time setup on the server

1. `npm install`. This also installs Chromium for Playwright through `playwright-chromium`. If it is missing, run `npx playwright install chromium`.
2. Claude Code must be installed and logged in **as the user that runs the editor**. Run `claude` once in a terminal and log in. You can check the login with `echo hi | claude -p`.
   Alternatively, set `ANTHROPIC_API_KEY` and `CLAUDE_BARE=1`.
   Credentials never leave the server. The browser cannot reach Claude, the shell or arbitrary files.

## Using it

- **Sidebar:** thumbnails in draft order. Drag the **≡** handle to reorder, or use **↑ Up / ↓ Down**. Badges show *new*, *copy*, *hidden*, ✎ (has ink), T (has an instruction) and ! (the slide changed since you drew on it).
- **Canvas:** the rendered slide is a **locked background image**. Pen, shapes, text and eraser only edit the annotation layer above it. Selecting, select-all, eraser and delete never touch the background. If anything does move it, the editor puts it back.
  To move existing slide content, draw an arrow or write an instruction.
- **Pencil and fingers:** this uses Excalidraw's pen mode, which switches on automatically with the first Pencil stroke. After that the Pencil draws, and fingers pan and pinch-zoom. You can toggle pen mode in Excalidraw's toolbar. **Fit** recentres the slide. Page scrolling and zooming are blocked outside the canvas.
- **＋ Blank after / ⧉ Duplicate / ✕ Remove:**
  - A blank slide inherits `layout`, `class`, `section` and `sectionTitle` from the slide before it. Its background is that template rendered by Slidev.
  - Duplicate copies the slide and its annotations under a new id.
  - Remove marks an existing slide for deletion on the next update. Draft slides are discarded instead, and their ink is archived.
- **Instruction:** optional text sent to Claude for the current slide.
- **Update Slidev:** runs one job at a time. Editing is paused while it runs; browsing still works. Progress, Claude's report and errors appear in the job panel. A reloaded page shows the real job state.
- **⟲ Undo update:** reverts the last successful update. It restores the deck files, slide order, editor metadata and background references together, and brings back the processed annotations so you can retry.
  Undo is refused if any file it would restore was edited after the update. If you drew or reordered after the update, it asks first and archives that newer work.

Animation state: backgrounds use Slidev's print/export view (`/<n>?print=true`), which shows each slide in its **final click state** with all `v-click` content revealed. Click definitions in the source are never changed by the editor. Hidden slides (`hide: true`) are not rendered by Slidev, so they show a placeholder with their source text.

## What happens on Update Slidev

1. The client flushes pending saves. It then exports, per annotated slide, a composite image (background + ink) and an ink-only image with identical framing.
2. The server re-scans the deck. If the source changed outside the editor and a slide you drew on changed, the job stops before touching anything. The slide gets the ! badge, with **Show old background** and **Keep annotations on new slide** buttons.
3. Snapshots:
   - `snapshot.json`: the immutable draft — order, new slides, instructions, annotation revisions, background keys.
   - `state-before.json` and the submitted annotations.
   - A content-addressed copy of every repository file (`files-before.json` + `blobs/`). Local modifications you had are part of that snapshot; nothing is reset with git.
4. Insertions, duplications, removals and reordering are applied **deterministically by stable id**. Whole slide chunks are moved using Slidev's parser line ranges, so untouched slides keep their exact bytes (frontmatter, notes, HTML, Vue components, `src:` imports). Every slide gets a temporary `editorId:` frontmatter line, so the mapping survives Claude's edits.
5. `claude -p` runs in the repository with:
   - a brief (`inputs/BRIEF.md`): your required instructions, final order manifest, per-slide original, composite and ink-only images, typed instruction (fenced as data), source excerpt, layouts and components;
   - tools limited to Read/Edit/Write/Glob/Grep plus `node editor/scripts/render-slides.mjs` for rendering its own changes;
   - acceptEdits mode, with permission prompts off.
6. Validation:
   - markers are stripped and the deck is re-parsed with Slidev;
   - changes outside the deck scope (`talks/<talk>/`, `layouts/`, `components/`, `public/`, `assets/`, `style.css`) fail the job;
   - changed slides are re-rendered, and Vite compile errors fail the job.
7. On success the new backgrounds are published, the processed ink and instructions are archived under the job, and a fresh drawing round starts.
   On failure every file the job touched is restored to the snapshot, your drafts stay as they were, and the failed output is kept in `failed-output/` for inspection. A job interrupted by a server restart is rolled back the same way at startup.

Renders are keyed by slide source, shared files (layouts, components, styles, setup), referenced assets, section structure and page number. Changing a shared component therefore invalidates every slide.

## Where things are stored

Everything lives in `.slide-editor/<talk>/` (gitignored). The presentation itself is only written by Update and Undo.

| Path | Contents |
|---|---|
| `state.json` | Stable slide ids, source fingerprints, draft order, draft slides, instructions, background keys, undo stack |
| `annotations/<id>.json` | Current Excalidraw layer per slide (elements + pasted image files, revision, round, background it was drawn on) |
| `renders/<key>.png/.jpg` | Backgrounds and thumbnails. Content-addressed and kept, so undo can point back to them. |
| `templates/` | Blank-template backgrounds for new slides |
| `jobs/<id>/` | `job.json` (status/log), `snapshot.json`, `state-before/after.json`, `files-before.json`, `annotations/` (as submitted), `inputs/` (exactly what Claude saw), `processed/` (archived ink), `claude.log`, `claude-renders/`, `failed-output/`, `undone-drafts/` |
| `blobs/` | Deduplicated file contents for snapshots/undo |

The browser also keeps an IndexedDB copy of unsaved strokes per slide. That covers a reload or Wi-Fi drop before the server save (~1 s debounce) completed. The status pill shows *Saving… / All changes saved / Offline — kept on this iPad*.

## Tests

```bash
npm run test:editor                 # identity, source preservation, job failure/undo (no Slidev/Claude needed)
node editor/test/e2e-ui.mjs         # browser walkthrough against a running editor
node editor/test/e2e-update.mjs     # real Claude update through the UI (needs claude login; edits the deck)
node editor/test/e2e-undo.mjs       # undo the update above through the UI
```

## Limitations

- Each server process serves one talk; run another instance on another port for a second talk.
- The cover slide carries the deck headmatter and stays first.
- Slides from `src:` imports move as a group. Moving them apart, or reordering inside ranged imports (`src: x.md#2-3`), goes through an instruction instead.
- Slides that use the ```` ```yaml ```` frontmatter block are tracked by content rather than by marker during a job.
- Live iframes, such as the Earth Engine timelapse, render as whatever the server's browser sees at capture time.
