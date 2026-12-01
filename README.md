# FreeDF

A browser-first PDF toolkit, starting with its landing page.

## Current status

The landing page includes an interactive sample-page preview, descriptions of six planned tools, a privacy explanation, project context, and FAQs. Rotate, select, reorder, and reset work on sample pages only. Actual PDF import, processing, and export are not implemented yet. Planned tools are explicitly marked as in development.

## Local development

```sh
npm ci
npm run dev
```

## Build and self-host

```sh
npm run build
npm run preview
```

Serve the contents of `dist/` from any static web host. No application server, account service, database, or environment variables are required. This setup assumes deployment at the domain root; configure Vite's `base` if hosting under a subdirectory.

## Privacy boundary

The landing page has no file picker, upload endpoint, analytics, or external runtime assets. The font is hosted locally. Production requests load the page's own static assets; the development server additionally uses Vite's live-reload connection. The sample-page interaction operates solely in React state.

This is not yet evidence for the future PDF tools. When those are added, verify each tool in the browser Network panel and test actual documents against a no-upload requirement. Large-file limits need real performance tests; no unlimited-size claim is made.

## Design decisions

- Preserve the supplied reference's large serif type, split hero, pale surface, and violet accent.
- Replace the reference's unrelated terminal content with a working PDF sample preview.
- Use solid text and restrained surfaces, keeping detail inside the document preview.
- Use native disclosures for upcoming tools and FAQs, keyboard-focus styling, and reduced-motion support.
- Host Instrument Serif locally under the SIL Open Font License (see `public/fonts/OFL.txt`).

See `PRODUCT.md`, `DESIGN.md`, and `.impeccable/surfaces/landing.md` for durable product and visual context.

## Next implementation milestones

Build real client-side PDF workflows, test file-size and memory limits, choose a project license, publish the repository, and replace upcoming-tool disclosures with real tool routes. Add the verified source URL once available.

## Design workflow attribution

Design guidance included Unslop by Damir Sokolovsky (https://x.com/heydamir), licensed CC BY 4.0, and Impeccable. This acknowledges the workflow; it does not assign a license to the FreeDF application.


## Merge PDF tool

Open /#merge to combine PDFs locally. Select or drop two or more PDFs, change file order, merge, and download. Processing runs in a dedicated worker; Cancel terminates it. Password-protected or damaged PDFs are rejected. Bookmarks, interactive forms, and digital signatures are not preserved. Other tools remain planned.

Run npm test for merge checks and npm run format to format source files.

