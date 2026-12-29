@spotify/basic-pitch 1.0.1 and TensorFlow.js 3.21.0 (core, converter, webgl and cpu backends), both Apache-2.0,
bundled with esbuild into `basic-pitch.mjs`. `@tonejs/midi` is stubbed out because MIDI export is not used.

## Rebuild

`npm i @spotify/basic-pitch@1.0.1 --ignore-scripts`, create these files, then run esbuild:

`entry.mjs`
```js
export { BasicPitch, outputToNotesPoly, noteFramesToTime } from '@spotify/basic-pitch'
```

`tf.mjs`
```js
import '@tensorflow/tfjs-backend-cpu'
import '@tensorflow/tfjs-backend-webgl'
import '@tensorflow/tfjs-core/dist/public/chained_ops/register_all_chained_ops'
export * from '@tensorflow/tfjs-core'
export { loadGraphModel } from '@tensorflow/tfjs-converter'
```

`midi.mjs`
```js
export class Midi {}; export default { Midi }
```

```bash
esbuild entry.mjs --bundle --format=esm --minify --platform=browser --main-fields=module,main --alias:@tensorflow/tfjs=./tf.mjs --alias:@tonejs/midi=./midi.mjs --legal-comments=none --define:global=globalThis --outfile=basic-pitch.mjs
```
