# ui4cursor

> 行业顶级界面设计插件，帮助 Cursor 生成卓越的 UI/UX

## 简介

通过使用 Cursor 一年多的体验，发现 Cursor 能够方便地做出应用，也包括相对漂亮的界面。但是，如果要做行业顶级的界面，总是需要大量的调整。**ui4cursor** 正是为此而生——为 Cursor 打造的插件，用来做顶级的界面。

## 功能

- **Rules（规则）**：顶级 UI 设计原则、排版间距规范、避免通用 AI 审美、**项目配置优先**
- **Skills（技能）**：设计系统、色彩方案、排版系统、避免 AI Slop、**ui4cursor.json 配置解读**
- **Agents（代理）**：UI 设计师 Agent
- **Commands（命令）**：界面升级命令

### 项目级配置 ui4cursor.json

在项目根目录添加 `ui4cursor.json`，可指定主风格、色彩、字体等，生成界面时将**严格遵循**该配置：

```json
{
  "style": "professional",
  "colors": { "primary": "#0f766e", "accent": "#0d9488" },
  "typography": { "heading": "'Satoshi', sans-serif", "body": "'IBM Plex Sans', sans-serif" },
  "preferences": { "darkMode": "both", "borderRadius": "rounded" },
  "avoid": ["inter", "purple-gradient"]
}
```

完整示例见 [docs/ui4cursor.json.example](docs/ui4cursor.json.example)，Schema 见 [docs/ui4cursor.schema.json](docs/ui4cursor.schema.json)。

### 风格分析器（拖拽 URL 生成配置）

在 ui4cursor 项目目录运行 `npm run analyze`（无参数时启动 Web UI）或 `npm run analyze:serve`，打开 Web 界面后：

1. **拖拽或粘贴**企业官网、品牌主页 URL（如 https://apple.com、https://stripe.com）
2. 点击「分析」，自动提取色彩、字体、圆角等设计偏好
3. **下载** `ui4cursor.json` 或 **保存到项目目录**（如 `src/landing`、`modules/corporate`）
4. 该目录下的 UI 生成将遵循该配置，实现企业风格化

详见 [analyzer/README.md](analyzer/README.md)。

## 安装

详见 [docs/INSTALL.md](docs/INSTALL.md)，简要方式：

1. **插件市场**：Cursor Settings → Plugins → 搜索 `ui4cursor` 安装
2. **本地路径**：克隆本仓库，在 Cursor 插件设置中添加本地路径
3. **打包安装**：执行 `npm run pack`，解压 `dist/ui4cursor-plugin.zip` 到插件目录

## 使用

安装后，当你在对话中提及以下场景时，ui4cursor 会自动提供指导：

- 「做一个顶级界面」
- 「设计系统」
- 「不要那么 AI 风格」
- 「配色方案」「字体推荐」
- 「升级现有界面」

你也可以直接使用 `/upgrade-ui` 命令，对当前项目进行界面升级。

## 项目结构

```
ui4cursor/
├── .cursor-plugin/
│   └── plugin.json
├── rules/           # 设计规则
├── skills/          # 设计技能
├── docs/            # 配置 schema 与示例
├── analyzer/        # 风格分析器（拖拽 URL 生成配置）
│   ├── src/         # 分析逻辑与 Web 服务
│   └── public/      # 拖拽界面
├── agents/          # UI 设计师 Agent
├── commands/        # 可执行命令
├── assets/          # Logo 等资源
└── README.md
```

## License

MIT. Copyright by Jinzhu.Zhang 张金柱（网名：freeheart1977）星光
