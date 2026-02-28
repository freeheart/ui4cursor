/**
 * 分析目标页面的风格与设计偏好，生成 ui4cursor.json 配置
 * @module analyze
 * @license MIT. Copyright by Jinzhu.Zhang 张金柱（网名：freeheart1977）星光
 */

import puppeteer from 'puppeteer';

/**
 * 从页面提取设计 token
 * @param {string} url - 目标页面 URL
 * @returns {Promise<Object>} 分析结果
 */
export async function analyzePage(url) {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    );
    await page.setViewport({ width: 1920, height: 1080 });

    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

    const extracted = await page.evaluate(() => {
      const result = {
        colors: { hex: [], rgb: [] },
        fonts: { heading: [], body: [] },
        borderRadius: [],
        backgrounds: [],
        linkColors: [],
      };

      /** 提取元素的计算样式 */
      function getStyles(selector) {
        const el = document.querySelector(selector);
        if (!el) return null;
        const style = window.getComputedStyle(el);
        return {
          color: style.color,
          backgroundColor: style.backgroundColor,
          fontFamily: style.fontFamily,
          fontSize: style.fontSize,
          fontWeight: style.fontWeight,
          borderRadius: style.borderRadius,
        };
      }

      /** 收集页面中出现的颜色 */
      function collectColors() {
        const seen = new Set();
        const walk = (node) => {
          if (node.nodeType !== 1) return;
          const style = window.getComputedStyle(node);
          for (const prop of ['color', 'backgroundColor', 'borderColor', 'fill']) {
            const val = style[prop];
            if (val && val !== 'rgba(0, 0, 0, 0)' && val !== 'transparent') {
              seen.add(val);
            }
          }
          for (const child of node.children) walk(child);
        };
        walk(document.body);
        return [...seen];
      }

      /** 收集字体 */
      function collectFonts() {
        const headingFonts = new Set();
        const bodyFonts = new Set();
        document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((el) => {
          const f = window.getComputedStyle(el).fontFamily;
          if (f) headingFonts.add(f.split(',')[0].trim().replace(/['"]/g, ''));
        });
        document.querySelectorAll('p, span, div, a, li').forEach((el) => {
          const f = window.getComputedStyle(el).fontFamily;
          if (f) bodyFonts.add(f.split(',')[0].trim().replace(/['"]/g, ''));
        });
        return {
          heading: [...headingFonts].slice(0, 3),
          body: [...bodyFonts].slice(0, 5),
        };
      }

      /** RGB 转 Hex */
      function rgbToHex(rgb) {
        const m = rgb.match(/\d+/g);
        if (!m || m.length < 3) return null;
        const r = parseInt(m[0], 10);
        const g = parseInt(m[1], 10);
        const b = parseInt(m[2], 10);
        return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
      }

      const bodyStyle = getStyles('body');
      const h1Style = getStyles('h1') || getStyles('[class*="title"]') || getStyles('[class*="heading"]');
      const linkStyle = getStyles('a');
      const btnStyle = getStyles('button') || getStyles('[class*="btn"]') || getStyles('[role="button"]');

      const allColors = collectColors();
      const fonts = collectFonts();

      result.colors.hex = allColors
        .map((c) => {
          if (c.startsWith('#')) return c;
          if (c.startsWith('rgb')) return rgbToHex(c);
          return null;
        })
        .filter(Boolean);

      result.fonts = fonts;
      if (bodyStyle) result.backgrounds.push(bodyStyle.backgroundColor);
      if (h1Style) result.fonts.heading = [h1Style.fontFamily.split(',')[0].replace(/['"]/g, '')];
      if (linkStyle) result.linkColors.push(linkStyle.color);
      if (btnStyle) result.borderRadius.push(btnStyle.borderRadius);

      return result;
    });

    return buildConfig(extracted, url);
  } finally {
    await browser.close();
  }
}

/**
 * 将提取结果转换为 ui4cursor.json 格式
 * @param {Object} extracted - 提取的原始数据
 * @param {string} sourceUrl - 来源 URL
 * @returns {Object} ui4cursor.json 配置
 */
function buildConfig(extracted, sourceUrl) {
  const hexColors = [...new Set(extracted.colors.hex)].filter((c) => c && c.length <= 7);
  const nonGray = hexColors.filter((c) => {
    const r = parseInt(c.slice(1, 3), 16);
    const g = parseInt(c.slice(3, 5), 16);
    const b = parseInt(c.slice(5, 7), 16);
    const avg = (r + g + b) / 3;
    const diff = Math.max(Math.abs(r - avg), Math.abs(g - avg), Math.abs(b - avg));
    return diff > 20;
  });

  const primary = nonGray[0] || hexColors[0] || '#0f766e';
  const accent = nonGray[1] || nonGray[0] || primary;

  const headingFont = extracted.fonts?.heading?.[0] || 'system-ui';
  const bodyFont = extracted.fonts?.body?.[0] || extracted.fonts?.heading?.[0] || 'system-ui';

  const radius = extracted.borderRadius?.[0] || '0';
  let borderRadius = 'rounded';
  if (radius === '0px' || radius === '0') borderRadius = 'sharp';
  else if (parseInt(radius, 10) >= 24) borderRadius = 'pill';

  const config = {
    style: 'custom',
    styleDescription: `从 ${sourceUrl} 分析得出的企业风格`,
    sourceUrl,
    analyzedAt: new Date().toISOString(),
    colors: {
      primary,
      accent,
      neutral: 'cool',
      background: extracted.backgrounds?.[0] || '#f8fafc',
    },
    typography: {
      heading: `'${headingFont}', system-ui, sans-serif`,
      body: `'${bodyFont}', system-ui, sans-serif`,
      mono: "'IBM Plex Mono', 'JetBrains Mono', monospace",
    },
    preferences: {
      darkMode: 'both',
      borderRadius,
      density: 'comfortable',
      animation: 'moderate',
    },
    avoid: ['inter', 'roboto', 'purple-gradient', 'pure-white-bg'],
    extend: {
      extractedFonts: {
        heading: extracted.fonts?.heading || [],
        body: extracted.fonts?.body || [],
      },
      extractedColors: hexColors.slice(0, 12),
    },
  };

  return config;
}
