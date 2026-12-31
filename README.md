# A Letter Across the Stars

An interactive New Year 2027 digital keepsake built with React, TypeScript, Vite, and Framer Motion, made as a heartfelt, strictly platonic friendship gift from **Rayce** to **Princess**.

Set inside an enchanted celestial library, the experience unfolds across six chapters:

1. **The Celestial Library:** An atmospheric moonlit library opening with drifting books, parallax depth, twinkling stars, and gentle dust motes (without revealing the sender).
2. **The Discovery:** An interactive leather folio and wax-sealed envelope resting on a candlelit oak table. Tapping the seal splits the wax, bursts starlight particles, flips open the flap, and unfolds the parchment.
3. **A Letter for Princess:** The full personalized keepsake letter set on textured parchment with refined typography and comfortable reading width.
4. **Five Constellations of Wishes:** An interactive star chart where each of the five constellations (`THE DREAMER`, `THE LIGHT`, `THE JOURNEY`, `THE MIRROR`, `THE DESTINY`) illuminates and reveals its wish with a soft pentatonic chime.
5. **A Rather Unexpected Beginning:** A lighthearted storybook sequence tracing how a casual `"Hey, wanna play?"` became a meaningful friendship.
6. **The Final Page:** A warmer dawn-lit return to the sanctuary where opening the final seal reveals the handwritten signature (`Rayce`) animated like fountain-pen ink.

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

## Editing the Letter, Names & Wishes

All personal copy is separated cleanly inside `src/content/`:

- **Recipient, sender, and scene text:** `src/content/recipient.ts`
  - Change `recipientName`, `senderName`, `dateLabel`, or any heading/copy across the six scenes.
  - `senderName` is intentionally only displayed inside Scene 6 (`FinalReveal`) so the final reveal remains a surprise.
- **Full personalized letter:** `src/content/letter.ts`
  - Edit `salutation`, `openingGreeting`, `paragraphs`, `closingHeading`, `signOff`, `anonymousSignature`, and `closingHeart`.
- **Five constellation wishes:** `src/content/wishes.ts`
  - Edit each constellation's `title`, `subtitle`, `message`, star positions, and connecting lines.

## Music & Interactive SFX

By default, the **Soft Piano** toggle plays an original 16-bar felt upright piano lullaby (`src/audio/softPianoSynth.ts`) synthesized with Web Audio API (multi-partial piano strings, unison detune, soft hammer thump, warm library reverb, and gentle compression for phone speakers). Music **never autoplays with sound** and is always user-controlled.

Subtle interactive chimes, paper rustles, wax crack, starlight constellation notes, and a soft quill/harp reveal (`src/audio/celestialSfx.ts`) play softly on user taps and can be toggled independently with the compact **Chimes** icon button next to Soft Piano.

To replace the piano music with your own royalty-free or licensed audio track:

1. Drop an `.mp3`, `.wav`, `.ogg`, or `.m4a` file into `src/assets/audio/` (for example `src/assets/audio/soft-piano.mp3`).
2. Run `npm run dev` or `npm run build`.

The app automatically detects the file via `import.meta.glob` and fades it in and out smoothly on loop. If the file is missing or cannot play, it gracefully falls back to the built-in felt piano soundscape.

## Free Deployment Options

Because this is a pure static site (`dist/`), it has no backend, no API keys, no authentication, and no tracking.

- **Netlify:** Push this folder to GitHub, connect it on Netlify, set build command `npm run build` and publish directory `dist`. (Or drag and drop the generated `dist/` folder directly in Netlify Drop.)
- **Vercel:** Import the repository on Vercel (Vite is auto-detected; build `npm run build`, output `dist`).
- **Cloudflare Pages:** Connect the repo, preset **Vite**, build command `npm run build`, output directory `dist`.
- **GitHub Pages:** `vite.config.ts` already sets `base: './'`, so deploying `dist/` to GitHub Pages works cleanly out of the box.

## Responsive & Accessibility Support

- Tailored layouts for desktop (`1440×900`+), tablet (`768×1024` / `1024×768`), mobile portrait (`390×844`), and **mobile landscape** (`844×390`, `667×375`, `740×360`), including safe-area notch insets (`viewport-fit=cover`).
- Respects `prefers-reduced-motion` via Framer Motion `<MotionConfig reducedMotion="user">` and CSS safeguards.
- Keyboard navigable (Enter/Space on interactive seals, buttons, and constellations; `ArrowLeft` / `ArrowRight` between unlocked chapters).
- High-contrast typography on dark and parchment surfaces.
