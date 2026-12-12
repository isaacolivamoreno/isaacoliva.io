# isaacoliva.io

Personal site for Isaac Oliva-Moreno, a UC Berkeley Master of Analytics student. The home page is a calm bento (studies, map, and placeholder personal cards) with a stacked project list under it. Each project has its own page.

The site is a static [Astro](https://astro.build) build. `base` is `/` because it is served from the apex domain, not from a GitHub project subpath.

## Local development

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. `npm run preview` serves that folder.

## Design playbook

[docs/DESIGN_PLAYBOOK.md](docs/DESIGN_PLAYBOOK.md) explains how the slide-inspired, continuous-scroll project story pages and the matching hosted dashboards are designed, built, checked, and deployed: deck extraction, palettes, Astro page structure, homepage folder cards, dashboard restyle previews, visual QA, and the `gh-pages` deploy.

## Add a project

Projects are data, not one-off pages. Edit `src/data/projects.ts`.

1. Copy an object in the `projects` array.
2. Set a new `slug`. The page is `/projects/<slug>/`.
3. Set `number` (`06`, `07`, …), `title`, `meta`, `tagline`, and `lede`.
4. Pick a `theme`: `ink`, `yellow`, `forest`, `coral`, or `navy`. The colors are CSS variables at the top of `src/styles/tokens.css`.
5. Export images as WebP, about 1600px wide, into `public/media/<slug>/`. Point `hero` and `gallery` at them. Use `fit: "cover"` for screenshots and `fit: "contain"` for charts.
6. Put any PDF in `public/docs/` and add a link with `visible: true`.

`npm run optimize-images` rebuilds the current WebPs, PDFs, map, and social image from a local materials folder:

```bash
SOURCE_DIR=/path/to/materials npm run optimize-images
```

## Personal cards and the avatar

Reading, listening, and the photo card are placeholders on purpose. Fill them in the `personal` object in `src/data/site.ts` (`listening`, `reading`, `photo`). Leave a field `null` to keep the placeholder.

The square at the top of the home page is initials, not a photo. In `src/components/Hero.astro`, replace the `.avatar` div with an image when there is one.

## Show or hide a GitHub link

Repository URLs live in `repositories` at the top of `src/data/projects.ts`.

- `visible: true` prints the link.
- `visible: false` keeps the URL in this file and leaves it off the site.
- `pendingLabel` is the sentence shown instead of a hidden link.

Last Connection, BeatBase, SF Park Predict, DrozyAI, and Calgorithms are all visible.

## Deploy on GitHub Pages

The public repo is [github.com/isaacolivamoreno/isaacoliva.io](https://github.com/isaacolivamoreno/isaacoliva.io). Pushing `main` runs `.github/workflows/deploy.yml`, which builds the site and deploys it with GitHub Actions.

One-time setup on that repository:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Pages → Custom domain: `isaacoliva.io`, then Save.
3. After DNS resolves, turn on **Enforce HTTPS**.

`public/CNAME` contains `isaacoliva.io`, so the file is in the published site. GitHub does not read that file when the site is deployed from Actions. The custom domain field in Pages settings is what attaches the domain. Keep the file anyway so the published output names the domain.

## Point isaacoliva.io at GitHub Pages (Porkbun)

In the Porkbun DNS panel for `isaacoliva.io`, remove parking records, URL forwarding, and any other `A`, `AAAA`, or `ALIAS` record on the apex (`@`) so they do not conflict. Then add:

| Type | Host | Answer |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `isaacolivamoreno.github.io` |

The four `A` records and four `AAAA` records are GitHub Pages. The `www` CNAME points `www.isaacoliva.io` at the GitHub Pages host. Do not include `https://` in any answer. DNS can take a while to propagate. These addresses are the ones GitHub documents for apex domains: [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Check from a terminal:

```bash
dig isaacoliva.io +noall +answer -t A
dig isaacoliva.io +noall +answer -t AAAA
dig www.isaacoliva.io +noall +answer -t CNAME
```

## Design tokens

Color, type, radius, and shadow live in `src/styles/tokens.css`. Project panel colors are the `--ink-*`, `--yellow-*`, `--forest-*`, `--coral-*`, and `--navy-*` variables. Layout is in `src/styles/global.css`.
