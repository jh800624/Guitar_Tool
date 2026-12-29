# Guitar Tool

Teaching-focused guitar fretboard, chord snapshot, TAB, playback, and PDF tool.

## Development

```sh
npm install
npm run dev
```

Build a distributable static site with `npm run build`. The output is in `dist/`.

## Architecture

- `index.html`: site shell and fretboard page.
- `src/music/theory.js`, `src/core/`: chord analysis, snapshot storage and Web Audio for the fretboard page.
- `public/tab-editor/`: the TAB editor, a self-contained page loaded in an iframe. Built on [alphaTab](https://alphatab.net) (MPL-2.0, vendored with its licences). No build step.
- `test/`: regression tests (`npm test`).

Browser data: chord snapshots stay in `guitar-tool-snapshots-v1`. TAB songs live in the `tab-editor` IndexedDB. Songs from the previous editor (`guitar-tool-tab-v1`) are converted once by `public/tab-editor/legacy.mjs`; the old data is left untouched.
