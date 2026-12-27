<p align="center">
  <strong>English</strong> &nbsp;·&nbsp; <a href="README.md">简体中文</a>
</p>

<p align="center">
  <img src="web/favicon.svg" width="112" height="112" alt="TESSO logo" />
</p>

<h1 align="center">TESSO</h1>

<p align="center">
  <strong>A local-first AI workspace for writing, organizing, and editing text of every kind</strong><br />
  Web · Windows · Android
</p>

<p align="center">
  <a href="https://zfan241013-ops.github.io/tesso/"><strong>Live Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/zfan241013-ops/tesso/releases/tag/v0.1.0"><strong>Downloads</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/zfan241013-ops/tesso"><strong>GitHub</strong></a>
</p>

<p align="center">
  <img src="docs/screenshots/home.png" alt="TESSO desktop home screen" />
</p>

TESSO brings **source gathering, idea development, drafting and editing, and an AI assistant** together in one quiet workspace. It is designed for long-form writing, reports, proposals, emails, scripts, study notes, and other kinds of text.

It is built on two principles: **content stays on your device by default**, and **AI only offers suggestions—it never rewrites your text without your approval**.

> White paper as the canvas, a single wave of ink as the stroke. The TESSO logo uses only pure black and white: the lift, press, and tapered finish of one calligraphic stroke—like ink gliding over paper, or the wake left by a passing boat.

Current version: `0.1.0`

---

## Demo

<p align="center">
  <img src="docs/demo/tesso-demo.gif" alt="TESSO demo walkthrough" />
</p>

## Core features

### Writing & editing

- A three-column workspace designed for Windows-width screens: **Ideas & Sources / Editor / AI Assistant**. On Android-width screens, it switches automatically to separate sections.
- Rich-text editing: headings, bold, italic, underline, strikethrough, text color, highlight, block quotes, alignment, indentation, ordered and unordered lists, and links.
- Insert editable 3×3 tables and dividers, add superscript and subscript, and move between cells in a table with `Tab`.
- Cut, copy, paste, select all, undo and redo, paste cleanup, and find and replace.
- Real-time word and character counts and reading-time estimates, plus autosave that coalesces updates per animation frame and writes when idle.
- Import from Markdown and export to Markdown or TXT.

### Projects, ideas & references

- Projects and standalone documents live together and can be searched, filtered, created, renamed, and deleted.
- Each project can have a description, shared notes, and project references, while each document can have its own ideas, scattered notes, and reference sources.
- **Add Reference** supports importing local HTML files: it detects the page title, prefers the body of an `article` or `main` element, keeps paragraphs, lists, quotations, links, and tables, and removes scripts, styles, navigation, and images.
- Imported body text can be expanded and read in the reference card.

### AI assistant

- Chat assistant and quick writing tools, with support for DeepSeek, OpenAI, and custom Chat Completions-compatible APIs.
- DeepSeek supports `deepseek-chat` and `deepseek-reasoner`.
- AI edits first appear as a **suggestion preview** and are written to the document only after the author approves them.
- Supports connection testing, model selection, and rules for the output language.
- The request log keeps the latest 80 requests with their document, action, provider, model, elapsed time, token usage, and success or failure; it can be cleared at any time. Refer to your provider's bill for costs.

### Data & local-first

- This version requires no TESSO account and does not rely on a cloud database.
- Documents, projects, ideas, sources, AI conversations, and settings are stored on this device in your browser's `localStorage`.
- Export all data to a JSON backup in one click, and restore from a local backup.
- API keys are stored per provider in session-scoped `sessionStorage` and are cleared when the current session ends.
- Windows and Android each keep their own local data; **there is no cross-device sync**.
- This version does not include DOCX, cloud attachments, or online collaboration. For important data, export a JSON backup regularly.

### Interface & personalization

- A minimal black-and-white brand identity with light and dark themes; your theme choice persists.
- The global font selection offers 13 sans-serif, Songti, and calligraphic typefaces, including Microsoft YaHei UI, Noto Sans, DengXian, STXihei, SimSun, Noto Serif, FangSong, KaiTi, LXGW WenKai, and LiShu. The chosen font applies to both the interface and body text.
- Overall page scale can be set to 90% / 100% / 110% / 120%, and body text size is configured separately.
- The desktop sidebar is resizable. Motion for saves, page switches, buttons, messages, and AI results is restrained and respects the system's reduced-motion setting.
- The **File** and **About** menus at the top offer New, Open, Save, Save As, Export, backup and restore, application settings, Check for Updates, and a link to the GitHub repository.

---

## Quick start

### Requirements

- [Node.js](https://nodejs.org/) 18 or later. Running the web app requires only Node.js; no dependency installation is needed.

### Start the web workspace

From the repository root, run:

```powershell
npm run serve
```

Or run the server directly:

```powershell
node web/serve.mjs
```

Then open <http://127.0.0.1:4173>.

- Opening `web/index.html` directly in a browser (for example, by double-clicking it) gives you basic editing and demo mode.
- For real AI requests, start the app with `node web/serve.mjs`: DeepSeek requests go through the built-in same-origin proxy, avoiding browser CORS restrictions.
- You can change the port with the `PORT` environment variable; the default is `4173`.

### Configure AI

Open **AI settings** in the app (or use the settings button in the AI panel on the right):

1. Choose `DeepSeek`, `OpenAI`, or a custom compatible API as the provider.
2. For DeepSeek, keep the endpoint at `https://api.deepseek.com` and choose `deepseek-chat` or `deepseek-reasoner`.
3. Enter your API key, click **Test Connection**, and save after the test succeeds.
4. A custom service requires a Chat Completions-compatible endpoint, a model name, and an API key.

If you use a DeepSeek enterprise proxy, you can override the upstream URL for the web proxy service with an environment variable:

```powershell
$env:DEEPSEEK_API_URL = "https://your-deepseek-proxy.example/chat/completions"
npm run serve
```

> Do not put API keys in the repository, scripts, or screenshots. The current version is not yet integrated with system secure storage; keys are kept only for the current session.

---

## Architecture

| Layer | Implementation |
| --- | --- |
| Web frontend | Vanilla HTML / CSS / JavaScript (ES modules); no front-end framework and no separate build step |
| Local server | Node.js built-in `http` module, serving static assets and a same-origin DeepSeek proxy |
| Windows desktop shell | Tauri 2 + Rust; the `proxy_chat` command handles native AI request forwarding |
| Android app | Capacitor 9.1.1, using `CapacitorHttp` for native network requests |
| Data storage | Browser `localStorage` (documents and settings) and `sessionStorage` (session-scoped keys) |
| Updates & repository configuration | `web/version.json` provides the version manifest, download URL, and repository URL |

The web, desktop, and Android apps share the same front-end source, so the interface and interactions stay consistent. Desktop and mobile add only the platform shell and native networking.

---

## Project structure

```text
.
├─ web/                  Front-end source, brand logo, and local server
│  ├─ index.html
│  ├─ styles.css
│  ├─ app.js
│  ├─ i18n.js
│  ├─ serve.mjs
│  ├─ version.json
│  └─ favicon.svg       Logo source (SVG)
├─ src-tauri/            Tauri 2 desktop shell
│  ├─ src/              Rust entry point and the proxy_chat command
│  ├─ icons/icon.ico    Multi-size Windows icon
│  ├─ tauri.conf.json
│  ├─ Cargo.toml
│  └─ Cargo.lock
├─ android/             Capacitor Android project and launcher icons for each density
├─ docs/
│  ├─ screenshots/      README screenshots
│  ├─ demo/             README demo GIF and poster
│  └─ launch/           Launch drafts for V2EX, SSPAI, Show HN, and X
├─ releases/            Local build artifacts (not tracked by Git)
├─ work/                Local verification scripts, screenshots, and temporary data (not tracked by Git)
├─ package.json         npm scripts and Tauri / Capacitor development dependencies
├─ package-lock.json
├─ capacitor.config.json
└─ .gitignore
```

Notes:

- The logo source is `web/favicon.svg`. The Windows icon is generated at `src-tauri/icons/icon.ico`, and the Android icons for each density are in `android/app/src/main/res/mipmap-*`.
- To stay compatible with existing local data and upgrades from earlier versions, internal package/app IDs, the local data directory name, and `localStorage` keys retain their legacy identifiers. These are invisible compatibility details; the user-facing brand is always **TESSO**.
- `releases/` and `work/` are ignored by default; the GitHub repository stores only source code, configuration, and documentation assets.

---

## Desktop & mobile builds

### Windows (Tauri)

You will need Node.js, Rust (with the MSVC toolchain), and NSIS. The Tauri CLI is installed by `npm install`. From the repository root, run:

```powershell
npm install
npx tauri build --bundles nsis
```

Build artifacts are usually written under `src-tauri/target/release/bundle/`. You can copy the generated installer to your local `releases/` directory for safekeeping; that directory is not committed to Git.

### Android (Capacitor)

You will need Node.js, JDK 21, and the Android SDK (minimum Android 8.0 / API 26). From the repository root, run:

```powershell
npm install
npx cap sync android
Set-Location android
.\gradlew.bat :app:assembleDebug
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. Android debug signing is intended only for installation and testing, not for app store distribution.

Build toolchains, SDKs, signing configurations, and generated content such as `src-tauri/gen`, `android/.gradle`, `android/app/build`, and `android/app/src/main/assets/public` are not tracked in the repository.

### Version & release status

- The current version is `0.1.0`, in early development. The GitHub Release is marked as a **Pre-release**.
- On 2026-12-27, the Windows x64 and Android builds were rebuilt from the current TESSO source and attached to [GitHub Release v0.1.0](https://github.com/zfan241013-ops/tesso/releases/tag/v0.1.0):
  - `TESSO-Windows-0.1.0-x64-setup.exe`: a per-user NSIS installer. Double-click to install; no administrator rights are required.
  - `TESSO-Windows-0.1.0-portable.exe`: a portable build that requires no installation.
  - `TESSO-Android-0.1.0-debug.apk`: an Android Debug-signed test build for Android 8.0 (API 26) or later, package name `com.newswriter.app`. It is intended for installation testing only, not for app-store distribution.
  - The SHA-256 checksums for all three packages are listed in `releases/SHA256SUMS.txt`. The Windows packages are not commercially code-signed, so SmartScreen may appear on first launch.

---

## Data & backup

- Application data is stored in the local storage of your current browser profile. Before clearing browser data, uninstalling the app, or switching devices, use **File → Back Up All Data** to export a JSON backup.
- **File → Restore Local Backup** replaces the documents, projects, and settings in your current workspace with the contents of the backup.
- The current backup format is designed for TESSO `0.1.0`; make sure you select the correct backup file before restoring.
- AI requests are sent to the provider you configured only when you start a conversation or invoke a tool. Avoid putting sensitive information in documents that you would not want sent to the model service.

---

## Not yet implemented

The following capabilities are planned for future work and are not yet available in the current version:

- SQLite local database and schema migrations.
- API keys in system secure storage (the OS credential vault).
- DOCX import and export.
- Images, attachments, version history, and advanced fact and citation verification workflows.
- Sync between Windows and Android — explicitly ruled out for the first version by product decision.

---

## Design language

- **Name:** TESSO
- **Logo:** a single ink wave in pure black and white, with no gradients, shadows, or decorative color.
- **Character:** quiet, restrained, and leaving as much space as possible for the words.

<p>
  <img src="web/favicon.svg" width="56" height="56" alt="TESSO" />
</p>

---

## License & security

- The project's source code is released under the [MIT License](LICENSE), Copyright (c) 2026 TESSO contributors.
- Third-party npm and Rust dependencies are governed by their respective licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for a summary. It is a component inventory, not legal advice; the full terms of each upstream project apply.
- Report security issues privately as described in [SECURITY.md](SECURITY.md); do not disclose vulnerability details in a public issue.
- Release packages are early, unsigned builds. API keys are kept only in session-scoped `sessionStorage` and are not yet stored in OS secure storage; see the [security policy](SECURITY.md) for details on the data boundary.
