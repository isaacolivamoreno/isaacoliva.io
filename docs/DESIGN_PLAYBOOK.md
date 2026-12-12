# Design Playbook: Slide-Inspired Story Pages and Matching Dashboards

This playbook explains how the project pages on isaacoliva.io are built, and how the hosted dashboards are restyled to match them. Every project page is a continuous-scroll "story" page that takes its look from that project's own presentation slides. The dashboards that run on the NAS are then brought into the same visual language.

All file paths, CSS tokens, branch names, and commands below were checked against this repository and the dashboard repositories as they stood on December 11, 2026.

## Contents

1. [Philosophy and visual craft](#1-philosophy-and-visual-craft)
2. [Phase 1: Source deck extraction and audit](#2-phase-1-source-deck-extraction-and-audit)
3. [Phase 2: Building a slide-inspired story page in Astro](#3-phase-2-building-a-slide-inspired-story-page-in-astro)
4. [Phase 3: Restyling hosted dashboards to match](#4-phase-3-restyling-hosted-dashboards-to-match)
5. [Phase 4: Visual QA and deployment](#5-phase-4-visual-qa-and-deployment)
6. [Checklists](#6-checklists)

---

## 1. Philosophy and visual craft

### 1.1 One identity per project

Each project already has a visual identity: the slide deck the team presented. The story page borrows that identity instead of forcing every project into one house template. A reader who saw the presentation should recognize the page right away.

That means:

- The page uses the **deck's own colors**, taken from the slides themselves, not colors picked to look nice next to the rest of the site.
- The page repeats the **deck's recurring motifs**: backgrounds, header bars, arrows, photo strips, card shapes, numbered squares, dividers.
- The page follows the **deck's order of argument** where it makes sense, so the scroll reads like the talk.
- The homepage folder card for the project uses the same surface color and accent, so the card and the page it opens feel like one thing.

The projects on the site show how different these identities are:

| Project | Source of the look | Overall feel of the story page |
| --- | --- | --- |
| SF Park Predict | The project's "SF Park Predict" deck | Asphalt-textured gray background, black header bands, pale gold titles, white content panels |
| Last Connection | Team 15's "Last Transit" deck | Photo cover of the control tower, flat color blocks in pale blue, slate, mustard and rust |
| Gift Circles | Team 4 Calgorithms "Walmart Gift Circles" deck | White, mist and sky-blue sections, Walmart blue and gold, one navy section |
| DrozyAI | The dashboard and the project report (the hackathon had no slide deck) | Pale surface with a dot grid, teal and deep ink, mint and amber accents |
| BeatBase | The Team 10 presentation | Green folder cover and cream story layout, the original shared story style |

### 1.2 The craft reference: frontend-slides

[zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) is used as a **craft reference**, not as a template to copy. What carries over:

- **Bold typographic hierarchy.** One very large headline per section, a small uppercase eyebrow above it, and body text kept modest. The shared story styles use a headline size of `clamp(2.1rem, 5.4vw, 4.2rem)` with tight letter spacing (`-0.045em`) and a line height of 1 (`.story .big` in `src/components/story/StoryShell.astro`).
- **Breathing room.** Sections get generous vertical padding, for example `clamp(56px, 8vw, 104px)` on Last Connection and `clamp(64px, 9vw, 112px)` on Gift Circles, so each idea gets its own space.
- **Visual pacing.** Alternate dense sections (tables, charts, code) with quieter ones (a single statement, a photo strip) so the page does not feel uniform.
- **Intentional composition.** Each section is composed like a slide: a clear focal point, aligned edges, and a limited number of elements.
- **Editorial rhythm.** Numbered eyebrows such as "02 / 09 · What is predicted" give the reader a sense of progress, like slide numbers in a deck.

What does **not** carry over is viewport snapping. The story pages are **continuous scroll** pages. The reader scrolls freely; sections are not locked to the viewport, and there is no scroll-jacking. Sections can be tall or short depending on their content. On SF Park Predict, for example, `.story.sfp .chap` sets `min-height: 0` and relies on padding for spacing.

Some of the pacing cues of a deck are kept in scroll form:

- A sticky progress pill at the top shows the current chapter name, the chapter count (for example "03 / 09"), and a thin progress bar. It is driven by `IntersectionObserver` in `StoryShell.astro` and in the self-contained pages.
- Elements reveal with a short fade and upward slide as they enter view (the `.rv` class with a `--i` stagger index). All motion is disabled under `prefers-reduced-motion: reduce`.
- Section backgrounds change from one chapter to the next, which echoes the cut from one slide to the next.

### 1.3 Color theory and full-palette balance

A deck's palette is more than one brand color. A good page uses the **whole palette**: the primary surface, the secondary surfaces, the text ink, and every real accent.

The working method:

1. **List every color that appears in the deck**: backgrounds, header bars, fills of shapes, chart series, table stripes, text colors.
2. **Assign roles**:
   - *Surfaces*: page background and section bands.
   - *Ink*: main text and secondary text.
   - *Accents*: highlights, numbers, active states, chart emphasis.
   - *Semantic colors*: status colors such as high, mid and low availability, or score bands.
3. **Balance by area.** Large areas take the quiet surfaces. Strong accents are saved for small areas: a number, a square, a bar, an underline. This keeps the page colorful without becoming loud.
4. **Check contrast.** Text on a colored band must stay readable. Where a deck color is too light for small text, use a darker relative of it for text only and keep the original color for fills. The site's own tokens do this: `src/styles/tokens.css` notes that the Golden Gate orange `--orange-bg: #ad3428` is "deepened so light text passes contrast".
5. **Keep meaning consistent.** If the deck colors one model or one status a certain way, keep that mapping everywhere on the page and in the dashboard.

Avoid collapsing a page to one accent on a neutral background. The deck's secondary colors and its smaller accents are part of what makes the project recognizable.

---

## 2. Phase 1: Source deck extraction and audit

### 2.1 Render every slide to an image

Start from the original `.pptx` or `.pdf`. Render each slide as a PNG so it can be inspected at full size.

Convert a `.pptx` to PDF with LibreOffice:

~~~bash
soffice --headless --convert-to pdf "SF Park Predict.pptx" --outdir pdf/
~~~

Render each PDF page to PNG with Poppler. Use 150 dpi for review, and a higher value when a crop will be reused as a site image:

~~~bash
pdftoppm -png -r 150 "pdf/SF Park Predict.pdf" slides/slide
~~~

Build a contact sheet of all slides (for example with Python and Pillow) to see the deck's rhythm at a glance: which slides are dark, which are light, where photos and charts appear.

Example renders used for this site: the SF Park Predict deck rendered to 1500 x 1125 PNGs, the Last Connection deck to 2001 x 1125 PNGs, and the Gift Circles deck to 1500 x 844 PNGs.

### 2.2 Extract the exact colors

Do not pick colors by eye from a compressed screenshot. Read them from the file:

- **python-pptx** reads text colors, shape fills, and theme colors from a `.pptx`.

~~~python
from pptx import Presentation
from collections import Counter

prs = Presentation("Team4_algorithms .pptx")
fills = Counter()
for slide in prs.slides:
    for shape in slide.shapes:
        try:
            if shape.fill.type == 1:
                fills[str(shape.fill.fore_color.rgb)] += 1
        except Exception:
            pass
print(fills.most_common(20))
~~~

- **Slide backgrounds** are often images rather than fills. The SF Park Predict deck, for example, uses full-slide background images (asphalt texture, aerial street photos). For those, sample pixels from the rendered PNG with Pillow, or open `ppt/media/` directly.
- **Theme and master colors** can be read from `ppt/theme/theme1.xml` and the slide master inside the `.pptx` (it is a zip archive: `unzip -l deck.pptx`).

Write the palette down as a table with the role of each color before writing any CSS.

### 2.3 Extract the fonts

Check three places, because they can disagree:

1. Run fonts reported by python-pptx.
2. Embedded fonts in `ppt/fonts/` inside the `.pptx`.
3. The rendered slides themselves, which show what the audience actually saw.

Then pick the closest web font that is licensed for web use, and load it in the page (see section 3.4). Examples on this site:

- Last Connection uses **Poppins** for display text and **Nunito** for body text. Poppins appears among the deck's run fonts.
- Gift Circles uses **Figtree**.
- SF Park Predict uses **Space Mono** for eyebrows, labels, and the progress pill.
- DrozyAI uses a monospace stack for labels and a serif stack for report-style text.

### 2.4 Extract the copy and the numbers

Get the text out of the deck so quotes and figures are copied, not retyped from memory:

~~~bash
pdftotext -layout "Last_Transit_Team_Presentation.pdf" deck.txt
~~~

For reports, render pages to PNG as well (`pdftoppm`), since tables in reports often do not survive text extraction cleanly. Also pull embedded images with `pdfimages -all` when a report figure is needed.

### 2.5 Asset extraction and optimization

**Pull original images from the deck.** A `.pptx` stores its images in `ppt/media/`:

~~~bash
mkdir -p extracted && cd extracted
unzip -o "../SF Park Predict.pptx" 'ppt/media/*'
~~~

The SF Park Predict deck's `ppt/media/` holds the aerial photos, the model diagrams, and the chart images at their original resolution. Using these originals is better than cropping a rendered slide.

**Convert to WebP** and put files under `public/media/<project>/`. The repo already depends on `sharp` (see `scripts/optimize-images.mjs`, which writes WebP at quality 76). A one-off conversion:

~~~bash
node -e "require('sharp')('image14.png').webp({ quality: 80 }).toFile('public/media/sfpark/deck/deck-dashboard.webp')"
~~~

Keep the original pixel dimensions of diagrams and charts. The deck diagram files keep their source sizes, for example `public/media/sfpark/deck/deck-tree.webp` at 1135 x 644.

**Organize by purpose.** Current layout in this repo:

| Folder | Contents |
| --- | --- |
| `public/media/sfpark/deck/` | Images taken from the SF Park Predict deck: aerial strips, asphalt tile, diagrams, charts, deck dashboard |
| `public/media/sfpark/story/` | Exploratory charts used in the story |
| `public/media/sfpark/app-design-c-*.webp`, `public/media/sfpark/home-dashboard.webp` | Screenshots of the restyled app |
| `public/media/last-connection/deck/` | Photos and charts from the Team 15 deck |
| `public/media/last-connection/dashboard-slate-night.webp`, `public/media/last-connection/home-dashboard.webp` | Screenshots of the Slate Night dashboard |
| `public/media/giftcircles/deck/` | Screens from the Gift Circles deck |
| `public/media/drozyai/` | Dashboard screenshots, booth photos, report figures, icons |
| `public/media/beatbase/`, `public/media/beatbase/story/`, `public/media/beatbase/design/` | BeatBase cover, query and chart images, EER diagrams |

**Rebuild instead of embedding when the source is low resolution.** If a table, bar chart, or diagram in the deck is small or blurry, rebuild it in HTML and CSS (or inline SVG) with the same colors, labels, and values. Examples:

- The SF Park Predict model comparison is a set of CSS bars (`.s-bars`, `.s-track`) and an HTML table (`.s-table`) in the shared story styles, filled from the numbers in `src/pages/projects/sfparkpredict.astro`.
- The DrozyAI architecture diagram is rebuilt as HTML nodes and inline SVG connectors, with the caption "System architecture, rebuilt from the project report."
- The SF Park Predict skyline is a hand-built inline SVG in `src/components/sfpark/Skyline.astro`.

Photos and detailed charts that are sharp at their original size stay as images.

### 2.6 Content and editorial rules

These rules apply to every story page, the homepage cards, and this documentation.

- **Never invent metrics, stats, or numbers.** Every figure comes from the deck, the report, the notebooks, or the codebase. If a number cannot be traced to a source, leave it out.
- **Course names only, never course numbers.** Write "Machine Learning" or "Database Design", not a numbered course code.
- **No Role field and no individual contribution breakdown.** Group projects are labeled as group projects and list the team names. Do not describe who did which part. The deck's contents slide may list presenters; that list does not go on the page. The one exception is the small credit "Query written by Isaac" on BeatBase (`src/pages/projects/beatbase.astro`).
- **No em dashes.** Use commas, colons, parentheses, or separate sentences.
- **Keep caveats that the sources state.** For example, SF Park Predict is described as a historical proof of concept, and BeatBase is labeled as a fictional company with synthetic data.

Current group labels on the pages:

| Page | Label |
| --- | --- |
| SF Park Predict | "A Python for Analytics group project." and team label "Group 1" |
| Last Connection | "Group project · Team 15" |
| Gift Circles | "Team 4 · Group project" |
| DrozyAI | "24-hour hackathon · team project" and "Team of four" |
| BeatBase | "A Team 10 group project for a UC Berkeley database design course." and the "Query written by Isaac" credit |

---

## 3. Phase 2: Building a slide-inspired story page in Astro

### 3.1 Repository architecture

~~~
src/
  components/
    Bento.astro              Home page about cards (studies, listening, food, map, photo, GitHub)
    ProjectStack.astro       Home page stacked folder cards for projects
    story/
      StoryShell.astro       Shared story wrapper: back link, progress pill, hero folder, shared styles, reveal script
      Chapter.astro          Shared chapter section with numbered eyebrow and title slot
      StoryEnd.astro         Shared ending: stack chips, links, note, team names, next project
    sfpark/Skyline.astro     SF Park Predict inline SVG skyline
  data/
    projects.ts              One object per project: slug, title, meta, themes, images, links, team
    site.ts                  Profile, studies, personal cards
  layouts/Base.astro         HTML shell, fonts, header and footer
  pages/projects/
    [slug].astro             Generic project page for slugs without a custom page
    beatbase.astro
    drozyai.astro
    gift-circles.astro
    last-connection.astro
    sfparkpredict.astro
  styles/
    tokens.css               Site colors, including homepage folder card colors
    global.css               Layout, folder cards, tabs, taped previews
public/
  fonts/last-connection/     Poppins and Nunito woff2 files
  fonts/giftcircles/         Figtree variable woff2
  media/<project>/           WebP images
~~~

Note: `src/components/Bento.astro` holds the home page about cards. The **project folder cards** are rendered by `src/components/ProjectStack.astro`. Project data, including the card themes and preview images, lives in `src/data/projects.ts`, not in `src/data/site.ts`.

**Routing without collisions.** Each custom story page is a file named after the slug, for example `src/pages/projects/sfparkpredict.astro`, which builds `/projects/sfparkpredict/`. The dynamic route `src/pages/projects/[slug].astro` builds pages only for projects that do **not** have a custom file. It finds the custom pages with `import.meta.glob`:

~~~js
export function getStaticPaths() {
  // Projects with their own scroll-story page (src/pages/projects/<slug>.astro) are skipped here.
  // The list comes from the files themselves, so it stays right when story branches are merged.
  const storySlugs = Object.keys(import.meta.glob("./*.astro"))
    .map((file) => file.replace("./", "").replace(".astro", ""))
    .filter((slug) => slug !== "[slug]");
  return projects.filter((project) => !storySlugs.includes(project.slug)).map((project) => ({
    params: { slug: project.slug },
    props: { project },
  }));
}
~~~

So adding `src/pages/projects/<slug>.astro` is enough to replace the generic page for that slug. There is no list to keep in sync.

`astro.config.mjs` sets `trailingSlash: "always"` and redirects the old `/projects/sfpark` path to `/projects/sfparkpredict/`.

### 3.2 Two ways a story page is structured

**Shared shell.** `src/pages/projects/sfparkpredict.astro` uses `StoryShell`, `Chapter`, and `StoryEnd`. It passes `pageClass="sfp"` and then overrides the shared styles under `.story.sfp` so the deck look replaces the default folder look. The shared shell is left unchanged for other pages.

**Self-contained page.** `drozyai.astro`, `last-connection.astro`, `gift-circles.astro`, and `beatbase.astro` import `Base` directly and carry their own markup, progress pill, styles, and reveal script. Last Connection wraps everything in `<article class="lc-story">`, Gift Circles in `<article class="gc">`, and DrozyAI in `<article class="story dz">`.

Use the shared shell when the deck can be expressed by restyling the folder hero and chapters. Use a self-contained page when the deck's cover and section structure are very different, such as a full-bleed photo cover.

### 3.3 Page anatomy and continuous-scroll pacing

A typical story page has these parts, in order:

1. **Cover / hero.** Echoes slide 1.
   - SF Park Predict: a black header band with the gold title, gray arrow graphics drawn as inline SVG data URIs on the left and right, the skyline SVG, and the aerial crossing photo `public/media/sfpark/deck/aerial-title.webp`.
   - Last Connection: the control tower photo `public/media/last-connection/deck/control-tower.webp` with a dark shade, an uppercase mustard title, and the team names.
   - Gift Circles: a blue cover after slide 1 with the title "Walmart Gift Circles".
   - DrozyAI: a hero folder styled after the dashboard's camera panel, with the app icon and the dashboard screenshot.
2. **Problem and context chapters.** The question the project answers, and the data.
3. **Visual data, method, and results chapters.** Charts from the deck, rebuilt bars and tables, diagrams, model comparisons.
4. **Live app or dashboard showcase.** Screenshots of the running app with a link to it.
   - SF Park Predict links to `https://sfpark.isaacoliva.io` and shows `app-design-c-full.webp` and `app-design-c-ranked.webp`.
   - Last Connection shows `dashboard-slate-night.webp` on a slate band and links to `https://lastconnection.isaacoliva.io`.
5. **Ending.** Stack chips, links, caveats, the team names with the group label, and links back to all projects and on to the next project.

Chapter lists as built:

| Page | Chapters |
| --- | --- |
| SF Park Predict | Intro, What is predicted, The data, Exploring it, What the model sees, Four contenders, The scores, The app, Takeaways |
| Last Connection | Cover, Problem, Data, Method, Models, Calibration, Rules, Dashboard demo, Takeaways |
| Gift Circles | Cover, Problem, Solution, Journey, Profile, Picks, Extras, Model, Impact, Rollout, Risks, Close |
| DrozyAI | Hero, Goal, Architecture, Signals, Scores, Advisor, Speed, Hackathon, Takeaways |
| BeatBase | Hero, Brief, EER, Inheritance, Normalization, Two models, Queries, Results, Takeaways |

### 3.4 Scoped styling and tokens

Define the project's palette as CSS custom properties on the page root, with a comment naming the source. Real examples:

**SF Park Predict** (`.story.sfp` in `sfparkpredict.astro`):

~~~css
.story.sfp {
  --sfp-asphalt: #3e3f41;
  --sfp-black: #080808;
  --sfp-gold: #fed681;
  --sfp-cross: #ffd879;
  --sfp-arrow: #666666;
  --sfp-steel: #3b76af;
  --sfp-orange: #f69c10;
  --sfp-blue: #2862ea;
  --sfp-purple: #8a5bf5;
  --sfp-green: #17803b;
  --sfp-check: #d9ead3;
  --sfp-mono: "Space Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --ink: #f4f4f2;
  --ink-soft: #d6d6d4;
  --ink-faint: #b4b4b2;
}
~~~

The page background is the asphalt color with the deck's asphalt texture tiled over it, and the site sheet and footer are recolored only for this page with `:has()`:

~~~css
.sheet:has(.story.sfp) {
  background: #3e3f41 url("/media/sfpark/deck/asphalt-tile.webp") center top / 860px auto repeat;
}
~~~

Each chapter starts with a short strip of yellow crosswalk dashes, taken from the deck's street photos:

~~~css
.story.sfp .chap:not(.chap-hero)::before {
  content: "";
  position: absolute;
  top: 22px;
  left: 0;
  width: min(220px, 40%);
  height: 12px;
  background: repeating-linear-gradient(90deg, var(--sfp-cross) 0 16px, transparent 16px 30px);
  opacity: 0.9;
}
~~~

Content sits in white panels with black header bars, like the deck's chart slides. Accent colors are applied through small palette classes (`c-steel`, `c-orange`, `c-purple`, `c-green`) that set `--sfp-accent` and a matching pale tint.

**Last Connection** (`.lc-story` in `last-connection.astro`, comment "Team 15 deck palette"):

~~~css
--pale: #e7eff2;
--slate: #465457;
--sand: #ebd7b9;
--dusty: #89acbb;
--steel-lt: #8fafbe;
--zebra-a: #f4f7f8;
--zebra-b: #d5e1e7;
--rust: #924523;
--mustard: #d5a46b;
--steel: #688fa6;
--brown: #4c3828;
--brown-deep: #6d3019;
--brown-lt: #ad7e53;
--ink: #111d21;
--ink-2: #10110f;
--white: #ffffff;
~~~

**Gift Circles** (`.gc` in `gift-circles.astro`, comment "Team 4 deck palette"):

~~~css
--blue: #0071dc;
--blue-dark: #004f9a;
--blue-bright: #1687ec;
--navy: #082a4d;
--slate: #435c72;
--gold: #ffc220;
--gold-soft: #ffd95f;
--gold-pale: #fff1c6;
--sky: #eaf4fd;
--mist: #f2f8fd;
--ice: #dceeff;
--tick: #89c4f5;
--white: #ffffff;
--red: #d7424f;
~~~

**DrozyAI** (`.story` in `drozyai.astro`, comment "DrozyAI palette: dashboard teal and ink, app mint, Garmin amber, report greens, score bands."):

~~~css
--dz-teal: #197968;
--dz-teal-deep: #0f5a4d;
--dz-ink: #152d35;
--dz-grey: #6b7b7d;
--dz-surface: #f4f7f5;
--dz-line: #e1e8e6;
--dz-cam-a: #213c42;
--dz-cam-b: #14292f;
--dz-mint: #9fe4c4;
--dz-amber: #ffb000;
--dz-yellow: #f6d02c;
--dz-rgreen: #008000;
--dz-rpale: #f2fff2;
--dz-charcoal: #4c4c4c;
--dz-orange: #b9782d;
--dz-red: #b34f4f;
--dz-low: #a3c8b3;
--dz-mid: #dac398;
--dz-high: #d89f96;
~~~

**Fonts.** Two loading methods are used:

- Package import for Space Mono on SF Park Predict:

~~~js
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
~~~

- Self-hosted files with `@font-face` for Last Connection and Gift Circles:

~~~css
@font-face { font-family: "LC Poppins"; src: url("/fonts/last-connection/Poppins-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "LC Nunito"; src: url("/fonts/last-connection/Nunito-Variable.woff2") format("woff2"); font-weight: 200 1000; font-display: swap; }
@font-face { font-family: "GC Figtree"; src: url("/fonts/giftcircles/Figtree-Variable.woff2") format("woff2"); font-weight: 300 900; font-display: swap; }
~~~

Self-hosting keeps the page independent of a third-party font host.

**Alternating section bands.** Bands mirror slide changes without snapping the scroll.

Last Connection defines band classes and puts them on sections (the comment reads "the deck strip: flat solid blocks stacked in one continuous scroll"):

~~~css
.band-pale { background: var(--pale); }
.band-dusty { background: var(--dusty); }
.band-sand { background: var(--sand); }
.band-mustard { background: var(--mustard); }
.band-slate { background: var(--slate); color: var(--white); }
~~~

The data and models chapters use `band-pale`, the rules chapter uses `band-mustard`, and the dashboard chapter uses `band-slate`.

Gift Circles uses tone classes ("The deck: one continuous strip of slide-toned sections"):

~~~css
.tone-white { background: var(--white); }
.tone-mist { background: var(--mist); }
.tone-sky { background: linear-gradient(180deg, var(--sky), var(--mist)); }
.tone-white + .tone-white, .tone-mist + .tone-mist { border-top: 1px solid var(--line); }
~~~

Its journey chapter uses `tone-navy` as the one dark break in a mostly light page.

### 3.5 Wiring up the homepage folder card

The homepage folder cards are rendered by `src/components/ProjectStack.astro` from the `projects` array in `src/data/projects.ts`. Each card has:

- A **folder tab** (`.tab` in `src/styles/global.css`) reading "Project 01", "Project 02", and so on, shifted sideways per card with `--tab-slot`.
- A **panel surface** colored by the project's card theme: `theme-${project.cardTheme ?? project.theme}`.
- A **taped preview image** (`.taped`), which uses `project.panel` when present and falls back to `project.hero`.

To match a card to its story page:

1. **Add or reuse a card theme.** Card-only themes are typed as `CardTheme` in `src/data/projects.ts`: `slate`, `asphalt`, `teal`, `walmart`, plus the shared theme names. Their colors live in `src/styles/tokens.css`:

~~~css
/* Homepage folder cards, matched to each project's own dashboard and slides. */
--slate-bg: #111d21;
--slate-fg: #e7eff2;
--slate-accent: #d5a46b;

--asphalt-bg: #3e3f41;
--asphalt-fg: #ffffff;
--asphalt-accent: #fed681;

--teal-bg: #197968;
--teal-fg: #ffffff;
--teal-accent: #9fe4c4;

--walmart-bg: #0071dc;
--walmart-fg: #ffffff;
--walmart-accent: #ffc220;
~~~

   The matching `.theme-slate`, `.theme-asphalt`, `.theme-teal`, and `.theme-walmart` rules are in `src/styles/global.css`. They set `--panel`, `--panel-ink`, `--panel-accent`, `--panel-title`, and the tab colors. The accent colors the small dot next to the meta line and the underline under "View project".

2. **Set `cardTheme`** on the project. Current values: Last Connection `slate`, SF Park Predict `asphalt`, DrozyAI `teal`, Gift Circles `walmart`. BeatBase uses its `green` theme.

3. **Set the preview image.** Use a crop of the approved dashboard or the project's own cover:
   - Last Connection: `panel` is `/media/last-connection/home-dashboard.webp` (1440 x 900).
   - SF Park Predict: `panel` is `/media/sfpark/home-dashboard.webp` (1440 x 845).
   - DrozyAI: `panel` is `/media/drozyai/booth-team.webp`.
   - Gift Circles and BeatBase fall back to `hero`: `/media/gift-circles/picks.webp` and `/media/beatbase/cover.webp`.

   The taped preview is a fixed-height box (`height: 270px`, with `object-fit` from the image's `fit`), so choose a crop where the important part of the screenshot survives, and check it on desktop and mobile.

### 3.6 Work on branches

Each story page was developed on its own branch and merged into `main`: `story-sfpark`, `story-drozyai`, `story-last-connection`, `story-giftcircles`, and `home-project-cards` for the homepage cards. Keeping each page on a branch makes it easy to compare before and after, and keeps unfinished work off `main`.

---

## 4. Phase 3: Restyling hosted dashboards to match

The goal is that clicking "Live app" or "Live dashboard" on a story page opens an app that looks like it belongs to the same project.

### 4.1 Multi-direction preview workflow

Instead of committing to one look, build a few distinct directions, each a different interpretation of the same deck palette, and compare real screenshots side by side.

1. **Create one branch per direction** from the current code, ideally in separate git worktrees so all directions can run at the same time on different ports.

~~~bash
git fetch origin
git worktree add ../app-direction-a -b redesign-a origin/main
git worktree add ../app-direction-b -b redesign-b origin/main
git worktree add ../app-direction-c -b redesign-c origin/main
~~~

2. **Give each direction a clear idea**, for example:
   - a close editorial match to the slides,
   - a darker, night-time version built from the deck's dark colors,
   - a split or layout-led version.

3. **Run each direction locally** on its own port and take screenshots at the same viewport, desktop and mobile.

4. **Put the screenshots side by side** in one comparison image and choose with the owner.

Real branch names:

| Repository | Direction branches |
| --- | --- |
| `isaacolivamoreno/SFParkPredict` | `user-app`, `user-app-b`, `user-app-c` |
| `isaacolivamoreno/sfo-last-transit` | `redesign-a` ("Preview Direction A: editorial slide match in the Team 15 deck palette"), `redesign-b` ("Preview Direction B: slate night with control tower header and departures board readout"), `redesign-c` ("Preview Direction C: transit split view with slate settings rail and route strip") |

### 4.2 Streamlit dashboard: SF Park Predict, Design C

Design C is the `user-app-c` branch of `isaacolivamoreno/SFParkPredict`. Its files:

| File | Purpose |
| --- | --- |
| `.streamlit/config.toml` | Streamlit theme tokens |
| `ui/theme.css` | Custom CSS for the whole app |
| `dashboard.py` | The Streamlit app; injects the CSS and builds the Plotly map |
| `ui/img/asphalt.jpg`, `ui/img/intersection.jpg` | Deck textures and photos used in the UI |
| `ui/img/supply-by-district.png`, `ui/img/time-of-day.png` | Slide charts shown in the app |
| `Dockerfile` | Container build, runs `streamlit run dashboard.py` |

**Theme tokens** in `.streamlit/config.toml`:

~~~toml
[theme]
base = "light"
primaryColor = "#ad3428"
backgroundColor = "#f7f3ee"
secondaryBackgroundColor = "#efe7de"
textColor = "#201915"
font = "sans-serif"

[client]
toolbarMode = "minimal"
showSidebarNavigation = false
~~~

For comparison, the `user-app` direction uses `primaryColor = "#3b76af"`, `backgroundColor = "#f4f1ea"`, and `textColor = "#3e3f41"`, which shows how directions differ in their base palette.

**Custom CSS tokens** at the top of `ui/theme.css`:

~~~css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
  --brand: #ad3428;
  --brand-dark: #8c2a20;
  --brand-tint: #f6e4e0;
  --bg: #f7f3ee;
  --paper: #fffdfa;
  --ink: #201915;
  --ink-2: #4a403a;
  --muted: #7a6f66;
  --line: #e9e0d6;
  --ok: #2f8f5f;
  --mid: #e0a118;
  --low: #c9372c;
  --panel-w: 400px;
  --panel-offset: 432px;
  --font: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
}
~~~

The CSS also defines a type scale (`--t-eyebrow`, `--t-small`, `--t-body`, `--t-title`, `--t-h3`, `--t-brand`, `--t-num`) so labels, body text, titles, and big numbers stay in proportion.

**Injecting the CSS.** `dashboard.py` reads the file and writes it into the page. It replaces a `{{ASPHALT}}` placeholder with a data URI of the asphalt image:

~~~python
st.markdown(
    "<style>"
    + THEME_FILE.read_text(encoding="utf-8").replace("{{ASPHALT}}", img_uri("asphalt.jpg"))
    + "</style>",
    unsafe_allow_html=True,
)
~~~

**Layout and polish techniques in `ui/theme.css`:**

- Hide Streamlit's default chrome: `header[data-testid="stHeader"]`, the toolbar, the status widget, the deploy button, the main menu, the footer, and the sidebar.
- Remove default padding so the map can fill the screen: `[data-testid="stMainBlockContainer"], .block-container { padding: 0 !important; max-width: none !important; }`.
- Target Streamlit containers by key. A container created with `st.container(key="panel")` gets the class `st-key-panel`, which the CSS uses for the side panel, and the same pattern applies to `mapwrap` (`st-key-mapwrap`) and `chips` (`st-key-chips`).
- Style widgets through their test ids, for example `[data-testid="stTextInputRootElement"]` for the search box with an inline SVG magnifier, and `[role="radiogroup"]` for the day selector.
- Build custom cards, eyebrows, empty states, and loading skeletons as HTML with classes prefixed `spp-`, such as `spp-header`, `spp-eyebrow`, `spp-empty`, and `spp-skeleton`.

**Loading screen.** The loader keeps the deck's asphalt and gold look: background `#2b2b2b` with the asphalt image, and gold `#fed681` for the mark, title, and progress bar. The map colors in `dashboard.py` are `GOLD = "#fed681"`, `GOLD_DEEP = "#e0a12e"`, `ASPHALT = "#2b2b2b"`, `INK = "#151515"`, and availability bands `BAND_HIGH, BAND_MID, BAND_LOW = "#2f8f5f", "#ee8a1c", "#c9372c"`, with `BAND_NONE = "#b9afa5"` for blocks without a prediction.

**Map styling.** The map is a Plotly map built from `go.Scattermap` traces (block lines, markers, the destination). The basemap is set in the layout:

~~~python
figure.update_layout(
    map={"style": "carto-positron", "center": center, "zoom": zoom},
    margin={"l": 0, "r": 0, "t": 0, "b": 0},
    paper_bgcolor="rgba(0,0,0,0)",
    showlegend=False,
    uirevision=view_key,
    ...
)
~~~

`carto-positron` is a light gray basemap, which lets the colored block lines stand out. The CSS adds a light warm overlay on the map wrapper (`.st-key-mapwrap::after`, commented "warm the cool basemap a touch") so the basemap sits closer to the warm panel colors, and hides the map attribution controls inside the wrapper.

**Streamlit UI edge cases.** Streamlit draws icons with the "Material Symbols Rounded" icon font on elements with `data-testid="stIconMaterial"`. A blanket font rule such as `.stApp * { font-family: var(--font); }` replaces that icon font, and the icon then renders as its text name, which can overlap nearby labels. The fix in commit `b150c80` ("Fix expander arrow icon overlapping its label") excludes the icon elements:

~~~css
.stApp *:not([data-testid="stIconMaterial"]) { font-family: var(--font); }
[data-testid="stIconMaterial"] { font-family: "Material Symbols Rounded" !important; }
~~~

Check expanders, the sidebar collapse and expand controls, and any other icon buttons after changing fonts.

**Running it locally:**

~~~bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
streamlit run dashboard.py --server.port 8503
~~~

### 4.3 Web dashboard: Last Connection, Direction B "Slate Night"

The Last Connection dashboard is a Python server (`Dashboard/dashboard/app.py`, started by `Dashboard/run_dashboard.py`) that serves a static front end from `Dashboard/dashboard/static/`:

| File | Purpose |
| --- | --- |
| `static/index.html` | Page markup |
| `static/style.css` | Base styles, the Team 15 deck layer, and the direction layers |
| `static/app.js` | Front-end logic and API calls |

Direction B lives on the `redesign-b` branch. The page turns it on with a class on the body: `<body class="dir-b">`.

**Layered CSS.** `style.css` is organized in layers, which makes directions easy to compare and keeps the original layout rules intact:

1. The base styles of the earlier dashboard.
2. `/* Team 15 deck layer */`: redefines the tokens with the deck palette and switches the type to Poppins and Nunito.
3. `/* Direction B: Airport Departures / Slate Night */`: the direction-specific rules, all scoped under `.dir-b`.

**Deck layer tokens:**

~~~css
:root{
 --pale:#E7EFF2;--slate:#465457;--sand:#EBD7B9;--dusty:#89ACBB;--steel-lt:#8FAFBE;--mustard:#D5A46B;--steel:#688FA6;--brown:#4C3828;--brown-deep:#6D3019;--deck-ink:#111D21;--zebra:#F4F7F8;
 --ink:#111D21;--muted:#55666b;--paper:#fff;--ground:#E7EFF2;--wash:#F4F7F8;--line:#d2dde2;--orange:#924523;--rust:#924523;--green:#465457;--mint:#dbe7ec;--radius:2px;
 --display:"LC Poppins",Poppins,system-ui,sans-serif;--body:"LC Nunito",Nunito,system-ui,sans-serif;
 font-family:var(--body);color:var(--ink);
}
~~~

Poppins and Nunito are embedded in the CSS as base64 woff2 data, with a note that they are licensed under the SIL Open Font License 1.1. The hero photo is embedded the same way as a WebP data URI behind a dark gradient: `.dir-b .hero{...;background:linear-gradient(...),url(data:image/webp;base64,...) center 40%/cover no-repeat #111D21}`.

**Typography.** Headings, the brand, big numbers, and labels use `var(--display)` (Poppins). Body text uses `var(--body)` (Nunito). Direction B sets the main heading in uppercase mustard: `.dir-b h1{font-weight:600;text-transform:uppercase;color:var(--mustard);font-size:clamp(52px,6.4vw,112px);line-height:.92;}`.

**Direction B surfaces and accents:**

- The hero header sits over the photo, with sand-colored navigation text and a mustard active state.
- The settings sidebar is slate with a mustard top border: `.dir-b .sidebar{background:var(--slate);color:var(--pale);border-radius:2px;box-shadow:0 18px 40px rgba(17,29,33,.28);border-top:3px solid var(--mustard)}`. Its inputs use a darker slate, `#3a4649`, with `color-scheme:dark`.
- The recommended flight ticket and the metrics strip are deck ink (`var(--deck-ink)`) with mustard numbers, like an airport departures board.
- Panels in the results area stay light, with table headers in pale blue: `.dir-b th{background:var(--pale);color:var(--slate);text-transform:uppercase;...}`.
- Corners are square (`border-radius:2px`), matching the flat blocks of the deck.

**Status color semantics.** The deck layer maps probability bars and badges to deck colors instead of generic green and red:

- `.prob-track span` is steel, `.prob-track.low span` is mustard, and the selected row's bar is rust.
- `.status-badge` is slate with sand text; `.status-badge.below` is sand with deep brown text.
- Route tags: `.line-tag` sand, `.line-tag.orange` mustard, `.line-tag.caltrain` deep brown with sand text.

Keep these meanings the same on the story page so a color means the same thing in both places.

**Responsive layout.** The base styles already define breakpoints at 1550px, 1270px, 1100px, 760px, and 420px. Direction B adds its own mobile rules at 760px, for example `.dir-b h1{font-size:44px}` and a single-column recommendation. Check each direction at desktop and mobile widths.

**Running it locally:**

~~~bash
cd Dashboard
python run_dashboard.py --host 127.0.0.1 --port 8765
~~~

### 4.4 Safe deployment hygiene for the NAS

The live apps run on a UGREEN NAS behind a Cloudflare Tunnel: `sfpark.isaacoliva.io` and `lastconnection.isaacoliva.io`. Treat `main` on `isaacolivamoreno/SFParkPredict` and `isaacolivamoreno/sfo-last-transit` as the branch that goes live.

Rules:

- **Never push or merge to `main`** on these two repositories without the owner's explicit OK, because `main` auto-deploys to the NAS.
- **Keep preview work on feature branches** (`user-app`, `user-app-b`, `user-app-c`, `redesign-a`, `redesign-b`, `redesign-c`) until the owner has looked at the screenshots and approved a direction.
- **Never commit a real tunnel token.** Docker Compose files keep the placeholder `TUNNEL_TOKEN=${TUNNEL_TOKEN}`, which is filled in from the environment on the NAS. Do not ask for or handle the tunnel token or NAS access.
- Bigger redesigns are shown to the owner before they go live. Small edits the owner asks for can go live first and are shown afterward, but still not by pushing to an auto-deploying branch without the OK.

### 4.5 Closing the loop: screenshots back into the portfolio

Once a dashboard direction is approved and running:

1. Capture a clean desktop screenshot of the running app at a fixed viewport, with the same example inputs the story page describes (for SF Park Predict, the Financial District search; for Last Connection, the Berkeley example).
2. Convert it to WebP and save it under `public/media/<project>/`.
3. Use it on the story page's app chapter and, cropped, as the homepage folder preview.

This already happened: commit `26bef55` ("Use the new dashboard screenshots on the SF Park Predict and Last Connection story pages") added `public/media/sfpark/app-design-c-full.webp`, `public/media/sfpark/app-design-c-ranked.webp`, and `public/media/last-connection/dashboard-slate-night.webp`. Commit `d95adc6` ("Match homepage project folder cards to each project's dashboard and slides") added `public/media/sfpark/home-dashboard.webp` and `public/media/last-connection/home-dashboard.webp`.

---

## 5. Phase 4: Visual QA and deployment

### 5.1 Local servers

~~~bash
npm install
npm run dev        # Astro dev server
npm run build      # writes the static site to dist/
npm run preview    # serves dist/
~~~

`package.json` requires Node 22 or newer.

### 5.2 Headless screenshots

Review real renders, not just the code. A headless Chrome driven by Playwright takes desktop and mobile screenshots and reports problems. The pattern used for the story pages:

~~~js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const url = 'http://127.0.0.1:4321/projects/gift-circles/';
  const shoot = async (w, h, name, full) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    const bad = [];
    p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
    p.on('pageerror', e => bad.push('pageerror ' + e.message));
    await p.goto(url, { waitUntil: 'networkidle' });
    // scroll through so lazy images and reveals load
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(800);
    const broken = await p.evaluate(() => [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src));
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await p.screenshot({ path: name, fullPage: full });
    console.log(name, 'bad:', JSON.stringify(bad), 'broken:', JSON.stringify(broken), 'hOverflow:', overflow);
    await ctx.close();
  };
  await shoot(1440, 900, 'desktop-full.png', true);
  await shoot(390, 844, 'mobile-full.png', true);
  await b.close();
})();
~~~

`reducedMotion: 'reduce'` makes reveal animations finish immediately, so full-page screenshots do not catch elements mid-fade.

For Streamlit apps, wait until the model has loaded and the map tiles have drawn before capturing, and size the viewport to the full content height, because Streamlit scrolls inside its own containers.

### 5.3 What to inspect

- **Contrast:** text on every colored band, eyebrows, captions, and links.
- **Typography scaling:** headlines at desktop and mobile widths, long titles wrapping cleanly, no clipped letters.
- **Palette balance:** the full deck palette is present, accents are used in small areas, and no section has drifted to a single color.
- **Images:** aspect ratios are preserved, crops keep the important part, diagrams and charts are sharp, and `width` and `height` attributes are set to avoid layout shift.
- **Horizontal overflow:** the overflow value printed by the script should be 0 at every width. Wide tables should scroll inside their own wrapper (`.s-table-wrap` uses `overflow-x: auto`).
- **Requests and errors:** no 404s for images or fonts, and no page errors.
- **Homepage cards:** the folder tab, surface, accent, and taped preview match the story page.
- **Deck fidelity:** compare the page side by side with the rendered slides.

### 5.4 Deploying isaacoliva.io

The source lives on `main`. The published site is served by GitHub Pages from the `gh-pages` branch, which holds only the built output (including `CNAME` with `isaacoliva.io` and an empty `.nojekyll`). Deployment is a local build pushed as a clean orphan commit of `dist/`:

~~~bash
# from the repository root, on an up-to-date main
npm run build
cp public/CNAME dist/CNAME
touch dist/.nojekyll

# publish dist/ as a fresh orphan commit on gh-pages
cd dist
git init -b gh-pages
git add -A
git commit -m "Deploy site"
git remote add origin https://github.com/isaacolivamoreno/isaacoliva.io.git
git push --force origin gh-pages
cd ..
~~~

Because `dist/` is ignored by the repository's `.gitignore`, the temporary git repository inside it does not affect the source repository. Remove `dist/.git` afterward if the folder will be reused.

Before deploying, confirm the owner has approved what is going live. Documentation-only changes, like this playbook, do not change the built site and do not need a deploy.

### 5.5 Commits

Commits are made as:

~~~bash
git config user.name "Isaac Oliva"
git config user.email "isaac.olivamoreno@berkeley.edu"
~~~

Commit messages are short and describe the change, with no co-author lines.

---

## 6. Checklists

### Story page

- [ ] Every slide rendered and reviewed; palette table written with roles.
- [ ] Fonts identified from the deck and loaded (package import or self-hosted `@font-face`).
- [ ] Images pulled from `ppt/media/` or rendered at high resolution, converted to WebP under `public/media/<project>/`.
- [ ] Low-resolution tables, charts, or diagrams rebuilt in HTML, CSS, or SVG.
- [ ] Page created at `src/pages/projects/<slug>.astro`; generic route skips it automatically.
- [ ] Continuous scroll, no viewport snapping or scroll-jacking.
- [ ] Full palette used and balanced; contrast checked on every band.
- [ ] All numbers traced to the deck, report, notebooks, or code.
- [ ] Course names only; no Role field; group project label and team names only (except the BeatBase query credit).
- [ ] No em dashes.
- [ ] Homepage folder card theme and preview matched in `src/data/projects.ts`, `src/styles/tokens.css`, and `src/styles/global.css`.
- [ ] Desktop and mobile screenshots reviewed.

### Dashboard restyle

- [ ] One branch (or worktree) per direction; nothing pushed to `main`.
- [ ] Theme tokens, custom CSS, charts, and maps restyled from the deck palette.
- [ ] Streamlit icon fonts preserved for `[data-testid="stIconMaterial"]`.
- [ ] Directions screenshotted at the same sizes and compared side by side.
- [ ] Owner approved the direction before any merge to a branch that deploys.
- [ ] `TUNNEL_TOKEN=${TUNNEL_TOKEN}` left as a placeholder in Compose files.
- [ ] Approved dashboard screenshots fed back into the story page and homepage card.
