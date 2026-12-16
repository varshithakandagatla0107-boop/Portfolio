import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const PLACEHOLDER_RE = /\[PLACEHOLDER:\s*[^\]]+\]/g;

/**
 * Recursively inspects exported data structures for placeholder strings.
 */
function collectObjectPlaceholders(value, keyPath, fileRel, results) {
  if (typeof value === 'string') {
    const matches = value.match(PLACEHOLDER_RE);
    if (matches) {
      for (const match of matches) {
        results.push({ file: fileRel, key: keyPath, value: match });
      }
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, idx) =>
      collectObjectPlaceholders(item, `${keyPath}[${idx}]`, fileRel, results),
    );
    return;
  }

  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      const nextPath = keyPath ? `${keyPath}.${k}` : k;
      collectObjectPlaceholders(v, nextPath, fileRel, results);
    }
  }
}

async function scanDataModules(results) {
  const dataDir = path.join(ROOT, 'src', 'data');
  const entries = fs.readdirSync(dataDir).filter((f) => f.endsWith('.js'));

  for (const entry of entries) {
    const absPath = path.join(dataDir, entry);
    const relPath = path.relative(ROOT, absPath).replace(/\\/g, '/');

    // Only import modules that don't depend on non-Node assets; links.js & education.js & others are pure JS
    const mod = await import(pathToFileURL(absPath).href);
    for (const [exportName, exportVal] of Object.entries(mod)) {
      collectObjectPlaceholders(exportVal, exportName, relPath, results);
    }
  }
}

function scanTextFiles(files, results) {
  for (const relPath of files) {
    const absPath = path.join(ROOT, relPath);
    if (!fs.existsSync(absPath)) continue;

    const lines = fs.readFileSync(absPath, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      const matches = line.match(PLACEHOLDER_RE);
      if (matches) {
        for (const match of matches) {
          results.push({
            file: relPath,
            key: `line ${idx + 1}`,
            value: match,
          });
        }
      }
    });
  }
}

async function main() {
  const results = [];

  await scanDataModules(results);
  scanTextFiles(
    ['index.html', 'public/robots.txt', 'public/sitemap.xml'],
    results,
  );

  // Deduplicate identical (file, key, value) entries
  const seen = new Set();
  const unique = results.filter((item) => {
    const id = `${item.file}::${item.key}::${item.value}`;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });

  if (unique.length === 0) {
    console.log('No unfilled placeholders found.');
    return;
  }

  console.log(`Found ${unique.length} unfilled placeholder(s):\n`);
  for (const item of unique) {
    console.log(`- [${item.file}] (${item.key}) -> ${item.value}`);
  }
}

main().catch((err) => {
  console.error('Failed to check placeholders:', err);
  process.exitCode = 1;
});
