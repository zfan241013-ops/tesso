<p align="center">
  <strong>简体中文</strong> &nbsp;·&nbsp; <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="web/favicon.svg" width="112" height="112" alt="TESSO 标志" />
</p>

<h1 align="center">TESSO</h1>

<p align="center">
  <strong>本地优先的全领域文本创作、整理与编辑工作台</strong><br />
  Web · Windows · Android
</p>

<p align="center">
  <a href="https://zfan241013-ops.github.io/tesso/"><strong>在线 Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/zfan241013-ops/tesso/releases/tag/v0.1.0"><strong>下载</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/zfan241013-ops/tesso"><strong>GitHub</strong></a>
</p>

<p align="center">
  <img src="docs/screenshots/home.png" alt="TESSO 桌面端首页" />
</p>

TESSO 把**资料收集、构思整理、正文编辑与 AI 助手**放进同一张安静的工作台，适用于长文、报告、方案、邮件、脚本、学习笔记等各类文本。

它坚持两条原则：**内容先留在本机**；**AI 只提供建议，不绕过作者直接改写正文**。

> 白纸为底，一笔墨浪。TESSO 的标志只用纯黑与纯白：一笔书法的提按与收锋，像墨迹滑过纸面，也像船行留下的水痕。

当前版本：`0.1.0`

---

## 演示

<p align="center">
  <img src="docs/demo/tesso-demo.gif" alt="TESSO 操作演示" />
</p>

## 核心特性

### 写作与编辑

- 面向 Windows 宽度的三栏工作台：**构思与资料 / 文本编辑 / AI 助手**；Android 宽度下自动切换为独立分区。
- 富文本编辑：标题、加粗、斜体、下划线、删除线、文字颜色、高亮、引用、对齐、缩进、有序与无序列表、链接。
- 插入 3×3 可编辑表格与分隔线，支持上标、下标，表格内可用 `Tab` 切换单元格。
- 剪切、复制、粘贴、全选、撤销、重做、粘贴清洗、查找与替换。
- 实时字数、字符数、阅读时间统计，以及帧合并、空闲写入的自动保存。
- 支持 Markdown 导入、Markdown 导出与 TXT 导出。

### 项目、构思与参考资料

- 项目与独立文档混合管理，支持搜索、筛选、新建、重命名与删除。
- 每个项目可维护简介、共享笔记、项目资料；每篇文档可维护构思、零散笔记与资料来源。
- “添加参考资料”支持导入本地 HTML：识别网页标题，优先提取 `article` / `main` 正文，保留段落、列表、引用、链接和表格，并移除脚本、样式、导航和图片。
- 导入的正文可在资料卡中展开查看。

### AI 助手

- 对话助手与快捷写作工具，支持 DeepSeek、OpenAI 及自定义 Chat Completions 兼容接口。
- DeepSeek 支持 `deepseek-chat` 与 `deepseek-reasoner`。
- AI 修改先以**建议预览**呈现，只有作者确认后才写入正文。
- 支持连接测试、模型选择与输出语言规则。
- 调用记录保留最近 80 次请求的文档、动作、服务商、模型、耗时、Token 与成败状态，可随时清空。费用以服务商账单为准。

### 数据与本机优先

- 当前版本不需要注册 TESSO 账号，也不依赖云端数据库。
- 文档、项目、构思、资料、AI 对话与设置保存在本机浏览器的 `localStorage`。
- 一键导出全部数据为 JSON 备份，并可恢复本地备份。
- API Key 按服务商存入会话级 `sessionStorage`，关闭当前会话后消失。
- Windows 与 Android 各自保存本机数据，**不做跨设备同步**。
- 当前版本不包含 DOCX、云附件或在线协作能力，重要数据请定期导出 JSON 备份。

### 界面与个性化

- 极简黑白品牌，浅色与深色主题，选择会持久保存。
- 全局字体提供 13 种黑体、宋体与书法字体，包括微软雅黑 UI、思源黑体、等线、华文细黑、宋体、思源宋体、仿宋、楷体、霞鹜文楷、隶书等，同时应用于界面与正文。
- 页面整体缩放支持 90% / 100% / 110% / 120%，正文字号可单独设置。
- 桌面侧栏宽度可调整；保存、切页、按钮、消息与 AI 结果带有克制动效，并遵循系统“减少动态效果”设置。
- 顶部“文件 / 关于”菜单提供新建、打开、保存、另存为、导出、备份恢复、应用设置、检查更新与 GitHub 仓库入口。

---

## 快速开始

### 环境要求

- [Node.js](https://nodejs.org/) 18 或更高版本（Web 运行只需要 Node.js，无需安装依赖）。

### 启动 Web 工作台

在仓库根目录执行：

```powershell
npm run serve
```

也可以直接运行：

```powershell
node web/serve.mjs
```

然后访问 <http://127.0.0.1:4173>。

- 直接双击打开 `web/index.html` 可使用基础编辑与演示模式。
- 真实 AI 请求请通过 `node web/serve.mjs` 启动：DeepSeek 请求会走内置同源代理，避免浏览器 CORS 限制。
- 可通过 `PORT` 环境变量修改端口，默认 `4173`。

### 配置 AI

打开应用中的 **AI 设置**（或右侧 AI 面板的设置按钮）：

1. 服务商选择 `DeepSeek`、`OpenAI` 或自定义兼容接口。
2. DeepSeek 接口地址保持 `https://api.deepseek.com`，选择 `deepseek-chat` 或 `deepseek-reasoner`。
3. 填写 API Key，点击“测试连接”，成功后保存。
4. 自定义服务需提供兼容 Chat Completions 的接口地址、模型名与 API Key。

DeepSeek 企业代理可通过环境变量覆盖 Web 代理服务的上游地址：

```powershell
$env:DEEPSEEK_API_URL = "https://your-deepseek-proxy.example/chat/completions"
npm run serve
```

> 不要把 API Key 写入仓库、脚本或截图中。当前版本尚未接入系统安全存储，密钥只在当前会话中保存。

---

## 技术架构

| 层次 | 实现 |
| --- | --- |
| Web 前端 | 原生 HTML / CSS / JavaScript（ES Module），无前端框架、无单独构建步骤 |
| 本地服务 | Node.js 内置 `http` 模块，提供静态资源与 DeepSeek 同源代理 |
| Windows 桌面壳 | Tauri 2 + Rust，`proxy_chat` 命令负责原生 AI 请求转发 |
| Android 应用 | Capacitor 9.1.1，使用 `CapacitorHttp` 发起原生网络请求 |
| 数据存储 | 浏览器 `localStorage`（文档与设置）、`sessionStorage`（会话级密钥） |
| 更新与仓库配置 | `web/version.json` 提供版本清单、下载地址与仓库地址 |

Web、桌面与 Android 复用同一套前端源码，界面与交互保持一致；桌面与移动端仅提供平台外壳与原生网络能力。

---

## 项目结构

```text
.
├─ web/                 前端源码、品牌标志与本地服务
│  ├─ index.html
│  ├─ styles.css
│  ├─ app.js
│  ├─ i18n.js
│  ├─ serve.mjs
│  ├─ version.json
│  └─ favicon.svg       Logo 源文件（SVG）
├─ src-tauri/           Tauri 2 桌面壳
│  ├─ src/              Rust 入口与 proxy_chat 命令
│  ├─ icons/icon.ico    Windows 多尺寸图标
│  ├─ tauri.conf.json
│  ├─ Cargo.toml
│  └─ Cargo.lock
├─ android/             Capacitor Android 工程与各密度启动图标
├─ docs/
│  ├─ screenshots/     README 界面截图
│  ├─ demo/            操作演示 GIF 与封面图
│  └─ launch/          V2EX / 少数派 / Show HN / X 发布文案草稿
├─ releases/            本机构建产物（不纳入 Git）
├─ work/                本地验证脚本、截图与临时数据（不纳入 Git）
├─ package.json         npm 脚本与 Tauri / Capacitor 开发依赖
├─ package-lock.json
├─ capacitor.config.json
└─ .gitignore
```

说明：

- Logo 源文件为 `web/favicon.svg`；Windows 图标生成到 `src-tauri/icons/icon.ico`，Android 各密度图标位于 `android/app/src/main/res/mipmap-*`。
- 为了兼容已有本地数据与旧版升级，内部包名 / 应用 ID（`com.newswriter.app`、`com.newswriter.desktop`）、本地数据目录名和 `localStorage` 键名仍保留历史 `newswriter` 标识。这些是不可见的兼容标识，用户可见品牌统一为 **TESSO**。
- `releases/` 与 `work/` 默认被忽略，GitHub 仓库只保存源码、配置与文档资源。

---

## 桌面与移动端构建

### Windows（Tauri）

在仓库根目录准备 Node.js、Rust（MSVC 工具链）与 NSIS。Tauri CLI 会随 `npm install` 安装：

```powershell
npm install
npx tauri build --bundles nsis
```

产物通常位于 `src-tauri/target/release/bundle/` 下。可将生成的安装包复制到本机 `releases/` 保存，该目录不会提交到 Git。

### Android（Capacitor）

准备 Node.js、JDK 21 与 Android SDK（最低 Android 8.0 / API 26）：

```powershell
npm install
npx cap sync android
Set-Location android
.\gradlew.bat :app:assembleDebug
```

Debug APK 输出到 `android/app/build/outputs/apk/debug/app-debug.apk`。Android Debug 签名仅用于安装测试，不适用于应用商店发布。

构建工具链、SDK、签名配置与生成的 `src-tauri/gen`、`android/.gradle`、`android/app/build`、`android/app/src/main/assets/public` 等内容不纳入仓库。

### 版本与发布状态

- 当前版本为 `0.1.0`，处于早期迭代阶段。
- 2026-12-27 已基于 TESSO 当前源码重新构建 Windows x64 与 Android 安装包，并附在
  [GitHub Release v0.1.0](https://github.com/zfan241013-ops/tesso/releases/tag/v0.1.0)：
  - `TESSO-Windows-0.1.0-x64-setup.exe`：用户级 NSIS 安装包，双击安装，不需要管理员权限。
  - `TESSO-Windows-0.1.0-portable.exe`：免安装便携版。
  - `TESSO-Android-0.1.0-debug.apk`：Android Debug 签名测试包，最低 Android 8.0（API 26），包名 `com.newswriter.app`，仅用于安装测试，不用于应用商店发布。
  - 三个包的 SHA-256 校验值见 `releases/SHA256SUMS.txt`；Windows 包未做商业代码签名，首次运行可能出现 SmartScreen 提示。

---

## 数据与备份

- 应用数据保存在当前浏览器配置的本机存储中。清除浏览器数据、卸载应用或更换设备前，请先使用 **文件 → 备份全部数据** 导出 JSON。
- **文件 → 恢复本地备份** 会用备份内容替换当前工作区的文档、项目与设置数据。
- 当前备份格式面向 TESSO `0.1.0`，恢复前请确认选择了正确的备份文件。
- AI 请求仅在你配置服务商并发起对话或工具调用时发送到所选服务商；请勿在文档中填写不希望发送给模型服务的敏感信息。

---

## 尚未完成

以下能力属于后续计划，不代表当前版本已具备：

- SQLite 本地数据库与 schema 迁移。
- 系统安全存储（系统凭据库）中的 API Key。
- DOCX 导入与导出。
- 图片、附件、版本历史，以及高级事实与引用核验工作流。
- Windows 与 Android 之间的同步 —— 第一版按产品决策明确不做。

---

## 设计语言

- **名称**：TESSO
- **标志**：一笔墨浪，纯黑与纯白，无渐变、阴影与装饰色。
- **气质**：安静、克制、留给文字最多的空间。

<p>
  <img src="web/favicon.svg" width="56" height="56" alt="TESSO" />
</p>

---

## 开源许可与安全

- 本项目源代码采用 [MIT License](LICENSE) 发布，Copyright (c) 2026 TESSO contributors。
- 第三方 npm 与 Rust 依赖适用各自的许可证，汇总见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；它是组件清单而非法律意见，完整条款以各上游项目为准。
- 安全问题请按 [SECURITY.md](SECURITY.md) 私下报告，不要在公开 issue 中披露漏洞细节。
- 发布包为早期未签名构建；API Key 仅保存在会话级 `sessionStorage`，尚未接入系统安全存储，详见安全策略中的数据边界说明。
