// Application boundary for the fretboard page in index.html.
// The TAB editor is a self-contained page in public/tab-editor/.
import * as theory from './music/theory.js';
import { storage } from './core/storage.js';
import * as audio from './core/audio.js';

window.GuitarTool = Object.freeze({ theory, storage, audio });
