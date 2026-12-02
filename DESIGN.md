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
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  label-micro:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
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
  section: "80px"
  section-lg: "96px"
  container: "72rem"
components:
  action-solid:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.on-solid}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 24px"
  action-solid-sm:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.on-solid}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: "36px"
    padding: "0 16px"
  action-glass:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 24px"
  action-glass-hover:
    backgroundColor: "{colors.hairline}"
  glass-panel:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.glass}"
    padding: "{spacing.tile}"
  header-pill:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: "8px 8px 8px 20px"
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
  phone-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.device}"
    padding: "8px"
---

# Design System: UTBookLM

## Overview

**Creative North Star: "Frosted Glass Over Silver Light"**

A deep, cool-tinted black room with frosted glass panes floating in it. Behind the glass, out of focus, cool silver light curves and soft radial glows give the blur something to act on; the light is atmosphere, never interface. Above everything, a faint square grid fades out from the upper centre so empty space reads as a surface rather than a void. Type is large, geometric and calm: Manrope at medium weight with tight tracking, paired with small JetBrains Mono for metadata.

The system is near-monochrome on purpose. Foreground white, a cool muted grey and translucent glass carry every surface and every action. One colour, a clear green, exists in the whole world, and it means exactly one thing: this passage was checked against a source. That rarity is what makes a citation land.

Scope: the world is scoped to `[data-world="glass"]`. Today only the public landing (`/`) sets it. The app screens (dashboard, documents, RAG chat, flashcards, rooms) still render the earlier light indigo look from the `:root` tokens in `globals.css` until each one adopts the world in its own feature. That earlier look is legacy, not part of this system; new screens adopt the glass world.

**Key Characteristics:**
- Dark cool ground, frosted glass panes with a 1px white hairline edge and a faint top highlight, very large radii.
- Silver halo light blurred behind the glass as pure atmosphere.
- One green, reserved for "verified source".
- White pill as the primary action; glass pill as the secondary.
- Two-tone headlines: the statement in foreground, the turn in muted.
- Motion that only ever resolves into the visible final state; scroll-scrubbed where supported.

## Colors

A near-monochrome cool palette (hue ~250-260) on deep black, with a single green that is a meaning, not a decoration.

### Primary
- **Chalk White** (`foreground`): text, the solid primary action fill, selected and "today" states, filled marks (streak days, chosen exam option, activity levels via opacity steps of 5/15/35/60/90%).

### Tertiary
- **Verified Green** (`verified-green`, CSS `--accent`): the source-check mark on a cited passage and the check on a retrieved fragment. Nothing else.

### Neutral
- **Glass Ground** (`glass-ground`): the page background, also painted under overscroll.
- **Cool Muted Grey** (`muted`): supporting copy, the second tone of every headline, metadata labels, inactive nav links, radio rings.
- **Hairline** (`hairline`, CSS `--border` / `--glass-border`): every edge in the world: glass borders, list dividers, outline chips, phone frame, scrollbar thumb.
- **Raised Ink** (`surface`): opaque raised fills: the phone frame body, avatars, document thumbnails.
- **Ink on White** (`on-solid`): text set on a Chalk White fill (primary action label, file-type tags).
- **Glass Fill / Glass Fill Solid / Glass Highlight** (`glass-fill`, `glass-fill-solid`, `glass-highlight`): the glass material. The solid fill is the fallback where `backdrop-filter` is unsupported.
- **Grid Line** (`grid-line`): the 4.5rem background grid.

### Atmosphere
- **Silver Halo** (`halo`) and **Deep Silver** (`halo-deep`): blurred light curves and radial glows behind glass (at 15-50% opacity, `blur-atmosphere` 48px), and the selection tint (halo at 30%). The user replaced the original amber atmosphere with this cool silver.

### Named Rules
**The One Green Rule.** Green appears only where a passage has been verified against a cited source. Never on a button, a link, a status dot, a highlight or a decoration. If green shows up anywhere else, it stops meaning "checked".

**The Light Is Not Interface Rule.** Halo colours live behind the glass, blurred. They never fill a control, colour text, or carry state.

**The Semantic Tokens Only Rule.** Components use the semantic Tailwind tokens (`bg-foreground`, `text-muted`, `border-glass-edge`, `bg-halo/15`...). No hex values and no arbitrary values in components; the world's values live in `tokens.css`.

## Typography

**Display Font:** Manrope (with system-ui, sans-serif), exposed as `--font-display`
**Body Font:** Manrope (inherited from the world root)
**Label/Mono Font:** JetBrains Mono (with ui-monospace), exposed as `--font-data`

**Character:** A geometric sans set large at medium weight with tight negative tracking, quiet and confident; small mono for the machine-readable facts (page numbers, counts, file types, statuses) so data reads as data.

### Hierarchy
- **Display** (500, 3rem / 3.75rem sm / 4.5rem lg, line-height 1.02, -0.035em): hero and closing headlines only.
- **Headline** (500, 2.25rem / 3rem sm / 3.75rem lg, 1.02, -0.035em): section headings; text-balance, max ~36-42rem.
- **Title** (500, 1.25-1.5rem, snug, tracking-tight): tile titles, FAQ questions, demo answer text, trust statements (up to 1.875rem).
- **Body** (400, 1.125rem, line-height 1.625): supporting paragraphs in muted, max ~28-32rem (`max-w-md`/`max-w-lg`).
- **Body small** (400, 0.875rem): tile details, nav links, footer, list rows.
- **Label** (JetBrains Mono 400, 0.75rem, sentence case, no extra tracking): metadata inside product UI and the "Contenido de ejemplo" captions.
- **Label micro** (JetBrains Mono 500, 0.625rem): file-type tags and weekday initials.

### Named Rules
**The Two-Tone Headline Rule.** Major headings are two sentences: the claim in foreground, the turn on its own line in muted ("Estudia con tus apuntes." / "No con suposiciones."). Same size, same weight; only the tone changes.

**The Mono Is Data Rule.** JetBrains Mono marks facts (counts, pages, file types, statuses, captions). It is never a kicker or eyebrow above a headline, never uppercase-tracked decoration.

## Layout

A centred container of 72rem (`max-w-6xl`) with a 24px side gutter at every width. Sections breathe with 80px vertical padding, 96px from `lg` (the closing section uses 128-160px). Breakpoints: sm 40rem, md 48rem, lg 64rem, xl 80rem.

Mobile stacks everything in a single column. From `lg`, sections become two columns (copy beside a phone) or a 1/3 + 2/3 split (heading left, list right, used by Trust and FAQ). The product story pins the phone in the right column at full viewport height while the hero and steps scroll on the left. The study-tools bento is a 3-column, 2-row grid on desktop with a tall flashcard tile.

Spacing rhythm inside content: 24px tile padding, 16px gaps between tiles, 24px from headline to body, 40-48px from body to actions. Lists separated by hairlines rather than cards (Trust, FAQ). The fixed header floats as a pill 16px from the top.

## Elevation & Depth

No box shadows anywhere. Depth comes from material and light: translucent glass (`backdrop-filter: blur(28px) saturate(140%)`) over blurred silver glows, a 1px white hairline edge and a top-down highlight gradient (highlight to transparent at 35%). Raised opaque objects (phone frame, avatars, thumbnails) use the `surface` fill plus the hairline.

### Named Rules
**The One Blur Layer Rule.** Glass placed on another glass pane uses the inner layer: same fill, edge and highlight, no second `backdrop-filter`. Blur layers never stack.

**The Glass Has Light Rule.** Every glass pane sits in front of a glow: the page atmosphere, one section glow per section, or the screen glow inside the phone. Glass over flat black is just grey.

**The Single Owner Rule.** Only the Glass primitive (and the glass action pill, through the same utility) applies the material. No component sets its own blur or translucency.

## Shapes

Very large, soft radii and pills. Glass panels are 2rem; the phone frame is 3rem with a 2.5rem screen inset 8px inside it; inner chips and options are 1rem; small file-type tags 0.375rem. Every action, the header and outline chips are full pills; avatars and status dots are circles. Edges are always the 1px hairline; the only heavier outline is a 1px foreground ring marking a selected or "today" state.

Icons are an authored set on a 24px grid with a single 1.75 stroke, round caps and joins, inheriting `currentColor`.

## Components

### Buttons
Calm, high-contrast pills; navigation actions are links styled as buttons.
- **Shape:** full pill (`rounded.full`).
- **Primary (solid):** Chalk White fill, Ink on White label, medium weight, 48px tall with 24px side padding (small: 36px, 16px). Hover drops the fill to 90%.
- **Secondary (glass):** the glass material as a pill, foreground label; hover fills with the hairline tint.
- **Transitions:** colour only, 300ms.
- **Focus:** a 2px foreground outline offset 3px (world-wide `:focus-visible`).
- Primary and secondary always appear as a pair: "Crear cuenta" solid, "Iniciar sesión" glass.

### Chips / Outline Options
- **Style:** transparent with a hairline border, muted label; pill for review actions, 1rem radius for exam options.
- **Selected:** a 1px foreground ring fades in over the option and the radio dot fills with foreground.

### Cards / Containers (Glass Panel)
- **Corner Style:** 2rem.
- **Background:** glass fill with backdrop blur; solid fallback without `backdrop-filter`.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** 1px hairline plus the top highlight.
- **Internal Padding:** 24px.

### Navigation
- A fixed glass pill header (16px from top, inside the 72rem container): wordmark in Manrope semibold, a muted text link that turns foreground on hover, and the small solid action.
- Footer: a hairline top border, muted body-small text and links, foreground on hover.

### Disclosure (FAQ)
Native `details` rows separated by hairlines: title-size question, a muted plus icon that rotates 45deg when open (300ms), body answer in muted.

### Phone Mockup (signature)
The demonstration frame: a 9:19.5 `surface` body with a hairline edge and 3rem radius, an 8px bezel, a 2.5rem screen on the ground colour with its own silver glow inside. It shows the product at work with synthetic demo content and is always captioned "Contenido de ejemplo". It is a demonstration, never a page layout.

### Answer Sheet and Source Check (signature)
A glass bottom sheet inside the phone: grab handle, a mono counter ("Revisando fuente n de 5"), the question in muted, and the answer in title type. Each verified passage ends with a green check-circle glued to its last word. In the scroll story the sheet rises, the passages write in and the checks land one by one.

### Motion
- **Rise:** entry from 14% below with a 6px blur, 1100ms on `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Scroll scenes:** a scene publishes `--scene-progress` (0-1) via `animation-timeline: view()` with a script fallback; each part maps its own slice to effects (sheet rise, write, fade, check, fill, draw, flip, counter). Pinned scenes run only from `lg`; cover scenes on every size.
- Every effect starts from the final visible state; with reduced motion, the final state shows with no movement.

## Do's and Don'ts

### Do:
- **Do** scope the world with `data-world="glass"` on the screen root and use only the semantic tokens.
- **Do** put every glass surface through the Glass primitive; use the inner layer for glass on glass.
- **Do** place a silver glow behind any group of glass panes.
- **Do** set major headings as two tones: claim in foreground, turn in muted.
- **Do** use JetBrains Mono at 0.75rem for counts, pages, file types, statuses and demo captions.
- **Do** caption every product mockup "Contenido de ejemplo".
- **Do** make every animation resolve into the visible final state and respect `prefers-reduced-motion`.

### Don't:
- **Don't** use the green for anything other than a verified source.
- **Don't** use halo silver as an interface colour (fills, text, states).
- **Don't** add box shadows; depth is glass and light.
- **Don't** stack two `backdrop-filter` layers.
- **Don't** write hex or arbitrary values in components.
- **Don't** put a mono kicker or eyebrow above a headline.
- **Don't** invent users, metrics, testimonials, logos or prices to fill a surface.
- **Don't** carry the legacy light indigo tokens (`--primary`, `--card`, Geist) into a glass-world screen.
