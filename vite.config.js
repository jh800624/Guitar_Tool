import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';

const version = Date.now().toString(36);

// GitHub Pages lets browsers cache files for 10 minutes. The TAB editor in public/ is
// copied without hashed names, so stamp its references to avoid mixing old and new files.
const stampTabEditor = {
  name: 'stamp-tab-editor',
  apply: 'build',
  closeBundle() {
    for (const file of readdirSync('dist/tab-editor').filter(name => /\.(html|mjs)$/.test(name))) {
      const path = `dist/tab-editor/${file}`;
      writeFileSync(path, readFileSync(path, 'utf8').replace(/((?:href|src)="|'\.\/)(style\.css|[\w-]+\.mjs)(["'])/g, `$1$2?v=${version}$3`));
    }
  },
};

// GitHub Pages hosts this repository below /Guitar_Tool/, not at the domain root.
export default defineConfig({ base: '/Guitar_Tool/', define: { __BUILD_VERSION__: JSON.stringify(version) }, plugins: [stampTabEditor] });
