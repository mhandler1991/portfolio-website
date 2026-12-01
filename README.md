# maxwellhandler.com

Personal site for Maxwell Handler, product manager in San Diego. I run a technical product team in fintech lending, and I build software with Claude.

- Production: [maxwellhandler.com](https://maxwellhandler.com) (`main`, GitHub Pages)
- Staging: [maxwellhandler.netlify.app](https://maxwellhandler.netlify.app/) (`stage`, Netlify)

## What’s on the page

One page, five parts, in this order:

| Section | Anchor | What it holds |
| --- | --- | --- |
| Header | `#top` | Status line, name, intro, resume and profile links |
| 01 How I work | `#how-i-work` | The thesis, a five-step workflow row, and eight cards describing the kit behind it |
| 02 Builds | `#builds` | Five projects, each with a meta rail (platform, dates, stack, links) and a story: lede, process, what worked, what didn’t |
| 03 Experiments | `#experiments` | Two smaller experiments and what each one taught me |
| 04 Journey | `#journey` | Career timeline, most recent first, and the full resume link |
| Footer | `#contact` | Contact buttons, email and location |

### Build log page

`/how-i-built-this/` tells how the site was built: the rejected directions, the content-first reset, the design canvas, the workflow and its safeguards, and real issues and PRs from this repo. The homepage footer links to it. It is the one page besides the homepage (PRD §1).

#### Keeping the build log true

The page avoids live counts and “recent” wording on purpose, because they go stale. Two parts need upkeep:

- **Open edits (section 11) stays evergreen.** The open items are “Add new builds as they ship”, “Update what’s here as the work changes” and “Track what’s next in the repo’s open issues ↗”. Don’t add specific issues, features or dates to it; specific work lives in GitHub issues. The list changes only when the owner decides a new milestone belongs in the done items.
- **The “Last edited” date** at the end of section 11 changes in any PR that changes this page’s content.

## Design

A plain homepage that looks edited by hand: white page, warm near-black type, one blue accent, and a small set of red-pencil marks (an underline, a redaction bar, a circle, a margin note) placed on specific content.

- **Tokens:** every color, size, space, radius and timing value is a CSS custom property in [`css/tokens.css`](css/tokens.css). Components use the tokens instead of raw values.
- **Type:** Geist for text, Geist Mono for labels and meta, Caveat only for handwritten pencil notes: the “try it!” note, the intro edit’s inserts, “More to come!” in Journey, and the notes on the build log. All three are self-hosted.
- **Color roles:** blue (`--accent`) is for links, section numbers, the active step and the current role. Red (`--pencil`) always means “marked up by hand.” Yellow highlighter marks key phrases: the two Builds stats, the intro edit’s new words, key lines on the build log, and text selection.
- **Rules:** a black rule starts each section; light gray rules separate items inside a section.

## Architecture

Static HTML, CSS and vanilla JavaScript. There is no build step, framework, package manager or CSS library.

- [`index.html`](index.html) is the homepage: semantic markup (`header`, `main`, `section`, `article`, `footer`) with no inline styles.
- Every page loads its stylesheets in this order:
  - [`css/tokens.css`](css/tokens.css): the design tokens, custom properties on `:root` only.
  - [`css/base.css`](css/base.css): everything the pages share: `@font-face`, reset, links, buttons, focus rings, skip link, top bar and phone menu, page title, lede and action row, section headers, steps, cards, labeled lists, Worked/Didn’t, the highlighter, the shared pencil marks (`.strike`, `.hand-note`, `.arrow-note`) and the footer.
  - The page’s own file: [`css/home.css`](css/home.css) for the homepage, [`css/build-log.css`](css/build-log.css) for the build log. The build log doesn’t load `home.css`. The 404 page and `/resume/` need nothing beyond `base.css`, so they have no file of their own.
- Styles are written in a light BEM style (`.project__title`, `.timeline__row--current`). A shared part has a neutral name; neither page uses a class named after the other page’s sections.
- [`js/site.js`](js/site.js) (deferred, every page) runs the phone menu.
- [`js/home.js`](js/home.js) (deferred, homepage only) does two things:
  - **Intro edit:** once per page load, when the lede is 60% on screen, strikes “write PRDs” and “hand them off” and writes the new words in pencil; a replay link fades in after. The finished marks are the CSS default, so reduced motion and no-JS show them without animation.
  - **Workflow steps:** highlights steps 01 to 05 in turn, only while the row is at least half on screen, pauses on hover, stops after two cycles, and does nothing when the visitor prefers reduced motion. Its timer runs only while the row is on screen and not hovered.

The phone menu: at 640px and under, a Menu button opens the section links. It keeps `aria-expanded` in sync, and closes on a link click or Escape.

The homepage’s strikes are inline SVG because the intro edit animates them; the build log’s are static, so `.strike` draws its line with a CSS mask and the markup has no SVG. At 500px and under, the build log’s “Open edits” strikes become a plain line-through, because a one-line drawn strike can’t follow wrapped text.

Layout breakpoints: 640px (compact top bar and menu) and 500px (Journey rows and the footer line stack). Builds entries switch from two columns to one on their own when the content column gets too narrow.

## Folder structure

```
.
├── index.html                 # The homepage
├── 404.html                   # Served for any missing path (Pages and Netlify); noindex
├── favicon.ico                # Icon set: 16, 32 and 48px fallback (stays at the root: browsers request it unprompted)
├── apple-touch-icon.png       # Icon set: iOS home screen, 180px (stays at the root for the same reason)
├── robots.txt                 # Allows all but /archive/, names the sitemap
├── sitemap.xml                # The two live pages, by hand
├── _config.yml                # GitHub Pages: keeps non-site files unpublished
├── netlify.toml               # Netlify (staging): noindex header, 404 for non-site files
├── how-i-built-this/
│   └── index.html             # The build log page
├── resume/
│   └── index.html             # /resume/: shareable short URL that redirects to the Google Docs resume; noindex
├── css/
│   ├── tokens.css             # Design tokens (:root only)
│   ├── base.css               # Fonts, globals and parts both pages share
│   ├── home.css               # Homepage-only sections
│   └── build-log.css          # Build-log-only sections
├── js/
│   ├── site.js                # Phone menu (both pages)
│   └── home.js                # Intro edit and step animation (homepage only)
├── assets/
│   ├── card.png               # Link-preview card, 1200×630 (Open Graph, Twitter)
│   ├── profile.jpg            # Portrait, used only by the archived pages
│   ├── build-log/             # Swatch and canvas images for the build log
│   ├── icons/                 # favicon.svg (tab icon), favicon-32.png, icon-192/512.png (Android) and site.webmanifest
│   └── fonts/                 # Geist, Geist Mono, Caveat (woff2) + OFL licenses
├── archive/                   # Previous site, kept for reference (noindex)
│   ├── favicon.svg            # Old icon, used by the archived pages
│   ├── index.html             # Old homepage
│   ├── ai/index.html          # Old AI Lab page
│   ├── css/styles.css
│   └── js/scripts.js
├── docs/                      # PRD, roadmap, rationale, workflow, command cheat sheet, og-card.html (card source)
├── .claude/skills/            # Claude Code workflow commands (/start, /merged, /promote, …)
├── .github/                   # Issue and pull request templates
├── CLAUDE.md                  # Standards for AI-assisted development
├── CNAME                      # Custom domain for GitHub Pages
├── LICENSE                    # MIT (code)
└── README.md
```

The archived pages still load at [`/archive/`](https://maxwellhandler.com/archive/) and are marked `noindex`.

## Working on it

Run a local server from the repo root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly from disk mostly works, but browsers block the self-hosted fonts over `file://`, so text falls back to system fonts.

Before shipping a change, check it at 375, 768, 1280 and 1440px wide.

### The resume link

Every Resume link on the site points straight at the Google Docs resume and opens in a new tab, so there’s no in-between page. `maxwellhandler.com/resume` is the short URL to share: on GitHub Pages, [`resume/index.html`](resume/index.html) redirects to the Doc, and on Netlify a 302 in `netlify.toml` does it before that page loads. To change the resume, replace the Google Docs URL in `index.html`, `404.html`, `how-i-built-this/index.html`, `resume/index.html` and `netlify.toml`.

### The link-preview card

Both pages use [`assets/card.png`](assets/card.png) (1200×630, `summary_large_image`). Its source is [`docs/og-card.html`](docs/og-card.html); the comment at its top says how to regenerate it.

### Filling a placeholder

Links and images that don’t exist yet render as a “pending link”: muted text with a “Soon” tag, not clickable. Each one has a `TODO` comment above it in `index.html` that names what’s needed:

```sh
grep -n TODO index.html
```

To fill a link, replace the `<span class="pending">…</span>` with a real link. External links open in a new tab:

```html
<a class="link-sm" href="https://…" target="_blank" rel="noopener noreferrer">Live ↗</a>
```

Copy rules: curly quotes and apostrophes (’ “ ”), arrows → and ↗, and no em dashes.

## Deployment

| Environment | Branch | Host | URL |
| --- | --- | --- | --- |
| Production | `main` | GitHub Pages | <https://maxwellhandler.com> |
| Staging | `stage` | Netlify | <https://maxwellhandler.netlify.app/> |

1. Branch from `stage` and open a pull request into `stage`.
2. Merge it, then check the Netlify preview.
3. Merge `stage` into `main` to ship to production.

The custom domain is set by [`CNAME`](CNAME). `stage` is the repository’s default branch; GitHub Pages builds from `main`.

Each host reads its own config file, and neither is a build step:

| File | Host | What it does |
| --- | --- | --- |
| [`_config.yml`](_config.yml) | GitHub Pages (production) | Jekyll would otherwise publish every Markdown file as a page. It excludes `docs/`, `CLAUDE.md`, `README.md`, `LICENSE` and `netlify.toml`. |
| [`netlify.toml`](netlify.toml) | Netlify (staging) | Sends `X-Robots-Tag: noindex` on every response, so search engines skip staging, and returns the 404 page for `docs/`, `CLAUDE.md`, `README.md`, `LICENSE`, `_config.yml` and `netlify.toml`. |

When you add a non-site file or folder, add it to both lists. Netlify already skips dotfolders (`.github/`, `.claude/`). When a page is added or removed, update [`sitemap.xml`](sitemap.xml). The full branch and command loop is in [`docs/workflow.md`](docs/workflow.md).

## Accessibility

- Text contrast is at least 4.5:1 everywhere.
- Links outside running text have a 44px tap area; buttons are 48px tall.
- Every link and button shows a 2px blue focus ring; a skip link leads to the main content.
- Headings run h1 (name), h2 (sections), h3 (projects and experiments).
- Hand-drawn marks are decorative and hidden from screen readers. The redacted title reads as “codename lantern.”
- With reduced motion, the intro edit, the step animation and smooth scrolling are off; the intro shows its finished marks.
- The intro edit’s animated text is `aria-hidden`; screen readers get only the final sentence.

## License

Code: MIT, see [`LICENSE`](LICENSE). © Maxwell Handler. Fonts: SIL Open Font License 1.1 (see [`assets/fonts/`](assets/fonts/)).

## Contact

- Email: [mhandler1991@gmail.com](mailto:mhandler1991@gmail.com)
- LinkedIn: [linkedin.com/in/handler1991](https://www.linkedin.com/in/handler1991/)
- GitHub: [github.com/mhandler1991](https://github.com/mhandler1991)
