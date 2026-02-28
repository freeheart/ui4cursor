---
name: typography
description: 设计专业级排版系统。适用于字体选择、字号阶梯、行高与字重。当用户要求排版、字体、可读性优化时使用。
---

# 排版系统技能

## 何时使用

- **项目存在 ui4cursor.json**：优先使用其 `typography` 配置
- 用户需要字体推荐或组合
- 建立字号、行高、字重规范
- 优化界面可读性
- 替换默认/通用字体

## 字体选择原则

### 避免

- Inter、Roboto、Arial、系统默认无衬线堆砌
- 标题和正文使用同一字体且无字重区分

### 推荐组合示例

| 场景 | 标题 | 正文 | 等宽 |
|------|------|------|------|
| 专业/企业 | Satoshi, Clash Display | IBM Plex Sans | IBM Plex Mono |
| 编辑/阅读 | Playfair Display, Fraunces | Source Serif, Lora | JetBrains Mono |
| 现代/科技 | Geist, Space Grotesk | Geist, Inter (仅作备选) | Fira Code |
| 极简/日式 | Noto Sans JP | Noto Sans JP | JetBrains Mono |

## 字号阶梯

使用模块化比例（1.25 或 1.333）：

```
12 / 14 / 16 / 20 / 24 / 30 / 36 / 48 / 60
```

- 正文：14–16px
- 小字：12px
- 标题：20–48px 根据层级

## 行高与字重

- 正文：line-height 1.5–1.7
- 标题：line-height 1.2–1.4
- 字重：正文 400，强调 500–600，标题 600–700

## 实现

- 使用 `@font-face` 或 Google Fonts
- 提供 `font-family` 回退栈
- 考虑 `font-display: swap` 避免 FOIT
