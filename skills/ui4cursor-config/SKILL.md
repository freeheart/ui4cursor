---
name: ui4cursor-config
description: 读取并应用项目中的 ui4cursor.json 配置。当项目根或当前模块目录存在 ui4cursor.json 时，生成 UI 必须优先遵循其 style、colors、typography 等设置。
---

# ui4cursor.json 配置技能

## 何时使用

- 项目根或当前模块目录存在 `ui4cursor.json` 或 `.ui4cursor.json`
- 用户要求按项目配置生成界面
- 需要将 ui4cursor.json 的配置转化为具体实现

## 配置结构

| 字段 | 说明 | 示例 |
|------|------|------|
| `style` | 主风格 | professional, minimal, creative, editorial, brutalist, luxury, startup, custom |
| `styleDescription` | 风格补充 | 当 style 为 custom 时描述期望效果 |
| `colors.primary` | 主色 hex | #0f766e |
| `colors.accent` | 辅色 hex | #0d9488 |
| `colors.neutral` | 灰调 | warm, cool, neutral |
| `typography.heading` | 标题字体 | 'Clash Display', sans-serif |
| `typography.body` | 正文字体 | 'IBM Plex Sans', sans-serif |
| `preferences.darkMode` | 深色模式 | light, dark, system, both |
| `preferences.borderRadius` | 圆角 | sharp, rounded, pill, mixed |
| `preferences.density` | 密度 | compact, comfortable, spacious |
| `avoid` | 禁止项 | ["inter", "purple-gradient"] |
| `framework` | 框架 | react, vue, svelte, vanilla |

## 风格预设映射

| style | 特征 |
|-------|------|
| professional | 稳重、可信、企业感，偏冷色、规整布局 |
| minimal | 极简、大量留白、克制的色彩 |
| creative | 大胆配色、非对称布局、有表现力 |
| editorial | 杂志感、衬线标题、分栏、阅读优先 |
| brutalist | 粗体、锐角、高对比、反主流 |
| luxury | 深色/金色、精致细节、高端感 |
| startup | 现代、活力、渐变可选、产品感 |

## 应用流程

1. 读取 `ui4cursor.json`：当前文件所在目录 > 父级目录 > 项目根
2. 将 `style` + `styleDescription` 转化为设计方向
3. 将 `colors` 扩展为完整色板（50-900 变体）
4. 将 `typography` 写入 CSS 变量或 Tailwind
5. 将 `preferences` 转化为具体数值（如 borderRadius: rounded → 8px）
6. 确保 `avoid` 列表中的元素不被使用

## 输出

生成代码时，将配置体现为：
- CSS 变量（`:root { --color-primary: ... }`）
- 或 Tailwind `theme` 扩展
- 或框架对应的主题配置
