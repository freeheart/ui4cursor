#!/usr/bin/env node
/**
 * ui4cursor 风格分析器 - CLI 模式
 * 用法: npx ui4cursor-analyzer <url> -o <目录>
 * @license MIT. Copyright by Jinzhu.Zhang 张金柱（网名：freeheart1977）星光
 */

import { fileURLToPath } from 'url';
import path from 'path';
import { analyzePage } from './analyze.js';
import fs from 'fs/promises';

const args = process.argv.slice(2);
const outIndex = args.indexOf('-o') >= 0 ? args.indexOf('-o') : args.indexOf('--output');
const outPath = outIndex >= 0 ? args[outIndex + 1] : null;
const url = args.find((a) => !a.startsWith('-') && a !== outPath && (a.startsWith('http') || a.includes('.')));

if (!url) {
  console.log('启动 Web UI...');
  const { spawn } = await import('child_process');
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const serverPath = path.join(__dirname, 'server.js');
  spawn(process.execPath, [serverPath], { stdio: 'inherit' });
  return;
}

async function main() {
  console.log('正在分析:', url);
  const config = await analyzePage(url);
  const json = JSON.stringify(config, null, 2);

  if (outPath) {
    const targetDir = path.resolve(process.cwd(), outPath);
    const targetFile = path.join(targetDir, 'ui4cursor.json');
    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(targetFile, json, 'utf-8');
    console.log('已保存到:', targetFile);
  } else {
    console.log('\n--- ui4cursor.json ---\n');
    console.log(json);
  }
}

main().catch((err) => {
  console.error('分析失败:', err.message);
  process.exit(1);
});
