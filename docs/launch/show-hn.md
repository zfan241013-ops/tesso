# Show HN 发布稿

- 语言：English
- 发布形式：Show HN 文字帖。把 `Title` 下的一整行填入 HN 的 title 栏；把 `First comment` 下的内容作为第一条评论发布。HN 正文是纯文本格式，以下已使用裸链接与四空格代码块，请勿改粘成 Markdown 链接。
- 发布前：复测 Live Demo 与 Demo GIF 链接可打开，并重读 HN Guidelines 与 Show HN Guidelines。不要向任何人请求 upvote 或分享投票链接。

## Title

Show HN: Tesso – A local-first AI writing workspace that asks before editing

## First comment

Hi HN, I'm an independent developer and I built TESSO, a local-first AI writing workspace for drafting, organizing, and editing text. It brings project materials, notes, a rich-text editor, and an AI assistant into one place for long-form writing, reports, proposals, emails, scripts, and study notes.

I started it out of a recurring annoyance: my sources, outline, draft, and AI chat lived in different apps, so moving between them meant copying text all day. With AI editing, I also wanted more control. Often I want a suggestion on one paragraph, not a silent rewrite of my draft.

Two choices define TESSO:

1. AI proposes, I decide. AI edits are shown as a suggestion preview first. Nothing enters the body until the author confirms it. That applies to both the chat assistant and the quick writing tools. The AI can still help me draft and revise, but it doesn't get the last word on my text.

2. Local-first storage. Documents, projects, ideas, sources, AI conversations, and settings are stored in browser localStorage on this device. There is no TESSO account and no TESSO cloud database. I can export everything to a JSON backup and restore it later. To be clear, this is not an offline LLM: when I ask AI for help, the relevant text is sent to the provider I configured. It works with DeepSeek, OpenAI, or a custom Chat Completions-compatible endpoint using my own API key. The key is kept in sessionStorage for the current session, not in an OS keychain yet. Windows and Android do not sync; each keeps its own local data.

Under the hood, the frontend is vanilla HTML, CSS, and JavaScript (ES modules), with no frontend framework and no build step. The Windows app is a Tauri 2 shell with a small Rust layer for native AI requests. The Android source uses Capacitor. For the web version, a small Node.js http server serves the files and proxies DeepSeek requests to avoid browser CORS issues.

Status: v0.1.0 (Windows and Android pre-release), early, MIT licensed, maintained by me as an independent project.

GitHub: https://github.com/zfan241013-ops/tesso
Live demo: https://zfan241013-ops.github.io/tesso/
Demo GIF (recorded in the app's local demo mode): https://raw.githubusercontent.com/zfan241013-ops/tesso/main/docs/demo/tesso-demo.gif
Release (Windows x64 and Android): https://github.com/zfan241013-ops/tesso/releases/tag/v0.1.0
Android test APK: https://github.com/zfan241013-ops/tesso/releases/download/v0.1.0/TESSO-Android-0.1.0-debug.apk

The release includes a per-user NSIS installer and a portable exe for Windows. The Windows build is unsigned, so SmartScreen may warn on first run. There is also an Android build, now rebuilt under the TESSO brand, but it is a Debug-signed test APK only: Android 8.0 (API 26) minimum, for installation testing and not for app store release. SHA-256 checksums for all three packages are in the release.

What is not there yet: DOCX import or export, images or attachments, version history, real-time collaboration, and cross-device sync. Sync is deliberately out of scope for v1. SQLite storage and an OS keychain are also not there yet; the current build uses localStorage and sessionStorage, with manual JSON backups. AI output can be wrong and still needs checking.

To run the web version locally with Node 18 or newer:

    git clone https://github.com/zfan241013-ops/tesso.git
    cd tesso
    npm run serve

Then open http://127.0.0.1:4173.

I'd especially value feedback on the preview-then-confirm flow: does it help you stay in control, or does it add friction to real revision work? I'm also curious whether local storage plus manual JSON backups is acceptable for your writing, and what would have to exist before you would use this for daily work. Comments here or issues on GitHub are both welcome. Thanks for taking a look.
