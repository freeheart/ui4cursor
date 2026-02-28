# ui4cursor 风格分析器

拖拽或粘贴官方主页 URL，分析其风格与设计偏好，生成 `ui4cursor.json` 配置，实现企业风格化。

## 功能

- **拖拽 URL**：将企业官网、品牌主页 URL 拖入分析器
- **自动提取**：色彩、字体、圆角、背景等设计 token
- **生成配置**：输出符合 ui4cursor 规范的 JSON
- **保存到项目**：支持保存到指定目录（如 `src/landing`、`modules/corporate`）
- **模块化**：不同目录可有独立配置，影响该模块下的设计

## 使用方式

### 1. Web UI（推荐）

从 ui4cursor 项目根目录：

```bash
cd ui4cursor
npm run analyze        # 无参数时启动 Web UI
npm run analyze:serve  # 直接启动 Web UI
```

或进入 analyzer 目录：

```bash
cd ui4cursor/analyzer
npm install
npm start
```

浏览器打开 http://localhost:3847，拖拽或粘贴 URL，点击「分析」，可下载或保存到项目目录。

### 2. CLI

```bash
# 从 ui4cursor 项目根目录
npm run analyze -- https://apple.com -o ./src/landing
npm run analyze -- https://stripe.com -o ./modules/corporate

# 仅分析，输出到终端
npm run analyze -- https://example.com
```

若已全局安装 `ui4cursor-analyzer`，也可使用 `npx ui4cursor-analyzer <url> -o <目录>`。

## 保存目录说明

- `./ui4cursor.json`：项目根，影响整个项目
- `./src/landing/ui4cursor.json`：仅影响 landing 模块
- `./modules/corporate/ui4cursor.json`：仅影响 corporate 模块

Cursor 生成 UI 时，会按「当前文件所在目录 > 父级 > 项目根」查找配置，最近层级的配置优先。

## 依赖

- Node.js 18+
- Puppeteer（首次运行会自动下载 Chromium）

## License

MIT. Copyright by Jinzhu.Zhang 张金柱（网名：freeheart1977）星光
