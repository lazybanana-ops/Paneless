---
name: FreeDF
description: A calm editorial interface for browser-local PDF tools.
colors:
  primary: "#6542ce"
  primary-dark: "#5030ae"
  paper: "#faf9fc"
  surface: "#fff"
  ink: "#242229"
  secondary: "#625f6b"
  line: "#e4e1e9"
  privacy-surface: "#efebf5"
  page-selected: "#f0eafb"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(68px,6.6vw,96px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(40px,4vw,56px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "18px"
    fontWeight: 500
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "16px"
    lineHeight: 1.65
  label:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "12px"
rounded:
  tag: "4px"
  page: "6px"
  button: "8px"
  diagram: "12px"
  workspace: "16px"
spacing:
  compact: "8px"
  small: "12px"
  medium: "16px"
  control: "20px"
  content: "24px"
  group: "32px"
  wide: "48px"
  section: "88px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "16px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  workspace:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.workspace}"
  page-selected:
    backgroundColor: "{colors.page-selected}"
    rounded: "{rounded.page}"
---

# Design System: FreeDF

## Overview

**Creative North Star: "The Personal Document Desk"**

FreeDF combines the spaciousness of an editorial page with the precision of a small document workspace. Its character is calm, precise, and approachable. Large, light serif headings introduce the product; compact sans-serif controls make interactions legible and familiar.

Pale paper surfaces and a solid violet accent connect the reading experience to the document preview. Depth belongs to the workspace and its sheets, while explanatory content stays open and lightly divided. This document records the implemented visual system; landing-page composition and persuasion strategy live in `.impeccable/surfaces/landing.md`.

**Key Characteristics:**

- Editorial serif headings with practical sans-serif controls.
- Pale neutral backgrounds and a single violet accent family.
- Generous space around content, compact spacing within tools.
- Selectable numbered sheets as the signature interaction.

## Colors

The palette pairs cool paper neutrals with a clear violet accent. Frontmatter values are normative; `src/index.css` contains the corresponding application custom properties.

### Primary

- **Workspace Violet** (`primary`): primary calls to action, the emphasized headline line, tool icons, selection borders, and keyboard focus.
- **Deep Violet** (`primary-dark`): button hover and secondary interactive emphasis.

### Neutral

- **Cool Paper** (`paper`): the page canvas.
- **Sheet White** (`surface`): workspace and document sheets.
- **Document Ink** (`ink`): main text and the compact header action.
- **Quiet Ink** (`secondary`): explanatory text, metadata, and captions.
- **Paper Edge** (`line`): navigation, accordion, and workspace dividers.
- **Lavender Paper** (`privacy-surface`): the explanatory privacy band.
- **Selected Paper** (`page-selected`): selected thumbnail backing, paired with a violet border and checkmark.

**The State and Emphasis Rule.** Use violet to identify actions, selection, and editorial emphasis; preserve neutral space around it.

## Typography

**Display Font:** Instrument Serif, locally hosted with Georgia and serif fallbacks. Only its regular face is used.

**Body Font:** Arial, Helvetica, sans-serif.

The pairing gives large statements a light editorial character while keeping navigation, sample-document metadata, and controls utilitarian. The display and headline roles use the frontmatter scale. Tool titles use the title role; general explanatory copy uses the body role. The desktop hero introduction is slightly larger (18px), while supporting descriptions use 14px and metadata uses 11–13px.

**The Reading Roles Rule.** Use the serif for major headings and sample-document editorial content; use the sans-serif for controls, descriptions, navigation, and status.

## Layout

The main container is capped at 1248px with 48px desktop side margins. Margins reduce to 32px at 1100px and 20px at 600px. Broad sections use the section spacing token; internal groups commonly use the smaller spacing tokens.

The landing hero uses a slightly asymmetric two-column grid (`1.05fr 1fr`) with a 64px gap. Desktop top and bottom padding are 112px and 88px. At widths above 1500px these become 128px and 104px. At 1100px and 800px the content becomes progressively more compact; at 600px it stacks copy above the preview.

Tool descriptions form two divided columns, becoming one at 600px. Privacy content stacks at 800px; FAQ content also becomes one column there. Other editorial sections and the privacy proof row stack at 600px. Section vertical padding steps from 88px to 64px to 56px. The preview retains three page columns on mobile, and its controls wrap when needed.

The mobile hero display uses `clamp(64px,16vw,80px)`. Intermediate display sizes are 76px at 1100px and 64px at 800px. Mobile section headlines use 44px, with the FAQ headline at 42px.

## Elevation & Depth

Depth is restrained and structural: one soft shadow lifts the sample workspace, and a much smaller shadow distinguishes each sheet from its thumbnail backing. Sections rely on pale tonal bands and thin rules rather than individual floating cards.

- **Workspace shadow:** `0 12px 48px #25203312`.
- **Sheet shadow:** `0 2px 5px #2620330c`.

## Shapes

Controls have gently rounded corners; the larger workspace has the broadest radius. Small tags, page tiles, buttons, the local-processing diagram, and workspace use the named radius tokens. Document sheets remain rectangular. Borders are thin and muted except for selected page edges. The privacy diagram uses a dashed border to indicate the local processing boundary.

## Components

### Buttons and links

Primary actions use violet and white, with a minimum height of 52px. The dark header action is more compact, with a minimum height of 44px. Hover darkens the fill and active state translates the button down by 1px. Background and transform transitions run for 160ms with `cubic-bezier(.22,1,.36,1)`.

Text links have a persistent underline with a 6px offset; navigation links are unadorned until their color changes on hover. All links, buttons, and disclosure summaries receive a 2px violet keyboard outline offset by 5px.

### Navigation

The desktop header is 96px tall, with a compact file mark, wordmark, centered navigation, and dark action. Its action disappears at 800px. At 600px the header is 76px tall, and a 44px menu control reveals a vertically stacked navigation panel. Keep its expanded state and accessible label synchronized.

### Sample workspace

The white rounded workspace contains a subdued window strip, sample title and tag, three thumbnail buttons, a compact action row, a live status message, and a privacy footer. The tag identifies the example as a sample. Preserve that distinction whenever the interface illustrates unreleased features.

### Selectable numbered pages

The signature component pairs each miniature document with a persistent page number. Selection uses a tinted background, violet border, and checkmark; `aria-pressed` exposes the same state. Rotate changes the chosen sheet in 90-degree steps, with a 300ms transform transition. Move swaps the selected page with the next position and wraps to the beginning. The status line reports the result. Reset restores the original order, rotation, and selection.

### Tool and FAQ disclosures

Native disclosures use thin horizontal rules and a small plus/minus indicator. Tool rows add a violet icon, title, short explanation, and release-status text when expanded. FAQ rows prioritize the question. Preserve keyboard interaction and native open/closed semantics.

### Motion and accessibility

Motion explains control state and document rotation. Reduced-motion preferences disable transitions and animations and switch smooth scrolling to immediate scrolling. Keep the skip link, clear keyboard outlines, disclosure semantics, menu state, and status announcements intact.

## Do's and Don'ts

### Do:

- **Do** keep serif statements spacious and interface labels compact.
- **Do** pair color selection with a checkmark and accessible pressed state.
- **Do** use light dividers for explanatory content and reserve shadows for the workspace and sheets.
- **Do** preserve locally hosted typography, visible keyboard focus, and reduced-motion behavior.

### Don't:

- **Don't** replace the solid accent with gradients or glow effects.
- **Don't** turn every explanatory item into a raised card.
- **Don't** use document preview imagery as evidence that unreleased PDF processing is available.
