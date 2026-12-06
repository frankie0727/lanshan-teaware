import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'public', 'images');
const destDir = path.join(root, 'src', 'assets', 'images');

if (!fs.existsSync(srcDir)) {
  process.exit(0);
}

fs.mkdirSync(destDir, { recursive: true });

for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  if (!/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) continue;
  const from = path.join(srcDir, entry.name);
  const to = path.join(destDir, entry.name);
  const statFrom = fs.statSync(from);
  const needsCopy = !fs.existsSync(to) || fs.statSync(to).mtimeMs < statFrom.mtimeMs || fs.statSync(to).size !== statFrom.size;
  if (needsCopy) {
    fs.copyFileSync(from, to);
  }
}
