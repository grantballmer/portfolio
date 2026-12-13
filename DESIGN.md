---
name: Grant Ballmer Portfolio
description: A loud, midnight-blue personal billboard for a full stack developer.
colors:
  night-deep: "#060c1d"
  midnight: "#0b1530"
  midnight-raised: "#122148"
  field-navy: "#0d1f4d"
  lake: "#10275a"
  light-pool: "#17306a"
  plate-navy: "#1b3470"
  plate-blue: "#22417f"
  periwinkle: "#9fc0ff"
  periwinkle-pale: "#cfdeff"
  on-accent: "#06102a"
  ink: "#e8eef9"
  ink-soft: "#9fb2d3"
  ink-mist: "#b4c4e4"
  white: "#ffffff"
  rule: "#22355f"
  rule-strong: "#3b5590"
  error: "#ff8f87"
  status-green: "#16a34a"
typography:
  display-hero:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(5.5rem, 19.5vw, 22rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0.005em"
  display-hero-mobile:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(4.5rem, 25vw, 12rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0.005em"
  display-closing:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 13vw, 15rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.005em"
  display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 9vw, 8rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.005em"
  menu:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 12vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.1
  headline:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.005em"
  band:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(1.6rem, 3vw, 2.6rem)"
    fontWeight: 400
    lineHeight: 1
  title-display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 1.1rem + 0.8vw, 1.8rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 1.1rem + 0.8vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  intro:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1rem + 0.5vw, 1.4rem)"
    fontWeight: 500
    lineHeight: 1.45
  aside-lg:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.6
  aside:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.95rem + 0.25vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  label-lg:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  label-form:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    lineHeight: 1.6
  label-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.6
rounded:
  frame: "2px"
  focus: "4px"
  logo: "6px"
  note: "10px"
  field: "12px"
  pill: "999px"
spacing:
  pad: "clamp(1.25rem, 4vw, 4rem)"
  section: "clamp(6rem, 12vw, 11rem)"
  project-stack: "clamp(5rem, 9vw, 9rem)"
  block: "clamp(2.5rem, 5vw, 4.5rem)"
  stack-text: "1.25rem"
components:
  pill-accent:
    backgroundColor: "{colors.periwinkle}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.7em 1.25em"
  pill-accent-hover:
    backgroundColor: "{colors.periwinkle-pale}"
    textColor: "{colors.on-accent}"
  pill-lg:
    typography: "{typography.label-lg}"
    padding: "1em 1.6em"
  pill-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.7em 1.25em"
  pill-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.night-deep}"
  chip:
    backgroundColor: "{colors.midnight-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1rem"
  chip-open:
    backgroundColor: "{colors.periwinkle}"
    textColor: "{colors.on-accent}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.8rem"
  project-shot:
    backgroundColor: "{colors.midnight-raised}"
    rounded: "{rounded.frame}"
    padding: "clamp(1.5rem, 4vw, 3.5rem)"
  form-card:
    backgroundColor: "{colors.night-deep}"
    rounded: "{rounded.frame}"
    padding: "clamp(1.5rem, 3vw, 2.5rem)"
  input:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.85rem 1rem"
  input-focus:
    backgroundColor: "{colors.midnight-raised}"
  nav-logo:
    typography: "{typography.title-display}"
    rounded: "{rounded.logo}"
    padding: "0.25rem 0.4rem 0.2rem"
---

# Design System: Grant Ballmer Portfolio

## Overview

**Creative North Star: "The Billboard After Dark"**

The site is a wall-sized poster seen at night: deep midnight-blue fields stepped in tone, one pale periwinkle light for anything you can press or should notice, and condensed all-caps letters big enough to read from across the room. The name owns the first viewport at roughly a fifth of the screen width per letter, split across the field (pale ink on the left, periwinkle on the right), with a light-bordered portrait tucked behind it and sticker-like chips stuck on at slight angles. Loudness comes from scale, tonal fields, and overprint, never from neon or glow.

Sections step through a family of navy depths rather than alternating loud and quiet colors: the night-deep hero (lit by one soft navy pool), the night-deep stack band, the midnight reading pages (about, experience), the field-navy work section, the lake-blue contact section, and the night-deep footer. Fields are for impact and showcase; the midnight pages are for reading, ruled with thin blue lines like a printed resume.

The world refuses two things by name: the dark-mode-with-glowing-neon "hacker" template, and the timid minimal grid with small type. It is dark, but it is ink on a night sky, not light emitted from a screen. Square-cornered frames, round pill actions, and hard tonal boundaries carry the personality.

**Key Characteristics:**
- Full-bleed navy fields in stepped depths; reading pages on midnight.
- Anton condensed caps for every display line; Archivo for all reading text.
- One pale periwinkle accent for actions, display titles, dates, and the second line of each split headline.
- Photo and mockup frames are near-square (2px) and slightly rotated; actions and chips are full pills.
- Soft, long, black drop shadows lift frames off the field; no hard offset shadows, no colored glow.
- A fine periwinkle print-dot halftone on the hero field, fading out downward.
- Unfinished resume content ships as bracketed text with a dashed underline, never as invented facts.

## Colors

A single-hue night palette: five navy depths for surfaces, cool pale inks for text, and one periwinkle light as the only accent.

### Primary
- **Periwinkle** (#9fc0ff): The one accent. Every primary pill, the availability chip, the second line of the hero name and contact headline, section display titles, toolbox heads, timeline dates, band separator dots, the contact email underline, selection, the focus ring, and the input caret.
- **Periwinkle Pale** (#cfdeff): Hover state of accent pills and the contact email.
- **On Accent** (#06102a): Text on periwinkle (pills, availability chip, selection, skip link).

### Neutral (surfaces)
- **Night Deep** (#060c1d): The darkest field. Hero base, stack band, footer, mobile menu, the form card, the solid nav at 88% with blur, one project plate. Doubles as the browser theme color.
- **Midnight** (#0b1530): The page. Body background behind about and experience, and the resting fill of inputs.
- **Midnight Raised** (#122148): Hero chips, the first project plate, focused inputs.
- **Field Navy** (#0d1f4d): The work section field.
- **Lake** (#10275a): The contact section field.
- **Light Pool** (#17306a): The single soft radial pool lighting the hero name from upper right (ellipse 60% 70% at 72% 32%, fading to transparent at 70%).
- **Plate Navy** (#1b3470) and **Plate Blue** (#22417f): Literal fills for the second and fourth project mockup plates.

### Neutral (inks and lines)
- **Ink** (#e8eef9): Body text and display lines on every field, the portrait's 6px print border, the ghost pill's hover fill.
- **Ink Soft** (#9fb2d3): Secondary paragraphs on reading pages, role orgs and descriptions, toolbox copy, placeholder blocks and dates.
- **Ink Mist** (#b4c4e4): Supporting copy on showcase fields (hero intro, work intro, project descriptions, footer).
- **White** (#ffffff): Nav text over the hero and ghost pill text.
- **Rule** (#22355f): 1px hairlines between rows and columns, the band's top and bottom edges, the footer top, the nav hairline, form card and input borders, placeholder dashes.
- **Rule Strong** (#3b5590): The 2px top rules that open the timeline and toolbox, chip borders, tag outlines, input hover borders.
- **Error** (#ff8f87): Invalid input borders and error status text.
- **Status Green** (#16a34a): The availability dot only, with a 3px 25% halo.

### Named Rules

**The One Light Rule.** Periwinkle is the only hue that is not navy. It marks what can be pressed (pills, the availability chip, focus, selection) and what should be read first (display titles, the accented line of a split headline, dates, toolbox heads). No second accent color is ever introduced; status green lives only in the availability dot.

**The Field And Page Rule.** Showcase and impact sections sit on full-bleed field steps (night deep, field navy, lake); reading sections sit on midnight. Never put long-form reading copy on a showcase field without dropping it to Ink Mist and capping its measure.

**The Night Ink Rule.** Depth comes from tonal steps between navies and from black shadows, never from emitted light: no neon hues, no colored or glowing box-shadows. The hero's light pool is the one permitted gradient, low in contrast and navy in hue.

## Typography

**Display Font:** Anton (fallback Arial Narrow, sans-serif), self-hosted woff2, always uppercase at weight 400. Tall, condensed, poster-shouting.
**Body Font:** Archivo variable (100 to 900, fallback system-ui), self-hosted. A sturdy grotesque that carries weight changes (500 to 800) instead of size jumps for emphasis.

### Hierarchy
- **Display Hero** (Anton 400, clamp(5.5rem, 19.5vw, 22rem), line-height 0.84, +0.005em): The two-line name only. Under 960px it becomes **Display Hero Mobile** at clamp(4.5rem, 25vw, 12rem). Each line rises out of its own overflow-clipped row on load.
- **Display Closing** (Anton 400, clamp(3.5rem, 13vw, 15rem), line-height 0.9): The contact headline, split into a left line in ink and a right-aligned line in periwinkle.
- **Display** (Anton 400, clamp(3.25rem, 9vw, 8rem), line-height 0.92, balanced wrap): Section titles; periwinkle on reading pages, ink on fields.
- **Menu** (Anton 400, clamp(2.75rem, 12vw, 4.5rem), line-height 1.1): Mobile menu links; the last (Résumé) in periwinkle.
- **Headline** (Anton 400, clamp(2.5rem, 5vw, 4.5rem), line-height 0.95): Project titles.
- **Band** (Anton 400, clamp(1.6rem, 3vw, 2.6rem), line-height 1): The scrolling stack band and the contact email (line-height 1.1).
- **Title Display** (Anton 400, 1.75rem, line-height 1): Toolbox column heads in periwinkle; the GB monogram at 1.6rem.
- **Title** (Archivo 800, clamp(1.35rem, 1.1rem + 0.8vw, 1.8rem), line-height 1.15, -0.015em): Role titles in the timeline.
- **Lead** (Archivo 600, clamp(1.3rem, 1.1rem + 0.8vw, 1.75rem), line-height 1.4, -0.01em): The first about paragraph.
- **Intro** (Archivo 500, clamp(1.1rem, 1rem + 0.5vw, 1.4rem), line-height 1.45, 34ch): The hero intro.
- **Aside Large** (Archivo 500, 1.2rem, 32ch): The contact direct paragraph.
- **Aside** (Archivo 400, 1.15rem, 34ch): The work section intro.
- **Body** (Archivo 400, clamp(1rem, 0.95rem + 0.25vw, 1.125rem), line-height 1.6, 48 to 62ch): All running text.
- **Label Large** (Archivo 700, 1.05rem): Large pills.
- **Label** (Archivo 700, 0.95rem, line-height 1, +0.01em): Pills and chips; also the footer at 0.95rem regular.
- **Label Form** (Archivo 700, 0.9rem): Form labels.
- **Label Small** (Archivo 600, 0.85rem): Tech tags, and hero chips under 960px.

### Named Rules

**The Two Voices Rule.** Anton speaks every display line in uppercase; Archivo speaks everything else in sentence case. Archivo never goes uppercase-tracked, and Anton never sets a paragraph.

## Layout

A single scrolling page of full-bleed sections. Horizontal padding is one fluid token (clamp(1.25rem, 4vw, 4rem)); vertical section padding is another (clamp(6rem, 12vw, 11rem)), with about trimming its bottom to 0.85 of that. Content inside reading sections, the work list, and the contact grid caps at 1400px and centers; fields themselves always run edge to edge.

Two-column compositions use asymmetric fractional grids: 5fr / 7fr for about (photo / text), 7fr / 5fr for projects with every second project flipped to 5fr / 7fr, 5fr / 6fr for contact (direct / form), and 2fr / 4fr / 5fr for timeline rows (when / role / what). The toolbox is three equal columns divided by hairlines. Projects stack with clamp(5rem, 9vw, 9rem) between them.

The hero is a full-height grid (min max(100svh, 640px), max 1100px on desktop): the name stage centered, the intro row pinned to the bottom with copy left and actions right. The portrait and chips are absolutely placed in the pocket of the name.

One breakpoint at 960px: navigation collapses to a 44px toggle and a full-screen night-deep menu set in Anton; every two-column grid collapses to one column; the portrait moves into flow beneath the name, pulled up under BALLMER with a negative margin; chips become a centered, unrotated wrapping row at 0.85rem.

## Elevation & Depth

Depth is prints pinned to a night wall: frames and cards cast long, soft, downward black shadows with a strong negative spread, and surfaces separate by stepping between navy tones. There are no hard offset shadows and no colored glows.

**Shadow Vocabulary:**
- **Portrait print** (`0 30px 60px -20px rgba(0,0,0,0.55), 0 0 0 6px #e8eef9`): The hero portrait; the second layer is its 6px ink print border.
- **Mockup print** (`0 40px 80px -40px rgba(0,0,0,0.7)`, hover `0 50px 90px -40px rgba(0,0,0,0.85)`): Project plates on the field.
- **Paper print** (`0 24px 50px -24px rgba(0,0,0,0.45)`): The about portrait.
- **Form card** (`0 30px 60px -30px rgba(0,0,0,0.4)`): The night-deep form on the lake field.
- **Sticker** (`0 14px 30px -12px rgba(0,0,0,0.5)`): Hero chips.
- **Pill lift** (`0 10px 24px -10px rgba(0,0,0,0.45)`): Accent pills on hover only.
- **Nav hairline** (`0 1px 0 #22355f`): The solid nav once the hero scrolls away, paired with a 12px backdrop blur over 88% night deep.

### Named Rules

**The Pinned Print Rule.** Anything that is a picture (portrait, mockup) is a near-square print with a long soft shadow and a slight rotation (portrait 4deg, -3deg on mobile; about photo 2deg; project plate -0.6deg on hover); interface elements stay unrotated except the hero chips.

## Shapes

Two shape families, deliberately opposed. Pictures and cards are near-square (2px radius): the hero portrait, the about portrait, project plates, and the form card. Everything pressable or tag-like is a full pill (999px): pills, chips, tags. The GB monogram is a 2.5px outlined box with a 6px radius. Inputs soften to 12px inside the square form card. The focus ring rounds at 4px.

Lines are thin and blue: 2px Rule Strong rules open the timeline and toolbox, 1px Rule hairlines separate rows, columns, and the band's edges, and pill, chip, and tag outlines are 1px to 2px. The hero field carries a 14px print-dot halftone (periwinkle at 8% opacity) masked to fade out by 75% height.

## Components

### Pills (buttons and action links)
The only button shape. Inline-flex, 0.6em icon gap, padding 0.7em 1.25em (large: 1em 1.6em at 1.05rem), Archivo 700 at 0.95rem, 2px transparent border, full pill radius.
- **Accent** (every primary action, including the form submit): periwinkle with on-accent text. Hover goes periwinkle pale, lifts 2px with the pill-lift shadow, and nudges its arrow icon 2px up and right. Disabled (form submit) at 60% opacity with a progress cursor.
- **Ghost** (secondary on the hero): 2px current-color outline, white text; hover fills ink with night-deep text.
- Focus: 3px periwinkle outline, 3px offset, 4px radius, global for every focusable element.

### Text links
Archivo 700 with a 2px underline at 0.3em offset, the underline at 35% of current color, going solid on hover. Brand icons (GitHub, LinkedIn) sit inline at 1.1em.

### Chips (signature)
Stickers stuck to the hero: midnight-raised pill with a 1px Rule Strong border, ink text, Archivo 700 at 0.95rem, padding 0.6rem 1rem, sticker shadow, rotated 3 to 5 degrees. A periwinkle stroke icon leads. The availability chip is periwinkle with on-accent text and a small status-green dot. They pop in after the name and portrait on load.

### Tags
Tech stack on the work field: transparent pill, 1.5px Rule Strong outline, ink Archivo 600 at 0.85rem, padding 0.35rem 0.8rem.

### Project showcase (signature)
A 7/5 grid of a mockup plate and an info column, flipping sides on every second project. The plate is a 16:11 frame padded clamp(1.5rem, 4vw, 3.5rem), with a fill that rotates per project: midnight raised, plate navy, night deep, plate blue. Hover lifts the frame 6px, rotates it -0.6deg, deepens its shadow, and scales the mockup to 1.04. The info column stacks the Anton headline, Ink Mist description, tags, and an accent Visit pill.

### Stack band
An edge-to-edge night-deep strip, hairlined top and bottom in Rule, of Anton uppercase tech names in ink separated by periwinkle dots, scrolling as a 38s linear marquee; the duplicate track is hidden from assistive tech and the animation stops under reduced motion.

### Timeline and toolbox
A 2px Rule Strong top rule, then rows of when (periwinkle, bold, tabular figures) / role (Archivo 800 title, Ink Soft org) / what (Ink Soft), divided by Rule hairlines. The toolbox follows as three columns with Anton periwinkle heads and hairline dividers.

### Navigation
Fixed, transparent with white text over the hero; once the hero leaves, it turns 88% night deep with blur, ink text, and a Rule hairline, and tightens its padding. Links are Archivo 600 with a 2px underline that wipes in from the left on hover and for the current section. The GB monogram sits left; an accent Résumé pill sits right. Under 960px: a two-bar toggle that crosses into an X, opening a full-screen night-deep menu of Anton links with the last (Résumé) in periwinkle.

### Contact email
The address set in Anton at the band size, with a 3px periwinkle underline drawn as a background; hover turns text and underline periwinkle pale.

### Form
A night-deep, square card with a 1px Rule border on the lake field. Labels are Archivo 700 at 0.9rem above fields. Inputs sit on midnight with a 2px Rule border and 12px radius; hover strengthens the border to Rule Strong, focus switches to a periwinkle border on midnight raised, and user-invalid shows an Error border. Status text is Archivo 600 below the submit, Error-colored on failure.

### Placeholders (content convention)
Content still owed by Grant ships as visible, bracketed text (for example [City, State], [Previous role]) with a 1.5px dashed underline at 0.25em offset in the current color. Longer owed paragraphs use a placeholder block: 1.5px dashed Rule border, 10px radius, Ink Soft text. Placeholder links carry a data attribute that cancels navigation. These are intentional and temporary; they are replaced with real facts, never with invented ones.

## Do's and Don'ts

### Do:
- **Do** run showcase and impact sections as full-bleed navy fields (night deep #060c1d, field navy #0d1f4d, lake #10275a) and reading sections on midnight (#0b1530).
- **Do** set every display line in Anton uppercase at weight 400 with tight leading (0.84 to 0.95).
- **Do** make every primary action a periwinkle (#9fc0ff) pill (999px) with on-accent (#06102a) text.
- **Do** frame pictures as near-square prints (2px radius) with a long soft black shadow and a slight rotation.
- **Do** separate reading content with 2px Rule Strong (#3b5590) rules and 1px Rule (#22355f) hairlines.
- **Do** mark missing facts as [bracketed] text with a dashed underline, or a dashed placeholder block.
- **Do** keep motion on the shared ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)) and stop it under reduced motion.

### Don't:
- **Don't** use neon hues, colored glows, or glowing box-shadows; the world is ink on a night sky, not emitted light.
- **Don't** introduce a second accent hue; periwinkle is the only light, and status green stays inside the availability dot.
- **Don't** fall back to a timid minimal grid with small type; the display scale is the point.
- **Don't** set paragraphs in Anton or set Archivo in tracked uppercase labels.
- **Don't** round photo or mockup frames beyond 2px, or square off pills, chips, and tags.
- **Don't** use hard offset (zero-blur) shadows.
- **Don't** invent employers, titles, dates, or metrics to fill a placeholder.
