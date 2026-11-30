# Figma ↔ code templates

Parserless Code Connect templates (`*.figma.ts`) for the components in the Figma file
[Website 2.0](https://www.figma.com/design/AANwXVvkx8QTnr0MPo6pvw/Website-2.0).
Each one turns a Figma component (and its properties) into the HTML this site uses.

| Figma component | Template | Code |
|---|---|---|
| Link | `Link.figma.ts` | `.link` (+ `--primary` / `--secondary` / `--tertiary`) |
| Typography | `Typography.figma.ts` | `.display`, `.lead`, `.title`, `p`, `.eyebrow`, `.meta` |
| Metric | `Metric.figma.ts` | `.metric` |
| `<nav>` Main Nav | `MainNav.figma.ts` | `.site-header` |
| `<section>` Case Study Hero | `CaseStudyHero.figma.ts` | `.cs` + `.cs-cover` |
| `<section>` Case Study Thumbnails | `CaseStudyThumbnail.figma.ts` | `.work-row` |
| `<Section>` Case Study Spaces | `CaseStudySpace.figma.ts` | `.cs-section` |
| `<section>` Image Carousell | `ImageCarousel.figma.ts` | `.gallery--scroll` |
| `<section>` Footer | `Footer.figma.ts` | `.site-footer` |
| `<section>` Next Project | `NextProject.figma.ts` | `.more-projects` |

The "Desktop -> Mobile" variant never changes the markup; CSS breakpoints handle it.

## Status

Publishing these to Figma (so they show in Dev Mode) needs an **Organization or Enterprise**
plan; the file is not on one, so the upload was refused. Until then, each Figma component's
description points to its template and classes. If the plan changes, publish with the
Figma MCP `add_code_connect_map` tool (label "Web Components", template = file contents)
or with `npx figma connect publish`.
