# ui4cursor 增强建议

本文档记录可考虑的增强方向，供后续迭代参考。

## 已实现

- [x] **ui4cursor.json 项目配置**：项目根目录配置文件，指定主风格、色彩、字体等，生成时优先遵循

## 待考虑增强

### 1. 预设风格包（Style Presets）

- 提供可复制的完整 `ui4cursor.json` 预设，如：
  - `presets/saas-dashboard.json`
  - `presets/editorial-blog.json`
  - `presets/brutalist-portfolio.json`
- 用户通过 `"style": "preset:saas-dashboard"` 或复制粘贴快速应用

### 2. 框架/组件库集成

- 针对 React + Tailwind、Vue + UnoCSS、Svelte 等提供更细粒度的规则
- 与 shadcn/ui、Radix、Chakra 等组件库的 theme 配置生成
- 输出可直接粘贴的 `tailwind.config.js` 或 `theme.ts`

### 3. 行业/场景预设

- 按行业：SaaS、电商、金融、医疗、教育
- 按页面类型：Landing、Dashboard、文档、博客、后台
- 每种预设包含推荐的 style、colors、typography 组合

### 4. MCP 服务器（可选）

- 提供 MCP 接口，供 Agent 查询：
  - 当前项目的 ui4cursor.json 配置
  - 根据 style 返回推荐色板、字体
  - 设计 token 校验（对比度、可访问性）

### 5. Hooks 集成

- `afterFileEdit`：当修改 UI 组件时，自动检查是否违反 ui4cursor.json 中的 `avoid` 列表
- `beforeSubmitPrompt`：若用户请求涉及 UI 生成，自动注入当前项目配置上下文

### 6. 多配置支持

- 支持 `ui4cursor.landing.json`、`ui4cursor.dashboard.json` 等按模块/路由的配置
- 通过 `"config": "landing"` 或路径匹配选择

### 7. 设计 Token 导出

- 命令或技能：将 ui4cursor.json 转化为 CSS 变量文件、Tailwind theme、或 Design Tokens (W3C) 格式
- 便于与 Figma、Style Dictionary 等工具联动

### 8. 可访问性检查

- 技能：根据配置的色彩，自动计算对比度并给出 WCAG 评级
- 规则：生成 UI 时附带 a11y 检查清单

### 9. 国际化与 RTL

- `preferences.rtl`: 支持从右到左布局
- `typography` 中支持多语言字体回退（如 CJK + Latin）

### 10. 版本与迁移

- ui4cursor.json 支持 `version` 字段，便于配置格式演进
- 提供迁移脚本或文档，从旧版本升级

---

*欢迎提交 Issue 或 PR 补充更多增强建议。*
