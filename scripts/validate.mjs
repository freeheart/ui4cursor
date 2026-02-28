#!/usr/bin/env node
/**
 * 验证 ui4cursor 插件结构
 * @license MIT. Copyright by Jinzhu.Zhang 张金柱（网名：freeheart1977）星光
 */

import { readFile, readdir, access } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const errors = [];
const warnings = [];

function err(msg) {
  errors.push(msg);
}
function warn(msg) {
  warnings.push(msg);
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function checkFrontmatter(filePath, type, required) {
  const content = await readFile(filePath, 'utf-8');
  if (!content.startsWith('---\n')) {
    err(`${filePath}: 缺少 YAML frontmatter`);
    return;
  }
  const end = content.indexOf('\n---\n', 4);
  if (end === -1) {
    err(`${filePath}: frontmatter 格式错误`);
    return;
  }
  const block = content.slice(4, end);
  for (const key of required) {
    const re = new RegExp(`^${key}:\\s*(.+)$`, 'm');
    const m = block.match(re);
    if (!m || !m[1].trim()) {
      err(`${filePath}: frontmatter 缺少 "${key}"`);
    }
  }
}

async function main() {
  const manifestPath = join(root, '.cursor-plugin', 'plugin.json');
  if (!(await exists(manifestPath))) {
    err('.cursor-plugin/plugin.json 不存在');
  } else {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    if (!manifest.name || !/^[a-z0-9][a-z0-9.-]*[a-z0-9]$/.test(manifest.name)) {
      err('plugin.json: name 必须为小写 kebab-case');
    }
  }

  const rulesDir = join(root, 'rules');
  if (await exists(rulesDir)) {
    const files = await readdir(rulesDir);
    for (const f of files) {
      if (f.endsWith('.mdc') || f.endsWith('.md')) {
        await checkFrontmatter(join(rulesDir, f), 'rule', ['description']);
      }
    }
  }

  const skillsDir = join(root, 'skills');
  if (await exists(skillsDir)) {
    const dirs = await readdir(skillsDir, { withFileTypes: true });
    for (const d of dirs) {
      if (d.isDirectory()) {
        const skillPath = join(skillsDir, d.name, 'SKILL.md');
        if (await exists(skillPath)) {
          await checkFrontmatter(skillPath, 'skill', ['name', 'description']);
        }
      }
    }
  }

  const agentsDir = join(root, 'agents');
  if (await exists(agentsDir)) {
    const files = await readdir(agentsDir);
    for (const f of files) {
      if (f.endsWith('.md')) {
        await checkFrontmatter(join(agentsDir, f), 'agent', ['name', 'description']);
      }
    }
  }

  const commandsDir = join(root, 'commands');
  if (await exists(commandsDir)) {
    const files = await readdir(commandsDir);
    for (const f of files) {
      if (f.endsWith('.md')) {
        await checkFrontmatter(join(commandsDir, f), 'command', ['name', 'description']);
      }
    }
  }

  if (!(await exists(join(root, 'assets', 'logo.svg')))) {
    warn('assets/logo.svg 不存在');
  }

  if (warnings.length) {
    console.log('Warnings:');
    warnings.forEach((w) => console.log('  -', w));
    console.log();
  }
  if (errors.length) {
    console.error('Validation failed:');
    errors.forEach((e) => console.error('  -', e));
    process.exit(1);
  }
  console.log('Validation passed.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
