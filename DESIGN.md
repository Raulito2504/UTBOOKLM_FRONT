---
name: UTBookLM
description: Study from your own notes, with every answer checked against its source.
colors:
  glass-ground: "oklch(0.14 0.005 260)"
  foreground: "oklch(0.97 0.003 260)"
  muted: "oklch(0.75 0.008 260)"
  hairline: "oklch(1 0 0 / 0.1)"
  surface: "oklch(0.19 0.006 260)"
  on-solid: "oklch(0.16 0.005 260)"
  verified-green: "oklch(0.8 0.17 152)"
  error: "oklch(0.7 0.16 25)"
  halo: "oklch(0.88 0.008 250)"
  halo-deep: "oklch(0.6 0.012 250)"
  glass-fill: "oklch(0.27 0.006 260 / 0.42)"
  glass-fill-solid: "oklch(0.23 0.006 260 / 0.94)"
  glass-highlight: "oklch(1 0 0 / 0.09)"
  grid-line: "oklch(1 0 0 / 0.045)"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  title-section:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "-0.025em"
  title-card:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body-md:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  action:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  action-sm:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  label-micro:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  tag: "0.375rem"
  tile: "1rem"
  glass: "2rem"
  screen: "2.5rem"
  device: "3rem"
  full: "9999px"
spacing:
  gutter: "24px"
  tile: "24px"
  pane: "32px"
  section: "80px"
  section-lg: "96px"
  section-app: "64px"
  card-gap: "16px"
  container: "72rem"
components:
  action-solid:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.on-solid}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 24px"
  action-solid-sm:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.on-solid}"
    typography: "{typography.action-sm}"
    rounded: "{rounded.full}"
    height: "36px"
    padding: "0 16px"
  action-glass:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 24px"
  action-glass-hover:
    backgroundColor: "{colors.hairline}"
  action-outline:
    textColor: "{colors.foreground}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 24px"
  action-outline-hover:
    backgroundColor: "{colors.hairline}"
  glass-panel:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.glass}"
    padding: "{spacing.tile}"
  auth-pane:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.glass}"
    padding: "{spacing.pane}"
    width: "28rem"
  header-pill:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: "8px 8px 8px 20px"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.action-sm}"
    rounded: "{rounded.full}"
    height: "36px"
    padding: "0 12px"
  nav-link-active:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.foreground}"
  menu-panel:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.glass}"
    padding: "8px"
  menu-row:
    textColor: "{colors.muted}"
    typography: "{typography.action-sm}"
    rounded: "{rounded.tile}"
    padding: "12px 16px"
  account-panel:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.glass}"
    padding: "20px"
    width: "18rem"
  glass-card-link:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    typography: "{typography.title-card}"
    rounded: "{rounded.glass}"
    padding: "{spacing.tile}"
  create-card:
    textColor: "{colors.foreground}"
    typography: "{typography.title-card}"
    rounded: "{rounded.glass}"
    padding: "{spacing.tile}"
  create-card-mark:
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    size: "40px"
  status-dot:
    backgroundColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    size: "6px"
  status-dot-failed:
    backgroundColor: "{colors.error}"
  text-field:
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.tile}"
    height: "48px"
    padding: "0 16px"
  checkbox:
    rounded: "{rounded.tag}"
    size: "20px"
  checkbox-checked:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.on-solid}"
  form-alert:
    textColor: "{colors.foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.tile}"
    padding: "12px 16px"
  step-segment-done:
    backgroundColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    height: "4px"
  step-segment-pending:
    backgroundColor: "{colors.hairline}"
    rounded: "{rounded.full}"
    height: "4px"
  file-tag:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.on-solid}"
    typography: "{typography.label-micro}"
    rounded: "{rounded.tag}"
    padding: "2px 6px"
  avatar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    size: "40px"
  avatar-sm:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    size: "32px"
  phone-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.device}"
    padding: "8px"
---

# Design System: UTBookLM

## Overview

**Creative North Star: "Frosted Glass Over Silver Light"**

A deep, cool-tinted black room with frosted glass panes floating in it. Behind the glass, out of focus, cool silver light curves and soft radial glows give the blur something to act on; the light is atmosphere, never interface. Above everything, a faint square grid fades out from the upper centre so empty space reads as a surface rather than a void. Type is large, geometric and calm: Manrope at medium weight with tight tracking, paired with small JetBrains Mono for metadata.

The system is near-monochrome on purpose. Foreground white, a cool muted grey and translucent glass carry every surface and every action. Only two chromatic colours exist in the whole world, and each means exactly one thing: a clear green says this passage was checked against a source; a soft red says something failed. That rarity is what makes a citation land and an error read at once.

Scope: the world is scoped to `[data-world="glass"]`, set by the `GlassWorld` root (which also lays the background grid once). Today the public landing (`/`), the auth screens (`/login`, `/register`, through the `(auth)` layout) and the dashboard (`/dashboard`) adopt it. An app screen adopts it by living in the `(app)/(glass)` route group, whose layout nests `GlassWorld` > `PrivateRoute` > `GlassAppShell` (the navbar pill and the content column), so even the session check renders inside the world. The other app screens (documents, RAG chat, flashcards, streaks, rooms, web tour) stay in `(app)/(legacy)` with the legacy shell and the earlier light indigo look from the `:root` tokens in `globals.css` until each one moves to `(glass)` in its own feature. That earlier look is legacy, not part of this system; new screens adopt the glass world.

**Key Characteristics:**
- Dark cool ground, frosted glass panes with a 1px white hairline edge and a faint top highlight, very large radii.
- Silver halo light blurred behind the glass as pure atmosphere.
- One green, reserved for "verified source"; one red, reserved for "something failed".
- White pill as the primary action; glass pill as the secondary, outline pill when it sits on a glass pane.
- Two-tone headlines: the statement in foreground, the turn in muted.
- Controls on a pane are sunk, not glass: fields take the ground colour at half strength behind a hairline.
- Motion that only ever resolves into the visible final state; scroll-scrubbed where supported.
- In the app, everything the student can open is one glass card that is one link, with its facts at the foot; each row of cards has one band of silver light behind exactly the cards it shows.

## Colors

A near-monochrome cool palette (hue ~250-260) on deep black, with a single green and a single red that are meanings, not decorations.

### Primary
- **Chalk White** (`foreground`): text, the solid primary action fill, selected and "today" states, filled marks (streak days, chosen exam option, a checked checkbox, done and current step segments, activity levels via opacity steps of 5/15/35/60/90%, status dots). At 5% it is the hover layer of a card link and the hover fill of a create card.

### Tertiary
- **Verified Green** (`verified-green`, CSS `--accent`): the source-check mark on a cited passage and the check on a retrieved fragment. Nothing else.

### Status
- **Failure Red** (`error`, CSS `--error`, so the `error` colour utilities work inside the world): a failed submit or invalid input, and nothing else. In the form alert it colours the icon in full, the edge at 40% and the fill at 10%; the message text stays in foreground for contrast. In the app it is also the status dot of a document whose processing failed ("Error", "con error"); indexed and processing dots stay foreground. The legacy `:root` scope keeps its own older red; inside the world this value replaces it.

### Neutral
- **Glass Ground** (`glass-ground`): the page background, also painted under overscroll; at 50% it is the sunk fill of text fields and checkboxes.
- **Cool Muted Grey** (`muted`): supporting copy, the second tone of every headline, metadata labels, inactive nav links, field placeholders and hints, radio rings, and the unchecked checkbox edge (chosen over the hairline so the box holds at least 3:1 against the pane).
- **Hairline** (`hairline`, CSS `--border` / `--glass-border`): every edge in the world: glass borders, field and outline-action edges, list dividers, outline chips, pending step segments, phone frame, scrollbar thumb.
- **Raised Ink** (`surface`): opaque raised fills: the phone frame body, avatars, document thumbnails.
- **Ink on White** (`on-solid`): text and marks set on a Chalk White fill (primary action label, file-type tags, the checkbox check).
- **Glass Fill / Glass Fill Solid / Glass Highlight** (`glass-fill`, `glass-fill-solid`, `glass-highlight`): the glass material. The solid fill is the fallback where `backdrop-filter` is unsupported.
- **Grid Line** (`grid-line`): the 4.5rem background grid.

### Atmosphere
- **Silver Halo** (`halo`) and **Deep Silver** (`halo-deep`): blurred light curves and radial glows behind glass (at 15-50% opacity, `blur-atmosphere` 48px), and the selection tint (halo at 30%). The user replaced the original amber atmosphere with this cool silver.

### Named Rules
**The One Green Rule.** Green appears only where a passage has been verified against a cited source. Never on a button, a link, a status dot, a highlight or a decoration. If green shows up anywhere else, it stops meaning "checked".

**The Red Means Failed Rule.** Red appears only where something failed: a failed submit, an invalid input, or a document whose processing failed (its status dot). Never as decoration, never for another state (warning, destructive-but-fine, "new", emphasis). If red shows up anywhere else, it stops meaning "this went wrong".

**The Light Is Not Interface Rule.** Halo colours live behind the glass, blurred. They never fill a control, colour text, or carry state.

**The Semantic Tokens Only Rule.** Components use the semantic Tailwind colour utilities (for example the foreground fill, the muted text colour, the glass-edge border, or the halo fill with an opacity modifier such as 15%). No hex values and no arbitrary values in components; the world's values live in `tokens.css`.

## Typography

**Display Font:** Manrope (with system-ui, sans-serif), exposed as `--font-display`
**Body Font:** Manrope (inherited from the world root)
**Label/Mono Font:** JetBrains Mono (with ui-monospace), exposed as `--font-data`

**Character:** A geometric sans set large at medium weight with tight negative tracking, quiet and confident; small mono for the machine-readable facts (page numbers, counts, file types, statuses, step counters) so data reads as data.

### Hierarchy
- **Display** (500, 3rem / 3.75rem sm / 4.5rem lg, line-height 1.02, -0.035em): hero and closing headlines only.
- **Headline** (500, 2.25rem / 3rem sm / 3.75rem lg, 1.02, -0.035em): section headings; text-balance, max ~36-42rem. The auth headline and the dashboard greeting use the first two steps (2.25rem, 3rem from sm).
- **Title** (500, 1.25-1.5rem, snug, tracking-tight): tile titles, FAQ questions, demo answer text, step titles in a multi-step form, trust statements (up to 1.875rem).
- **Section title** (500, 1.5rem, tracking-tight, one tone): the title of an app section ("Continúa donde te quedaste", "Tu estudio"). It names a row of cards; it is not a headline and takes no muted turn.
- **Card title** (500, 1.125rem, snug, tracking-tight): the statement of a card (a conversation or document title, "3 días de racha"); clamped to 2-3 lines where the text comes from data.
- **Body** (400, 1.125rem, line-height 1.625): supporting paragraphs in muted, max ~28-32rem (`max-w-md`/`max-w-lg`).
- **Body medium** (400, 1rem, 1.5): text typed into a field; 16px so mobile Safari never zooms on focus.
- **Body small** (400, 0.875rem): tile details, nav links, footer, list rows, field labels (at 500), hints, checkbox labels, alert messages.
- **Action** (500, 1rem; small 0.875rem): every pill action label.
- **Label** (JetBrains Mono 400, 0.75rem, sentence case, no extra tracking): metadata inside product UI, the "Contenido de ejemplo" captions, the step counter ("Paso 2 de 3"), the facts line at the foot of a card ("3 documentos · hace 2 h"), document and library status lines.
- **Label micro** (JetBrains Mono 500, 0.6875rem, the 11px legibility floor): file-type tags and weekday initials.

### Named Rules
**The Two-Tone Headline Rule.** Major headings are two sentences: the claim in foreground, the turn on its own line in muted ("Estudia con tus apuntes." / "No con suposiciones."). Same size, same weight; only the tone changes.

**The Mono Is Data Rule.** JetBrains Mono marks facts (counts, pages, file types, statuses, step counters, captions). It is never a kicker or eyebrow above a headline, never uppercase-tracked decoration.

**The Hints Are Prose Rule.** A card's foot line is mono only when it states facts (counts, dates, statuses). When it tells the student what to do next ("Sube PDF o PPTX", "Cualquier actividad cuenta") it is body small in muted, never mono. A card carries one foot line: facts once there is data, a hint before.

## Layout

A centred container of 72rem (`max-w-6xl`) with a 24px side gutter at every width. Sections breathe with 80px vertical padding, 96px from `lg` (the closing section uses 128-160px). Breakpoints: sm 40rem, md 48rem, lg 64rem, xl 80rem.

Mobile stacks everything in a single column. From `lg`, sections become two columns (copy beside a phone) or a 1/3 + 2/3 split (heading left, list right, used by Trust and FAQ). The product story pins the phone in the right column at full viewport height while the hero and steps scroll on the left. The study-tools bento is a 3-column, 2-row grid on desktop with a tall flashcard tile.

Spacing rhythm inside content: 24px tile padding, 16px gaps between tiles, 24px from headline to body, 40-48px from body to actions. Lists separated by hairlines rather than cards (Trust, FAQ). The fixed header floats as a pill 16px from the top.

Auth screens are one centred column: the two-tone headline (max ~36rem), 40px below it one glass pane (max 28rem, full width minus the gutter on mobile, 24px padding, 32px from sm). The column starts at a fixed top offset (128px, 160px from sm) instead of being vertically centred, so the headline stays still and the pane grows downward when a step or an alert is added. Inside the pane, fields stack with 20px gaps (24px between the blocks of a multi-step form); the submit is full width, or shares the row with an outline "Atrás" that hugs its label.

App screens in the glass world sit in one content column: the same 72rem container with a 16px gutter (24px from sm), shared with the header pill so their edges line up (the notebooks, `/rag`, drop the 72rem cap: content and pill both span the window with the same gutter, so their edges still line up); it starts 112px from the top (128px from sm) to clear the fixed navbar and ends with 80px of bottom padding. On the dashboard the two-tone greeting and its two actions share a row from lg (aligned to the bottom; below lg the actions sit 32px under it, stacked, side by side from sm), and the first section starts 56px below. Sections are 64px apart. Each opens with a title row (section title left, a muted "Ver todo" link on the same baseline right), then, 24px down, a grid of cards: one column, two from sm, four from lg (three for recent activity), 16px gaps. Cards in a row stretch to one height; each has 24px padding and pushes its foot line to the bottom edge, so the foot lines of a row align. A section with nothing to show replaces its grid with one muted body-small sentence 16px under the title.

## Elevation & Depth

No box shadows anywhere. Depth comes from material and light: translucent glass (`backdrop-filter: blur(28px) saturate(140%)`) over blurred silver glows, a 1px white hairline edge and a top-down highlight gradient (highlight to transparent at 35%). Raised opaque objects (phone frame, avatars, thumbnails) use the `surface` fill plus the hairline. Controls on a pane go the other way: they sink, filled with the ground colour at 50% behind a hairline, so a field reads as a well in the glass rather than another layer. A card link brightens on hover through a 5% foreground layer laid on top of the glass, because the glass utility owns the card's own background.

### Named Rules
**The One Blur Layer Rule.** Glass placed on another glass pane uses the inner layer: same fill, edge and highlight, no second `backdrop-filter`. Blur layers never stack. For actions this means the secondary pill on a pane is the outline variant, never the glass pill.

**The Glass Has Light Rule.** Every glass pane sits in front of a glow: the page atmosphere, one section glow per section (the shared section glow, also behind the auth pane), or the screen glow inside the phone. Glass over flat black is just grey.

**The Single Owner Rule.** Only the Glass primitive (and the glass action pill, through the same utility) applies the material. No component sets its own blur or translucency.

**The Light Behind The Cards Rule.** A row of cards gets one band of silver light (the section glow in its band shape: halo at 15%, 48px blur, the full height of the grid). From lg the band spans exactly the columns the row's cards fill (filled columns over total columns, passed as `--glow-span`); below lg it spans the full width. Light never sits behind an empty column, and a section with no cards has no glow.

**The Panels Beside The Pill Rule.** A panel that opens from the header pill (the sections menu, the account panel) renders as a sibling below the pill, never inside it: the pill's `backdrop-filter` would become the panel's backdrop root, and the panel's own blur would only see the pill.

**The Raised Panel Rule.** A panel that opens inside a pane (the notebook's "⋯" menu) is `raised`: the solid glass fill (94%), hairline and highlight, with no blur of its own. It covers the pane instead of blurring it, so it never stacks a second backdrop. A dialog is different: it opens in the top layer (native `<dialog>` with `showModal()`) over the ground dimmed to 70%, outside every pane, so it is a normal glass panel with its own blur.

## Shapes

Very large, soft radii and pills. Glass panels are 2rem; the phone frame is 3rem with a 2.5rem screen inset 8px inside it; inner chips, options, text fields, alerts and notices are 1rem; small file-type tags and checkboxes 0.375rem. Every action, the header and outline chips are full pills; avatars and status dots are circles; step-progress segments are 4px pill bars. Edges are always the 1px hairline; the only heavier outlines are a 1px foreground ring marking a selected or "today" state, and the muted checkbox edge.

In the app, card links are 2rem glass panels and create cards keep the same 2rem silhouette as a hairline outline with no fill; menu rows are 1rem; the create mark is a 40px hairline circle; streak days are hairline circles (foreground edge for today) that hold a foreground dot at 60% of their width when studied; status dots are 6px circles; the navbar avatar is a 32px circle. In the notebook, the panes are 2rem glass panels; source rows, Studio actions, answers and the raised menu are 1rem `tile` glass; the composer is a 2rem sunk field with a 40px solid circle send button; citation chips are 0.375rem hairline tags.

Icons are an authored set on a 24px grid with a single 1.75 stroke, round caps and joins, inheriting `currentColor`.

## Components

Shared primitives every glass screen builds from: `GlassWorld` (scope root and grid), `GlassHeader` (the header pill), `Glass` (the material), `SectionGlow` (the silver light behind a group of panes), and one action class builder shared by `ActionLink` (navigation) and `ActionButton` (submit and step changes), so a link and a button that look the same are the same. The app adds `GlassAppShell` (navbar and content column), `AppNavbar` with `AccountMenu` and the `useDisclosure` behaviour, `GlassCardLink` (a whole glass card as one link), `FileTypeTag`, and the band shape of `SectionGlow`.

### Buttons
Calm, high-contrast pills; navigation actions are links styled as buttons, real actions are buttons with the identical look.
- **Shape:** full pill (`rounded.full`). Labels never wrap; a pill keeps its label on one line.
- **Primary (solid):** Chalk White fill, Ink on White label, medium weight, 48px tall with 24px side padding (small: 36px, 16px). Hover drops the fill to 90%.
- **Secondary (glass):** the glass material as a pill, foreground label; hover fills with the hairline tint. Used on the page itself (landing calls to action, the header).
- **Secondary (outline):** a transparent pill with a hairline border and foreground label; hover fills with the hairline tint. The secondary action on top of a glass pane, where a glass pill would stack a second backdrop blur.
- **Disabled:** 60% opacity, not-allowed cursor; the label changes to the running action ("Iniciando sesión…").
- **Transitions:** colour only, 300ms.
- **Focus:** a 2px foreground outline offset 3px (world-wide `:focus-visible`).
- On the landing, primary and secondary appear as a pair: "Crear cuenta" solid, "Iniciar sesión" glass.

### Chips / Outline Options
- **Style:** transparent with a hairline border, muted label; pill for review actions, 1rem radius for exam options.
- **Selected:** a 1px foreground ring fades in over the option and the radio dot fills with foreground.

### Cards / Containers (Glass Panel)
- **Corner Style:** 2rem.
- **Background:** glass fill with backdrop blur; solid fallback without `backdrop-filter`.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** 1px hairline plus the top highlight.
- **Internal Padding:** 24px (the auth pane: 32px from sm).

### Inputs / Fields
A field sunk into the pane, quiet until touched.
- **Style:** 48px tall, 1rem radius, 16px side padding, the ground colour at 50% as fill, 1px hairline edge, 16px foreground text, muted placeholder. Label above in body small at medium weight (8px gap); an optional muted hint below, tied to the input as its description.
- **Hover / Focus:** the edge rises to foreground at 30% on hover and 60% on focus, plus the world focus outline; colour transitions 300ms.
- **Trailing control:** an optional control inside the right edge (the password "Ver / Ocultar" toggle: a small muted text pill that turns foreground on hover, with a pressed state for assistive tech); the input reserves room for it.
- **Read-only / Disabled:** read-only text turns muted (an invited email); disabled drops to 60% opacity.
- **Error:** reported by the form alert below the fields, not by recolouring each field.

### Checkbox
- The native input with its browser square removed: 20px, 0.375rem radius, muted edge over the sunk fill (the muted edge keeps it at least 3:1). Hover raises the edge to foreground.
- **Checked:** Chalk White fill and edge with the authored check in Ink on White on top.
- Label in body small, muted, 12px to the right; the whole label is the hit area.

### Form Alert
- The form-level message for a failed submit, announced at once to screen readers. 1rem radius, 12px 16px padding, Failure Red edge at 40% and fill at 10%, a 20px alert icon in full red, message in foreground body small.
- A neutral notice (a valid invitation) uses the same shape with only a hairline edge and no red.

### Step Progress
For a form split into short steps inside one pane.
- The current step's title in title type on the left; "Paso n de N" in the mono label in muted on the right (data, not a kicker). The change is announced politely.
- Below, a segmented track: one 4px pill segment per step with 8px gaps; done and current segments in foreground, pending ones in hairline; colour transitions 300ms.
- Each step's fields rise in with the Rise motion when it becomes current; Enter advances, "Atrás" (outline) goes back.

### Navigation
- A fixed glass pill header (16px from top, inside the 72rem container): wordmark in Manrope semibold back to `/`, then the screen's own actions on the right. The landing shows a muted text link that turns foreground on hover and the small solid action; an auth screen shows only the other auth action as a small glass pill.
- Footer: a hairline top border, muted body-small text and links, foreground on hover.
- Inline text links in a pane (the "Crea una" switch under the submit) are foreground medium weight inside muted copy, underlined on hover.
- **App navbar:** the same pill; the wordmark leads to `/dashboard`. From lg the sections sit inline as pills (36px tall, 12px side padding, body small at medium weight): muted, foreground on hover, the current one with a hairline fill, foreground text and `aria-current="page"`. Below lg a small outline pill "Menú" ("Cerrar" while open) opens a glass panel under the pill (8px padding; full-width rows with 1rem radius and 12px 16px padding, same states). On the right, the 32px avatar opens the account panel. Both panels render beside the pill (see Elevation & Depth), close on Escape with focus returning to the trigger, and close on a press outside both trigger and panel.
- **Account panel:** glass, 20px padding, full width minus the gutter on mobile, 18rem under the avatar from sm: a 40px avatar beside the name (body small, medium) and the email (muted, truncated), then a full-width small outline "Cerrar sesión" ("Cerrando sesión…" while it runs).

### Glass Card Link
Everything the student can open on an app screen: one glass card that is one link.
- Glass panel (2rem, hairline, highlight), 24px padding, a column stretched to the row's height.
- Content: the card title, an optional sources list (a chat card names up to two documents, each a file tag and its title in muted body small, then "+N más" in the mono label), then one foot line pushed to the bottom (24px clear above it): facts in the mono label, or a hint in body small; both muted.
- **Hover:** a 5% foreground layer on top fades in over 300ms. **Focus:** the world outline on the whole card.
- Each card leads to where its thing continues: a conversation to its chat, the streak card to streaks, practice cards to flashcards, an activity card to the screen where that activity continues.

### Create Card
The action that closes a row ("Hacer una pregunta").
- A hairline outline in the 2rem glass silhouette with no glass fill, so it reads as something to do rather than something saved; 24px padding. A 40px hairline circle holding the authored plus (20px), the title in card title type 20px below, a prose hint at the foot. Hover fills it with foreground at 5%.
- It shows only in a free grid slot: always when it stands alone (the section's first-use state), from sm when an odd number of cards precede it, from lg when an even number that is not a multiple of four does, and never when the last row is full. It never opens a new grid row.

### File Tag and Status Label
- **File-type tag:** Chalk White fill, Ink on White mono micro at 500, 0.375rem radius, 2px 6px padding ("PDF", "PPTX"). On the dashboard it marks a chat's sources; documents appear there only inside the chat that asks about them.
- **Status label:** a 6px dot and a mono label in muted ("Indexado", "Procesando", "Error"; in the library card, one line per non-zero count). The dot is foreground, pulses while processing, and is red only for a failure.

### Streak Week Row
Seven equal columns with 6px gaps: per day a hairline circle (foreground edge for today) that holds a foreground dot when the day had study, and under it the weekday initial in mono micro (foreground for today, muted otherwise). Assistive tech hears one sentence ("Esta semana: 3 días con estudio") instead of seven marks.

### Disclosure (FAQ)
Native `details` rows separated by hairlines: title-size question, a muted plus icon that rotates 45deg when open (300ms), body answer in muted.

### Auth Shell (signature)
Getting in is one calm glass pane over silver light: the header pill with the other auth action, the two-tone headline, one glass pane (max 28rem) at a fixed top offset so it grows downward, and the silver section glow centred behind it. Login is a single pane of fields; register splits its fields into steps inside the same pane.

### Dashboard (signature)
A shelf of things to resume, not a report: the two-tone greeting with the solid "Hacer una pregunta" and the glass "Subir documento", then rows of glass card links, each with its band of light: "Continúa donde te quedaste" (the lead row: up to eight conversations, two rows of four, each naming its sources), "Tu estudio" (streak, library, flashcards, practice exams), "Actividad reciente" (three columns). Rows with room end in a create card. Loading shows a pulsing skeleton (hairline-filled pills for the greeting and a section title, four empty glass cards); a load failure shows the form alert.

### Phone Mockup (signature)
The demonstration frame: a 9:19.5 `surface` body with a hairline edge and 3rem radius, an 8px bezel, a 2.5rem screen on the ground colour with its own silver glow inside. It shows the product at work with synthetic demo content and is always captioned "Contenido de ejemplo". It is a demonstration, never a page layout.

### Answer Sheet and Source Check (signature)
A glass bottom sheet inside the phone: grab handle, a mono counter ("Revisando fuente n de 5"), the question in muted, and the answer in title type. Each verified passage ends with a green check-circle glued to its last word. In the scroll story the sheet rises, the passages write in and the checks land one by one.

### Notebook Workspace (signature)
A notebook is one conversation over the student's own sources (`/rag?chat=<id>`); `/rag` is the shelf of notebooks (glass card links with a create card first; `?new=1` opens the source picker that creates one). Both span the full window width. The shelf fills as many columns of at least 16rem as fit (`grid-cols-fill-cards`); its glow spans only the columns its cards fill, counted from the rendered grid. Each card carries the same "⋯" raised menu as the workspace header, laid over its top-right corner beside the card link (never inside it): "Editar título" opens a dialog with the title field, "Eliminar" the delete confirmation; both update the shelf in place.
- **Layout:** from lg, three glass panes at `h-workspace` (viewport minus the navbar and the column's padding) in `grid-cols-workspace`: Fuentes and Studio 20rem each, the conversation the rest (its own scroll), over one section glow. Inside the conversation pane, the header, messages and composer share one centered reading column of 48rem (`max-w-3xl`); the scroll area stays pane-wide. Below lg, a glass pill of three tabs (WAI-ARIA tabs: roving tabindex, left and right arrows) shows one pane at a time, the conversation first.
- **Header:** a muted "← Cuadernos" link, the title as an h1 that turns into a field on click (Enter or blur saves, Escape cancels), the "⋯" raised menu (Editar título, Eliminar) and the meta line "Chat privado · N fuentes", plus the mono chip "Gemini · N s" after an answer.
- **Fuentes:** "N de 10" in mono; an outline "Agregar fuentes"; each source a tile with its file tag, a title on up to two lines, the status label and a remove button. The picker is a dialog listing the library as checkboxes plus an upload button; it counts "N de M".
- **Conversation:** a polite log. The student's turn is a right-aligned tile; an answer is a full-width inner tile with the markdown answer, then "Fuentes citadas" (each row a disclosure with the cited fragment and a green check, the only green in the screen) or, for an answer without `[n]`, "Fuentes consultadas" without green. A pending turn shows "Buscando en tus fuentes…" with a pulsing status dot.
- **Citation chip:** each `[n]` in an answer is an inline mono chip (hairline, 0.375rem) that opens, rings and focuses its row in the list.
- **Composer:** a sunk field (ground at 50%, hairline, 2rem radius) whose textarea grows with its content up to 10rem; the focus outline sits on the whole frame (`field-frame`), not on the textarea. Enter sends, Shift+Enter breaks the line; a mono "N fuentes" and the solid send circle on the right. While no source is ready it is disabled with the reason below it.
- **Studio:** three inner tiles (Resumen, Flashcards, Examen), each a button with a one-line description that becomes "Generando…" with a pulsing dot while it runs; one runs at a time. Resumen asks in the conversation; the others create a deck or an exam tied to the notebook. "Generados" lists them newest first ("Mazo: …" with its card count, "Examen: …") with the time in mono; each opens `/flashcards?deck=<id>` or `?exam=<id>`.
- **States:** a three-pane skeleton while loading; a two-tone headline with "Ver mis cuadernos" when the notebook does not exist or is not the student's; the form alert for any failure, inside the pane where it happened.

### Motion
- **Rise:** entry from 14% below with a 6px blur, 1100ms on `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Scroll scenes:** a scene publishes `--scene-progress` (0-1) via `animation-timeline: view()` with a script fallback; each part maps its own slice to effects (sheet rise, write, fade, check, fill, draw, flip, counter). Pinned scenes run only from `lg`; cover scenes on every size.
- Every effect starts from the final visible state; with reduced motion, the final state shows with no movement.
- **Pulse:** the standard 2s opacity pulse, only for something still in progress (a processing status dot, the loading skeleton), and only under `motion-safe`; with reduced motion it stays still.
- App screens have no entry motion: Rise translates by the element's own height, which is wrong on a page-tall wrapper.

## Do's and Don'ts

### Do:
- **Do** scope the world with the `GlassWorld` root (`data-world="glass"`) and use only the semantic tokens.
- **Do** put every glass surface through the Glass primitive; use the inner layer for glass on glass.
- **Do** place a silver glow behind any group of glass panes.
- **Do** set major headings as two tones: claim in foreground, turn in muted.
- **Do** use JetBrains Mono at 0.75rem for counts, pages, file types, statuses, step counters and demo captions.
- **Do** caption every product mockup "Contenido de ejemplo".
- **Do** make every animation resolve into the visible final state and respect `prefers-reduced-motion`.
- **Do** use the outline pill for a secondary action that sits on a glass pane.
- **Do** sink fields into the pane (ground at 50%, hairline edge, 1rem radius, 16px text).
- **Do** show a failure with the form alert: red icon, red edge at 40%, red tint at 10%, message in foreground.
- **Do** make each thing the student can open one glass card that is one link, leading to where that thing continues.
- **Do** put a card's facts at its foot in mono and its instructions at its foot in body small.
- **Do** give each row of cards one band of light behind exactly the columns its cards fill.
- **Do** render header panels beside the pill, never inside it.
- **Do** open a menu inside a pane as a raised panel, never as a second blur.
- **Do** keep the heading outline unbroken (h1 notebook, h2 panes, h3 inside); add a visually hidden heading where a pane has no visible one.
- **Do** keep functional text at 11px or more (`text-2xs` is the floor).

### Don't:
- **Don't** use the green for anything other than a verified source.
- **Don't** use the red for anything other than a failed submit or an invalid input.
- **Don't** use halo silver as an interface colour (fills, text, states).
- **Don't** add box shadows; depth is glass and light.
- **Don't** stack two `backdrop-filter` layers, including a glass pill on a glass pane.
- **Don't** write hex or arbitrary values in components.
- **Don't** put a mono kicker or eyebrow above a headline.
- **Don't** let a pill action wrap its label onto two lines.
- **Don't** invent users, metrics, testimonials, logos or prices to fill a surface.
- **Don't** carry the legacy light indigo tokens (`--primary`, `--card`, Geist) into a glass-world screen.
- **Don't** set a hint or instruction in mono.
- **Don't** show a create card where it would open a new grid row.
- **Don't** spread light behind empty columns or behind a section with no cards.
