# AI-assisted development workflow

Use this project as the source of truth. Do not ask an AI website builder to recreate the entire site from screenshots and silently discard the existing TypeScript logic. Ask it to improve the project incrementally and preserve its working editor and export flow.

## Recommended process

1. Generate the first preview locally with `npm install` and `npm run dev`.
2. Personalize all content and upload the intended photos/audio in `/edit`.
3. Check the site at desktop width and mobile width. Test every interaction.
4. Use the prompts below for focused improvements, one area at a time.
5. Run `npm run typecheck` and `npm run build` after each implementation pass.
6. Export the deployment ZIP, place the files in `public/`, build again, and deploy to Vercel.

## Master prompt for an AI coding tool

```text
You are a senior frontend engineer and interaction designer. Work inside the existing Birthday Surprise Studio project. It is a React + TypeScript + Vite application with Framer Motion, CSS, an Edit Studio at /edit, IndexedDB media storage and a JSZip static deployment export.

First inspect the complete project. Do not rewrite it blindly. Preserve the current TypeScript data model, GiftContext, IndexedDB upload flow, exportPackage utility, route structure and Vercel configuration unless you identify a specific defect and explain it.

Goal: create a premium, age-appropriate, celebratory birthday microsite. It should feel art-directed rather than like a generic template. Use strong typography, editorial spacing, layered paper textures, subtle depth, deliberate motion, a coherent palette and highly polished mobile layouts. Keep the recipient's real uploaded photos as the visual focus. Do not generate fake people or substitute stock portraits.

Required quality:
- Every visible control must work.
- Keep all page content data-driven and editable through /edit.
- Do not break the media export workflow.
- Keep the supplied local MP3 soundtrack at `public/audio/` on muted autoplay when the experience loads. On the visitor’s first page interaction, request unmute; always keep visible Sound and Play/Pause controls. Do not add a YouTube iframe or external video player. Never try to bypass browser autoplay restrictions.
- Support keyboard focus, semantic buttons/links, image alt text and prefers-reduced-motion.
- Avoid excessive particle effects, scroll hijacking, flashing and long blocking intros.
- Use responsive layouts for 320px mobile screens through large desktop.
- Keep bundle size reasonable and avoid adding a dependency when CSS/React already solves the problem.

Before changing code, report the current architecture and the exact files you plan to touch. Then implement one coherent improvement pass, run TypeScript checks and a production build, and report any remaining limitations.
```

## Prompt: improve visual design only

```text
Inspect the existing Birthday Surprise Studio and improve only the visual design. Do not change the GiftConfig schema, editor features, media storage, export logic or routing. Refine typography hierarchy, backgrounds, card composition, spacing, shadows, responsive breakpoints, navigation and footer. Keep the result editorial, celebratory, non-romantic, premium and readable. Ensure the four theme variants remain visually distinct and accessible. Implement changes in the existing CSS and components, then run npm run typecheck and npm run build.
```

## Prompt: add a new section safely

```text
Add a new [SECTION NAME] section to the public birthday experience. First inspect GiftConfig and the current component pattern. Store all recipient-specific text and media references in GiftConfig so the section can be edited from /edit. Keep the section responsive, accessible, motion-aware and consistent with the selected theme. Do not hardcode recipient-specific content inside JSX. Do not break static export: any uploaded media must be included by exportPackage.ts and referenced by public paths in gift-config.json. Add tests or manual verification notes, then run typecheck and production build.
```

## Prompt: pre-deployment QA

```text
Act as a release engineer. Audit this Birthday Surprise Studio before Vercel deployment. Test or inspect: / and /edit route loading, refresh on /edit, recipient and text editing, theme switching, multi-photo upload, photo deletion, captions, audio upload/replace/remove, play/pause/mute, letter open/close, age reveal, cake candle interaction, mobile navigation, lightbox close, keyboard focus, reduced-motion behaviour and deployment ZIP contents. Check all asset paths and inspect the generated dist output. Fix only reproducible defects. Run npm run typecheck and npm run build. Return a pass/fail table and list any manual tests that still require a real browser.
```

## Quality checks before publishing

- The correct recipient name and pronouns appear everywhere.
- All text is personal and not placeholder content.
- Every photo is the intended photo, cropped correctly and permission-cleared.
- The soundtrack may start muted automatically; audible playback begins only after a visitor gesture enables sound.
- The site looks correct at 320px, 390px, 768px and desktop widths.
- `/edit` is not linked prominently on the recipient-facing page unless you intend recipients to see it. Remove the nav edit link before a public surprise if needed.
- The exported `gift-config.json` and `media/` files are copied into `public/` before the final build.
- The public Vercel deployment is tested in a private/incognito window and on a second device.
