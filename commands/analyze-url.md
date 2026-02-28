---
name: analyze-url
description: 分析指定 URL 的页面风格，生成 ui4cursor.json 并保存到项目指定目录
---

# 分析 URL 风格并生成配置

当用户提供企业官网、品牌主页 URL 时，执行以下步骤：

## 1. 运行风格分析器

在项目根目录执行：

```bash
npx ui4cursor-analyzer <用户提供的URL> -o <目标目录>
```

示例：
- `npx ui4cursor-analyzer https://apple.com -o ./src/landing`
- `npx ui4cursor-analyzer https://stripe.com -o ./modules/corporate`

若用户希望使用 Web UI（拖拽、可视化操作），则运行：

```bash
npx ui4cursor-analyzer
```

浏览器将打开 http://localhost:3847，用户可拖拽 URL、分析、下载或保存到项目目录。

## 2. 目标目录建议

根据用户需求选择：
- 整个项目统一风格：`-o .`（项目根）
- 某个模块（如 landing 页）：`-o ./src/landing`
- 企业专区：`-o ./modules/corporate`

## 3. 验证

生成后，确认 `ui4cursor.json` 已写入目标目录。Cursor 在生成该目录下的 UI 时，将自动遵循该配置。
