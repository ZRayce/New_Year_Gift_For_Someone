# Custom Background Music

By default, **A Letter Across the Stars** includes an original, royalty-free soft felt-piano & celestial ambient fantasy soundscape generated directly via the Web Audio API (`src/audio/softPianoSynth.ts`). That means:

- It loads instantaneously with zero broken links.
- It never autoplays with sound — Princess can toggle it anytime.
- It loops organically without awkward cuts.

## Replacing With Your Own Music Track

If you'd like to use your own royalty-free or licensed piano track (`.mp3`, `.wav`, `.ogg`, or `.m4a`):

1. Copy the audio file into this folder (`src/assets/audio/`), for example:
   `src/assets/audio/celestial-piano.mp3`
2. Rebuild or refresh the dev server (`npm run dev` / `npm run build`).

The app automatically detects the first audio file placed in this folder via Vite's `import.meta.glob` and smoothly plays it instead of the built-in synthesizer. If the file is ever removed or fails to load, it gracefully falls back to the built-in soft piano soundscape with no console errors.
