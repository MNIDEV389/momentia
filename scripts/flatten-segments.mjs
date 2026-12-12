// Runs after `next build`. Next 16's static export writes route-prefetch data as
// out/<route>/__next.<segment>/__PAGE__.txt, but the browser requests the flat name
// out/<route>/__next.<segment>.__PAGE__.txt. Static hosts don't map one to the other,
// so every link prefetch 404s. This writes the flat copies next to the folders.
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve('out');
let copied = 0;

function filesUnder(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === '_next') continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith('__next.')) {
      for (const f of filesUnder(p)) {
        const flat = [e.name, ...path.relative(p, f).split(path.sep)].join('.');
        fs.copyFileSync(f, path.join(dir, flat));
        copied++;
      }
    } else {
      walk(p);
    }
  }
}

if (fs.existsSync(out)) walk(out);
console.log(`flatten-segments: ${copied} prefetch files`);
