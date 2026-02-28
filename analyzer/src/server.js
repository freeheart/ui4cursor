/**
 * ui4cursor 风格分析器 - 本地 Web 服务
 * 提供拖拽 URL 分析界面及保存到项目目录能力
 * @license MIT. Copyright by Jinzhu.Zhang 张金柱（网名：freeheart1977）星光
 */

import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs/promises';
import { analyzePage } from './analyze.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, '../public')));

const PORT = process.env.PORT || 3847;

/**
 * POST /api/analyze - 分析 URL 并返回 ui4cursor.json 配置
 */
app.post('/api/analyze', async (req, res) => {
  const { url } = req.body;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: '请提供有效的 URL' });
  }

  let targetUrl = url.trim();
  if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
    targetUrl = 'https://' + targetUrl;
  }

  try {
    const config = await analyzePage(targetUrl);
    res.json({ success: true, config });
  } catch (err) {
    console.error('Analyze error:', err);
    res.status(500).json({
      error: '分析失败',
      message: err.message || '无法访问该页面，请检查 URL 或网络',
    });
  }
});

/**
 * GET /api/cwd - 返回服务器当前工作目录（用于「保存到项目」）
 */
app.get('/api/cwd', (req, res) => {
  res.json({ cwd: process.cwd() });
});

/**
 * POST /api/save - 将配置保存到指定目录
 * body: { path: "src/landing", config: {...} }
 * 写入 {cwd}/{path}/ui4cursor.json
 */
app.post('/api/save', async (req, res) => {
  const { path: relPath, config } = req.body;
  if (!relPath || !config) {
    return res.status(400).json({ error: '请提供 path 和 config' });
  }

  const safePath = relPath.replace(/\.\./g, '').replace(/^\/+/, '');
  const targetDir = path.join(process.cwd(), safePath);
  const targetFile = path.join(targetDir, 'ui4cursor.json');

  try {
    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(targetFile, JSON.stringify(config, null, 2), 'utf-8');
    res.json({ success: true, savedTo: targetFile });
  } catch (err) {
    console.error('Save error:', err);
    res.status(500).json({ error: '保存失败', message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`
  ui4cursor 风格分析器已启动
  在浏览器打开: http://localhost:${PORT}
  拖拽或粘贴官方主页 URL，即可分析并生成 ui4cursor.json
  `);
});
