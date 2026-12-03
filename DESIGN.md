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

<!-- impeccable:design-map -->
Name: FreeDF
Colors: primary: primary #6542ce; neutral: paper #faf9fc; primary: primary-dark #5030ae; neutral: surface #fff; neutral: ink #242229; neutral: secondary #625f6b; neutral: line #e4e1e9 (+2 more in the sidecar)
Fonts: Instrument Serif (display, headline); Arial (title, body, label)
Spacing: compact 8px, small 12px, medium 16px, control 20px, content 24px, group 32px, wide 48px, section 88px
Radius: tag 4px, page 6px, button 8px, diagram 12px, workspace 16px
North Star: "The Personal Document Desk"
Rules:
- The State and Emphasis Rule. Use violet to identify actions, selection, and editorial emphasis; preserve neutral space around it.
- The Reading Roles Rule. Use the serif for major headings and sample-document editorial content; use the sans-serif for controls, descriptions, navigation, and status.
Elevation:
- Workspace shadow: 0 12px 48px #25203312
- Sheet shadow: 0 2px 5px #2620330c
Don't:
- Don't replace the solid accent with gradients or glow effects.
- Don't turn every explanatory item into a raised card.
- Don't use document preview imagery as evidence that unreleased PDF processing is available.
Do:
- Do keep serif statements spacious and interface labels compact.
- Do pair color selection with a checkmark and accessible pressed state.
- Do use light dividers for explanatory content and reserve shadows for the workspace and sheets.
- Do preserve locally hosted typography, visible keyboard focus, and reduced-motion behavior.
Map: .impeccable/surfaces/landing.md
Map: src/index.css
Full: .impeccable/design-full.md (read a section when you need its detail)
