const SNAPSHOT_KEY = 'guitar-tool-snapshots-v1';

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; }
}
function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

export const storage = Object.freeze({
  loadSnapshots: () => read(SNAPSHOT_KEY, []), saveSnapshots: (snapshots) => write(SNAPSHOT_KEY, snapshots),
});
