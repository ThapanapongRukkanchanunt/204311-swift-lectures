# 204311 Swift Lectures

Weeks 01–05 are released. Weeks 06–15 are held until explicit instructor confirmation; their site entries are disabled and direct lesson/lab URLs show a release notice. `scripts/availability.mjs` is the release allowlist. Build packaging excludes held practice, starter, Canvas and offline downloads while retaining authoring sources in the repository. This is a course-release gate, not private repository access control.

## Complete semester review draft

All 15 teaching weeks are available at `/2027/week-NN/`, each with a reading view, Thai lab sheet, practice-source ZIP and offline ZIP. Weeks 03–15 were added on 2026-09-27. Their catalog is `src/generated-catalog.json`; `scripts/lessons.mjs` loads every lesson for generation, packaging and checks. Resource links use the same labels and order throughout.

These are review drafts, not a claim of Apple-device, timed beginner-pilot or Canvas validation. Week 03 follows Discovery and Prototypes with guided reasoning in two teams of three; Week 15 preserves the full deployment lecture and the 25 + 90 + 5 minute release/presentation lab. No extra class meetings are required. Instructor media links remain placeholders.

## Thai lab sheets

The lab index is `/2027/labs/`, with sheets at `/2027/week-NN/lab/` for 01–15. Each has a Canvas HTML-fragment download. Public fragment sources are in `content/labs/`; `scripts/labs.mjs` wraps them as standalone pages. Canonical course fragments and private instructor verification records remain outside this repository. When a canonical sheet changes, sync only its student-facing fragment (without HTML comments) into `content/labs/`, then rebuild. All current lab sheets are included in the shared offline package. Do not copy lab solutions or instructor notes into this repository.

Week 02 is available in source at `/2027/week-02/` with a linear reading view, CampusQueue practice project and offline package. Its content lives in `src/week02.mjs`. The shared generator builds both lessons. Week 02 private English and Thai instructor notes stay outside this public repository. Pushing source runs the build workflow; Pages publication requires the explicit release workflow.

Public interactive lecture slides and student-facing downloads for CS 311 (204311), Mobile Application Development Frameworks.

The lecture site will use Reveal.js with Vite and deploy to GitHub Pages. Restricted material—including solutions, assessment answers, credentials, student data, and private instructor notes—must remain outside this repository.

Week 05 was approved for release on 14 December 2026. Its lab starts from the independent Campus Help starter. Week 04 slide 19 now uses three Home scroll positions and its Thai lab includes all eight instructor screenshots.

## Local development

Week 03 lecture and lab were approved for production on 2026-11-22. Week 04 is released as of 2026-12-07 and available for local review with `npm run dev` or `npm run build:local` (approved 2026-12-01). Local builds use `.review-dist`. Production builds release Weeks 01–05; Weeks 06–15 remain locked in production.

Week 04 has 40 slides (120 minutes). Revised 2026-12-07: slides 1–19 follow the instructor's talk document, with stack-highlight buttons; slide 18 now uses an original nested-stack rectangle composition and slide 19 asks students to reconstruct the scrolling Home feed; every slide from 20 onward includes an example image. Apple examples are attributed and original diagrams are labeled. Week 04 publication was authorized on 2026-12-07; its examples are included in release downloads. The private authoring source and English/Thai guides stay outside this repository. Regenerate from the course root with `node Swift/week-04/lecture/generate.mjs` after editing that private authoring source, then run the local build below. Swift/device validation is pending; the practice README provides Xcode and iPad Playgrounds checks for the directory, profile and nested-stack examples.

Week 03 has 26 Discovery and Prototypes slides (120 minutes), attributed Apple tutorial illustrations and a generated CampusHelp concept screen. The Thai Pick-a-Pal lab follows all six build sections of Create dynamic content and uses five screenshot submissions. Its canonical source and private notes remain outside this public repository; public content is in src/week03.mjs and content/labs/week-03.html.

Screenshot reminders in Labs 1–3 use red labels and a brief border animation, with reduced-motion and static Canvas fallbacks. The shared generator applies this style to future releases. Apple images retain copyright, source links and provenance manifests; no open license is claimed. No Apple fonts or UI kits are bundled.

### First-time setup

Install Node.js 22.12 or later with npm (Node 22 LTS is used in CI). Open a terminal in `Swift/lecture-site`. For this Windows checkout, use PowerShell:

```powershell
cd C:\Users\thaip\Documents\204311\Swift\lecture-site
node --version
npm --version
npm ci
```

On macOS, change to your checkout's `Swift/lecture-site` directory and run the same Node/npm commands. `npm ci` installs the versions pinned in `package-lock.json`; run it again after that file changes. Installation requires internet access. If PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm` in these commands.

### Run the site while editing

```sh
npm run dev
```

Keep the terminal running and open the Local URL it prints, normally [http://127.0.0.1:5173/](http://127.0.0.1:5173/). If that port is busy, use the port shown in the terminal. Press **Ctrl+C** to stop the server.

Week 04 is enabled locally at these paths under that URL:

- Lecture: `/2027/week-04/`
- Read view: `/2027/week-04/reading.html`
- Lab: `/2027/week-04/lab/`

The dev command generates the pages before starting Vite. After editing lesson content in `src/weekNN.mjs` or lab fragments in `content/labs/`, run `npm run generate:local` in a second terminal in the same directory, then refresh the browser. Restarting `npm run dev` also regenerates the pages. Edit the sources rather than the generated `2027/` HTML files.

### Preview a complete local build with downloads

Use this route to review Week 04 with its practice, Canvas and offline downloads:

```sh
npm run build:local
npm run preview -- --outDir .review-dist
```

Open the printed Local URL, normally [http://127.0.0.1:4173/](http://127.0.0.1:4173/), and use the same lesson paths above. The build is saved in `.review-dist`; rebuild and refresh after changing content. The local build also prepares Week 04 and 05 ZIP downloads for the dev server. Press **Ctrl+C** to stop previewing.

### Preview the production release

```sh
npm run build
npm run check
npm run preview
```

This builds and checks `dist`, where only Weeks 01–05 are released. Plain `npm run preview` serves `dist`, so include `-- --outDir .review-dist` when reviewing locally unlocked Week 04. None of these commands publishes to GitHub Pages. After a production build, restart `npm run dev` to regenerate the locally unlocked pages.

Week 01 lives at `/2027/week-01/`. `src/week01.mjs` is the student-facing content source. `npm run generate` produces static HTML so core content remains readable without JavaScript. Vite packages local assets using relative paths suitable for both a GitHub project site and an offline local server.

Use the Previous/Next buttons or Left/Right keys. Overview opens a keyboard-accessible section chooser. Read opens the linear reading view. Native disclosure controls reveal formative explanations. All response state is local and resets on reload; no response collection or analytics is installed.

## Enable GitHub Pages when ready

1. Open repository Settings > Pages.
2. Set Build and deployment > Source to **GitHub Actions**.
3. Open Actions > **Publish lecture site** > Run workflow, choosing `main`.
4. Wait for the deployment job to succeed.

The expected lesson URL is https://thapanapongrukkanchanunt.github.io/204311-swift-lectures/2027/week-01/ . It is available only after Pages is enabled and a release succeeds. Ordinary pushes build and upload an artifact; they do not publish automatically.

## Downloads and offline use

The build generates `downloads/week-NN-practice.zip` and `downloads/week-NN-offline.zip` for all weeks, plus catch-up starter ZIPs where supplied. Extract the offline package and follow START-HERE.txt. Core reading works from a local file; interactive slides need a local HTTP server. External references and the intentionally live networking/cloud exercises need internet; core lecture content does not.

## Lecture images

Selected slides use locally stored, licensed internet images. Creator, source and license links appear beside each image; click an image for the full-size file. [Complete image credits](public/images/lectures/credits.html) and [provenance record](public/images/lectures/CREDITS.md) document individual reuse terms and modifications. Keep these credits in redistributed offline packages. Image licenses are separate from course-authored content. `src/visuals.json` and `scripts/visuals.mjs` apply the image layer without changing slide IDs or session timing.

Additional conceptual sequences and comparisons are defined in `src/illustrations.json` and rendered by `scripts/illustrations.mjs`. They use original editable HTML labels and unmodified OpenMoji artwork, not actual application screenshots. [Illustration credits](public/images/openmoji/credits.html) record the pinned release, individual artists, sources and license. The same symbol deliberately represents the same concept across lessons. All artwork ships in offline downloads. Normal navigation reveals illustration points progressively; Read and no-JavaScript modes show everything.

## Verification limits

Text and associated illustration parts reveal together. `src/reveal-groups.js` records explicit associations where diagram parts do not map one-to-one by order; the counter measures logical points, not separate text/image elements. Read and no-JavaScript views remain fully visible. Dedicated break slides are omitted, with their time reassigned to existing discussion activities.

Swift compilation and target-device validation require macOS/Xcode and the laboratory iPads. Follow the practice README's exact clean-build and behavior checks. Windows browser checks do not establish Safari compatibility on the course devices. Do not publish private instructor notes, assessment keys, student data or lab solutions here.
