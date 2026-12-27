# 第三方组件与许可证声明

TESSO 自身源代码按根目录 [`LICENSE`](LICENSE) 中的 MIT License 授权。第三方组件不因与 TESSO 一同分发而改为 MIT 许可，仍分别适用其上游许可证。本文件是便于查阅的汇总，**不是法律意见，也不替代上游随附的完整许可证、版权声明或其他通知**；如有冲突，以上游条款为准。

## 核查基线

- **npm**：依据 `package.json`、`package-lock.json`（lockfileVersion 3）及实际 `node_modules`。锁文件含 111 个第三方包条目；本机实际读取到 101 个包的 `package.json`，其版本和 `license` 字段均与锁文件一致，未发现锁文件之外的已安装包。其余 10 个是 `@tauri-apps/cli` 的其他平台可选二进制包（darwin、linux 及非 x64 Windows），本机未安装，保留锁文件记录的许可证字段。
- **Rust**：依据 `src-tauri/Cargo.toml`、`src-tauri/Cargo.lock`（version 4）和本机 Cargo registry。锁文件含工作区包 `tesso 0.1.0` 及 **438 个 crates.io 第三方包**。其中 425 个从已解包的 registry `Cargo.toml` 读取 `[package].license`；13 个未在本机解包的平台相关锁定项（`errno`、`foreign-types`、`foreign-types-shared`、`linux-raw-sys`、`openssl`、`openssl-macros`、`openssl-probe`、`openssl-sys`、`rustix`、`security-framework`、`security-framework-sys`、`tempfile`、`vcpkg`）使用 crates.io 对应版本的元数据补齐，13 个校验和均与 `Cargo.lock` 一致。下文对这批包标注 `†`。
- **范围**：版本事实以两份锁文件为准；Rust 锁文件包含跨平台、目标特定或可选依赖，不表示每个 crate 都进入任一安装包。本文件不覆盖 Android 宿主工程经 Gradle/Maven 解析的构件（`android/app/build.gradle`、`android/variables.gradle` 中另声明 AndroidX 等依赖）；若交付 Android 安装包，建议发布前单独补充其 Maven 许可证清单。

## 1. npm 组件

### 直接依赖

| 组件 | 锁定版本 | 用途 | 许可证标识（package.json 与锁文件一致） |
| --- | --- | --- | --- |
| `@capacitor/android` | 9.1.1 | 运行时依赖 | `MIT` |
| `@capacitor/core` | 9.1.1 | 运行时依赖 | `MIT` |
| `@capacitor/cli` | 9.1.1 | 开发依赖 | `MIT` |
| `@tauri-apps/cli` | 2.13.0 | 开发依赖 | `Apache-2.0 OR MIT`（双许可，任选其一） |

`@tauri-apps/cli` 随包提供 `LICENSE-APACHE-2.0` 和 `LICENSE-MIT`；其已安装的 `@tauri-apps/cli-win32-x64-msvc` 平台包同样声明 `Apache-2.0 OR MIT`。三个 `@capacitor/*` 包均随附 MIT `LICENSE`。运行时 npm 依赖树只有 `@capacitor/android`、`@capacitor/core` 和它们传递引入的 `tslib 2.9.1`（`0BSD`）；其余均为开发/构建期依赖。

### 关键传递依赖类别

- **Capacitor CLI 工具链**：`@ionic/cli-framework-output 2.2.8`、`@ionic/utils-array 2.1.6`、`@ionic/utils-fs 3.1.7`、`@ionic/utils-object 2.1.6`、`@ionic/utils-process 2.1.12`、`@ionic/utils-stream 3.1.7`、`@ionic/utils-subprocess 3.0.1`、`@ionic/utils-terminal 2.3.5`、`commander 12.1.0`、`debug 4.4.3` 均为 `MIT`；`tslib 2.9.1` 为 `0BSD`。
- **文件、归档与解包**：`fs-extra 11.4.1`、`jsonfile 6.2.1`、`universalify 2.0.1`、`minizlib 3.1.0`、`yauzl 2.10.0` 等为 `MIT`；`tar 7.5.24`、`minimatch 11.0.12`、`rimraf 6.1.4`、`glob 14.0.9`、`graceful-fs 4.2.12`、`minipass 7.1.3`、`lru-cache 11.6.0`、`path-scurry 3.0.3`、`yallist 5.0.0`、`chownr 3.0.0`、`@isaacs/nonrecursive-glob-match 1.1.0`、`package-json-from-dist 1.0.1` 为 `BlueOak-1.0.0`；`@isaacs/fs-minipass 4.0.1` 为 `ISC`。
- **plist、XML 与 Apple 工程文件处理**：`plist 3.1.1`、`simple-plist 1.3.1`、`bplist-creator 0.1.0`、`bplist-parser 0.3.2`、`@xmldom/xmldom 0.9.12`、`xml2js 0.6.2`、`xmlbuilder 15.1.1` 为 `MIT`；`sax 1.1.4` 为 `ISC`；`xcode 4.0.0` 与 `elementtree 0.1.7` 为 `Apache-2.0`；`native-run 2.1.0` 为 `MIT`。
- **CLI 辅助库**：`semver 7.8.6`、`ini 4.1.3`、`which 2.0.2`、`isexe 2.0.0`、`signal-exit 3.0.7`、`split2 4.2.0`、`inherits 2.0.4`、`at-least-node 1.0.0` 为 `ISC`；`kleur 4.1.5`、`prompts 2.4.2`、`sisteransi 1.0.5`、`env-paths 2.2.1`、`open 8.4.2`、`agent-cli-detector 0.1.8` 为 `MIT`；`big-integer 1.6.52`、`stream-buffers 2.2.0` 为 `Unlicense`。

### npm 许可证分布（按锁文件 `license` 原值）

| 标识 | 包数 | 相关包 |
| --- | ---: | --- |
| `MIT` | 72 | 运行时为 `@capacitor/android`、`@capacitor/core`；其余 70 个为开发依赖 |
| `ISC` | 10 | `@isaacs/fs-minipass`、`at-least-node`、`inherits`、`ini`、`isexe`、`sax`、`semver`、`signal-exit`、`split2`、`which` |
| `BlueOak-1.0.0` | 12 | `@isaacs/nonrecursive-glob-match`、`chownr`、`glob`、`graceful-fs`、`lru-cache`、`minimatch`、`minipass`、`package-json-from-dist`、`path-scurry`、`rimraf`、`tar`、`yallist` |
| `Apache-2.0 OR MIT` | 12 | `@tauri-apps/cli` 及其 11 个平台可选二进制包，同一版本 2.13.0 |
| `Unlicense` | 2 | `big-integer`、`stream-buffers` |
| `Apache-2.0` | 2 | `elementtree`、`xcode` |
| `0BSD` | 1 | `tslib`（Capacitor 的运行时传递依赖） |
| **合计** | **111** |  |

## 2. Rust 组件

### 直接依赖

| `Cargo.toml` 声明 | 锁定版本 | 用途 | 元数据中的许可证标识 |
| --- | --- | --- | --- |
| `tauri = { version = "2", features = [] }` | 2.13.0 | 运行时 | `Apache-2.0 OR MIT`（双许可，任选其一） |
| `tauri-build = { version = "2", features = [] }` | 2.8.0 | 构建依赖 | `Apache-2.0 OR MIT`（双许可，任选其一） |
| `serde = { version = "1", features = ["derive"] }` | 1.0.230 | 运行时 | `MIT OR Apache-2.0`（双许可，任选其一） |
| `serde_json = "1"` | 1.0.157 | 运行时 | `MIT OR Apache-2.0`（双许可，任选其一） |
| `reqwest = { version = "0.12", default-features = false, features = ["json", "native-tls"] }` | 0.12.28 | 运行时（直接） | `MIT OR Apache-2.0`（双许可，任选其一） |

说明：`Cargo.lock` 还通过 `tauri 2.13.0` 传递解析出 `reqwest 0.13.5`，其许可证同样为 `MIT OR Apache-2.0`。`tauri 2.13.0` 与 `tauri-build 2.8.0` 的上游包均实际包含 `LICENSE-APACHE-2.0` 与 `LICENSE-MIT`；它们不是单一 MIT 许可。直接依赖 `serde`、`serde_json`、`reqwest` 的 registry 包也同时包含 `LICENSE-APACHE` 与 `LICENSE-MIT`。

### 关键传递依赖类别

- **Tauri 运行时、窗口与 WebView**：`tauri-runtime 2.13.0`、`tauri-runtime-wry 2.13.0`、`wry 0.58.2`、`muda 0.22.2` 为 `Apache-2.0 OR MIT`；`tao 0.38.0` 为 `Apache-2.0`；`tray-icon 0.27.0` 为 `MIT OR Apache-2.0`；`raw-window-handle 0.6.2` 为 `MIT OR Apache-2.0 OR Zlib`；`webview2-com 0.39.1`、`webview2-com-sys 0.39.1`、`webview2-com-macros 0.8.1` 为 `MIT`；`windows 0.62.2`、`windows-core 0.62.2` 及各版本 `windows-sys`、`windows-targets` 等 Windows 绑定为 `MIT OR Apache-2.0`。
- **Tauri 构建、代码生成与过程宏**：`tauri-codegen 2.8.0`、`tauri-macros 2.8.0`、`tauri-utils 2.11.0` 为 `Apache-2.0 OR MIT`；`tauri-winres 0.3.7`、`embed-resource 3.0.12` 为 `MIT`；`proc-macro2 1.0.107`、`quote 1.0.47`、`syn 2.0.119` 与 `syn 3.0.10` 为 `MIT OR Apache-2.0`；`toml 1.2.3+spec-1.1.0` 为 `MIT OR Apache-2.0`。
- **Serde / JSON 序列化生态**：`serde_core 1.0.230`、`serde_derive 1.0.230`、`itoa 1.0.19` 为 `MIT OR Apache-2.0`；`ryu 1.0.23` 为 `Apache-2.0 OR BSL-1.0`；`memchr 2.8.4` 为 `Unlicense OR MIT`；`zmij 1.0.23` 为 `MIT`。此外 `serde_with 3.25.0` 为 `MIT OR Apache-2.0`，`serde_urlencoded 0.7.1` 为 `MIT/Apache-2.0`。
- **HTTP、异步运行时与 TLS（`reqwest` 及 `tauri` 的 HTTP 栈）**：`hyper 1.13.1`、`hyper-util 0.1.22`、`tokio 1.54.1`、`tokio-native-tls 0.3.1`、`tokio-util 0.7.20`、`tower 0.5.3`、`tower-http 0.6.11`、`tower-layer 0.3.3`、`tower-service 0.3.3`、`http-body 1.1.0`、`http-body-util 0.1.5` 为 `MIT`；`http 1.6.0`、`native-tls 0.2.18` 为 `MIT OR Apache-2.0`；`hyper-tls 0.6.0` 为 `MIT/Apache-2.0`；`sync_wrapper 1.0.3` 为 `Apache-2.0`。Windows 的 `native-tls` 后端 `schannel 0.1.31` 为 `MIT`；锁文件也保留 OpenSSL 分支：`openssl 0.10.82`† 为 `Apache-2.0`，`openssl-sys 0.9.118`† 为 `MIT`，`openssl-macros 0.1.1`† 与 `foreign-types 0.3.2`†、`foreign-types-shared 0.1.1`† 为 `MIT/Apache-2.0`，`openssl-probe 0.2.2`† 为 `MIT OR Apache-2.0`。
- **URL、编码与 Unicode**：`url 2.5.9`、`idna 1.1.0` 为 `MIT OR Apache-2.0`；`icu_normalizer 2.4.0`、`icu_properties 2.4.0` 等 ICU4X 组件为 `Unicode-3.0`；`base64 0.22.1`、`0.23.1` 为 `MIT OR Apache-2.0`；`bytes 1.12.2` 为 `MIT`；`percent-encoding 2.3.2`、`form_urlencoded 1.2.3` 为 `MIT OR Apache-2.0`；`unicode-ident 1.0.27` 为 `(MIT OR Apache-2.0) AND Unicode-3.0`。
- **压缩与图像资源**：`flate2 1.1.11`、`png 0.18.1` 为 `MIT OR Apache-2.0`；`miniz_oxide 0.8.9` 与 `0.9.1` 为 `MIT OR Zlib OR Apache-2.0`；`zlib-rs 0.6.9` 为 `Zlib`；`brotli 9.1.5` 为 `BSD-3-Clause AND MIT`；`brotli-decompressor 6.4.2` 为 `BSD-3-Clause/MIT`；`alloc-no-stdlib 3.0.0`、`alloc-stdlib 0.3.0` 为 `BSD-3-Clause`；`ico 0.6.0` 为 `MIT`。
- **构建工具、压缩辅助与其他**：`cc 1.14.0`、`pkg-config 0.3.34`、`getrandom 0.3.4` 与 `0.4.4`、`flate2` 等构建/基础库多为 `MIT OR Apache-2.0`；`vcpkg 0.2.15`† 为 `MIT/Apache-2.0`；`walkdir 2.5.1`、`same-file 1.0.6` 为 `Unlicense/MIT`；`foldhash 0.2.0` 为 `Zlib`；`libloading 0.9.1` 为 `ISC`；`adler2 2.0.1` 为 `0BSD OR MIT OR Apache-2.0`；`dunce 1.0.5` 为 `CC0-1.0 OR MIT-0 OR Apache-2.0`；`target-lexicon 0.13.5` 为 `Apache-2.0 WITH LLVM-exception`；`num_enum 0.7.6`、`num_enum_derive 0.7.6` 为 `BSD-3-Clause OR MIT OR Apache-2.0`。
- **其他平台相关锁定项**：Linux/GTK 的 `gtk 0.19.0`、`webkit2gtk 3.1.0`、`gdk 0.19.0`、`glib 0.22.11`、`cairo-rs 0.22.11` 为 `MIT`，`rustix 1.1.6`†、`linux-raw-sys 0.12.1`† 为 `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT`；Android 的 `jni 0.21.1` 为 `MIT/Apache-2.0`，`ndk 0.9.0`、`ndk-sys 0.6.0+11769913` 为 `MIT OR Apache-2.0`；Apple 的 `objc2 0.6.5`、`objc2-foundation 0.3.2` 为 `MIT`，`objc2-app-kit 0.3.2` 为 `Zlib OR Apache-2.0 OR MIT`，`security-framework 3.7.0`†、`security-framework-sys 2.17.0`† 为 `MIT OR Apache-2.0`。这些依赖是否进入具体产物取决于目标平台和启用特性。

### 需要特别留意的许可证标识

- **仅声明 `MPL-2.0` 的 5 个包**：`cssparser 0.38.0`、`cssparser-macros 0.7.1`、`dtoa-short 0.3.5`、`option-ext 0.2.0`、`selectors 0.41.0`。它们不是 MIT 或 Apache 双许可，使用与分发时请遵循上游 MPL-2.0 条款。
- **含 LGPL 选项的三选一表达式**：`r-efi 5.3.0`、`r-efi 7.2.0` 的上游元数据为 `MIT OR Apache-2.0 OR LGPL-2.1-or-later`，不能只写成 MIT/Apache 双许可；`ryu 1.0.23` 为 `Apache-2.0 OR BSL-1.0`。
- **并列或组合条件**：`brotli` 为 `BSD-3-Clause AND MIT`，`dpi 0.1.2` 为 `Apache-2.0 AND MIT`，`unicode-ident` 为 `(MIT OR Apache-2.0) AND Unicode-3.0`；`AND` 与 `OR` 的含义不同，不能把 `AND` 简化为任选其一。
- **仅声明 Apache 系许可证**：`openssl`†、`sync_wrapper`、`tao` 为 `Apache-2.0`；`target-lexicon` 为 `Apache-2.0 WITH LLVM-exception`。

### Rust 许可证分布（438 个 crates.io 第三方包）

下表按 registry `Cargo.toml` 或上述同版本上游元数据的 `license` 字符串原样统计，不合并大小写、顺序、空格或旧式斜杠写法；`/` 是部分旧 crate 的原始元数据写法。标 `†` 的 13 个包见“核查基线”。

| 许可证标识（元数据原值） | 包数 |
| --- | ---: |
| `MIT OR Apache-2.0` | 195 |
| `MIT` | 99 |
| `Apache-2.0 OR MIT` | 38 |
| `Unicode-3.0` | 18 |
| `MIT/Apache-2.0` | 17 |
| `Zlib OR Apache-2.0 OR MIT` | 17 |
| `Unlicense OR MIT` | 14 |
| `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` | 5 |
| `MPL-2.0` | 5 |
| `Apache-2.0` | 3 |
| `Apache-2.0/MIT` | 3 |
| `BSD-3-Clause` | 2 |
| `BSD-3-Clause OR MIT OR Apache-2.0` | 2 |
| `MIT OR Apache-2.0 OR LGPL-2.1-or-later` | 2 |
| `MIT OR Apache-2.0 OR Zlib` | 2 |
| `MIT OR Zlib OR Apache-2.0` | 2 |
| `Unlicense/MIT` | 2 |
| `Zlib` | 2 |
| `(MIT OR Apache-2.0) AND Unicode-3.0` | 1 |
| `0BSD OR MIT OR Apache-2.0` | 1 |
| `Apache-2.0 / MIT` | 1 |
| `Apache-2.0 AND MIT` | 1 |
| `Apache-2.0 OR BSL-1.0` | 1 |
| `Apache-2.0 WITH LLVM-exception` | 1 |
| `BSD-3-Clause AND MIT` | 1 |
| `BSD-3-Clause/MIT` | 1 |
| `CC0-1.0 OR MIT-0 OR Apache-2.0` | 1 |
| `ISC` | 1 |
| **合计** | **438** |

## 3. 获取完整条款与维护说明

- 每个 npm 包的许可证全文、版权行和通知以上游包内文件及其代码仓库为准；已解包的 Rust crate 的完整条款位于 registry 源码目录中的 `LICENSE*`、`NOTICE*` 等文件，其余以上游发布包为准。本文件不复制成百上千份全文。
- `package-lock.json` 与 `src-tauri/Cargo.lock` 是依赖版本的事实来源；`package.json` 和 `Cargo.toml` 只给出声明范围。升级、替换依赖或改变启用特性后，应重新核对锁文件与上游许可证。
- 本文件仅汇总主要组件、传递依赖类别和全量标识统计，不构成法律意见；对外分发时请同时保留适用的版权、许可证及其他通知。
