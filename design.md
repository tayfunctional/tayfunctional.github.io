# Design: tayfunctional.de

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule. Written from `index.html` (the approved full redesign) and `assets/css/tf.css`.

## System
- Genre: editorial
- Shape of the first page: Stat-Led (hero posture Index: head, coach photo, four athlete results as the lead)
- Theme: brand (the owner's palette and faces, kept): near-black paper, bone bands, one red signal, steel as second accent
- Axes: dark / grotesk-heavy / warm · posture: Restrained · job: book (Erstgespräch / intro call)
- Pages share theme, type, accents, chrome and components; they differ only in shape (see Page archetypes).

## Tokens
`assets/css/tf.css` is the source of truth (block 1). The roles:
```css
:root {
  --ink: #0A0A0A; --ink-2: #111110; --ink-3: #181715; --ink-rule: #2B2A27;
  --bone: #F2EFE9; --bone-2: #E6E2D9; --bone-dim: #A6A199; --bone-soft: #D8D4CC; --bone-rule: #CDC8BD; --ink-soft: #2F2D29; --ink-dim: #5C5850;
  --brand: #E03030; --brand-text: #EA4A4A; --brand-deep: #B01E1E;
  --steel: #3E4A52; --steel-2: #35414A; --steel-light: #8FA4B0; --steel-soft: #C3CDD3; --steel-rule: #56636C;
  /* roles, re-pointed per surface */
  --color-paper; --color-paper-2; --color-paper-3; --color-ink; --color-ink-2; --color-muted; --color-rule;
  --color-accent: var(--brand); --color-accent-ink: var(--bone); --color-accent-press: var(--brand-deep);
  --color-emph; --color-focus; --color-figure;
  --font-display: "Archivo"; --font-body: "Archivo"; --font-figure: "JetBrains Mono";
  --radius-card: 0px; --rule-hair: 1px; --tracking-display: -0.015em;
  --container: 1440px; --gutter: 64px (24px under 60rem, 16px under 40rem); --gap-columns: 32px;
  --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px; --head-h: 72px;
}
```
Spacing (`--space-3xs` to `--space-4xl`), type (`--text-xs` to `--text-3xl`, `--text-display`, `--text-display-s`, `--text-section`, `--text-title`, `--text-lead`, `--text-poster`, `--text-index`, `--text-shout`), easings, durations and z-steps live in `tf.css`. Never a literal colour or `font-family` in a page; always a role token.

## Surfaces
A section takes one surface class; the role tokens re-point themselves, components need no variants.
- ink (default, no class): paper `--ink`, text bone. Most sections.
- `.bone`: light band (`--bone`), text ink, figures steel, emphasis `--brand`. For proof and for the hard, honest lists.
- `.steel`: the science side (`--steel`), text bone, figures bone. For method: reasons, process, measuring. Two per page at most, never adjacent.
- `.well`: `--ink-2`, a quiet recess (reviews, boxed pairs).
Never two light or two steel bands in a row; ink sits between.

## Colour rules
- Red (`--color-accent`) fills exactly one thing: the booking action (`.btn-primary`, `.mm-cta`, `.sticky-cta`). Nothing else is a filled red control. The nav booking button is an outline.
- Red text (`--color-emph`) once per screen at most: one emphasis, e.g. the poster figure. No red rules, dots, icons or tags.
- Steel carries figures and counters (`--color-figure`) and the `.steel` bands. Everything else is ink, bone and their greys.

## Type
- Archivo for everything. h1, h2: 900, uppercase, `--tracking-display`, one colour. h3: 700, sentence case, `--text-title`.
- JetBrains Mono only for figures (`.fig`: kilos, times, prices, counts). Never for labels, tags or prose.
- Labels, captions, nav, table heads, tags: Archivo, a step smaller, sentence case, untracked. No eyebrows above headings, no tracked capitals. Where an old eyebrow carried a fact, the fact goes into the heading, the lead or the row.
- No arrows glued to link text, no middle-dot strings (use commas or a ruled list like `.micro`), no status dots, no emoji. The slogan "Pain → Performance" is the one arrow (footer line).
- Body 16px, measure 62ch (`p:not([class])`), `.lead` for the one sentence under a head.

## Controls
- Primary `.btn.btn-primary`: red fill, 0 radius, 52px, 900 at `--text-lg`. Booking only.
- Secondary `.btn.btn-ghost`: 1px outline, same radius and height, 700. Every other button.
- Text link `.tlink`: 700, underlined, for "to the detail page" links inside rows.
- All states are in `tf.css` (hover, active, focus-visible 2px `--color-focus`, disabled). Form fields: `.field` (label + input/select/textarea, 52px, 0 radius).

## Components (all in `tf.css`)
- Chrome: `.skip` link, `header.site-head` (`.brand`, `nav.nav` with `.dd` dropdowns, `.navlink`, `.nb` note, `.langsw` language switch, outline `.desktop-cta`, `.burger`), `#mobileMenu.mobile-menu` (`.mm-label`, links with `data-close`, `.mm-cta`, `.langsw`), `footer.site-foot` (`.foot-grid`: `.foot-brand` with `.foot-line`, two `.foot-col` with h3, `.foot-bottom`), `a#stickyCta.sticky-cta` (phone only, appears after the hero action, hides at `#kontakt` and the footer).
- Layout: `.container`, `.sec-s` / `.sec` / `.sec-l`, `.ruled`, `.head` (h2 left, `.lead` right; `.head.stacked` for one column), `.cols` (5/7, `.stick` sticky side), `.split` and `.split.flip` (text beside `.photo`, `.photo.tall`), `.stack`.
- Lists: `ol.rows` (numbered rows, counter in steel) with `.after-rows`; `ol.quad` (2 by 2 numbered reasons); `ol.steps` (four across) with `.foot-note`; `.pairs` (title left, text right); `.offers` > `article.offer` (h3 + `.tlink`, `ul.terms` with `li.price`, paragraph); `.pair` (two boxed entries on `--color-paper-2`).
- Figures: `.fig` inline; `dl.stats` (small ruled strip), `dl.figs` (large strip, `dt.words` for a worded cell).
- Reviews: `.reviews` with `.rev-top`, `.rev-badge`, `#revPages` > `.rev-page` > `article.rev`, `#revDots`, `#revPause` (the pause is required), `.rev-note`.
- Close: `section.final#kontakt` with `.final-grid`, `.final-side`, `.final-cta`, `ul.micro`, `.webinar-note`.
- Subpages: `.subhero` (`.subhero-grid`, `.subhero-text`, optional `figure.subhero-media`), `nav.crumb > ol`, `.prose` (long text, with `.tbl` in `.table-scroll`, blockquote ruled above and below), `.faq` (native `details`), `.field`.

## Motion
- Character: calm. One reveal (`.reveal`, 8px rise and fade, 420ms), gated by `html.js` so content is visible without script; only `transform` and `opacity`. Reviews fade. Under reduced motion everything ends at once and the carousel does not auto-advance.

## Page archetypes
Every page: `fonts.css` + `tf.css` linked, the head script `document.documentElement.classList.add('js')`, skip link, full chrome, one `main#top`, close, footer, sticky CTA, the page's own scripts unchanged. Six to nine sections where the content allows; alternate surfaces.
- Home (`index.html`, `en/index.html`): hero Index, proof on bone, statement + photo, rows, steel reasons, shout, offers, steel steps, pairs, bone "not for", about + figs, photo band, reviews, close.
- Service / offer (performance, rehab, laufcoaching, ruecken-reset, assessment, personal-training, trainingsplaene, ueber): `.subhero` with crumb, h1, one sentence, booking + one ghost action, photo where the page has one. Then: who it is for (`ol.rows`), what you get (`.pairs` or `.quad` on steel), process (`ol.steps` on steel, id `ablauf` where linked), price (`.offers` rows or `.pair` boxes, prices as `.fig`, comparison as `.tbl`), questions (`.faq`), reviews where the page has them, close. Red stays on the booking only.
- Long-form article (brainsgains posts): `.subhero` without photo (crumb, h1, one-sentence standfirst, date and reading time as plain small text), body in `.prose` on ink, figures in `.fig`, sources as an ordinary list, then one quiet close (`.final`) and related posts as `.pairs`. The index of posts is a `.pairs` or `.offers` list, no cards.
- Webinar landing: `.subhero` whose action is the sign-up form (`.field`, the submit is the page's one primary button since sign-up is this page's booking action), what you learn (`ol.rows`), who speaks (`.split` + photo), steps on steel, form repeated in the close only if the page already repeats it. The MailerLite markup, names, ids and scripts stay; only its classes get styled.
- Webinar thank-you: one screen. `.subhero` (h1, one sentence, next step as `ol.steps`), optional booking close if the page has one.
- Discount / list (rabatte): `.subhero` (h1, one sentence, the ad note as plain small text), partners as `.offers` rows (name + `.tlink`, code and saving as `.fig` in `ul.terms`, one paragraph), close.
- Legal text (impressum, datenschutz, agb, widerruf, en legal pages): full chrome, `.subhero` with only crumb and h1, text in `.prose`. Wording is never changed. No reveal; footer as everywhere.

## Exports
`assets/css/tf.css` in this project (tokens are its first block). Tailwind, DTCG or shadcn blocks are added here on request.
