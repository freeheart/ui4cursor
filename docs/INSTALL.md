# ui4cursor 安装指南

## 方式一：从 Cursor 插件市场安装（推荐）

1. 打开 Cursor，进入 **Settings** → **Plugins** 或 **Features** → **Plugins**
2. 在插件市场中搜索 `ui4cursor`
3. 点击 **Install** 安装

> 若插件尚未上架市场，请使用方式二或方式三。

## 方式二：从 GitHub 安装

1. 确保已将 ui4cursor 仓库推送到 GitHub
2. 在 Cursor 的插件面板中，选择 **Add from URL** 或 **Install from GitHub**
3. 输入仓库 URL，例如：`https://github.com/freeheart1977/ui4cursor`

## 方式三：从本地路径安装

1. 将 ui4cursor 项目克隆或复制到本地目录，例如：
   ```
   D:\dev\ui4cursor
   ```

2. 在 Cursor 的插件设置中，添加本地插件路径：
   - 打开 **Settings** → **Plugins**
   - 查找 **Add local plugin** 或 **Plugin path** 选项
   - 填入 `D:\dev\ui4cursor`（或你的实际路径）

3. 若 Cursor 支持项目级插件，可将 ui4cursor 放入项目的 `.cursor/plugins/` 目录：
   ```
   your-project/
   └── .cursor/
       └── plugins/
           └── ui4cursor/   # 复制整个 ui4cursor 目录
   ```

## 方式四：使用打包文件安装

1. 在 ui4cursor 项目根目录执行打包：
   ```bash
   npm run pack
   ```

2. 在 `dist/` 目录下会生成 `ui4cursor-plugin.zip`

3. 解压到 Cursor 插件目录或项目 `.cursor/plugins/` 下

## 安装后验证

1. 打开 Cursor Settings → Plugins，确认 ui4cursor 已列出
2. 在任意对话中输入「做一个顶级界面」，应能触发 ui4cursor 的设计指导
3. 使用 `/upgrade-ui` 或 `/analyze-url` 命令测试

## 风格分析器（独立工具）

风格分析器需单独运行，与插件安装方式无关。

**重要**：若需「保存到项目」，请在**目标项目目录**下启动分析器，这样保存路径会相对于该项目。

```bash
# 在要应用风格的目标项目目录下
cd your-project
node path/to/ui4cursor/analyzer/src/server.js
# 或：若在 ui4cursor 目录，可 npm run analyze:serve，但保存会写入 ui4cursor 项目
```

或从 ui4cursor 项目根目录（保存将写入 ui4cursor 项目，适合测试）：

```bash
cd ui4cursor
npm run analyze        # 无参数时启动 Web UI
npm run analyze:serve  # 直接启动 Web UI
```

浏览器打开 http://localhost:3847 即可使用拖拽分析功能。
