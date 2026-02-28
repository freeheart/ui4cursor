#!/usr/bin/env node
/**
 * 打包 ui4cursor 插件（生成可分发 zip）
 * @license MIT. Copyright by Jinzhu.Zhang 张金柱（网名：freeheart1977）星光
 */

import { createWriteStream } from 'fs';
import { readdir, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'dist');
const outFile = join(outDir, 'ui4cursor-plugin.zip');

const exclude = new Set(['node_modules', '.git', 'dist', '.cursor']);

async function packSimple() {
  await mkdir(outDir, { recursive: true });

  const files = [];
  async function walk(dir, prefix) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      const rel = prefix ? `${prefix}/${e.name}` : e.name;
      if (exclude.has(e.name) || e.name === 'node_modules') continue;
      const full = join(dir, e.name);
      if (e.isDirectory()) {
        await walk(full, rel);
      } else {
        files.push({ full, rel });
      }
    }
  }
  await walk(root, '');

  const archiver = (await import('archiver')).default;
  const output = createWriteStream(outFile);
  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.pipe(output);

  for (const { full, rel } of files) {
    archive.file(full, { name: `ui4cursor-0.1.0/${rel}` });
  }
  await archive.finalize();
  await new Promise((r) => output.on('close', r));
  console.log('Packaged:', outFile);
}

packSimple().catch((e) => {
  console.error(e);
  process.exit(1);
});
