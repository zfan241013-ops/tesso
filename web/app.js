import { UI_TEXT_EN, UI_TEXT_PATTERNS_EN } from "./i18n.js";

const DB_KEY = "newswriter-workspace-v1";
const DATABASE_VERSION = 2;
const LEGACY_DRAFT_KEY = "moga-draft-v1";
const AI_CONFIG_KEY = "newswriter-ai-config-v1";
const LEGACY_AI_CONFIG_KEY = "moga-ai-config-v1";
const AI_KEY_PREFIX = "newswriter-ai-key:";
const LEGACY_AI_KEY_PREFIX = "moga-ai-key-v1:";
const THEME_KEY = "newswriter-theme";
const SHORTCUT_KEY = "newswriter-shortcuts-v1";
const THEME_OPTIONS = new Set([
  "light",
  "google-blue",
  "google-teal",
  "google-green",
  "google-amber",
  "google-orange",
  "google-red",
  "google-pink",
  "google-purple",
  "google-indigo",
  "dark",
]);
const SHORTCUT_ACTIONS = [
  { id: "undo", label: "撤销", defaultValue: "Ctrl + Z" },
  { id: "redo", label: "重做", defaultValue: "Ctrl + Y" },
  { id: "cut", label: "剪切", defaultValue: "Ctrl + X" },
  { id: "copy", label: "复制", defaultValue: "Ctrl + C" },
  { id: "paste", label: "粘贴", defaultValue: "Ctrl + V" },
  { id: "select-all", label: "全选正文", defaultValue: "Ctrl + A" },
  { id: "bold", label: "加粗", defaultValue: "" },
  { id: "italic", label: "斜体", defaultValue: "" },
  { id: "underline", label: "下划线", defaultValue: "" },
  { id: "strike-through", label: "删除线", defaultValue: "" },
  { id: "text-color", label: "文字颜色", defaultValue: "" },
  { id: "highlight-color", label: "高亮颜色", defaultValue: "" },
  { id: "clear-format", label: "清除格式", defaultValue: "" },
  { id: "format-painter", label: "格式刷", defaultValue: "" },
];
const DEFAULT_SHORTCUTS = Object.fromEntries(
  SHORTCUT_ACTIONS.map((action) => [action.id, action.defaultValue]),
);
const EDITOR_FONT_SIZE_KEY = "newswriter-editor-font-size";
const GLOBAL_FONT_KEY = "newswriter-global-font";
const PAGE_SIZE_KEY = "newswriter-page-size";
const LANGUAGE_KEY = "newswriter-language";
const DEFAULT_LANGUAGE_VERSION_KEY = "newswriter-language-default-v2";
const LAYOUT_KEY = "newswriter-layout";
const ARTICLE_STATUS_LABELS = Object.freeze({
  draft: "草稿",
  reviewing: "审阅中",
  completed: "已完成",
});
const SELECT_OPTION_COLORS = Object.freeze({
  appearanceThemeInput: {
    light: "#fafaf8",
    "google-red": "#cf6963",
    "google-orange": "#d58a50",
    "google-amber": "#c3a05a",
    "google-green": "#5f9673",
    "google-teal": "#589b95",
    "google-blue": "#5f84bd",
    "google-indigo": "#6870b7",
    "google-purple": "#8970b5",
    "google-pink": "#bd7095",
    dark: "#272727",
  },
  sourceVerificationInput: {
    unverified: "#92928e",
    verified: "#4d735d",
    disputed: "#984b47",
  },
  sourceOwnerInput: {
    article: "#77717f",
    project: "#7b5987",
  },
  pageFontSizeInput: {
    compact: "#898986",
    standard: "#5d5d59",
    large: "#4f7280",
    extra: "#635b7a",
  },
  languageInput: {
    "zh-CN": "#77717f",
    en: "#5f84bd",
  },
  providerInput: {
    deepseek: "#4f6fd8",
    qwen: "#6558b8",
    zhipu: "#466fb6",
    moonshot: "#535353",
    siliconflow: "#7c5ab0",
    openai: "#438d78",
    gemini: "#5a7fc2",
    custom: "#77717f",
  },
});
const FONT_STACKS = {
  yahei:
    '"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Segoe UI", sans-serif',
  noto:
    '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei UI", sans-serif',
  dengxian:
    '"DengXian", "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", sans-serif',
  stxihei:
    '"STXihei", "PingFang SC", "Microsoft YaHei UI", "Noto Sans SC", sans-serif',
  youyuan:
    '"YouYuan", "Yuanti SC", "Microsoft YaHei UI", "PingFang SC", sans-serif',
  jhenghei:
    '"Microsoft JhengHei UI", "Microsoft JhengHei", "Microsoft YaHei UI", "PingFang SC", sans-serif',
  song:
    '"SimSun", "Songti SC", "STSong", "Noto Serif SC", serif',
  notoSerif:
    '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", serif',
  fangsong:
    '"FangSong", "STFangsong", "FangSong_GB2312", "Songti SC", serif',
  kai:
    '"KaiTi", "STKaiti", "Kaiti SC", "Microsoft YaHei UI", serif',
  stkaiti:
    '"STKaiti", "Kaiti SC", "KaiTi", "Noto Serif SC", serif',
  lxgw:
    '"LXGW WenKai", "LXGW WenKai Screen", "KaiTi", "STKaiti", serif',
  lisu:
    '"LiSu", "STLiti", "LiSu Pro", "STKaiti", serif',
};

const AI_PROVIDERS = {
  deepseek: {
    label: "DeepSeek",
    endpoint: "https://api.deepseek.com",
    model: "",
    hint: "DeepSeek 使用 OpenAI 兼容接口，请填写账号可用的模型名称。",
  },
  openai: {
    label: "OpenAI",
    endpoint: "https://api.openai.com/v1",
    model: "",
    hint: "OpenAI 请求由浏览器直接发送。公开部署时应改用服务端代理。",
  },
  qwen: {
    label: "通义千问 Qwen",
    endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    model: "",
    hint: "通义千问使用 DashScope 的 OpenAI 兼容接口，请填写账号可用的模型名称。",
  },
  zhipu: {
    label: "智谱 GLM",
    endpoint: "https://open.bigmodel.cn/api/paas/v4",
    model: "",
    hint: "智谱开放平台使用 v4 兼容接口，模型需与账号权限匹配。",
  },
  moonshot: {
    label: "Kimi / Moonshot",
    endpoint: "https://api.moonshot.cn/v1",
    model: "",
    hint: "Kimi 使用 Moonshot API，请填写账号可用的模型名称。",
  },
  siliconflow: {
    label: "硅基流动 SiliconFlow",
    endpoint: "https://api.siliconflow.cn/v1",
    model: "",
    hint: "硅基流动使用 OpenAI 兼容接口，模型名需填写平台中的完整 ID。",
  },
  gemini: {
    label: "Google Gemini",
    endpoint: "https://generativelanguage.googleapis.com/v1beta/openai",
    model: "",
    hint: "Gemini 使用 Google 的 OpenAI 兼容端点，API Key 由浏览器直接发送。",
  },
  custom: {
    label: "自定义接口",
    endpoint: "",
    model: "",
    hint: "填写 OpenAI Chat Completions 兼容接口。跨域受限时请使用同源代理。",
  },
};

const STATUS_LABELS = {
  draft: "草稿",
  reviewing: "审阅中",
  completed: "已完成",
};

const BUILT_IN_TEST_PROJECT_IDS = new Set(["project-public-forum"]);
const BUILT_IN_TEST_ARTICLE_IDS = new Set(["article-commentary", "article-city-space"]);
const BUILT_IN_TEST_SOURCE_IDS = new Set(["source-project-1", "source-article-1"]);

const AI_CALL_KIND_LABELS = {
  chat: "对话助手",
  outline: "生成大纲",
  "connection-test": "连接测试",
  "tool:continue": "续写",
  "tool:rewrite": "改写",
  "tool:polish": "润色",
  "tool:expand": "扩写",
  "tool:shorten": "缩写",
  "tool:tone": "调整语气",
  "tool:title": "生成标题",
  "tool:challenge": "检查逻辑",
};

const wordSegmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("zh-CN", { granularity: "word" })
    : null;

const VERIFICATION_LABELS = {
  unverified: "待确认",
  verified: "已确认",
  disputed: "有争议",
};

const nowIso = () => new Date().toISOString();
const createId = (prefix) =>
  `${prefix}-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;

function createArticle({ projectId = null, title = "未命名文档" } = {}) {
  const timestamp = nowIso();
  return {
    id: createId("article"),
    projectId,
    title,
    content: "",
    status: "draft",
    idea: {
      topic: "",
      thesis: "",
      angle: "",
      audience: "",
      tone: "冷静、准确",
      notes: "",
      outline: "",
    },
    sources: [],
    chat: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

function createProject({ name = "未命名项目", description = "", notes = "" } = {}) {
  const timestamp = nowIso();
  return {
    id: createId("project"),
    name,
    description,
    notes,
    pinned: false,
    sources: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

function createDefaultDatabase() {
  return {
    version: DATABASE_VERSION,
    projects: [],
    articles: [],
    aiCalls: [],
    activeArticleId: "",
  };
}

function normalizeIdea(idea = {}) {
  return {
    topic: String(idea.topic || ""),
    thesis: String(idea.thesis || ""),
    angle: String(idea.angle || ""),
    audience: String(idea.audience || ""),
    tone: String(idea.tone || "冷静、准确"),
    notes: String(idea.notes || ""),
    outline: String(idea.outline || ""),
  };
}

function normalizeSource(source = {}) {
  const timestamp = nowIso();
  return {
    id: source.id || createId("source"),
    title: String(source.title || "未命名资料"),
    url: String(source.url || ""),
    publisher: String(source.publisher || ""),
    notes: String(source.notes || ""),
    verification: VERIFICATION_LABELS[source.verification] ? source.verification : "unverified",
    fileName: String(source.fileName || ""),
    htmlContent: source.htmlContent ? sanitizeEditorHtml(String(source.htmlContent)) : "",
    createdAt: source.createdAt || timestamp,
    updatedAt: source.updatedAt || timestamp,
  };
}

function normalizeArticle(article = {}) {
  const fallback = createArticle({ projectId: article.projectId || null });
  return {
    ...fallback,
    ...article,
    id: article.id || fallback.id,
    title: String(article.title || "未命名文档"),
    content: String(article.content || ""),
    status: STATUS_LABELS[article.status] ? article.status : "draft",
    idea: normalizeIdea(article.idea),
    sources: Array.isArray(article.sources) ? article.sources.map(normalizeSource) : [],
    chat: Array.isArray(article.chat)
      ? article.chat
          .filter((message) => ["user", "assistant"].includes(message.role))
          .map((message) => ({
            id: message.id || createId("message"),
            role: message.role,
            content: String(message.content || ""),
            createdAt: message.createdAt || nowIso(),
          }))
      : [],
    createdAt: article.createdAt || fallback.createdAt,
    updatedAt: article.updatedAt || fallback.updatedAt,
  };
}

function isBlankPlaceholderArticle(article) {
  if (!article || article.projectId) return false;
  if (!["未命名文档", "未命名文章"].includes(String(article.title || "").trim())) return false;
  if (article.status !== "draft" || article.sources.length || article.chat.length) return false;

  const content = String(article.content || "");
  if (/<(?:img|video|audio|iframe|svg|table|hr)\b/iu.test(content)) return false;
  const plainText = content
    .replace(/<[^>]*>/gu, "")
    .replace(/&(?:nbsp|#160);/giu, " ")
    .replace(/\u00a0/gu, " ")
    .trim();
  if (plainText) return false;

  return ["topic", "thesis", "angle", "audience", "notes", "outline"].every(
    (field) => !String(article.idea[field] || "").trim(),
  );
}

function normalizeProject(project = {}) {
  const fallback = createProject();
  return {
    ...fallback,
    ...project,
    id: project.id || fallback.id,
    name: String(project.name || "未命名项目"),
    description: String(project.description || ""),
    notes: String(project.notes || ""),
    pinned: Boolean(project.pinned),
    sources: Array.isArray(project.sources) ? project.sources.map(normalizeSource) : [],
    createdAt: project.createdAt || fallback.createdAt,
    updatedAt: project.updatedAt || fallback.updatedAt,
  };
}

function normalizeAICall(call = {}) {
  const numeric = (value) => {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? Math.round(number) : 0;
  };
  return {
    id: call.id || createId("call"),
    articleId: String(call.articleId || ""),
    articleTitle: String(call.articleTitle || "未命名文档"),
    kind: String(call.kind || "chat"),
    provider: String(call.provider || "custom"),
    model: String(call.model || ""),
    startedAt: call.startedAt || nowIso(),
    durationMs: numeric(call.durationMs),
    success: call.success !== false,
    error: String(call.error || ""),
    promptTokens: numeric(call.promptTokens),
    completionTokens: numeric(call.completionTokens),
    totalTokens: numeric(call.totalTokens),
    cachedTokens: numeric(call.cachedTokens),
  };
}

function normalizeDatabase(source) {
  if (!source || typeof source !== "object") return createDefaultDatabase();
  const sourceVersion = Number(source.version) || 1;
  const shouldRemoveBlankPlaceholders = sourceVersion < DATABASE_VERSION;
  const removedArticleIds = new Set();
  const projects = (Array.isArray(source.projects) ? source.projects.map(normalizeProject) : [])
    .filter((project) => !BUILT_IN_TEST_PROJECT_IDS.has(project.id))
    .map((project) => ({
      ...project,
      sources: project.sources.filter((item) => !BUILT_IN_TEST_SOURCE_IDS.has(item.id)),
    }));
  let articles = Array.isArray(source.articles)
    ? source.articles.map(normalizeArticle)
    : [createArticle()];
  articles = articles
    .filter((article) => !BUILT_IN_TEST_ARTICLE_IDS.has(article.id))
    .map((article) => ({
      ...article,
      sources: article.sources.filter((item) => !BUILT_IN_TEST_SOURCE_IDS.has(item.id)),
    }));
  if (shouldRemoveBlankPlaceholders) {
    articles = articles.filter((article) => {
      if (!isBlankPlaceholderArticle(article)) return true;
      removedArticleIds.add(article.id);
      return false;
    });
  }
  const projectIds = new Set(projects.map((project) => project.id));
  articles = articles.map((article) => ({
    ...article,
    projectId: article.projectId && projectIds.has(article.projectId) ? article.projectId : null,
  }));
  return {
    version: DATABASE_VERSION,
    projects,
    articles,
    aiCalls: Array.isArray(source.aiCalls)
      ? source.aiCalls
          .map(normalizeAICall)
          .filter(
            (call) =>
              !BUILT_IN_TEST_ARTICLE_IDS.has(call.articleId) &&
              !removedArticleIds.has(call.articleId),
          )
          .slice(0, 80)
      : [],
    activeArticleId: articles.some((article) => article.id === source.activeArticleId)
      ? source.activeArticleId
      : articles[0]?.id || "",
  };
}

function hasBuiltInTestContent(source) {
  if (!source || typeof source !== "object") return false;
  return Boolean(
    source.projects?.some(
      (project) =>
        BUILT_IN_TEST_PROJECT_IDS.has(project?.id) ||
        project?.sources?.some((item) => BUILT_IN_TEST_SOURCE_IDS.has(item?.id)),
    ) ||
      source.articles?.some(
        (article) =>
          BUILT_IN_TEST_ARTICLE_IDS.has(article?.id) ||
          article?.sources?.some((item) => BUILT_IN_TEST_SOURCE_IDS.has(item?.id)),
      ),
  );
}

function migrateLegacyDraft() {
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_DRAFT_KEY));
    if (!legacy) return null;
    const article = createArticle({
      projectId: null,
      title: legacy.title || "迁移的旧文档",
    });
    article.content = String(legacy.draft || "");
    article.idea = normalizeIdea({
      topic: legacy.topic,
      thesis: legacy.thesis,
      angle: legacy.angle,
      audience: legacy.audience,
      tone: legacy.tone,
      notes: Array.isArray(legacy.evidence) ? legacy.evidence.join("\n") : "",
      outline: legacy.outlineText,
    });
    article.updatedAt = legacy.updatedAt || article.updatedAt;
    return normalizeDatabase({
      version: 1,
      projects: [],
      articles: [article],
      activeArticleId: article.id,
    });
  } catch {
    return null;
  }
}

function loadDatabase() {
  try {
    const stored = JSON.parse(localStorage.getItem(DB_KEY));
    if (stored) {
      const normalized = normalizeDatabase(stored);
      if (
        (Number(stored.version) || 1) < DATABASE_VERSION ||
        hasBuiltInTestContent(stored)
      ) {
        saveDatabaseToStorage(normalized);
      }
      return normalized;
    }
  } catch {
    // Fall through to migration or defaults.
  }
  return migrateLegacyDraft() || createDefaultDatabase();
}

function saveDatabaseToStorage(database) {
  localStorage.setItem(DB_KEY, JSON.stringify(database));
}

const elements = {
  brandButton: document.querySelector("#brandButton"),
  breadcrumbs: document.querySelector("#breadcrumbs"),
  saveStatus: document.querySelector("#saveStatus"),
  returnToWorkspace: document.querySelector("#returnToWorkspace"),
  dataMenu: document.querySelector("#dataMenu"),
  libraryView: document.querySelector("#libraryView"),
  workspaceView: document.querySelector("#workspaceView"),
  newArticleButton: document.querySelector("#newArticleButton"),
  newProjectButton: document.querySelector("#newProjectButton"),
  libraryProjectList: document.querySelector("#libraryProjectList"),
  librarySearch: document.querySelector("#librarySearch"),
  libraryResultCount: document.querySelector("#libraryResultCount"),
  librarySectionTitle: document.querySelector("#librarySectionTitle"),
  librarySectionDescription: document.querySelector("#librarySectionDescription"),
  articleList: document.querySelector("#articleList"),
  projectOverview: document.querySelector("#projectOverview"),
  projectGrid: document.querySelector("#projectGrid"),
  ideaProgress: document.querySelector("#ideaProgress"),
  projectContext: document.querySelector("#projectContext"),
  projectContextName: document.querySelector("#projectContextName"),
  projectNotesCard: document.querySelector("#projectNotesCard"),
  projectNotesText: document.querySelector("#projectNotesText"),
  topicInput: document.querySelector("#topicInput"),
  thesisInput: document.querySelector("#thesisInput"),
  angleInput: document.querySelector("#angleInput"),
  audienceInput: document.querySelector("#audienceInput"),
  toneInput: document.querySelector("#toneInput"),
  ideaNextButton: document.querySelector("#ideaNextButton"),
  ideaNextLabel: document.querySelector("#ideaNextLabel"),
  ideaPanelFooter: document.querySelector("#ideaPanelFooter"),
  notesInput: document.querySelector("#notesInput"),
  addSourceButton: document.querySelector("#addSourceButton"),
  sourceList: document.querySelector("#sourceList"),
  outlinePreview: document.querySelector("#outlinePreview"),
  outlineInput: document.querySelector("#outlineInput"),
  generateOutlineButton: document.querySelector("#generateOutlineButton"),
  ideaResizeHandle: document.querySelector("#ideaResizeHandle"),
  assistantResizeHandle: document.querySelector("#assistantResizeHandle"),
  articleStatusButton: document.querySelector("#articleStatusButton"),
  articleStatusDot: document.querySelector("#articleStatusDot"),
  articleStatusLabel: document.querySelector("#articleStatusLabel"),
  articleStatusMenu: document.querySelector("#articleStatusMenu"),
  articleMenuButton: document.querySelector("#articleMenuButton"),
  titleInput: document.querySelector("#titleInput"),
  editor: document.querySelector("#editor"),
  editorToolbar: document.querySelector("#editorToolbar"),
  editorToolbarScrollbar: document.querySelector("#editorToolbarScrollbar"),
  editorToolbarScrollThumb: document.querySelector("#editorToolbarScrollThumb"),
  paperType: document.querySelector("#paperType"),
  paperUpdated: document.querySelector("#paperUpdated"),
  wordCount: document.querySelector("#wordCount"),
  characterCount: document.querySelector("#characterCount"),
  readingTime: document.querySelector("#readingTime"),
  findReplaceBar: document.querySelector("#findReplaceBar"),
  findInput: document.querySelector("#findInput"),
  replaceInput: document.querySelector("#replaceInput"),
  findNextButton: document.querySelector("#findNextButton"),
  replaceOneButton: document.querySelector("#replaceOneButton"),
  replaceAllButton: document.querySelector("#replaceAllButton"),
  closeFindButton: document.querySelector("#closeFindButton"),
  formatPainterButton: document.querySelector("#formatPainterButton"),
  textColorInput: document.querySelector("#textColorInput"),
  textColorGlyph: document.querySelector("#textColorGlyph"),
  textColorButton: document.querySelector("#textColorButton"),
  textColorControl: document.querySelector("#textColorInput")?.closest(".toolbar-color"),
  highlightColorInput: document.querySelector("#highlightColorInput"),
  highlightColorGlyph: document.querySelector("#highlightColorGlyph"),
  highlightColorButton: document.querySelector("#highlightColorButton"),
  highlightColorControl: document.querySelector("#highlightColorInput")?.closest(".toolbar-color"),
  aiUsageButton: document.querySelector("#aiUsageButton"),
  modelStatusText: document.querySelector("#modelStatusText"),
  chatMessages: document.querySelector("#chatMessages"),
  chatForm: document.querySelector("#chatForm"),
  chatInput: document.querySelector("#chatInput"),
  toolContextRow: document.querySelector("#toolContextRow"),
  toolSelectionText: document.querySelector("#toolSelectionText"),
  clearToolSelection: document.querySelector("#clearToolSelection"),
  clearToolSelectionLabel: document.querySelector("#clearToolSelectionLabel"),
  toolInstruction: document.querySelector("#toolInstruction"),
  customToolButton: document.querySelector("#customToolButton"),
  aiResultCard: document.querySelector("#aiResultCard"),
  aiResultMode: document.querySelector("#aiResultMode"),
  copyAIResult: document.querySelector("#copyAIResult"),
  aiResultText: document.querySelector("#aiResultText"),
  aiResultOriginal: document.querySelector("#aiResultOriginal"),
  aiOriginalText: document.querySelector("#aiOriginalText"),
  applyAIResult: document.querySelector("#applyAIResult"),
  insertAIResult: document.querySelector("#insertAIResult"),
  discardAIResult: document.querySelector("#discardAIResult"),
  toast: document.querySelector("#toast"),
  articleDialog: document.querySelector("#articleDialog"),
  articleForm: document.querySelector("#articleForm"),
  newArticleTitle: document.querySelector("#newArticleTitle"),
  newArticleProject: document.querySelector("#newArticleProject"),
  projectDialog: document.querySelector("#projectDialog"),
  projectForm: document.querySelector("#projectForm"),
  projectDialogTitle: document.querySelector("#projectDialogTitle"),
  projectDialogIntro: document.querySelector("#projectDialogIntro"),
  projectNameInput: document.querySelector("#projectNameInput"),
  projectDescriptionInput: document.querySelector("#projectDescriptionInput"),
  projectNotesInput: document.querySelector("#projectNotesInput"),
  projectSaveButton: document.querySelector("#projectSaveButton"),
  projectActionMenu: document.querySelector("#projectActionMenu"),
  projectActionMenuTitle: document.querySelector("#projectActionMenuTitle"),
  projectPinActionLabel: document.querySelector("#projectPinActionLabel"),
  sourceDialog: document.querySelector("#sourceDialog"),
  sourceForm: document.querySelector("#sourceForm"),
  sourceDialogTitle: document.querySelector("#sourceDialogTitle"),
  sourceTitleInput: document.querySelector("#sourceTitleInput"),
  sourceUrlInput: document.querySelector("#sourceUrlInput"),
  sourcePublisherInput: document.querySelector("#sourcePublisherInput"),
  sourceVerificationInput: document.querySelector("#sourceVerificationInput"),
  sourceNotesInput: document.querySelector("#sourceNotesInput"),
  sourceOwnerField: document.querySelector("#sourceOwnerField"),
  sourceOwnerInput: document.querySelector("#sourceOwnerInput"),
  providerInput: document.querySelector("#providerInput"),
  providerHint: document.querySelector("#providerHint"),
  endpointInput: document.querySelector("#endpointInput"),
  modelInput: document.querySelector("#modelInput"),
  apiKeyInput: document.querySelector("#apiKeyInput"),
  testConnectionButton: document.querySelector("#testConnectionButton"),
  connectionTestStatus: document.querySelector("#connectionTestStatus"),
  clearAIConfigButton: document.querySelector("#clearAIConfigButton"),
  aiUsageDialog: document.querySelector("#aiUsageDialog"),
  usageCallCount: document.querySelector("#usageCallCount"),
  usageTokenCount: document.querySelector("#usageTokenCount"),
  usageSuccessCount: document.querySelector("#usageSuccessCount"),
  usageLastUpdated: document.querySelector("#usageLastUpdated"),
  aiUsageList: document.querySelector("#aiUsageList"),
  clearUsageLogsButton: document.querySelector("#clearUsageLogsButton"),
  aboutDialog: document.querySelector("#aboutDialog"),
  aboutRuntime: document.querySelector("#aboutRuntime"),
  updateDialog: document.querySelector("#updateDialog"),
  updateSummaryTitle: document.querySelector("#updateSummaryTitle"),
  updateSummaryDescription: document.querySelector("#updateSummaryDescription"),
  updateCurrentVersion: document.querySelector("#updateCurrentVersion"),
  updateLatestVersion: document.querySelector("#updateLatestVersion"),
  checkUpdatesButton: document.querySelector("#checkUpdatesButton"),
  downloadUpdateButton: document.querySelector("#downloadUpdateButton"),
  appSettingsDialog: document.querySelector("#appSettingsDialog"),
  appearanceThemeInput: document.querySelector("#appearanceThemeInput"),
  globalFontInput: document.querySelector("#globalFontInput"),
  globalFontPreview: document.querySelector("#globalFontPreview"),
  pageFontSizeInput: document.querySelector("#pageFontSizeInput"),
  languageInput: document.querySelector("#languageInput"),
  editorFontSizeInput: document.querySelector("#editorFontSizeInput"),
  saveAppSettingsButton: document.querySelector("#saveAppSettingsButton"),
  settingsPanelEyebrow: document.querySelector("#settingsPanelEyebrow"),
  settingsPanelTitle: document.querySelector("#settingsPanelTitle"),
  shortcutSettingsList: document.querySelector("#shortcutSettingsList"),
  resetShortcutSettingsButton: document.querySelector("#resetShortcutSettingsButton"),
  confirmDialog: document.querySelector("#confirmDialog"),
  confirmEyebrow: document.querySelector("#confirmEyebrow"),
  confirmTitle: document.querySelector("#confirmTitle"),
  confirmMessage: document.querySelector("#confirmMessage"),
  confirmActionButton: document.querySelector("#confirmActionButton"),
  backupFileInput: document.querySelector("#backupFileInput"),
  markdownFileInput: document.querySelector("#markdownFileInput"),
  sourceHtmlImportButton: document.querySelector("#sourceHtmlImportButton"),
  sourceHtmlFileName: document.querySelector("#sourceHtmlFileName"),
  sourceHtmlFileInput: document.querySelector("#sourceHtmlFileInput"),
};

const nativeSelectValue = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
const enhancedSelects = new Map();
let openEnhancedSelect = null;
let selectEnhancementsInitialized = false;
let selectMenuSequence = 0;
let activeInterfaceLanguage = "zh-CN";
let interfaceLanguageObserver = null;
const translatedTextNodes = new Map();
const translatedAttributeNodes = new Map();
let database = loadDatabase();
let activeArticleId = database.activeArticleId || database.articles[0]?.id || "";
let shortcutBindings = loadShortcutBindings();
let shortcutDraft = { ...shortcutBindings };
let activeSettingsPanel = "appearance";
let libraryFilter = { type: "recent", projectId: null };
let libraryQuery = "";
let activeIdeaTab = "brief";
let activeAssistantTab = "chat";
let saveTimer;
let idleSaveHandle = null;
let savePending = false;
let hasUnsavedChanges = false;
let contentDirtyArticleId = null;
let metricsFrame = null;
let titleResizeFrame = null;
let toolbarScrollFrame = null;
let titleChromeTimer = null;
let outlineTimer = null;
let searchTimer = null;
let resizeFrame = null;
let toastTimer;
let savedRange = null;
let selectedText = "";
let pendingConfirm = null;
let editingArticleId = null;
let editingProjectId = null;
let editingSource = null;
let pendingSourceImport = null;
let activeProjectMenuButton = null;
let activeProjectMenuProjectId = "";
let cachedUpdateManifest = null;
let currentSourceOwner = "article";
let aiResultText = "";
let aiResultMeta = null;
let chatLoading = false;
let aiConfig = loadAIConfig();
let providerDrafts = Object.create(null);

function getActiveArticle() {
  let article = database.articles.find((item) => item.id === activeArticleId);
  if (!article) {
    article = database.articles[0] || createArticle();
    if (!database.articles.length) database.articles.push(article);
    activeArticleId = article.id;
  }
  return article;
}

function getProject(projectId) {
  return database.projects.find((project) => project.id === projectId) || null;
}

function getActiveProject() {
  return getProject(getActiveArticle().projectId);
}

function renderArticleStatus(status) {
  const normalizedStatus = ARTICLE_STATUS_LABELS[status] ? status : "draft";
  elements.articleStatusButton.dataset.status = normalizedStatus;
  elements.articleStatusDot.dataset.status = normalizedStatus;
  elements.articleStatusLabel.textContent = ARTICLE_STATUS_LABELS[normalizedStatus];
  elements.articleStatusMenu.querySelectorAll("[data-article-status]").forEach((option) => {
    const active = option.dataset.articleStatus === normalizedStatus;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-checked", String(active));
  });
}

function closeArticleStatusMenu(restoreFocus = false) {
  if (elements.articleStatusMenu.hidden) return;
  elements.articleStatusMenu.hidden = true;
  elements.articleStatusButton.setAttribute("aria-expanded", "false");
  if (restoreFocus) elements.articleStatusButton.focus();
}

function closeEnhancedSelect(state = openEnhancedSelect) {
  if (!state || state.menu.hidden) return;
  state.menu.hidden = true;
  state.trigger.setAttribute("aria-expanded", "false");
  if (openEnhancedSelect === state) openEnhancedSelect = null;
}

function closeAllEnhancedSelects(except = null) {
  enhancedSelects.forEach((state) => {
    if (state !== except) closeEnhancedSelect(state);
  });
}

function getSelectAccessibleName(select) {
  const explicitName = select.getAttribute("aria-label");
  if (explicitName) return explicitName;
  const label = select.closest("label");
  const labelText = label?.querySelector(":scope > span")?.textContent.trim();
  return labelText || label?.title || interfaceText("选择选项");
}

function appendEnhancedSelectOption(container, option, state) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "app-select-option";
  button.dataset.value = option.value;
  button.setAttribute("role", "option");
  button.setAttribute("aria-selected", "false");
  button.disabled = option.disabled;

  const dot = document.createElement("span");
  dot.className = "app-select-option-dot";
  const dotColor = SELECT_OPTION_COLORS[state.select.id]?.[option.value];
  if (dotColor) dot.style.setProperty("--option-color", dotColor);

  const label = document.createElement("span");
  label.className = "app-select-option-label";
  label.textContent = option.textContent;

  const check = document.createElement("span");
  check.className = "app-select-option-check";
  check.setAttribute("aria-hidden", "true");
  check.innerHTML = '<svg class="icon"><use href="#i-check"></use></svg>';

  button.append(dot, label, check);
  button.addEventListener("click", () => {
    chooseEnhancedSelectValue(state, option.value);
  });
  container.append(button);
}

function rebuildEnhancedSelectMenu(state) {
  const { menu, select } = state;
  menu.replaceChildren();
  let container = menu;

  Array.from(select.children).forEach((child) => {
    if (child instanceof HTMLOptGroupElement) {
      container = document.createElement("div");
      container.className = "app-select-group";
      container.setAttribute("role", "group");
      container.setAttribute("aria-label", child.label);

      const heading = document.createElement("span");
      heading.className = "app-select-group-label";
      heading.textContent = child.label;
      container.append(heading);
      menu.append(container);
      Array.from(child.children).forEach((groupChild) => {
        if (groupChild instanceof HTMLOptionElement) {
          appendEnhancedSelectOption(container, groupChild, state);
        }
      });
      container = menu;
      return;
    }
    if (child instanceof HTMLOptionElement) {
      appendEnhancedSelectOption(container, child, state);
    }
  });
}

function syncEnhancedSelect(state) {
  const { select, trigger, triggerValue, menu } = state;
  const selected = select.options[select.selectedIndex] || select.options[0] || null;
  triggerValue.textContent = selected?.textContent || interfaceText("请选择");
  trigger.disabled = select.disabled;
  trigger.dataset.value = select.value;
  trigger.setAttribute("aria-label", getSelectAccessibleName(select));

  menu.querySelectorAll(".app-select-option").forEach((optionButton) => {
    const active = optionButton.dataset.value === select.value;
    optionButton.classList.toggle("is-active", active);
    optionButton.setAttribute("aria-selected", String(active));
  });
}

function positionEnhancedSelectMenu(state) {
  const { trigger, menu } = state;
  const triggerRect = trigger.getBoundingClientRect();
  const dialogRect = menu.closest("dialog")?.getBoundingClientRect();
  const bounds = dialogRect
    ? {
        top: dialogRect.top + 8,
        right: dialogRect.right - 8,
        bottom: dialogRect.bottom - 8,
        left: dialogRect.left + 8,
      }
    : {
        top: 8,
        right: window.innerWidth - 8,
        bottom: window.innerHeight - 8,
        left: 8,
      };

  menu.style.width = "";
  menu.style.maxHeight = "";
  menu.style.left = "0px";
  menu.style.top = "0px";
  menu.style.minWidth = `${Math.max(triggerRect.width, 132)}px`;
  const measured = menu.getBoundingClientRect();
  const maxWidth = Math.max(120, bounds.right - bounds.left);
  const width = Math.min(Math.max(triggerRect.width, measured.width, 132), maxWidth);
  menu.style.width = `${width}px`;

  const menuHeight = menu.getBoundingClientRect().height;
  const availableBelow = bounds.bottom - triggerRect.bottom - 6;
  const availableAbove = triggerRect.top - bounds.top - 6;
  const openAbove = availableBelow < Math.min(menuHeight, 210) && availableAbove > availableBelow;
  const availableHeight = Math.max(104, openAbove ? availableAbove : availableBelow);
  menu.style.maxHeight = `${Math.min(360, availableHeight)}px`;
  const finalHeight = menu.getBoundingClientRect().height;

  const left = Math.max(bounds.left, Math.min(triggerRect.left, bounds.right - width));
  const top = openAbove
    ? Math.max(bounds.top, triggerRect.top - finalHeight - 6)
    : Math.min(bounds.bottom - finalHeight, triggerRect.bottom + 6);
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function openEnhancedSelectMenu(state, focusMode = "") {
  if (state.trigger.disabled) return;
  closeAllEnhancedSelects(state);
  closeAppMenus();
  closeProjectActionMenu();
  closeArticleStatusMenu();
  rebuildEnhancedSelectMenu(state);
  syncEnhancedSelect(state);
  state.menu.hidden = false;
  state.trigger.setAttribute("aria-expanded", "true");
  openEnhancedSelect = state;
  positionEnhancedSelectMenu(state);

  if (!focusMode) return;
  const options = Array.from(state.menu.querySelectorAll(".app-select-option:not(:disabled)"));
  if (!options.length) return;
  const active = options.find((option) => option.classList.contains("is-active"));
  const target =
    focusMode === "last" ? options.at(-1) : focusMode === "first" ? options[0] : active || options[0];
  target.focus({ preventScroll: true });
}

function chooseEnhancedSelectValue(state, value) {
  const { select, trigger } = state;
  nativeSelectValue.set.call(select, value);
  syncEnhancedSelect(state);
  select.dispatchEvent(new Event("input", { bubbles: true }));
  select.dispatchEvent(new Event("change", { bubbles: true }));
  closeEnhancedSelect(state);
  trigger.focus({ preventScroll: true });
}

function enhanceSelect(select) {
  if (enhancedSelects.has(select)) return;

  Array.from(select.options).forEach((option) => {
    if (!option.hasAttribute("value")) {
      option.setAttribute("value", option.value);
    }
  });

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "app-select-trigger";
  trigger.dataset.selectId = select.id;
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");

  const triggerValue = document.createElement("span");
  triggerValue.className = "app-select-trigger-value";
  const chevron = document.createElement("span");
  chevron.className = "app-select-trigger-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.innerHTML = '<svg class="icon"><use href="#i-chevron"></use></svg>';
  trigger.append(triggerValue, chevron);

  const menu = document.createElement("div");
  menu.className = "app-select-menu";
  menu.id = `${select.id || `select-${++selectMenuSequence}`}-custom-menu`;
  menu.dataset.selectId = select.id;
  menu.setAttribute("role", "listbox");
  menu.hidden = true;
  trigger.setAttribute("aria-controls", menu.id);
  select.after(trigger);
  (select.closest("dialog") || document.body).append(menu);

  select.classList.add("app-select-native");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");

  const state = { select, trigger, triggerValue, menu };
  enhancedSelects.set(select, state);

  Object.defineProperty(select, "value", {
    configurable: true,
    enumerable: true,
    get() {
      return nativeSelectValue.get.call(select);
    },
    set(nextValue) {
      nativeSelectValue.set.call(select, nextValue);
      rebuildEnhancedSelectMenu(state);
      syncEnhancedSelect(state);
      if (!menu.hidden) positionEnhancedSelectMenu(state);
    },
  });

  const observer = new MutationObserver(() => {
    rebuildEnhancedSelectMenu(state);
    syncEnhancedSelect(state);
    if (!menu.hidden) positionEnhancedSelectMenu(state);
  });
  observer.observe(select, { childList: true, subtree: true, characterData: true });

  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (menu.hidden) openEnhancedSelectMenu(state);
    else closeEnhancedSelect(state);
  });

  trigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openEnhancedSelectMenu(state, event.key === "ArrowUp" ? "last" : "");
    }
  });

  menu.addEventListener("keydown", (event) => {
    const options = Array.from(menu.querySelectorAll(".app-select-option:not(:disabled)"));
    if (!options.length) return;
    const currentIndex = options.indexOf(document.activeElement);
    let nextIndex = null;
    if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % options.length;
    else if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + options.length) % options.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = options.length - 1;
    if (nextIndex == null) return;
    event.preventDefault();
    options[nextIndex].focus({ preventScroll: true });
  });

  select.closest("dialog")?.addEventListener("close", () => closeEnhancedSelect(state));
  rebuildEnhancedSelectMenu(state);
  syncEnhancedSelect(state);
}

function enhanceAppSelects() {
  document.querySelectorAll("select:not(.app-select-native)").forEach(enhanceSelect);
  if (selectEnhancementsInitialized) return;
  selectEnhancementsInitialized = true;

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".app-select-trigger, .app-select-menu")) {
      closeAllEnhancedSelects();
    }
  });

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || !openEnhancedSelect) return;
      event.preventDefault();
      event.stopPropagation();
      const state = openEnhancedSelect;
      closeEnhancedSelect(state);
      state.trigger.focus({ preventScroll: true });
    },
    true,
  );

  document.addEventListener(
    "scroll",
    (event) => {
      if (!(event.target instanceof Element && event.target.closest(".app-select-menu"))) {
        closeAllEnhancedSelects();
      }
    },
    true,
  );

  window.addEventListener("resize", () => closeAllEnhancedSelects());
}

function getProjectsInDisplayOrder() {
  return database.projects.slice().sort((a, b) => {
    const pinnedOrder = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
    return pinnedOrder || a.name.localeCompare(b.name, "zh-CN");
  });
}

function setSaveStatus(message, state = "") {
  if (!elements.saveStatus) return;
  const nextSaving = state === "saving";
  const nextError = state === "error";
  if (
    elements.saveStatus.textContent === message &&
    elements.saveStatus.classList.contains("is-saving") === nextSaving &&
    elements.saveStatus.classList.contains("is-error") === nextError
  ) {
    return;
  }
  elements.saveStatus.textContent = message;
  elements.saveStatus.classList.toggle("is-saving", nextSaving);
  elements.saveStatus.classList.toggle("is-error", nextError);
}

function cancelScheduledSave() {
  clearTimeout(saveTimer);
  if (idleSaveHandle != null && "cancelIdleCallback" in window) {
    window.cancelIdleCallback(idleSaveHandle);
  }
  idleSaveHandle = null;
}

function scheduleSave() {
  savePending = true;
  hasUnsavedChanges = true;
  database.activeArticleId = activeArticleId;
  setSaveStatus("编辑中…", "saving");
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const runSave = () => {
      idleSaveHandle = null;
      if (savePending) saveNow();
    };
    if ("requestIdleCallback" in window) {
      idleSaveHandle = window.requestIdleCallback(runSave, { timeout: 1400 });
    } else {
      idleSaveHandle = window.setTimeout(runSave, 0);
    }
  }, 650);
}

function flushScheduledWork() {
  if (metricsFrame != null) {
    cancelAnimationFrame(metricsFrame);
    metricsFrame = null;
    updateMetrics();
  }
  if (titleResizeFrame != null) {
    cancelAnimationFrame(titleResizeFrame);
    titleResizeFrame = null;
    resizeTitle();
  }
  if (titleChromeTimer != null) {
    clearTimeout(titleChromeTimer);
    titleChromeTimer = null;
    renderBreadcrumbs();
    updateDocumentTitle();
  }
  if (outlineTimer != null) {
    clearTimeout(outlineTimer);
    outlineTimer = null;
    renderOutline();
  }
  if (progressFrame != null) {
    cancelAnimationFrame(progressFrame);
    progressFrame = null;
    renderIdeaProgress();
  }
}

function saveNow(showFeedback = false) {
  cancelScheduledSave();
  savePending = false;
  flushScheduledWork();
  if (contentDirtyArticleId) {
    const dirtyArticle = database.articles.find(
      (article) => article.id === contentDirtyArticleId,
    );
    if (dirtyArticle) dirtyArticle.content = sanitizeEditorHtml(elements.editor.innerHTML);
    contentDirtyArticleId = null;
  }
  if (hasUnsavedChanges) getActiveArticle().updatedAt = nowIso();
  hasUnsavedChanges = false;
  database.activeArticleId = activeArticleId;
  try {
    saveDatabaseToStorage(database);
    setSaveStatus("已保存到本机");
    if (elements.saveStatus) {
      elements.saveStatus.classList.remove("is-flashing");
      requestAnimationFrame(() => elements.saveStatus.classList.add("is-flashing"));
    }
    if (document.body.dataset.view === "workspace") updatePaperTimestamp();
    if (showFeedback) showToast("文档与构思已保存到本机");
  } catch {
    setSaveStatus("保存失败");
    showToast("本机存储不可用，请立即导出备份");
  }
}

function markDirty() {
  scheduleSave();
}

function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = interfaceText(message);
  elements.toast.classList.add("is-visible");
  toastTimer = setTimeout(() => elements.toast.classList.remove("is-visible"), 2400);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function sanitizeEditorHtml(html) {
  const template = document.createElement("template");
  template.innerHTML = html || "";
  const allowedTags = new Set([
    "P",
    "DIV",
    "BR",
    "H1",
    "H2",
    "H3",
    "STRONG",
    "B",
    "EM",
    "I",
    "U",
    "S",
    "STRIKE",
    "SPAN",
    "BLOCKQUOTE",
    "UL",
    "OL",
    "LI",
    "HR",
    "SUB",
    "SUP",
    "TABLE",
    "THEAD",
    "TBODY",
    "TFOOT",
    "TR",
    "TH",
    "TD",
    "A",
    "CODE",
    "PRE",
  ]);
  const removedTags = new Set([
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "IFRAME",
    "OBJECT",
    "EMBED",
    "SVG",
    "CANVAS",
    "FORM",
    "INPUT",
    "BUTTON",
    "SELECT",
    "TEXTAREA",
    "TEMPLATE",
    "META",
    "LINK",
    "BASE",
  ]);
  const safeStyleProperties = new Set([
    "text-align",
    "color",
    "background-color",
    "font-weight",
    "font-style",
    "text-decoration",
    "text-decoration-line",
    "vertical-align",
    "margin-left",
    "padding-left",
  ]);

  [...template.content.querySelectorAll("*")].forEach((node) => {
    if (removedTags.has(node.tagName)) {
      node.remove();
      return;
    }
    if (!allowedTags.has(node.tagName)) {
      node.replaceWith(...node.childNodes);
      return;
    }

    [...node.attributes].forEach((attribute) => {
      const isSafeHref =
        node.tagName === "A" &&
        attribute.name === "href" &&
        /^(https?:|mailto:)/i.test(attribute.value);
      const isSafeCellSpan =
        (node.tagName === "TH" || node.tagName === "TD") &&
        ["colspan", "rowspan"].includes(attribute.name) &&
        /^\d{1,2}$/.test(attribute.value);
      const isStyle = attribute.name === "style";

      if (isSafeHref || isSafeCellSpan) return;
      if (isStyle) {
        const probe = document.createElement("span");
        probe.setAttribute("style", attribute.value);
        const safeDeclarations = [...probe.style]
          .filter((property) => safeStyleProperties.has(property))
          .map((property) => `${property}: ${probe.style.getPropertyValue(property)}`);
        if (safeDeclarations.length) {
          node.setAttribute("style", safeDeclarations.join("; "));
        } else {
          node.removeAttribute("style");
        }
        return;
      }
      node.removeAttribute(attribute.name);
    });

    if (node.tagName === "A") {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
  });

  const textWalker = document.createTreeWalker(
    template.content,
    NodeFilter.SHOW_TEXT,
  );
  const textNodes = [];
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
  textNodes.forEach((node) => {
    node.nodeValue = node.nodeValue.replaceAll("\u200B", "");
  });

  return template.innerHTML;
}

function htmlToText(html) {
  const template = document.createElement("template");
  template.innerHTML = html || "";
  return template.content.textContent
    .replaceAll("\u200B", "")
    .replace(/\s+/g, " ")
    .trim();
}

function compactText(value) {
  return String(value || "").replace(/\s+/g, "");
}

function countWords(text) {
  const value = String(text || "").trim();
  if (!value) return 0;
  if (wordSegmenter) {
    let count = 0;
    for (const segment of wordSegmenter.segment(value)) {
      if (segment.isWordLike) count += 1;
    }
    return count;
  }
  const chineseCharacters = value.match(/[\u3400-\u9fff]/g)?.length || 0;
  const latinWords = value.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length || 0;
  return chineseCharacters + latinWords;
}

function formatDate(value, withTime = false) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(date);
}

function updateDocumentTitle() {
  const brand = "TESSO";
  if (document.body.dataset.view === "library") {
    document.title =
      activeInterfaceLanguage === "en"
        ? `${brand} · General Text Editing Workspace`
        : `${brand} · 通用文本编辑工作台`;
    return;
  }
  const article = getActiveArticle();
  const fallbackTitle =
    activeInterfaceLanguage === "en" ? "Untitled Document" : "未命名文档";
  document.title = `${article.title || fallbackTitle} · ${brand}`;
}

function closeAppMenus() {
  document.querySelectorAll(".app-menubar details[open]").forEach((menu) => {
    menu.open = false;
  });
  document.querySelectorAll("[data-submenu-toggle]").forEach((button) => {
    button.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    button.parentElement?.querySelector(".submenu-options")?.setAttribute("hidden", "");
  });
}

function runAppMenuCommand(command) {
  closeAppMenus();
  if (command === "new-article") openArticleDialog();
  else if (command === "new-project") openProjectDialog();
  else if (command === "home") showLibrary();
  else if (command === "about") openAboutDialog();
  else if (command === "settings") openAppSettingsDialog();
  else if (command === "check-updates") {
    openUpdateDialog();
  } else if (command === "open-github") {
    openGithubRepository();
  }
  else if (command === "save") {
    if (document.body.dataset.view === "workspace") saveNow(true);
    else showToast("请先打开一篇文档");
  } else if (command === "save-as") {
    saveActiveArticleAsFile();
  }
}

function getArticleFileContent(article, filename) {
  if (/\.txt$/i.test(filename)) {
    return `${article.title || "未命名文档"}\n\n${elements.editor.innerText
      .replaceAll("\u200B", "")
      .trim()}\n`;
  }
  return `# ${article.title || "未命名文档"}\n\n${htmlToMarkdown(elements.editor)}\n`;
}

function canExportCurrentArticle() {
  if (document.body.dataset.view !== "workspace") {
    showToast("请先打开一篇文档");
    return false;
  }
  if (getActiveArticle().status !== "completed") {
    showToast("文档不处于已完成状态");
    return false;
  }
  return true;
}

async function saveActiveArticleAsFile() {
  if (!canExportCurrentArticle()) return;
  saveNow();
  const article = getActiveArticle();
  const filename = `${safeFilename(article.title)}.md`;

  if (typeof window.showSaveFilePicker !== "function") {
    downloadFile(filename, getArticleFileContent(article, filename), "text/markdown;charset=utf-8");
    showToast("文档文件已下载");
    return;
  }

  try {
    const handle = await window.showSaveFilePicker({
      suggestedName: filename,
      types: [
        {
          description: "Markdown 文档",
          accept: { "text/markdown": [".md", ".markdown"] },
        },
        {
          description: "纯文本",
          accept: { "text/plain": [".txt"] },
        },
      ],
    });
    if (!/\.(?:md|markdown|txt)$/i.test(handle.name)) {
      showToast("请选择 .md 或 .txt 文件格式");
      return;
    }
    const writable = await handle.createWritable();
    await writable.write(getArticleFileContent(article, handle.name));
    await writable.close();
    showToast(`已另存为：${handle.name}`);
  } catch (error) {
    if (error?.name === "AbortError") return;
    showToast("另存为失败，请检查文件夹权限");
  }
}

function getAppMeta(name) {
  return document.querySelector(`meta[name="${name}"]`)?.getAttribute("content")?.trim() || "";
}

function getAppVersion() {
  return getAppMeta("app-version") || "0.1.0";
}

function normalizeExternalUrl(value) {
  try {
    const raw = String(value || "").trim();
    if (!raw) return "";
    const url = new URL(raw, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function getConfiguredRepositoryUrl(manifest = cachedUpdateManifest) {
  const candidates = [getAppMeta("app-repository-url"), manifest?.repositoryUrl];
  return (
    candidates
      .map(normalizeExternalUrl)
      .find((value) => {
        if (!value) return false;
        const host = new URL(value).hostname.toLowerCase();
        return host === "github.com" || host.endsWith(".github.com");
      }) || ""
  );
}

function compareVersions(left, right) {
  const parse = (value) =>
    String(value || "")
      .trim()
      .replace(/^v/iu, "")
      .split(/[.-]/u)
      .slice(0, 3)
      .map((part) => Number.parseInt(part, 10) || 0);
  const leftParts = parse(left);
  const rightParts = parse(right);
  while (leftParts.length < 3) leftParts.push(0);
  while (rightParts.length < 3) rightParts.push(0);
  for (let index = 0; index < 3; index += 1) {
    if (leftParts[index] !== rightParts[index]) {
      return leftParts[index] > rightParts[index] ? 1 : -1;
    }
  }
  return 0;
}

async function loadUpdateManifest() {
  const manifestUrl = normalizeExternalUrl(getAppMeta("app-update-manifest"));
  if (!manifestUrl) throw new Error("尚未配置更新地址");
  const response = await fetch(manifestUrl, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("检查更新失败");
  const manifest = await response.json();
  if (!manifest || typeof manifest.version !== "string" || !manifest.version.trim()) {
    throw new Error("检查更新失败");
  }
  cachedUpdateManifest = manifest;
  return manifest;
}

function openExternalUrl(url) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
}

async function checkForUpdates() {
  const button = elements.checkUpdatesButton;
  const currentVersion = getAppVersion();
  elements.updateDialog.dataset.state = "checking";
  button.disabled = true;
  button.textContent = interfaceText("检查中…");
  elements.updateCurrentVersion.textContent = currentVersion;
  elements.updateLatestVersion.textContent = "—";
  elements.updateSummaryTitle.textContent = interfaceText("正在获取最新版本信息…");
  elements.updateSummaryDescription.textContent = interfaceText("连接到更新清单并比较版本。");
  elements.downloadUpdateButton.hidden = true;
  try {
    const manifest = await loadUpdateManifest();
    const latestVersion = manifest.version.trim();
    elements.updateLatestVersion.textContent = latestVersion;
    if (compareVersions(currentVersion, latestVersion) < 0) {
      elements.updateDialog.dataset.state = "available";
      elements.updateSummaryTitle.textContent = interfaceText("发现可安装的新版本");
      elements.updateSummaryDescription.textContent = interfaceText(
        "更新清单中提供了可安装的新版本。",
      );
      const downloadUrl = normalizeExternalUrl(manifest.downloadUrl || manifest.releaseUrl);
      elements.downloadUpdateButton.hidden = !downloadUrl;
      if (downloadUrl) elements.downloadUpdateButton.href = downloadUrl;
    } else {
      elements.updateDialog.dataset.state = "current";
      elements.updateSummaryTitle.textContent = interfaceText("当前版本已是最新");
      elements.updateSummaryDescription.textContent = interfaceText(
        "已确认更新清单中的最新版本。",
      );
    }
  } catch {
    elements.updateDialog.dataset.state = "error";
    elements.updateLatestVersion.textContent = "—";
    elements.updateSummaryTitle.textContent = interfaceText("无法获取更新信息");
    elements.updateSummaryDescription.textContent = interfaceText(
      "请检查网络连接或更新清单地址。",
    );
  } finally {
    button.disabled = false;
    button.textContent = interfaceText("重新检查");
  }
}

function openUpdateDialog() {
  const currentVersion = getAppVersion();
  elements.updateDialog.dataset.state = "checking";
  elements.updateCurrentVersion.textContent = currentVersion;
  elements.updateLatestVersion.textContent = "—";
  elements.updateSummaryTitle.textContent = interfaceText("正在获取最新版本信息…");
  elements.updateSummaryDescription.textContent = interfaceText("连接到更新清单并比较版本。");
  elements.downloadUpdateButton.hidden = true;
  elements.updateDialog.showModal();
  checkForUpdates();
}

async function openGithubRepository() {
  let repositoryUrl = getConfiguredRepositoryUrl();
  if (!repositoryUrl) {
    try {
      const manifest = await loadUpdateManifest();
      repositoryUrl = getConfiguredRepositoryUrl(manifest);
    } catch {
      repositoryUrl = "";
    }
  }
  if (!repositoryUrl) {
    showToast("尚未配置 GitHub 仓库地址");
    return;
  }
  openExternalUrl(repositoryUrl);
}

function openAboutDialog() {
  elements.aboutRuntime.textContent =
    typeof window.__TAURI_INTERNALS__?.invoke === "function"
      ? "Windows 桌面端"
      : window.Capacitor?.isNativePlatform?.()
        ? "Android 移动端"
        : "Web 工作区";
  elements.aboutDialog.showModal();
}

function applyEditorFontSize(value) {
  const allowed = [12, 14, 16, 18, 20, 22, 24, 28];
  const size = allowed.includes(Number(value)) ? Number(value) : 16;
  document.documentElement.style.setProperty("--editor-font-size", `${size}px`);
  localStorage.setItem(EDITOR_FONT_SIZE_KEY, String(size));
  if (elements.editorFontSizeInput) {
    elements.editorFontSizeInput.value = String(size);
  }
}

function applyPageSize(value, persist = true) {
  const allowed = new Set(["compact", "standard", "large", "extra"]);
  const size = allowed.has(value) ? value : "standard";
  document.body.dataset.pageSize = size;
  if (persist) localStorage.setItem(PAGE_SIZE_KEY, size);
  return size;
}

function normalizeInterfaceText(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function localizeInterfaceCore(core) {
  if (UI_TEXT_EN[core]) return UI_TEXT_EN[core];
  for (const [pattern, replacer] of UI_TEXT_PATTERNS_EN) {
    const match = core.match(pattern);
    if (match) return replacer(...match);
  }
  return null;
}

function localizeInterfaceValue(source) {
  const value = String(source);
  const core = normalizeInterfaceText(value);
  if (!core) return value;
  const translated = localizeInterfaceCore(core);
  if (!translated || translated === core) return value;
  const leading = value.match(/^\s*/u)?.[0] || "";
  const trailing = value.match(/\s*$/u)?.[0] || "";
  return `${leading}${translated}${trailing}`;
}

function interfaceText(source) {
  return activeInterfaceLanguage === "en" ? localizeInterfaceValue(source) : String(source);
}

function isExcludedInterfaceNode(node) {
  const parent = node.parentElement;
  if (!parent) return true;
  return Boolean(
    parent.closest("script, style, noscript, textarea, [contenteditable='true'], [translate='no']"),
  );
}

function translateInterfaceTextNode(node) {
  if (isExcludedInterfaceNode(node)) return;
  const current = node.nodeValue || "";
  const existing = translatedTextNodes.get(node);
  if (existing && current === existing.translation) return;
  const translated = localizeInterfaceValue(current);
  if (translated !== current) {
    translatedTextNodes.set(node, { source: current, translation: translated });
    node.nodeValue = translated;
  } else if (existing) {
    translatedTextNodes.delete(node);
  }
}

function translateInterfaceAttribute(element, name) {
  if (!element.hasAttribute(name)) return;
  const current = element.getAttribute(name) || "";
  let records = translatedAttributeNodes.get(element);
  const existing = records?.get(name);
  if (existing && current === existing.translation) return;
  const translated = localizeInterfaceValue(current);
  if (translated !== current) {
    if (!records) {
      records = new Map();
      translatedAttributeNodes.set(element, records);
    }
    records.set(name, { source: current, translation: translated });
    element.setAttribute(name, translated);
  } else if (existing) {
    records.delete(name);
    if (!records.size) translatedAttributeNodes.delete(element);
  }
}

function translateInterfaceAttributes(element) {
  ["placeholder", "title", "aria-label", "label"].forEach((name) => {
    translateInterfaceAttribute(element, name);
  });
}

function translateInterfaceTree(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    translateInterfaceTextNode(root);
    return;
  }
  if (root.nodeType === Node.ELEMENT_NODE) {
    translateInterfaceAttributes(root);
  }
  if (typeof root.querySelectorAll === "function") {
    root
      .querySelectorAll("[placeholder], [title], [aria-label], optgroup")
      .forEach(translateInterfaceAttributes);
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    translateInterfaceTextNode(walker.currentNode);
  }
}

function restoreInterfaceLanguage() {
  translatedTextNodes.forEach((record, node) => {
    if (node.isConnected && node.nodeValue === record.translation) {
      node.nodeValue = record.source;
    }
  });
  translatedTextNodes.clear();
  translatedAttributeNodes.forEach((records, element) => {
    records.forEach((record, name) => {
      if (element.isConnected && element.getAttribute(name) === record.translation) {
        element.setAttribute(name, record.source);
      }
    });
  });
  translatedAttributeNodes.clear();
}

function refreshEnhancedSelectTranslations() {
  enhancedSelects.forEach((state) => {
    rebuildEnhancedSelectMenu(state);
    syncEnhancedSelect(state);
    if (!state.menu.hidden) positionEnhancedSelectMenu(state);
  });
}

function ensureInterfaceLanguageObserver() {
  if (!interfaceLanguageObserver) {
    interfaceLanguageObserver = new MutationObserver((records) => {
      if (activeInterfaceLanguage !== "en") return;
      interfaceLanguageObserver.disconnect();
      records.forEach((record) => {
        if (record.type === "characterData") {
          translateInterfaceTextNode(record.target);
          return;
        }
        if (record.type === "attributes") {
          translateInterfaceAttribute(record.target, record.attributeName);
          return;
        }
        record.addedNodes.forEach(translateInterfaceTree);
      });
      interfaceLanguageObserver.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["placeholder", "title", "aria-label", "label"],
      });
    });
  }
  interfaceLanguageObserver.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["placeholder", "title", "aria-label", "label"],
  });
}

function applyInterfaceLanguage(value, persist = true) {
  const language = value === "en" ? "en" : "zh-CN";
  interfaceLanguageObserver?.disconnect();
  activeInterfaceLanguage = language;
  document.documentElement.lang = language;
  document.body.dataset.language = language;
  if (language === "en") {
    translateInterfaceTree(document.body);
  } else {
    restoreInterfaceLanguage();
  }
  refreshEnhancedSelectTranslations();
  if (document.body.dataset.view) updateDocumentTitle();
  if (language === "en") ensureInterfaceLanguageObserver();
  if (persist) localStorage.setItem(LANGUAGE_KEY, language);
  return language;
}

function applyGlobalFont(value, persist = true) {
  const key = FONT_STACKS[value] ? value : "yahei";
  const stack = FONT_STACKS[key];
  document.documentElement.style.setProperty("--ui-font", stack);
  document.documentElement.style.setProperty("--editor-font", stack);
  if (persist) localStorage.setItem(GLOBAL_FONT_KEY, key);
  if (elements.globalFontPreview) {
    elements.globalFontPreview.style.fontFamily = stack;
  }
  return key;
}

function switchAppSettingsPanel(panelName = "appearance") {
  const panels = {
    appearance: { eyebrow: "APPEARANCE", title: "外观" },
    shortcuts: { eyebrow: "SHORTCUTS", title: "快捷键" },
    ai: { eyebrow: "AI PROVIDER", title: "AI 接口" },
  };
  const safePanel = panels[panelName] ? panelName : "appearance";
  activeSettingsPanel = safePanel;
  document.querySelectorAll("[data-settings-tab]").forEach((button) => {
    const active = button.dataset.settingsTab === safePanel;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-settings-panel]").forEach((panel) => {
    const active = panel.dataset.settingsPanel === safePanel;
    panel.classList.toggle("is-active", active);
    panel.hidden = !active;
  });
  elements.settingsPanelEyebrow.textContent = panels[safePanel].eyebrow;
  elements.settingsPanelTitle.textContent = panels[safePanel].title;
}

function openAppSettingsDialog() {
  elements.appearanceThemeInput.value = document.body.dataset.theme || "light";
  const fontKey = localStorage.getItem(GLOBAL_FONT_KEY) || "yahei";
  elements.globalFontInput.value = applyGlobalFont(fontKey, false);
  elements.pageFontSizeInput.value =
    localStorage.getItem(PAGE_SIZE_KEY) || "standard";
  elements.languageInput.value = applyInterfaceLanguage(activeInterfaceLanguage, false);
  providerDrafts = Object.create(null);
  providerDrafts[aiConfig.provider] = { ...aiConfig };
  fillProviderForm(aiConfig.provider);
  shortcutDraft = { ...shortcutBindings };
  renderShortcutSettings();
  switchAppSettingsPanel(activeSettingsPanel);
  elements.appSettingsDialog.showModal();
}

function saveAppSettings(event) {
  if (event.submitter !== elements.saveAppSettingsButton) return;
  event.preventDefault();
  applyTheme(elements.appearanceThemeInput.value);
  applyGlobalFont(elements.globalFontInput.value);
  applyPageSize(elements.pageFontSizeInput.value);
  applyInterfaceLanguage(elements.languageInput.value);
  aiConfig = getAIConfigFromForm();
  providerDrafts[aiConfig.provider] = { ...aiConfig };
  saveAIConfig();
  shortcutBindings = { ...shortcutDraft };
  saveShortcutBindings();
  elements.appSettingsDialog.close();
  showToast("应用设置已保存");
}

function renderBreadcrumbs() {
  elements.breadcrumbs.replaceChildren();
  if (document.body.dataset.view === "library") {
    const current = document.createElement("span");
    current.className = "crumb-current";
    current.textContent = "创作控制台";
    elements.breadcrumbs.append(current);
    return;
  }

  const article = getActiveArticle();
  const project = getProject(article.projectId);
  const libraryButton = document.createElement("button");
  libraryButton.type = "button";
  libraryButton.textContent = "创作控制台";
  libraryButton.addEventListener("click", showLibrary);
  elements.breadcrumbs.append(libraryButton);

  if (project) {
    const separator = document.createElement("span");
    separator.className = "crumb-separator";
    separator.textContent = "/";
    const projectButton = document.createElement("button");
    projectButton.type = "button";
    projectButton.textContent = project.name;
    projectButton.addEventListener("click", () => {
      showLibrary();
      setLibraryFilter("project", project.id);
    });
    elements.breadcrumbs.append(separator, projectButton);
  }

  const separator = document.createElement("span");
  separator.className = "crumb-separator";
  separator.textContent = "/";
  const current = document.createElement("span");
  current.className = "crumb-current";
  current.textContent = article.title || "未命名文档";
  elements.breadcrumbs.append(separator, current);
}

function showLibrary() {
  cancelFormatPainter();
  saveNow();
  document.body.dataset.view = "library";
  elements.libraryView.hidden = false;
  elements.workspaceView.hidden = true;
  renderBreadcrumbs();
  renderLibrary();
  updateDocumentTitle();
}

function syncReturnToWorkspaceButton() {
  elements.returnToWorkspace.hidden =
    document.body.dataset.view !== "library" || database.articles.length === 0;
}

function openArticle(articleId) {
  if (!database.articles.some((article) => article.id === articleId)) return;
  saveNow();
  activeArticleId = articleId;
  database.activeArticleId = articleId;
  document.body.dataset.view = "workspace";
  document.body.dataset.mobileView = "edit";
  elements.libraryView.hidden = true;
  elements.workspaceView.hidden = false;
  elements.returnToWorkspace.hidden = true;
  syncMobileTabs();
  renderWorkspace();
  renderBreadcrumbs();
  updateDocumentTitle();
  saveDatabaseToStorage(database);
}

function getFilteredArticles() {
  const query = libraryQuery.trim().toLowerCase();
  let articles = [...database.articles];
  if (libraryFilter.type === "independent") {
    articles = articles.filter((article) => !article.projectId);
  } else if (libraryFilter.type === "drafts") {
    articles = articles.filter((article) => article.status === "draft");
  } else if (libraryFilter.type === "project") {
    articles = articles.filter((article) => article.projectId === libraryFilter.projectId);
  }

  if (query) {
    articles = articles.filter((article) => {
      const project = getProject(article.projectId);
      const haystack = [
        article.title,
        article.idea.topic,
        article.idea.thesis,
        article.idea.notes,
        project?.name,
        htmlToText(article.content),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  return articles.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

function renderLibrary() {
  renderLibraryProjects();
  renderArticleList();
  renderProjectGrid();
  renderBreadcrumbs();
  updateModelStatus();
  updateDocumentTitle();
  syncReturnToWorkspaceButton();
}

function resetProjectActionMenuState() {
  if (activeProjectMenuButton) {
    activeProjectMenuButton.setAttribute("aria-expanded", "false");
  }
  activeProjectMenuButton = null;
  activeProjectMenuProjectId = "";
}

function closeProjectActionMenu() {
  const menu = elements.projectActionMenu;
  if (!menu) return;
  try {
    if (typeof menu.hidePopover === "function" && menu.matches(":popover-open")) {
      menu.hidePopover();
    } else {
      menu.hidden = true;
    }
  } catch {
    menu.hidden = true;
  }
  resetProjectActionMenuState();
}

function positionProjectActionMenu(anchor) {
  const menu = elements.projectActionMenu;
  const anchorRect = anchor.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  const margin = 8;
  const left = Math.min(
    window.innerWidth - menuRect.width - margin,
    Math.max(margin, anchorRect.right - menuRect.width),
  );
  let top = anchorRect.bottom + 4;
  if (top + menuRect.height > window.innerHeight - margin) {
    top = Math.max(margin, anchorRect.top - menuRect.height - 4);
  }
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function openProjectActionMenu(project, anchor) {
  const menu = elements.projectActionMenu;
  if (!menu) return;
  if (activeProjectMenuButton === anchor && menu.matches(":popover-open")) {
    closeProjectActionMenu();
    return;
  }
  closeProjectActionMenu();
  menu.dataset.projectId = project.id;
  activeProjectMenuProjectId = project.id;
  elements.projectActionMenuTitle.textContent = project.name;
  elements.projectPinActionLabel.textContent = project.pinned ? "取消置顶" : "置顶";
  menu.hidden = false;
  if (typeof menu.showPopover === "function") {
    try {
      menu.showPopover();
    } catch {
      menu.hidden = false;
    }
  }
  activeProjectMenuButton = anchor;
  anchor.setAttribute("aria-expanded", "true");
  positionProjectActionMenu(anchor);
}

function createProjectMenuButton(project, className = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `project-row-menu-button ${className}`.trim();
  button.title = "项目设置";
  button.setAttribute("aria-label", `${project.name}项目设置`);
  button.setAttribute("aria-haspopup", "menu");
  button.setAttribute("aria-expanded", "false");
  button.innerHTML = `<svg class="icon"><use href="#i-more"></use></svg>`;
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    openProjectActionMenu(project, button);
  });
  return button;
}

function renderLibraryProjects() {
  closeProjectActionMenu();
  elements.libraryProjectList.replaceChildren();
  document.querySelectorAll("[data-library-filter]").forEach((button) => {
    button.classList.toggle("is-active", libraryFilter.type === button.dataset.libraryFilter);
  });

  getProjectsInDisplayOrder().forEach((project) => {
    const row = document.createElement("div");
    row.className = "library-project-row";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "library-project-item";
    button.classList.toggle(
      "is-active",
      libraryFilter.type === "project" && libraryFilter.projectId === project.id,
    );
    button.innerHTML = `<svg class="icon"><use href="#i-folder"></use></svg>`;
    const name = document.createElement("span");
    name.textContent = project.name;
    button.append(name);
    if (project.pinned) {
      const pinMark = document.createElement("span");
      pinMark.className = "project-pin-mark";
      pinMark.title = "已置顶";
      pinMark.innerHTML = `<svg class="icon"><use href="#i-pin"></use></svg>`;
      button.append(pinMark);
    }
    const count = document.createElement("span");
    count.className = "project-count";
    count.textContent = String(
      database.articles.filter((article) => article.projectId === project.id).length,
    );
    button.append(count);
    button.addEventListener("click", () => setLibraryFilter("project", project.id));

    const menuButton = createProjectMenuButton(project);
    row.append(button, menuButton);
    elements.libraryProjectList.append(row);
  });

}

function getFilterHeading() {
  if (libraryFilter.type === "independent") {
    return ["独立文档", "无需建立项目的单篇文档"];
  }
  if (libraryFilter.type === "drafts") {
    return ["草稿箱", "仍在形成判断和结构的文档"];
  }
  if (libraryFilter.type === "project") {
    const project = getProject(libraryFilter.projectId);
    return [project?.name || "项目文档", "项目中的文档、片段与草稿"];
  }
  return ["最近编辑", "跨项目继续未完成的文档"];
}

function renderArticleList() {
  const articles = getFilteredArticles();
  const [title, description] = getFilterHeading();
  elements.librarySectionTitle.textContent = title;
  elements.librarySectionDescription.textContent = description;
  elements.libraryResultCount.textContent = `${articles.length} 篇`;
  elements.articleList.replaceChildren();

  if (!articles.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = "<strong>这里还没有文档</strong><p>新建一份文档，或调整当前筛选与搜索条件。</p>";
    elements.articleList.append(empty);
    return;
  }

  articles.forEach((article) => {
    const project = getProject(article.projectId);
    const row = document.createElement("div");
    row.className = "article-row";
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", `打开文档：${article.title}`);
    row.addEventListener("click", () => openArticle(article.id));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openArticle(article.id);
      }
    });

    const main = document.createElement("div");
    main.className = "article-row-main";
    const heading = document.createElement("h3");
    heading.textContent = article.title || "未命名文档";
    const excerpt = document.createElement("p");
    excerpt.textContent =
      htmlToText(article.content).slice(0, 120) ||
      article.idea.thesis ||
      "尚未开始正文";
    main.append(heading, excerpt);

    const meta = document.createElement("div");
    meta.className = "article-row-meta";
    const context = document.createElement("span");
    context.textContent = project ? project.name : "独立文档";
    const updated = document.createElement("span");
    updated.textContent = formatDate(article.updatedAt, true);
    const status = document.createElement("span");
    status.className = "status-pill";
    status.dataset.status = article.status;
    status.textContent = STATUS_LABELS[article.status];
    meta.append(context, updated, status);

    const menu = document.createElement("button");
    menu.type = "button";
    menu.className = "row-menu-button";
    menu.title = "删除文档";
    menu.setAttribute("aria-label", `删除文档：${article.title}`);
    menu.innerHTML = `<svg class="icon"><use href="#i-more"></use></svg>`;
    menu.addEventListener("click", (event) => {
      event.stopPropagation();
      requestConfirm({
        eyebrow: "DELETE ARTICLE",
        title: "删除这份文档？",
        message: `“${article.title}”及其构思、资料和 AI 对话将从本机删除。建议先导出备份。`,
        confirmText: "删除文档",
        onConfirm: () => deleteArticle(article.id),
      });
    });

    row.append(main, meta, menu);
    elements.articleList.append(row);
  });
}

function renderProjectGrid() {
  const showProjects =
    libraryFilter.type === "recent" && !libraryQuery.trim() && database.projects.length > 0;
  elements.projectOverview.hidden = !showProjects;
  elements.projectGrid.replaceChildren();
  if (!showProjects) return;

  getProjectsInDisplayOrder().forEach((project) => {
    const count = database.articles.filter((article) => article.projectId === project.id).length;
    const card = document.createElement("article");
    card.className = "project-card";
    card.classList.toggle("is-pinned", Boolean(project.pinned));
    const icon = document.createElement("div");
    icon.className = "project-card-icon";
    icon.innerHTML = `<svg class="icon"><use href="#i-folder"></use></svg>`;
    const heading = document.createElement("h3");
    heading.textContent = project.name;
    const description = document.createElement("p");
    description.textContent = project.description || "尚未填写项目简介";
    const footer = document.createElement("div");
    footer.className = "project-card-footer";
    const projectCount = document.createElement("span");
    projectCount.textContent = `${count} 篇文档 · ${project.sources.length} 条资料`;
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "项目详情";
    edit.addEventListener("click", (event) => {
      event.stopPropagation();
      openProjectDialog(project.id);
    });
    footer.append(projectCount, edit);
    card.append(
      icon,
      heading,
      description,
      footer,
      createProjectMenuButton(project, "project-card-menu-button"),
    );
    card.addEventListener("click", () => setLibraryFilter("project", project.id));
    elements.projectGrid.append(card);
  });
}

function setLibraryFilter(type, projectId = null) {
  libraryFilter = { type, projectId };
  document.body.dataset.view = "library";
  elements.libraryView.hidden = false;
  elements.workspaceView.hidden = true;
  elements.returnToWorkspace.hidden = database.articles.length === 0;
  renderLibrary();
}

function renderWorkspace() {
  cancelFormatPainter();
  closeArticleStatusMenu();
  const article = getActiveArticle();
  const project = getActiveProject();
  const idea = article.idea;

  elements.topicInput.value = idea.topic;
  elements.thesisInput.value = idea.thesis;
  elements.angleInput.value = idea.angle;
  elements.audienceInput.value = idea.audience;
  elements.toneInput.value = idea.tone;
  elements.notesInput.value = idea.notes;
  elements.outlineInput.value = idea.outline;
  elements.titleInput.value = article.title;
  renderArticleStatus(article.status);
  elements.editor.innerHTML = sanitizeEditorHtml(article.content);

  elements.projectContext.hidden = !project;
  elements.projectContextName.textContent = project?.name || "";
  elements.projectNotesCard.hidden = !project?.notes;
  elements.projectNotesText.textContent = project?.notes || "";
  elements.paperType.textContent = project ? "PROJECT DOCUMENT" : "STANDALONE DOCUMENT";

  renderOutline();
  renderSources();
  renderIdeaProgress();
  renderChat();
  renderBreadcrumbs();
  updateMetrics();
  requestAnimationFrame(resizeTitle);
  scheduleEditorToolbarScrollbarSync();
  scheduleToolbarStateSync();
  updatePaperTimestamp();
  updateModelStatus();
  resetAIResult();
  updateDocumentTitle();
}

function updatePaperTimestamp() {
  const article = getActiveArticle();
  elements.paperUpdated.textContent = formatDate(article.updatedAt, true);
}

function resizeTitle() {
  elements.titleInput.style.height = "auto";
  elements.titleInput.style.height = `${elements.titleInput.scrollHeight}px`;
}

function scheduleTitleResize() {
  if (titleResizeFrame != null) return;
  titleResizeFrame = requestAnimationFrame(() => {
    titleResizeFrame = null;
    resizeTitle();
  });
}

function updateMetrics() {
  const text = (elements.editor.innerText || "").replaceAll("\u200B", "");
  const noWhitespace = compactText(text);
  const characterCount = text.length;
  const readingMinutes = Math.max(1, Math.ceil(noWhitespace.length / 400));
  const values = [
    [elements.wordCount, `${countWords(text)} 词`],
    [elements.characterCount, `${characterCount} 字符`],
    [elements.readingTime, `约 ${readingMinutes} 分钟`],
  ];
  values.forEach(([element, value]) => {
    if (element.textContent !== value) element.textContent = value;
  });
}

function scheduleMetricsUpdate() {
  if (metricsFrame != null) return;
  metricsFrame = requestAnimationFrame(() => {
    metricsFrame = null;
    updateMetrics();
  });
}

function scheduleTitleChromeUpdate() {
  clearTimeout(titleChromeTimer);
  titleChromeTimer = setTimeout(() => {
    titleChromeTimer = null;
    renderBreadcrumbs();
    updateDocumentTitle();
  }, 110);
}

function scheduleOutlineRender() {
  clearTimeout(outlineTimer);
  outlineTimer = setTimeout(() => {
    outlineTimer = null;
    renderOutline();
  }, 90);
}

function renderIdeaProgress() {
  const article = getActiveArticle();
  const project = getActiveProject();
  const steps = [
    article.idea.topic,
    article.idea.thesis,
    article.idea.angle,
    article.idea.notes,
    article.idea.outline,
    article.sources.length + (project?.sources.length || 0) > 0,
  ];
  const percent = Math.round((steps.filter(Boolean).length / steps.length) * 100);
  elements.ideaProgress.textContent = `${percent}% 完整`;
}

let progressFrame = null;
function scheduleIdeaProgress() {
  if (progressFrame != null) return;
  progressFrame = requestAnimationFrame(() => {
    progressFrame = null;
    renderIdeaProgress();
  });
}

function renderOutline() {
  const lines = getActiveArticle()
    .idea.outline.split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  elements.outlinePreview.replaceChildren();
  if (!lines.length) {
    const empty = document.createElement("div");
    empty.className = "outline-empty";
    empty.textContent = "还没有结构。先写下读者要依次经过的四五个判断。";
    elements.outlinePreview.append(empty);
    return;
  }
  lines.forEach((line, index) => {
    const row = document.createElement("div");
    row.className = "outline-row";
    const number = document.createElement("span");
    number.textContent = String(index + 1).padStart(2, "0");
    const content = document.createElement("div");
    content.textContent = line;
    row.append(number, content);
    elements.outlinePreview.append(row);
  });
}

function getSourceCollection(owner) {
  if (owner === "project") return getActiveProject()?.sources || null;
  return getActiveArticle().sources;
}

function renderSources() {
  const article = getActiveArticle();
  const project = getActiveProject();
  const entries = [
    ...article.sources.map((source) => ({ source, owner: "article" })),
    ...(project?.sources || []).map((source) => ({ source, owner: "project" })),
  ];
  elements.sourceList.replaceChildren();

  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "source-empty";
    empty.textContent = "还没有参考资料。添加来源链接，并明确标记资料状态。";
    elements.sourceList.append(empty);
    return;
  }

  entries.forEach(({ source, owner }) => {
    const card = document.createElement("article");
    card.className = "source-card";
    const top = document.createElement("div");
    top.className = "source-card-top";
    const title = document.createElement("h3");
    if (source.url) {
      const link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.title;
      title.append(link);
    } else {
      title.textContent = source.title;
    }

    const actions = document.createElement("div");
    actions.className = "source-card-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "编辑";
    edit.addEventListener("click", () => openSourceDialog(source, owner));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `删除资料：${source.title}`);
    remove.addEventListener("click", () => {
      requestConfirm({
        eyebrow: "DELETE SOURCE",
        title: "删除这条资料？",
        message: `“${source.title}”会从${owner === "project" ? "项目" : "文档"}资料中移除。`,
        confirmText: "删除资料",
        onConfirm: () => deleteSource(source.id, owner),
      });
    });
    actions.append(edit, remove);
    top.append(title, actions);

    const meta = document.createElement("div");
    meta.className = "source-meta";
    if (source.publisher) {
      const publisher = document.createElement("span");
      publisher.textContent = source.publisher;
      meta.append(publisher);
    }
    if (source.fileName) {
      const fileName = document.createElement("span");
      fileName.className = "source-file-name";
      fileName.textContent = source.fileName;
      meta.append(fileName);
    }
    const ownerBadge = document.createElement("span");
    ownerBadge.className = "source-owner";
    ownerBadge.textContent = owner === "project" ? "项目共享" : "本文";
    const verification = document.createElement("span");
    verification.className = "verification";
    verification.dataset.state = source.verification;
    verification.textContent = VERIFICATION_LABELS[source.verification];
    meta.append(ownerBadge, verification);
    card.append(top, meta);

    if (source.notes) {
      const note = document.createElement("p");
      note.className = "source-note";
      note.textContent = source.notes;
      card.append(note);
    }
    if (source.htmlContent) {
      const details = document.createElement("details");
      details.className = "source-html-preview";
      const summary = document.createElement("summary");
      summary.textContent = "查看导入正文";
      const content = document.createElement("div");
      content.className = "source-html-content";
      content.innerHTML = sanitizeEditorHtml(source.htmlContent);
      details.append(summary, content);
      card.append(details);
    }
    elements.sourceList.append(card);
  });
}

function updateModelStatus() {
  const connected = Boolean(aiConfig.key && aiConfig.endpoint && aiConfig.model);
  const label = connected
    ? `${AI_PROVIDERS[aiConfig.provider]?.label || "AI"} · ${aiConfig.model}`
    : "本地演示模式";
  elements.modelStatusText.textContent = label;
  document.querySelector(".assistant-model-row .model-status")?.classList.toggle(
    "is-connected",
    connected,
  );
}

function applyTheme(theme) {
  const safeTheme = THEME_OPTIONS.has(theme) ? theme : "light";
  document.body.dataset.theme = safeTheme;
  localStorage.setItem(THEME_KEY, safeTheme);
}

function loadTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  return THEME_OPTIONS.has(stored) ? stored : "light";
}

const RESERVED_SHORTCUTS = new Set([
  "Ctrl + S",
  "Ctrl + F",
  "Ctrl + R",
  "Ctrl + W",
  "Ctrl + T",
  "Ctrl + L",
  "Meta + S",
  "Meta + F",
  "Meta + R",
  "Meta + W",
  "Meta + T",
  "Meta + L",
]);

const NATIVE_EDITOR_SHORTCUTS = new Set([
  "Ctrl + Z",
  "Ctrl + Y",
  "Ctrl + X",
  "Ctrl + C",
  "Ctrl + V",
  "Ctrl + A",
  "Ctrl + B",
  "Ctrl + I",
  "Ctrl + U",
  "Ctrl + Shift + Z",
  "Meta + Z",
  "Meta + Y",
  "Meta + X",
  "Meta + C",
  "Meta + V",
  "Meta + A",
  "Meta + B",
  "Meta + I",
  "Meta + U",
  "Meta + Shift + Z",
]);

function loadShortcutBindings() {
  const fallback = { ...DEFAULT_SHORTCUTS };
  try {
    const stored = JSON.parse(localStorage.getItem(SHORTCUT_KEY));
    if (!stored || typeof stored !== "object") return fallback;
    return Object.fromEntries(
      SHORTCUT_ACTIONS.map((action) => [
        action.id,
        typeof stored[action.id] === "string"
          ? stored[action.id].trim()
          : action.defaultValue,
      ]),
    );
  } catch {
    return fallback;
  }
}

function saveShortcutBindings() {
  localStorage.setItem(SHORTCUT_KEY, JSON.stringify(shortcutBindings));
}

function keyboardEventToShortcut(event) {
  if (["Control", "Shift", "Alt", "Meta", "AltGraph"].includes(event.key)) {
    return { type: "modifier" };
  }
  if (event.key === "Escape") return { type: "cancel" };

  const specialKeys = {
    " ": "Space",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
  };
  let key = specialKeys[event.key] || event.key;
  if (key.length === 1) key = key.toUpperCase();

  const modifiers = [];
  if (event.ctrlKey) modifiers.push("Ctrl");
  if (event.metaKey) modifiers.push("Meta");
  if (event.altKey) modifiers.push("Alt");
  if (event.shiftKey) modifiers.push("Shift");
  const hasPrimaryModifier = event.ctrlKey || event.metaKey || event.altKey;
  const isFunctionKey = /^F(?:[1-9]|1[0-2])$/.test(key);
  if (!hasPrimaryModifier && !isFunctionKey) {
    return { type: "error", message: "快捷键至少需要 Ctrl、Alt 或 Meta" };
  }

  const value = [...modifiers, key].join(" + ");
  if (RESERVED_SHORTCUTS.has(value)) {
    return { type: "error", message: "该快捷键已被浏览器或应用占用" };
  }
  return { type: "value", value };
}

function updateShortcutInput(input, value) {
  input.value = value || "";
  input.placeholder = "未设置";
}

function renderShortcutSettings() {
  elements.shortcutSettingsList.replaceChildren();
  SHORTCUT_ACTIONS.forEach((action) => {
    const item = document.createElement("div");
    item.className = "shortcut-item";
    item.dataset.shortcutAction = action.id;

    const label = document.createElement("strong");
    label.textContent = action.label;

    const input = document.createElement("input");
    input.type = "text";
    input.className = "shortcut-input";
    input.readOnly = true;
    input.spellcheck = false;
    input.dataset.shortcutInput = action.id;
    input.setAttribute("aria-label", `${action.label}快捷键`);
    updateShortcutInput(input, shortcutDraft[action.id]);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Tab") return;
      event.preventDefault();
      event.stopPropagation();
      if (event.key === "Escape") {
        input.blur();
        return;
      }
      if (
        ["Backspace", "Delete"].includes(event.key) &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !event.shiftKey
      ) {
        shortcutDraft[action.id] = "";
        updateShortcutInput(input, "");
        return;
      }

      const shortcut = keyboardEventToShortcut(event);
      if (shortcut.type === "modifier" || shortcut.type === "cancel") return;
      if (shortcut.type === "error") {
        showToast(shortcut.message);
        return;
      }
      const duplicate = SHORTCUT_ACTIONS.find(
        (other) =>
          other.id !== action.id && shortcutDraft[other.id] === shortcut.value,
      );
      if (duplicate) {
        showToast(`快捷键已被“${duplicate.label}”使用`);
        return;
      }
      shortcutDraft[action.id] = shortcut.value;
      updateShortcutInput(input, shortcut.value);
    });

    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "shortcut-clear";
    clear.dataset.shortcutClear = action.id;
    clear.textContent = "×";
    clear.title = `清除${action.label}快捷键`;
    clear.setAttribute("aria-label", `清除${action.label}快捷键`);
    clear.addEventListener("click", () => {
      shortcutDraft[action.id] = "";
      updateShortcutInput(input, "");
      input.focus();
    });

    item.append(label, input, clear);
    elements.shortcutSettingsList.append(item);
  });
}

function executeShortcutAction(actionId) {
  if (document.body.dataset.view !== "workspace") return false;
  const formattingActions = {
    undo: "undo",
    redo: "redo",
    bold: "bold",
    italic: "italic",
    underline: "underline",
    "strike-through": "strikeThrough",
    "clear-format": "removeFormat",
  };
  if (formattingActions[actionId]) {
    formattingCommand(formattingActions[actionId]);
    return true;
  }
  if (actionId === "cut" || actionId === "copy" || actionId === "paste") {
    runClipboardAction(actionId);
    return true;
  }
  if (actionId === "select-all") {
    runClipboardAction("selectAll");
    return true;
  }
  if (actionId === "text-color") {
    elements.textColorButton.click();
    return true;
  }
  if (actionId === "highlight-color") {
    elements.highlightColorButton.click();
    return true;
  }
  if (actionId === "format-painter") {
    elements.formatPainterButton.click();
    return true;
  }
  return false;
}

function updateSlidingTabIndex(container, attribute, activeValue) {
  if (!container) return;
  const buttons = [...container.querySelectorAll(`[${attribute}]`)];
  const index = Math.max(
    0,
    buttons.findIndex((button) => button.getAttribute(attribute) === activeValue),
  );
  container.style.setProperty("--tab-index", String(index));
}

function switchIdeaTab(tab) {
  activeIdeaTab = tab;
  document.querySelectorAll("[data-idea-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.ideaTab === tab);
  });
  document.querySelectorAll("[data-idea-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.ideaPanel === tab);
  });
  updateSlidingTabIndex(document.querySelector(".idea-tabs"), "data-idea-tab", tab);
  updateIdeaNextButton();
}

function updateIdeaNextButton() {
  const next = {
    brief: { tab: "notes", label: "下一步：笔记" },
    notes: { tab: "sources", label: "下一步：资料" },
    sources: { tab: "outline", label: "下一步：大纲" },
  }[activeIdeaTab];
  elements.ideaNextButton.hidden = !next;
  elements.ideaPanelFooter.hidden = !next;
  if (next) elements.ideaNextLabel.textContent = next.label;
}

function switchAssistantTab(tab) {
  activeAssistantTab = tab;
  document.querySelectorAll("[data-assistant-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.assistantTab === tab);
  });
  document.querySelectorAll("[data-assistant-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.assistantPanel === tab);
  });
  updateSlidingTabIndex(
    document.querySelector(".assistant-tabs"),
    "data-assistant-tab",
    tab,
  );
}

function switchMobileView(target) {
  document.body.dataset.mobileView = target;
  syncMobileTabs();
}

function syncMobileTabs() {
  document.querySelectorAll("[data-mobile-target]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mobileTarget === document.body.dataset.mobileView);
  });
  updateSlidingTabIndex(
    document.querySelector(".mobile-tabs"),
    "data-mobile-target",
    document.body.dataset.mobileView,
  );
}

function captureSelection() {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  const range = selection.getRangeAt(0);
  if (!elements.editor.contains(range.commonAncestorContainer)) return;
  savedRange = range.cloneRange();
  selectedText = selection.toString();
  updateToolSelectionLabel();
}

function updateToolSelectionLabel() {
  const hasSelection = Boolean(selectedText.trim());
  elements.toolContextRow.classList.toggle("has-selection", hasSelection);
  if (hasSelection) {
    const count = compactText(selectedText).length;
    elements.toolSelectionText.textContent = `已选中 ${count} 字`;
    elements.clearToolSelectionLabel.textContent = "改用全文";
  } else {
    elements.toolSelectionText.textContent = "未选中文字，将使用全文";
    elements.clearToolSelectionLabel.textContent = "使用全文";
  }
}

function clearSelectionContext() {
  savedRange = null;
  selectedText = "";
  updateToolSelectionLabel();
}

function restoreRange(range) {
  elements.editor.focus();
  if (!range) return;
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function plainTextToHtml(text) {
  const container = document.createElement("div");
  String(text)
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
    .forEach((block) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = block.replace(/\n/g, " ");
      container.append(paragraph);
    });
  return container.innerHTML;
}

function insertPlainText(text, options = {}) {
  const { replace = false, range = savedRange } = options;
  const html = plainTextToHtml(text);
  elements.editor.focus();
  if (replace && range) {
    restoreRange(range);
    document.execCommand("insertHTML", false, html);
  } else {
    if (range) restoreRange(range);
    document.execCommand("insertHTML", false, `<p>${escapeHtml(text)}</p>`);
  }
  const article = getActiveArticle();
  article.content = sanitizeEditorHtml(elements.editor.innerHTML);
  clearSelectionContext();
  updateMetrics();
  updatePaperTimestamp();
  markDirty();
}

function replaceWholeEditor(text) {
  elements.editor.innerHTML = plainTextToHtml(text);
  getActiveArticle().content = elements.editor.innerHTML;
  clearSelectionContext();
  updateMetrics();
  markDirty();
}

let toolbarStateFrame = null;
let formatPainterFormat = null;
let formatPainterSourceRange = null;

function flashToolbarControl(control) {
  if (!control) return;
  if (typeof control.animate === "function") {
    (control.getAnimations?.() || [])
      .filter((animation) => animation.id === "toolbar-feedback")
      .forEach((animation) => animation.cancel());
    control.animate(
      [
        { transform: "translateY(0) scale(1)" },
        { transform: "translateY(1px) scale(0.95)", offset: 0.38 },
        { transform: "translateY(0) scale(1)" },
      ],
      {
        duration: 220,
        easing: "cubic-bezier(0.2, 0.72, 0.25, 1)",
        id: "toolbar-feedback",
      },
    );
    return;
  }
  control.classList.add("is-feedback");
  window.setTimeout(() => control.classList.remove("is-feedback"), 220);
}

function normalizeToolbarColor(value) {
  return String(value || "")
    .replace(/\s+/g, "")
    .replace("rgba(0,0,0,0)", "transparent")
    .toLowerCase();
}

function getSelectionComputedColor(property) {
  const selection = window.getSelection();
  let range =
    selection?.rangeCount && elements.editor.contains(selection.anchorNode)
      ? selection.getRangeAt(0)
      : savedRange;
  if (!range || !elements.editor.contains(range.commonAncestorContainer)) {
    return "";
  }
  const node =
    range.startContainer.nodeType === Node.ELEMENT_NODE
      ? range.startContainer
      : range.startContainer.parentElement;
  return node ? normalizeToolbarColor(getComputedStyle(node)[property]) : "";
}

function clearToolbarSelectionState() {
  document
    .querySelectorAll(
      ".editor-toolbar [data-command], .editor-toolbar [data-align], .editor-toolbar [data-block]",
    )
    .forEach((button) => {
      button.classList.remove("is-selected");
      button.setAttribute("aria-pressed", "false");
    });
  elements.textColorButton?.setAttribute("aria-pressed", "false");
  elements.highlightColorButton?.setAttribute("aria-pressed", "false");
  elements.textColorControl?.classList.remove("is-active");
  elements.highlightColorControl?.classList.remove("is-active");
}

function editorSelectionIsActive() {
  const selection = window.getSelection();
  return Boolean(
    document.activeElement === elements.editor &&
      selection?.rangeCount &&
      elements.editor.contains(selection.anchorNode) &&
      elements.editor.contains(selection.focusNode),
  );
}

function syncToolbarState() {
  if (!editorSelectionIsActive()) {
    clearToolbarSelectionState();
    return;
  }
  const stateCommands = new Set([
    "bold",
    "italic",
    "underline",
    "strikeThrough",
    "insertUnorderedList",
    "insertOrderedList",
    "superscript",
    "subscript",
  ]);
  document.querySelectorAll(".editor-toolbar [data-command]").forEach((button) => {
    const command = button.dataset.command;
    const active =
      stateCommands.has(command) && document.queryCommandState(command);
    button.classList.toggle("is-selected", active);
    if (stateCommands.has(command)) {
      button.setAttribute("aria-pressed", String(active));
    }
  });

  document.querySelectorAll(".editor-toolbar [data-align]").forEach((button) => {
    const active =
      button.dataset.align !== "justifyLeft" &&
      document.queryCommandState(button.dataset.align);
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const block = String(document.queryCommandValue("formatBlock") || "")
    .replace(/[<>]/g, "")
    .toLowerCase();
  document.querySelectorAll(".editor-toolbar [data-block]").forEach((button) => {
    const target = button.dataset.block;
    button.classList.toggle(
      "is-selected",
      target !== "p" && block === target,
    );
    if (target !== "p") {
      button.setAttribute("aria-pressed", String(block === target));
    }
  });
  document.querySelectorAll('.editor-toolbar [data-command="formatBlock"]').forEach((button) => {
    const target = String(button.dataset.value || "").toLowerCase();
    const active = Boolean(target && block === target);
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const editorColor = normalizeToolbarColor(getComputedStyle(elements.editor).color);
  const textColor = getSelectionComputedColor("color");
  const editorBackground = normalizeToolbarColor(
    getComputedStyle(elements.editor).backgroundColor,
  );
  const highlightColor = getSelectionComputedColor("backgroundColor");
  elements.textColorControl?.classList.toggle(
    "is-active",
    Boolean(textColor && textColor !== editorColor && textColor !== "transparent"),
  );
  elements.highlightColorControl?.classList.toggle(
    "is-active",
    Boolean(
      highlightColor &&
        highlightColor !== editorBackground &&
        highlightColor !== "transparent" &&
        highlightColor !== "rgba(0,0,0,0)" &&
        highlightColor !== "initial" &&
        highlightColor !== "unset",
    ),
  );
  elements.textColorButton?.setAttribute(
    "aria-pressed",
    String(elements.textColorControl?.classList.contains("is-active") || false),
  );
  elements.highlightColorButton?.setAttribute(
    "aria-pressed",
    String(elements.highlightColorControl?.classList.contains("is-active") || false),
  );
}

function scheduleToolbarStateSync() {
  if (toolbarStateFrame != null) return;
  toolbarStateFrame = requestAnimationFrame(() => {
    toolbarStateFrame = null;
    syncToolbarState();
  });
}

function rangeMatches(left, right) {
  return Boolean(
    left &&
      right &&
      left.startContainer === right.startContainer &&
      left.startOffset === right.startOffset &&
      left.endContainer === right.endContainer &&
      left.endOffset === right.endOffset,
  );
}

function getSelectedEditorRange() {
  const selection = window.getSelection();
  if (selection?.rangeCount) {
    const range = selection.getRangeAt(0);
    if (elements.editor.contains(range.commonAncestorContainer)) {
      return range.cloneRange();
    }
  }
  if (savedRange && elements.editor.contains(savedRange.commonAncestorContainer)) {
    return savedRange.cloneRange();
  }
  return null;
}

function captureSelectionFormat(range) {
  const startNode = range?.startContainer;
  const element =
    startNode?.nodeType === Node.ELEMENT_NODE ? startNode : startNode?.parentElement;
  if (!element || !elements.editor.contains(element)) return null;

  const style = getComputedStyle(element);
  const editorStyle = getComputedStyle(elements.editor);
  const query = (command) => {
    try {
      return editorSelectionIsActive() && document.queryCommandState(command);
    } catch {
      return false;
    }
  };
  const decoration = style.textDecorationLine || style.textDecoration || "";
  const weight = Number.parseInt(style.fontWeight, 10) || 400;
  const background = normalizeToolbarColor(style.backgroundColor);
  const editorBackground = normalizeToolbarColor(editorStyle.backgroundColor);

  return {
    bold: query("bold") || weight >= 600,
    italic: query("italic") || style.fontStyle === "italic",
    underline: query("underline") || decoration.includes("underline"),
    strikeThrough: query("strikeThrough") || decoration.includes("line-through"),
    superscript: query("superscript"),
    subscript: query("subscript"),
    fontName: style.fontFamily !== editorStyle.fontFamily ? style.fontFamily : "",
    fontSize: style.fontSize !== editorStyle.fontSize ? style.fontSize : "",
    color: style.color !== editorStyle.color ? style.color : "",
    backgroundColor:
      background &&
      background !== editorBackground &&
      !["transparent", "rgba(0,0,0,0)", "initial", "unset"].includes(background)
        ? style.backgroundColor
        : "",
  };
}

function setFormatPainterActive(active) {
  elements.formatPainterButton?.classList.toggle("is-painter-active", active);
  elements.formatPainterButton?.setAttribute("aria-pressed", String(active));
  document.body.classList.toggle("format-painter-active", active);
}

function cancelFormatPainter(notify = false) {
  const wasActive = Boolean(formatPainterFormat);
  formatPainterFormat = null;
  formatPainterSourceRange = null;
  setFormatPainterActive(false);
  if (notify && wasActive) showToast("已取消格式刷");
}

function applyExactFontSize(fontSize) {
  if (!fontSize) return;
  const existing = new Set(elements.editor.querySelectorAll('font[size="7"]'));
  document.execCommand("styleWithCSS", false, false);
  document.execCommand("fontSize", false, "7");
  document.execCommand("styleWithCSS", false, true);
  elements.editor.querySelectorAll('font[size="7"]').forEach((font) => {
    if (existing.has(font)) return;
    const span = document.createElement("span");
    span.style.fontSize = fontSize;
    while (font.firstChild) span.append(font.firstChild);
    font.replaceWith(span);
  });
}

function applyFormatPainterToRange(range) {
  const format = formatPainterFormat;
  if (
    !format ||
    !range ||
    range.collapsed ||
    !elements.editor.contains(range.commonAncestorContainer)
  ) {
    return;
  }

  restoreRange(range);
  document.execCommand("styleWithCSS", false, true);
  document.execCommand("removeFormat", false);
  if (format.bold) document.execCommand("bold", false);
  if (format.italic) document.execCommand("italic", false);
  if (format.underline) document.execCommand("underline", false);
  if (format.strikeThrough) document.execCommand("strikeThrough", false);
  if (format.superscript) document.execCommand("superscript", false);
  if (format.subscript) document.execCommand("subscript", false);
  if (format.fontName) document.execCommand("fontName", false, format.fontName);
  if (format.color) document.execCommand("foreColor", false, format.color);
  if (format.backgroundColor) {
    const applied = document.execCommand("hiliteColor", false, format.backgroundColor);
    if (!applied) document.execCommand("backColor", false, format.backgroundColor);
  }
  applyExactFontSize(format.fontSize);

  getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
  markDirty();
  cancelFormatPainter();
  captureSelection();
  syncToolbarState();
  showToast("格式刷已应用");
}

function startFormatPainter() {
  const range = getSelectedEditorRange();
  if (!range || range.collapsed) {
    showToast("先选中带有格式的文字");
    return;
  }
  const format = captureSelectionFormat(range);
  if (!format) {
    showToast("未找到可复制的文字格式");
    return;
  }
  formatPainterFormat = format;
  formatPainterSourceRange = range.cloneRange();
  setFormatPainterActive(true);
  showToast("格式已复制，请选择目标文字");
}

function handleFormatPainterClick() {
  if (!formatPainterFormat) {
    startFormatPainter();
    return;
  }
  const range = getSelectedEditorRange();
  if (
    !range ||
    range.collapsed ||
    rangeMatches(range, formatPainterSourceRange)
  ) {
    cancelFormatPainter(true);
    return;
  }
  applyFormatPainterToRange(range);
}

function commitFormatPainterSelection() {
  if (!formatPainterFormat) return;
  requestAnimationFrame(() => {
    if (!formatPainterFormat || !editorSelectionIsActive()) return;
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    if (
      !range ||
      range.collapsed ||
      rangeMatches(range, formatPainterSourceRange)
    ) {
      return;
    }
    applyFormatPainterToRange(range.cloneRange());
  });
}

function currentEditorBlock() {
  return String(document.queryCommandValue("formatBlock") || "")
    .replace(/[<>]/g, "")
    .toLowerCase();
}

function toggleBlock(tag) {
  const target = String(tag || "p").toLowerCase();
  setBlock(currentEditorBlock() === target ? "p" : target);
}

function toggleAlignment(command) {
  if (command !== "justifyLeft" && document.queryCommandState(command)) {
    formattingCommand("justifyLeft");
    return;
  }
  formattingCommand(command);
}

function selectionUsesCustomColor(highlight = false) {
  const property = highlight ? "backgroundColor" : "color";
  const value = getSelectionComputedColor(property);
  const baseValue = normalizeToolbarColor(getComputedStyle(elements.editor)[property]);
  return Boolean(
    value &&
      value !== baseValue &&
      !["transparent", "rgba(0,0,0,0)", "initial", "unset"].includes(value),
  );
}

function runToolbarButtonAction(button) {
  if (!button || button.disabled) return;
  if (button !== elements.formatPainterButton) cancelFormatPainter();
  flashToolbarControl(button);

  if (button.dataset.clipboardAction) {
    runClipboardAction(button.dataset.clipboardAction);
    return;
  }
  if (button.id === "formatPainterButton") {
    handleFormatPainterClick();
    return;
  }
  if (button.dataset.command === "formatBlock") {
    toggleBlock(button.dataset.value || "blockquote");
    return;
  }
  if (button.dataset.command) {
    formattingCommand(button.dataset.command, button.dataset.value || null);
    return;
  }
  if (button.dataset.block) {
    toggleBlock(button.dataset.block);
    return;
  }
  if (button.dataset.align) {
    toggleAlignment(button.dataset.align);
    return;
  }
  if (button.id === "linkButton") {
    insertLink();
  } else if (button.id === "tableButton") {
    insertTable();
  } else if (button.id === "textColorButton") {
    if (selectionUsesCustomColor(false)) {
      clearEditorColor(false);
    } else {
      applyEditorColor(elements.textColorInput.value, false);
    }
  } else if (button.id === "highlightColorButton") {
    if (selectionUsesCustomColor(true)) {
      clearEditorColor(true);
    } else {
      applyEditorColor(elements.highlightColorInput.value, true);
    }
  } else if (button.id === "findButton") {
    openFindBar();
  }
}

function formattingCommand(command, value = null) {
  const range = getSelectedEditorRange();
  if (range) restoreRange(range);
  else elements.editor.focus();
  document.execCommand("styleWithCSS", false, true);
  document.execCommand(command, false, value);
  getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
  markDirty();
  syncToolbarState();
}

function setBlock(tag) {
  formattingCommand("formatBlock", `<${tag}>`);
}

function insertCaretTypingStyle(property, value) {
  let range = savedRange;
  if (!range || !elements.editor.contains(range.commonAncestorContainer)) {
    const selection = window.getSelection();
    range =
      selection?.rangeCount && elements.editor.contains(selection.anchorNode)
        ? selection.getRangeAt(0).cloneRange()
        : null;
  }
  if (!range) {
    showToast("请先将光标放入正文");
    return false;
  }

  restoreRange(range);
  const span = document.createElement("span");
  span.dataset.typingStyle = property;
  span.style.setProperty(property, value);
  const marker = document.createTextNode("\u200B");
  span.append(marker);
  range.deleteContents();
  range.insertNode(span);

  const caret = document.createRange();
  caret.setStart(marker, marker.length);
  caret.collapse(true);

  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(caret);
  savedRange = caret.cloneRange();
  return true;
}

function insertCaretOutsideStyledAncestor(property, value) {
  let range = savedRange;
  if (!range || !elements.editor.contains(range.commonAncestorContainer)) {
    const selection = window.getSelection();
    range =
      selection?.rangeCount && elements.editor.contains(selection.anchorNode)
        ? selection.getRangeAt(0).cloneRange()
        : null;
  }
  if (!range) {
    showToast("请先将光标放入正文");
    return false;
  }

  restoreRange(range);
  let styledAncestor =
    range.startContainer.nodeType === Node.ELEMENT_NODE
      ? range.startContainer
      : range.startContainer.parentElement;
  while (
    styledAncestor &&
    styledAncestor !== elements.editor &&
    !styledAncestor.style?.getPropertyValue(property)
  ) {
    styledAncestor = styledAncestor.parentElement;
  }
  if (!styledAncestor || styledAncestor === elements.editor) return true;

  const beforeRange = document.createRange();
  beforeRange.selectNodeContents(styledAncestor);
  beforeRange.setEnd(range.startContainer, range.startOffset);
  const afterRange = document.createRange();
  afterRange.selectNodeContents(styledAncestor);
  afterRange.setStart(range.startContainer, range.startOffset);
  const boundary = document.createElement("span");
  boundary.dataset.typingStyle = property;
  boundary.style.setProperty(property, value);
  const marker = document.createTextNode("\u200B");
  boundary.append(marker);

  if (!afterRange.toString().trim()) {
    styledAncestor.after(boundary);
  } else if (!beforeRange.toString().trim()) {
    styledAncestor.before(boundary);
  } else {
    const tailRange = document.createRange();
    tailRange.setStart(range.startContainer, range.startOffset);
    tailRange.setEndAfter(styledAncestor.lastChild);
    const tailFragment = tailRange.extractContents();
    const tail = styledAncestor.cloneNode(false);
    tail.style.removeProperty(property);
    if (!tail.getAttribute("style")) tail.removeAttribute("style");
    tail.append(tailFragment);
    styledAncestor.after(tail);
    tail.prepend(boundary);
  }

  const caret = document.createRange();
  caret.setStart(marker, marker.length);
  caret.collapse(true);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(caret);
  savedRange = caret.cloneRange();
  return true;
}

function applyEditorColor(color, highlight = false) {
  const range = getSelectedEditorRange();
  if (!range) {
    showToast("请先将光标放入正文");
    return;
  }
  if (range.collapsed) {
    savedRange = range.cloneRange();
    if (!insertCaretTypingStyle(highlight ? "background-color" : "color", color)) {
      return;
    }
  } else {
    restoreRange(range);
    document.execCommand("styleWithCSS", false, true);
    document.execCommand(highlight ? "hiliteColor" : "foreColor", false, color);
  }
  if (highlight) {
    elements.highlightColorGlyph.style.setProperty("--swatch", color);
  } else {
    elements.textColorGlyph.style.setProperty("--swatch", color);
  }
  getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
  markDirty();
  flashToolbarControl(
    highlight ? elements.highlightColorControl : elements.textColorControl,
  );
  syncToolbarState();
}

function clearEditorColor(highlight = false) {
  const range = getSelectedEditorRange();
  if (!range) {
    showToast("请先将光标放入正文");
    return;
  }
  if (range.collapsed) {
    savedRange = range.cloneRange();
    const value = highlight
      ? "transparent"
      : getComputedStyle(elements.editor).color;
    if (
      !insertCaretOutsideStyledAncestor(
        highlight ? "background-color" : "color",
        value,
      )
    ) {
      return;
    }
    getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
    markDirty();
    flashToolbarControl(
      highlight ? elements.highlightColorControl : elements.textColorControl,
    );
    syncToolbarState();
    return;
  }

  restoreRange(range);
  document.execCommand("styleWithCSS", false, true);
  document.execCommand(
    highlight ? "hiliteColor" : "foreColor",
    false,
    highlight ? "transparent" : "inherit",
  );

  const property = highlight ? "background-color" : "color";
  elements.editor.querySelectorAll("span[style]").forEach((span) => {
    const value = normalizeToolbarColor(span.style.getPropertyValue(property));
    if (
      ["inherit", "transparent", "initial", "unset"].includes(value) ||
      (highlight && value === "rgba(0,0,0,0)")
    ) {
      span.style.removeProperty(property);
      if (!span.getAttribute("style") && span.attributes.length === 0) {
        span.replaceWith(...span.childNodes);
      }
    }
  });
  getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
  markDirty();
  flashToolbarControl(highlight ? elements.highlightColorControl : elements.textColorControl);
  syncToolbarState();
}

function insertTable() {
  const range = getSelectedEditorRange();
  if (range) restoreRange(range);
  else elements.editor.focus();
  const headers = Array.from(
    { length: 3 },
    (_, index) => `<th>表头 ${index + 1}</th>`,
  ).join("");
  const rows = Array.from(
    { length: 2 },
    () =>
      `<tr>${Array.from({ length: 3 }, () => "<td><br></td>").join("")}</tr>`,
  ).join("");
  document.execCommand(
    "insertHTML",
    false,
    `<table><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table><p><br></p>`,
  );
  getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
  markDirty();
  showToast("已插入 3 列、3 行表格；Tab 可切换单元格");
}

function moveTableCell(backward = false) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return false;
  let cell = selection.anchorNode;
  while (cell && cell !== elements.editor && !["TD", "TH"].includes(cell.nodeName)) {
    cell = cell.parentElement;
  }
  if (!cell || cell === elements.editor) return false;
  const cells = [...elements.editor.querySelectorAll("th, td")];
  const index = cells.indexOf(cell);
  const next = cells[index + (backward ? -1 : 1)];
  if (!next) return false;
  const range = document.createRange();
  range.selectNodeContents(next);
  range.collapse(false);
  selection.removeAllRanges();
  selection.addRange(range);
  return true;
}

async function runClipboardAction(action) {
  if (action === "selectAll") {
    elements.editor.focus();
    document.execCommand("selectAll");
    return;
  }

  const range = getSelectedEditorRange();
  if (range) restoreRange(range);
  const selection = window.getSelection();
  const text = selection?.toString() || "";
  if ((action === "cut" || action === "copy") && !text) {
    showToast("先选中需要操作的文字");
    return;
  }

  try {
    if (action === "copy" || action === "cut") {
      await navigator.clipboard.writeText(text);
      if (action === "cut") {
        document.execCommand("delete");
        getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
        updateMetrics();
        markDirty();
      }
      showToast(action === "cut" ? "已剪切" : "已复制");
      return;
    }

    if (action === "paste") {
      const clipboardText = await navigator.clipboard.readText();
      if (!clipboardText) {
        showToast("剪贴板没有可粘贴的文本");
        return;
      }
      document.execCommand("insertText", false, clipboardText);
      getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
      updateMetrics();
      markDirty();
      showToast("已粘贴");
    }
  } catch {
    showToast("浏览器未授予剪贴板权限，请使用 Ctrl+C / Ctrl+V");
  }
}

function insertLink() {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) {
    showToast("先选中需要添加链接的文字");
    return;
  }
  const url = window.prompt("输入链接地址（https://）");
  if (!url) return;
  if (!/^https?:\/\//i.test(url)) {
    showToast("链接必须以 http:// 或 https:// 开始");
    return;
  }
  formattingCommand("createLink", url);
}

function findNext() {
  const query = elements.findInput.value;
  if (!query) {
    elements.findInput.focus();
    return;
  }
  elements.editor.focus();
  const found = window.find(query, false, false, true, false, false, false);
  if (!found) showToast("没有找到匹配文字");
}

function replaceCurrentMatch() {
  const query = elements.findInput.value;
  const replacement = elements.replaceInput.value;
  if (!query) {
    elements.findInput.focus();
    return;
  }
  const selection = window.getSelection();
  if (!selection || selection.toString() !== query) {
    findNext();
    return;
  }
  document.execCommand("insertText", false, replacement);
  getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
  updateMetrics();
  markDirty();
}

function replaceAllMatches() {
  const query = elements.findInput.value;
  const replacement = elements.replaceInput.value;
  if (!query) {
    elements.findInput.focus();
    return;
  }
  const walker = document.createTreeWalker(elements.editor, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let matchCount = 0;
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const matches = node.nodeValue.split(query).length - 1;
    if (matches > 0) {
      matchCount += matches;
      node.nodeValue = node.nodeValue.split(query).join(replacement);
    }
  });
  if (matchCount === 0) {
    showToast("没有找到匹配文字");
    return;
  }
  getActiveArticle().content = sanitizeEditorHtml(elements.editor.innerHTML);
  updateMetrics();
  markDirty();
  showToast(`已替换 ${matchCount} 处`);
}

function openFindBar() {
  elements.findReplaceBar.hidden = false;
  elements.findInput.focus();
  elements.findInput.select();
}

function closeFindBar() {
  elements.findReplaceBar.hidden = true;
  elements.editor.focus();
}

function populateArticleProjectSelect(selectedProjectId = "") {
  elements.newArticleProject.replaceChildren();
  const independent = document.createElement("option");
  independent.value = "";
  independent.textContent = "独立文档";
  elements.newArticleProject.append(independent);
  getProjectsInDisplayOrder().forEach((project) => {
    const option = document.createElement("option");
    option.value = project.id;
    option.textContent = project.name;
    elements.newArticleProject.append(option);
  });
  elements.newArticleProject.value = selectedProjectId || "";
}

function openArticleDialog(article = null) {
  editingArticleId = article?.id || null;
  const dialogTitle = elements.articleForm.querySelector(".dialog-heading h2");
  const submitButton = elements.articleForm.querySelector(".button-primary");
  dialogTitle.textContent = article ? "文档信息" : "新建文档";
  submitButton.textContent = article ? "保存文档信息" : "创建并开始编辑";
  submitButton.value = article ? "save" : "create";
  elements.newArticleTitle.value = article?.title || "";
  populateArticleProjectSelect(
    article?.projectId || (libraryFilter.type === "project" ? libraryFilter.projectId : ""),
  );
  elements.articleDialog.showModal();
  requestAnimationFrame(() => elements.newArticleTitle.focus());
}

function submitArticleForm(event) {
  if (event.submitter?.value !== "create" && event.submitter?.value !== "save") return;
  event.preventDefault();
  const title = elements.newArticleTitle.value.trim() || "未命名文档";
  const projectId = elements.newArticleProject.value || null;

  if (editingArticleId) {
    const article = database.articles.find((item) => item.id === editingArticleId);
    if (article) {
      article.title = title;
      article.projectId = projectId;
      article.updatedAt = nowIso();
      if (getActiveArticle().id === article.id) {
        elements.titleInput.value = title;
        resizeTitle();
        renderBreadcrumbs();
        updateDocumentTitle();
      }
    }
    elements.articleDialog.close();
    saveNow();
    renderLibrary();
    if (document.body.dataset.view === "workspace") renderWorkspace();
    showToast("文档信息已更新");
    return;
  }

  const article = createArticle({ projectId, title });
  database.articles.push(article);
  activeArticleId = article.id;
  database.activeArticleId = article.id;
  elements.articleDialog.close();
  saveNow();
  openArticle(article.id);
  showToast("文档已创建");
}

function openProjectDialog(projectId = null, mode = "details") {
  editingProjectId = projectId;
  const project = projectId ? getProject(projectId) : null;
  const renameOnly = Boolean(project && mode === "rename");
  elements.projectDialog.dataset.mode = renameOnly ? "rename" : "full";
  elements.projectDialogTitle.textContent = renameOnly
    ? "重命名项目"
    : project
      ? "项目详情"
      : "新建项目";
  elements.projectDialogIntro.textContent = renameOnly
    ? "只修改项目名称，文档和资料不会受到影响。"
    : "项目用于围绕同一主题持续整理资料，并容纳多篇文档。";
  elements.projectSaveButton.textContent = renameOnly ? "保存名称" : "保存项目";
  elements.projectNameInput.value = project?.name || "";
  elements.projectDescriptionInput.value = project?.description || "";
  elements.projectNotesInput.value = project?.notes || "";
  elements.projectDialog.showModal();
  requestAnimationFrame(() => {
    elements.projectNameInput.focus();
    if (renameOnly) elements.projectNameInput.select();
  });
}

function submitProjectForm(event) {
  if (event.submitter?.value !== "save") return;
  event.preventDefault();
  const renameOnly = elements.projectDialog.dataset.mode === "rename";
  const name = elements.projectNameInput.value.trim();
  if (!name) {
    elements.projectNameInput.focus();
    return;
  }
  if (editingProjectId) {
    const project = getProject(editingProjectId);
    if (project) {
      project.name = name;
      if (!renameOnly) {
        project.description = elements.projectDescriptionInput.value.trim();
        project.notes = elements.projectNotesInput.value.trim();
      }
      project.updatedAt = nowIso();
    }
  } else {
    const project = createProject({
      name,
      description: elements.projectDescriptionInput.value.trim(),
      notes: elements.projectNotesInput.value.trim(),
    });
    database.projects.push(project);
    libraryFilter = { type: "project", projectId: project.id };
  }
  elements.projectDialog.close();
  saveNow();
  renderLibrary();
  if (document.body.dataset.view === "workspace") renderWorkspace();
  showToast(editingProjectId ? (renameOnly ? "项目已重命名" : "项目已更新") : "项目已创建");
}

function openSourceDialog(source = null, owner = "article") {
  editingSource = source ? { ...source, owner } : null;
  pendingSourceImport = source?.htmlContent
    ? {
        htmlContent: source.htmlContent,
        fileName: source.fileName || "已导入 HTML",
      }
    : null;
  currentSourceOwner = owner;
  elements.sourceDialogTitle.textContent = source ? "编辑资料" : "添加参考资料";
  elements.sourceTitleInput.value = source?.title || "";
  elements.sourceUrlInput.value = source?.url || "";
  elements.sourcePublisherInput.value = source?.publisher || "";
  elements.sourceVerificationInput.value = source?.verification || "unverified";
  elements.sourceNotesInput.value = source?.notes || "";
  elements.sourceHtmlFileInput.value = "";
  elements.sourceHtmlFileName.textContent = source?.fileName
    ? `已保存：${source.fileName}`
    : "可选：提取网页正文并作为资料保存";
  const project = getActiveProject();
  elements.sourceOwnerField.hidden = !project;
  elements.sourceOwnerInput.value = owner === "project" && project ? "project" : "article";
  elements.sourceDialog.showModal();
  requestAnimationFrame(() => elements.sourceTitleInput.focus());
}

function submitSourceForm(event) {
  if (event.submitter?.value !== "save") return;
  event.preventDefault();
  const title = elements.sourceTitleInput.value.trim();
  if (!title) {
    elements.sourceTitleInput.focus();
    return;
  }
  const targetOwner =
    !elements.sourceOwnerField.hidden && elements.sourceOwnerInput.value === "project"
      ? "project"
      : "article";
  const targetCollection = getSourceCollection(targetOwner);
  if (!targetCollection) {
    showToast("项目资料不可用");
    return;
  }

  if (editingSource) {
    const oldCollection = getSourceCollection(editingSource.owner);
    if (oldCollection) {
      const index = oldCollection.findIndex((source) => source.id === editingSource.id);
      if (index >= 0) oldCollection.splice(index, 1);
    }
  }

  const source = normalizeSource({
    id: editingSource?.id,
    title,
    url: elements.sourceUrlInput.value.trim(),
    publisher: elements.sourcePublisherInput.value.trim(),
    notes: elements.sourceNotesInput.value.trim(),
    verification: elements.sourceVerificationInput.value,
    fileName: pendingSourceImport?.fileName || editingSource?.fileName || "",
    htmlContent: pendingSourceImport?.htmlContent || editingSource?.htmlContent || "",
    createdAt: editingSource?.createdAt,
    updatedAt: nowIso(),
  });
  targetCollection.push(source);
  elements.sourceDialog.close();
  renderSources();
  renderIdeaProgress();
  markDirty();
  persistProjectTouch(targetOwner);
  showToast(editingSource ? "资料已更新" : "资料已添加");
}

function persistProjectTouch(owner) {
  if (owner === "project" && getActiveProject()) getActiveProject().updatedAt = nowIso();
}

function deleteSource(sourceId, owner) {
  const collection = getSourceCollection(owner);
  if (!collection) return;
  const index = collection.findIndex((source) => source.id === sourceId);
  if (index < 0) return;
  collection.splice(index, 1);
  renderSources();
  renderIdeaProgress();
  markDirty();
  persistProjectTouch(owner);
  showToast("资料已删除");
}

function toggleProjectPinned(projectId) {
  const project = getProject(projectId);
  if (!project) return;
  project.pinned = !project.pinned;
  project.updatedAt = nowIso();
  saveNow();
  renderLibrary();
  showToast(project.pinned ? "项目已置顶" : "已取消置顶");
}

function deleteProject(projectId) {
  const index = database.projects.findIndex((project) => project.id === projectId);
  if (index < 0) return;
  database.projects.splice(index, 1);
  const timestamp = nowIso();
  database.articles.forEach((article) => {
    if (article.projectId !== projectId) return;
    article.projectId = null;
    article.updatedAt = timestamp;
  });
  if (libraryFilter.type === "project" && libraryFilter.projectId === projectId) {
    libraryFilter = { type: "recent", projectId: null };
  }
  saveNow();
  renderLibrary();
  if (document.body.dataset.view === "workspace") renderWorkspace();
  showToast("项目已删除，文档已保留");
}

function requestProjectDelete(project) {
  const articleCount = database.articles.filter(
    (article) => article.projectId === project.id,
  ).length;
  requestConfirm({
    eyebrow: "DELETE PROJECT",
    title: `删除项目“${project.name}”？`,
    message:
      articleCount > 0
        ? `项目简介、共享笔记和项目资料将删除；其中 ${articleCount} 篇文档会保留为独立文档。`
        : "项目简介、共享笔记和项目资料将从本机删除。",
    confirmText: "删除项目",
    onConfirm: () => deleteProject(project.id),
  });
}

function runProjectAction(action) {
  const projectId = activeProjectMenuProjectId || elements.projectActionMenu.dataset.projectId;
  const project = getProject(projectId);
  if (!project) {
    closeProjectActionMenu();
    return;
  }
  closeProjectActionMenu();
  if (action === "rename") openProjectDialog(project.id, "rename");
  else if (action === "pin") toggleProjectPinned(project.id);
  else if (action === "delete") requestProjectDelete(project);
}

function deleteArticle(articleId) {
  saveNow();
  const index = database.articles.findIndex((article) => article.id === articleId);
  if (index < 0) return;
  database.articles.splice(index, 1);
  if (activeArticleId === articleId) {
    activeArticleId = database.articles[0]?.id || "";
  }
  database.activeArticleId = activeArticleId;
  saveNow();
  renderLibrary();
  showToast(database.articles.length ? "文档已删除" : "最后一篇文档已删除");
}

function requestConfirm({ eyebrow = "CONFIRM", title, message, confirmText = "确认", onConfirm }) {
  elements.confirmEyebrow.textContent = eyebrow;
  elements.confirmTitle.textContent = title;
  elements.confirmMessage.textContent = message;
  elements.confirmActionButton.textContent = confirmText;
  pendingConfirm = onConfirm;
  elements.confirmDialog.showModal();
}

function executePendingConfirm() {
  const action = pendingConfirm;
  pendingConfirm = null;
  elements.confirmDialog.close();
  if (typeof action === "function") action();
}

function loadAIConfig() {
  let stored = {};
  try {
    stored =
      JSON.parse(localStorage.getItem(AI_CONFIG_KEY)) ||
      JSON.parse(localStorage.getItem(LEGACY_AI_CONFIG_KEY)) ||
      {};
  } catch {
    stored = {};
  }
  const storedEndpoint = stored.endpoint || "";
  let provider = stored.provider;
  if (!AI_PROVIDERS[provider]) {
    provider = /deepseek\.com/i.test(storedEndpoint)
      ? "deepseek"
      : /openai\.com/i.test(storedEndpoint)
        ? "openai"
        : storedEndpoint
          ? "custom"
          : "deepseek";
  }
  const defaults = AI_PROVIDERS[provider];
  const newKeyName = `${AI_KEY_PREFIX}${provider}`;
  const legacyKey =
    sessionStorage.getItem(`${LEGACY_AI_KEY_PREFIX}${provider}`) ||
    sessionStorage.getItem("moga-ai-key-v1") ||
    "";
  if (legacyKey && !sessionStorage.getItem(newKeyName)) {
    sessionStorage.setItem(newKeyName, legacyKey);
  }
  return {
    provider,
    endpoint: storedEndpoint || defaults.endpoint,
    model: stored.model || defaults.model || "",
    key: sessionStorage.getItem(newKeyName) || legacyKey,
  };
}

function saveAIConfig() {
  localStorage.setItem(
    AI_CONFIG_KEY,
    JSON.stringify({
      provider: aiConfig.provider,
      endpoint: aiConfig.endpoint,
      model: aiConfig.model,
    }),
  );
  const keyName = `${AI_KEY_PREFIX}${aiConfig.provider}`;
  if (aiConfig.key) sessionStorage.setItem(keyName, aiConfig.key);
  else sessionStorage.removeItem(keyName);
  updateModelStatus();
}

function getAIConfigFromForm() {
  return {
    provider: elements.providerInput.value,
    endpoint: elements.endpointInput.value.trim(),
    model: elements.modelInput.value.trim(),
    key: elements.apiKeyInput.value.trim(),
  };
}

function rememberProviderDraft() {
  const provider = elements.providerInput.dataset.activeProvider;
  if (provider && AI_PROVIDERS[provider]) {
    providerDrafts[provider] = getAIConfigFromForm();
  }
}

function fillProviderForm(provider) {
  const safeProvider = AI_PROVIDERS[provider] ? provider : "deepseek";
  const defaults = AI_PROVIDERS[safeProvider];
  const draft = providerDrafts[safeProvider];
  const storedKey = sessionStorage.getItem(`${AI_KEY_PREFIX}${safeProvider}`) || "";
  elements.providerInput.value = safeProvider;
  elements.providerInput.dataset.activeProvider = safeProvider;
  elements.endpointInput.value = draft?.endpoint ?? defaults.endpoint;
  elements.modelInput.value = draft?.model ?? defaults.model ?? "";
  elements.apiKeyInput.value = draft?.key ?? storedKey;
  elements.providerHint.textContent = defaults.hint;
  setConnectionTestStatus("尚未测试", "");
}

function setConnectionTestStatus(message, state) {
  elements.connectionTestStatus.textContent = message;
  if (state) elements.connectionTestStatus.dataset.state = state;
  else delete elements.connectionTestStatus.dataset.state;
}

function clearAIKey() {
  const provider = elements.providerInput.value;
  elements.apiKeyInput.value = "";
  if (providerDrafts[provider]) providerDrafts[provider].key = "";
  setConnectionTestStatus("密钥已清除，保存后生效", "");
  showToast("密钥已清除，保存设置后生效");
}

function getAIEndpoint(base) {
  const normalized = String(base || "")
    .trim()
    .replace(/\/+$/, "");
  return normalized.endsWith("/chat/completions")
    ? normalized
    : `${normalized}/chat/completions`;
}

async function requestChat(messages, temperature = 0.45, config = aiConfig) {
  if (!config.endpoint || !config.model) throw new Error("接口地址和模型不能为空");
  const body = { model: config.model, messages, temperature };
  const endpoint = getAIEndpoint(config.endpoint);
  let nativeResult = null;

  if (typeof window.__TAURI_INTERNALS__?.invoke === "function") {
    nativeResult = await window.__TAURI_INTERNALS__.invoke("proxy_chat", {
      endpoint,
      apiKey: config.key,
      body,
    });
  } else if (
    window.Capacitor?.isNativePlatform?.() &&
    window.Capacitor?.Plugins?.CapacitorHttp
  ) {
    nativeResult = await window.Capacitor.Plugins.CapacitorHttp.request({
      url: endpoint,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.key}`,
      },
      data: body,
      responseType: "json",
    });
  }

  if (nativeResult) {
    const status = Number(nativeResult.status) || 0;
    const data =
      typeof nativeResult.data === "string"
        ? JSON.parse(nativeResult.data || "{}")
        : nativeResult.data || {};
    if (status < 200 || status >= 300) {
      throw new Error(
        data.error?.message || data.message || `接口返回 ${status || "未知状态"}`,
      );
    }
    return parseChatResponse(data, config);
  }

  const useLocalProxy =
    config.provider === "deepseek" &&
    /^https?:$/.test(location.protocol) &&
    /^https:\/\/api\.deepseek\.com(?:\/|$)/i.test(config.endpoint.trim());

  let response;
  if (useLocalProxy) {
    response = await fetch("/api/deepseek/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-DeepSeek-Key": config.key,
      },
      body: JSON.stringify(body),
    });
    if (
      !response.headers.get("x-tesso-proxy") &&
      (response.status === 404 || response.status === 405)
    ) {
      response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${config.key}`,
        },
        body: JSON.stringify(body),
      });
    }
  } else {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.key}`,
      },
      body: JSON.stringify(body),
    });
  }

  if (!response.ok) {
    let detail = "";
    try {
      const errorBody = await response.json();
      detail = errorBody.error?.message || errorBody.message || "";
    } catch {
      detail = await response.text();
    }
    throw new Error(detail || `接口返回 ${response.status}`);
  }
  const data = await response.json();
  return parseChatResponse(data, config);
}

function parseChatResponse(data, config) {
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("接口没有返回可用文本");
  const usage = data.usage || {};
  const numeric = (value) => {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? Math.round(number) : 0;
  };
  return {
    text,
    usage: {
      promptTokens: numeric(usage.prompt_tokens ?? usage.input_tokens),
      completionTokens: numeric(usage.completion_tokens ?? usage.output_tokens),
      totalTokens: numeric(usage.total_tokens),
      cachedTokens: numeric(
        usage.prompt_cache_hit_tokens ??
          usage.prompt_tokens_details?.cached_tokens ??
          usage.input_tokens_details?.cached_tokens,
      ),
    },
    model: data.model || config.model,
  };
}

function recordAICall({
  article,
  kind,
  provider,
  model,
  startedAt,
  durationMs,
  success,
  error = "",
  usage = {},
}) {
  if (!Array.isArray(database.aiCalls)) database.aiCalls = [];
  database.aiCalls.unshift(
    normalizeAICall({
      articleId: article.id,
      articleTitle: article.title,
      kind,
      provider,
      model,
      startedAt,
      durationMs,
      success,
      error,
      ...usage,
    }),
  );
  database.aiCalls = database.aiCalls.slice(0, 80);
  scheduleSave();
}

async function invokeAI(
  messages,
  { temperature = 0.45, config = aiConfig, kind = "chat" } = {},
) {
  const article = getActiveArticle();
  const startedAt = nowIso();
  const start = performance.now();
  try {
    const result = await requestChat(messages, temperature, config);
    recordAICall({
      article,
      kind,
      provider: config.provider,
      model: result.model || config.model,
      startedAt,
      durationMs: Math.round(performance.now() - start),
      success: true,
      usage: result.usage,
    });
    return result;
  } catch (error) {
    recordAICall({
      article,
      kind,
      provider: config.provider,
      model: config.model,
      startedAt,
      durationMs: Math.round(performance.now() - start),
      success: false,
      error: error.message,
    });
    throw error;
  }
}

function formatUsageNumber(value) {
  return new Intl.NumberFormat("zh-CN").format(Number(value) || 0);
}

function openAIUsageDialog() {
  renderAIUsage();
  elements.aiUsageDialog.showModal();
}

function renderAIUsage() {
  const calls = Array.isArray(database.aiCalls) ? database.aiCalls : [];
  const totalTokens = calls.reduce((sum, call) => sum + call.totalTokens, 0);
  const successCount = calls.filter((call) => call.success).length;
  elements.usageCallCount.textContent = formatUsageNumber(calls.length);
  elements.usageTokenCount.textContent = formatUsageNumber(totalTokens);
  elements.usageSuccessCount.textContent = formatUsageNumber(successCount);
  elements.usageLastUpdated.textContent = calls.length
    ? `最近 ${formatDate(calls[0].startedAt, true)}`
    : "";
  elements.aiUsageList.replaceChildren();

  if (!calls.length) {
    const empty = document.createElement("div");
    empty.className = "usage-empty";
    empty.textContent = "还没有 AI 调用记录。完成一次连接测试、对话或快捷工具后会显示在这里。";
    elements.aiUsageList.append(empty);
    return;
  }

  calls.forEach((call) => {
    const row = document.createElement("article");
    row.className = "usage-row";
    const main = document.createElement("div");
    main.className = "usage-row-main";
    const title = document.createElement("strong");
    title.textContent = call.articleTitle || "未命名文档";
    const meta = document.createElement("p");
    const kind = document.createElement("span");
    kind.textContent = AI_CALL_KIND_LABELS[call.kind] || call.kind;
    const model = document.createElement("span");
    model.textContent = `${AI_PROVIDERS[call.provider]?.label || call.provider} · ${call.model}`;
    const time = document.createElement("span");
    time.textContent = formatDate(call.startedAt, true);
    meta.append(kind, model, time);
    if (call.error) {
      const error = document.createElement("span");
      error.textContent = call.error;
      meta.append(error);
    }
    main.append(title, meta);

    const callMeta = document.createElement("div");
    callMeta.className = "usage-row-meta";
    const status = document.createElement("span");
    status.className = "usage-status";
    status.classList.toggle("is-error", !call.success);
    status.textContent = call.success ? "成功" : "失败";
    const tokens = document.createElement("span");
    tokens.textContent = call.totalTokens
      ? `${formatUsageNumber(call.totalTokens)} tokens`
      : "无 Token 数据";
    const duration = document.createElement("span");
    duration.textContent = `${formatUsageNumber(call.durationMs)} ms`;
    callMeta.append(status, tokens, duration);
    row.append(main, callMeta);
    elements.aiUsageList.append(row);
  });
}

function clearAIUsageLogs() {
  requestConfirm({
    eyebrow: "CLEAR USAGE",
    title: "清空调用记录？",
    message: "最近 80 次 AI 请求记录将从本机删除。文档和 AI 对话内容不会被删除。",
    confirmText: "清空记录",
    onConfirm: () => {
      database.aiCalls = [];
      scheduleSave();
      renderAIUsage();
      showToast("AI 调用记录已清空");
    },
  });
}

async function testAIConnection() {
  const config = getAIConfigFromForm();
  providerDrafts[config.provider] = config;
  if (!config.endpoint || !config.model) {
    setConnectionTestStatus("先填写接口地址和模型", "error");
    return;
  }
  if (!config.key) {
    setConnectionTestStatus("先填写 API Key", "error");
    return;
  }
  elements.testConnectionButton.disabled = true;
  elements.testConnectionButton.textContent = "连接中…";
  setConnectionTestStatus("正在发送最小测试请求", "");
  try {
    await invokeAI(
      [
        { role: "system", content: "你是连接测试助手。只回复 OK。" },
        { role: "user", content: "回复 OK" },
      ],
      { temperature: 0, config, kind: "connection-test" },
    );
    setConnectionTestStatus(`连接成功 · ${config.model}`, "success");
  } catch (error) {
    setConnectionTestStatus(`连接失败：${error.message}`, "error");
  } finally {
    elements.testConnectionButton.disabled = false;
    elements.testConnectionButton.textContent = "测试连接";
  }
}

function buildAIContext() {
  const article = getActiveArticle();
  const project = getActiveProject();
  const sources = [
    ...article.sources.map((source) => ({ ...source, owner: "文档" })),
    ...(project?.sources || []).map((source) => ({ ...source, owner: "项目" })),
  ];
  return [
    `文档标题：${article.title || "未命名"}`,
    `文档状态：${STATUS_LABELS[article.status]}`,
    project ? `所属项目：${project.name}\n项目简介：${project.description || "无"}\n项目笔记：${project.notes || "无"}` : "独立文档",
    `构思主题：${article.idea.topic || "未填写"}`,
    `核心内容：${article.idea.thesis || "未填写"}`,
    `切入角度：${article.idea.angle || "未填写"}`,
    `目标读者：${article.idea.audience || "未填写"}`,
    `写作语气：${article.idea.tone || "未填写"}`,
    `零散笔记：${article.idea.notes || "无"}`,
    `内容大纲：${article.idea.outline || "无"}`,
    `参考资料：\n${
      sources
        .map(
          (source) =>
            `- [${source.owner}/${VERIFICATION_LABELS[source.verification]}] ${source.title}${source.publisher ? `；作者或出处：${source.publisher}` : ""}${source.url ? `；链接：${source.url}` : ""}${source.notes ? `；备注：${source.notes}` : ""}${source.htmlContent ? `；导入正文：${htmlToText(source.htmlContent).slice(0, 1200)}` : ""}`,
        )
        .join("\n") || "暂无"
    }`,
    `正文：\n${elements.editor?.innerText?.replaceAll("\u200B", "").trim() || htmlToText(article.content) || "暂无"}`,
  ].join("\n\n");
}

function getAIOutputLanguage() {
  return activeInterfaceLanguage === "en" ? "英文" : "中文";
}

function getAIOutputLanguageRule() {
  return activeInterfaceLanguage === "en" ? "请使用英文输出。" : "请使用中文输出。";
}

function getToolPrompt(action, selection) {
  const prompts = {
    continue:
      "续写当前文档。承接现有语气、结构和内容方向，不重复已有内容，不虚构事实、引语或数据。只返回新增内容。",
    rewrite:
      "改写选中的文字。保持作者原意、事实和表达目的，改善清晰度、节奏与句子结构。只返回改写后的文本。",
    polish:
      "润色选中的文字。保留作者观点、事实、语气和关键信息，删去空话与重复，不补充未提供的事实。只返回正文。",
    expand:
      "扩写选中的文字。补足必要的解释、推理、论证或过渡，不编造资料，不用空泛口号替代具体内容。只返回正文。",
    shorten:
      "缩写选中的文字。提高信息密度，保留关键观点、事实、条件、限定和转折。只返回正文。",
    tone:
      "调整选中文字的语气，使其更符合当前用途，表达准确、自然、适度。保留事实、核心内容和关键意图，不添加新信息。只返回正文。",
    title:
      `根据全文拟五个${getAIOutputLanguage()}标题。要求准确、具体、清晰，符合文本主题和用途，避免夸张标题与空洞口号。只返回编号列表。`,
    challenge:
      "检查全文的结构、逻辑、表达和信息一致性。指出最关键的三个问题，例如观点不清、论证跳跃、依据不足、重复冗余或语气不一致。逐条说明问题与修改方向，不要重写全文。",
  };
  return `${prompts[action] || prompts.rewrite}\n${getAIOutputLanguageRule()}\n\n${selection ? `本次处理的文字：\n${selection}\n\n` : ""}${buildAIContext()}`;
}

function mockToolResult(action, selection) {
  const article = getActiveArticle();
  const target = selection.trim() || elements.editor.innerText.trim();
  const thesis = (
    article.idea.thesis.trim() || interfaceText("文档的核心内容仍需进一步明确。")
  ).replace(/[。.!?！？]+$/u, "");
  if (action === "title") {
    const topic = article.idea.topic || article.title || "这份文档";
    return [
      `1. ${topic}：核心内容与关键信息`,
      "2. 从背景到重点：结构化理解主题",
      "3. 把核心观点和关键信息写清楚",
      "4. 用具体例子支撑主要判断",
      "5. 在有限篇幅内完成清晰收束",
    ]
      .map(interfaceText)
      .join("\n");
  }
  if (action === "challenge") {
    return [
      "1. 核心内容或主要观点还不够清楚。建议用一句完整的话概括希望读者理解或记住什么。",
      "2. 关键信息之间缺少必要的解释或过渡。引用资料或例子后，应说明它如何支持当前内容。",
      "3. 支撑材料不足。可以补充一个具体案例、数据、对比或反例，使表达更可信。",
    ]
      .map(interfaceText)
      .join("\n\n");
  }
  if (action === "continue") {
    return interfaceText(
      `围绕“${thesis}”，可以继续补充三项内容：它适用的条件、能够支持它的具体依据，以及一个可能的例外或不同看法。这样能让内容更完整，也便于读者判断。`,
    );
  }
  if (action === "expand") {
    return `${target}\n\n${interfaceText(
      "为了让这一段更完整，可以补充具体背景、原因或例子，并说明它与前文的关系。信息与观点之间应有清楚的联系，避免只给结论而缺少解释。",
    )}`;
  }
  if (action === "shorten") {
    return target
      .replace(/(其实|非常|真的|比较|某种意义上|可以说)/g, "")
      .replace(/\s+/g, "")
      .replace(/([^，。；]{32})[^。；]*([。；])/g, "$1$2");
  }
  if (action === "tone") {
    return target.replace(/绝对/g, "更可能").replace(/显然/g, "从现有材料看");
  }
  return target
    .replace(/非常/g, "")
    .replace(/其实/g, "")
    .replace(/真的/g, "")
    .replace(/不过是/g, "只是")
    .replace(/完成了/g, "")
    .replace(/已经/g, "")
    .replace(/\s+([，。；：！？])/g, "$1");
}

function setAIToolsLoading(loading) {
  document.querySelectorAll("[data-ai-action]").forEach((button) => {
    button.disabled = loading;
  });
  elements.customToolButton.disabled = loading;
  elements.generateOutlineButton.disabled = loading;
  if (loading) {
    elements.aiResultCard.hidden = false;
    elements.aiResultText.classList.add("is-loading");
    elements.aiResultText.textContent = "正在阅读当前文档与构思资料…";
    elements.aiResultMode.hidden = true;
    elements.aiResultOriginal.hidden = true;
    elements.applyAIResult.hidden = true;
    elements.insertAIResult.hidden = true;
  }
}

function configureResultActions(meta) {
  const action = meta?.action || "rewrite";
  const hasSelection = Boolean(meta?.selection?.trim());
  elements.applyAIResult.hidden = action === "challenge";
  elements.insertAIResult.hidden = action === "title" || action === "challenge";
  if (action === "title") elements.applyAIResult.textContent = "设为标题";
  else if (action === "continue") elements.applyAIResult.textContent = "插入续写";
  else elements.applyAIResult.textContent = hasSelection ? "确认替换选中" : "替换全文";
}

async function runAITool(action, instruction = "") {
  const selection = selectedText.trim();
  const selectionRange = savedRange?.cloneRange() || null;
  if (["rewrite", "polish", "expand", "shorten", "tone"].includes(action) && !selection) {
    showToast("先选中一段文字，再使用这个工具");
    switchAssistantTab("tools");
    return;
  }

  switchAssistantTab("tools");
  setAIToolsLoading(true);
  try {
    let text;
    let demo = false;
    let totalTokens = 0;
    if (aiConfig.key) {
      const finalPrompt = instruction
        ? `${getToolPrompt(action, selection)}\n\n额外要求：${instruction}`
        : getToolPrompt(action, selection);
      const result = await invokeAI(
        [
          {
            role: "system",
            content: `你是专业、严谨的跨领域文本编辑助手。尊重作者意图、文体和表达风格，不得编造事实、来源、引语或数据。只输出用户要求的可用内容。${getAIOutputLanguageRule()}`,
          },
          { role: "user", content: finalPrompt },
        ],
        { kind: `tool:${action}` },
      );
      text = result.text;
      totalTokens = result.usage.totalTokens;
    } else {
      await new Promise((resolve) => setTimeout(resolve, 420));
      text = mockToolResult(action, selection);
      demo = true;
    }
    aiResultText = text;
    aiResultMeta = { action, selection, selectionRange };
    elements.aiResultText.textContent = text;
    elements.aiResultText.classList.remove("is-loading");
    elements.aiResultMode.textContent = demo
      ? "演示生成"
      : `AI 生成${totalTokens ? ` · ${totalTokens} tokens` : ""}`;
    elements.aiResultMode.hidden = false;
    elements.aiResultOriginal.hidden = !selection;
    elements.aiOriginalText.textContent = selection;
    elements.aiResultCard.hidden = false;
    configureResultActions(aiResultMeta);
  } catch (error) {
    elements.aiResultCard.hidden = true;
    showToast(`AI 请求失败：${error.message}`);
  } finally {
    setAIToolsLoading(false);
  }
}

async function generateOutline() {
  elements.generateOutlineButton.disabled = true;
  elements.generateOutlineButton.textContent = "正在整理…";
  try {
    let outline;
    if (aiConfig.key) {
      const prompt = [
        "根据当前构思信息整理一份通用的内容结构或段落任务。",
        "输出 4 到 6 行，每行只写一个部分或段落的写作任务，不编号、不解释。",
        "结构应与文本类型和表达目标匹配，可包含引入、核心内容、支撑信息、转折或补充、总结等必要部分。",
        "无法确认的事实不要补写。",
        buildAIContext(),
      ].join("\n\n");
      const result = await invokeAI(
        [
          {
            role: "system",
            content: `你是专业的内容结构编辑。根据文本用途设计清晰、可执行的结构。只输出可采用的段落任务。${getAIOutputLanguageRule()}`,
          },
          { role: "user", content: prompt },
        ],
        { kind: "outline" },
      );
      outline = result.text
        .split("\n")
        .map((line) => line.replace(/^[\d一二三四五六七八九十]+[.、）)\s]*/u, "").trim())
        .filter(Boolean)
        .slice(0, 7)
        .join("\n");
    } else {
      await new Promise((resolve) => setTimeout(resolve, 320));
      const article = getActiveArticle();
      outline = [
        interfaceText(`用一个具体场景或问题进入${article.idea.topic || "主题"}`),
        interfaceText(`提出核心内容：${article.idea.thesis || "明确希望传达的主要信息"}`),
        "说明依据与核心内容成立的条件",
        "回应可能的疑问、例外或不同看法",
        "回到开头或核心主题，完成收束但不夸大结论",
      ]
        .map(interfaceText)
        .join("\n");
    }
    getActiveArticle().idea.outline = outline;
    elements.outlineInput.value = outline;
    renderOutline();
    renderIdeaProgress();
    markDirty();
    showToast(aiConfig.key ? "文档结构已更新" : "已用演示模式整理结构");
  } catch (error) {
    showToast(`结构生成失败：${error.message}`);
  } finally {
    elements.generateOutlineButton.disabled = false;
    elements.generateOutlineButton.innerHTML =
      '<svg class="icon"><use href="#i-spark"></use></svg>让 AI 整理结构';
  }
}

function resetAIResult() {
  aiResultText = "";
  aiResultMeta = null;
  elements.aiResultCard.hidden = true;
  elements.aiResultText.classList.remove("is-loading");
}

function applyAIResult() {
  if (!aiResultText || !aiResultMeta) return;
  const { action, selection, selectionRange } = aiResultMeta;
  if (action === "title") {
    const title = aiResultText.split("\n")[0].replace(/^\d+[.、)\s]*/u, "").trim();
    const article = getActiveArticle();
    article.title = title;
    elements.titleInput.value = title;
    resizeTitle();
    renderBreadcrumbs();
    updateDocumentTitle();
    updatePaperTimestamp();
    markDirty();
    renderLibrary();
    showToast("已设为文档标题");
    return;
  }
  if (action === "continue") {
    insertPlainText(aiResultText);
    showToast("续写已插入正文");
    return;
  }
  if (selection) {
    insertPlainText(aiResultText, { replace: true, range: selectionRange });
    showToast("已替换选中文字");
    return;
  }
  replaceWholeEditor(aiResultText);
  showToast("已应用 AI 建议");
}

function renderChat() {
  const article = getActiveArticle();
  elements.chatMessages.replaceChildren();
  if (!article.chat.length && !chatLoading) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.innerHTML =
      '<div class="ai-orb"><svg class="icon"><use href="#i-spark"></use></svg></div><strong>从当前文档开始讨论</strong><p>我能读取构思、资料和正文，但不会未经确认改写内容。</p>';
    elements.chatMessages.append(empty);
    return;
  }
  article.chat.forEach((message) => {
    const row = document.createElement("div");
    row.className = `chat-message is-${message.role}`;
    if (message.role === "assistant") {
      const avatar = document.createElement("span");
      avatar.className = "chat-avatar";
      avatar.textContent = "N";
      row.append(avatar);
    }
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.textContent = message.content;
    row.append(bubble);
    elements.chatMessages.append(row);
  });
  if (chatLoading) {
    const row = document.createElement("div");
    row.className = "chat-message is-assistant is-loading";
    row.innerHTML =
      '<span class="chat-avatar">N</span><div class="chat-bubble">正在检查文档与资料</div>';
    elements.chatMessages.append(row);
  }
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function buildMockChatReply(prompt) {
  const article = getActiveArticle();
  const coreContent = article.idea.thesis.trim().replace(/[。.!?！？]+$/u, "");
  const sourceCount =
    article.sources.length + (getActiveProject()?.sources.length || 0);
  const bodyLength = compactText(elements.editor.innerText).length;
  return [
    interfaceText(`我先按编辑审阅的方式回答：${prompt}`),
    "",
    interfaceText(`当前正文约 ${bodyLength} 字，引用资料 ${sourceCount} 条。`),
    coreContent
      ? interfaceText(
          `核心内容或主要观点是：“${coreContent}”。建议检查正文是否说明了它的适用范围、依据和可能的例外。`,
        )
      : interfaceText("核心内容还没有记录在构思区，建议先用一句话写清这份文档希望传达的主要信息。"),
    sourceCount
      ? interfaceText(
          "参考资料区已有内容。建议检查引用是否直接支持当前观点，并区分已确认事实、合理推断和个人意见。",
        )
      : interfaceText(
          "目前没有可追踪的参考资料。涉及事实、数据或引语的内容应补充原始来源，不能由 AI 代填。",
        ),
    interfaceText("这仍是演示模式的审阅提示。配置模型后，AI 会结合全文给出更具体分析。"),
  ].join("\n");
}

async function sendChatMessage(rawPrompt) {
  const prompt = rawPrompt.trim();
  if (!prompt || chatLoading) return;
  const article = getActiveArticle();
  article.chat.push({
    id: createId("message"),
    role: "user",
    content: prompt,
    createdAt: nowIso(),
  });
  elements.chatInput.value = "";
  chatLoading = true;
  renderChat();
  markDirty();

  try {
    let reply;
    if (aiConfig.key) {
      const recentMessages = article.chat.slice(-8).map((message) => ({
        role: message.role,
        content: message.content,
      }));
      const result = await invokeAI(
        [
          {
            role: "system",
            content: `你是 TESSO 内的专业文本编辑助手，可处理文章、报告、邮件、脚本、方案、学习笔记等各类文本。尊重作者意图、文体和表达风格，不得编造事实、来源、引语或数据。回答应具体、简洁，不直接修改正文。${getAIOutputLanguageRule()}`,
          },
          {
            role: "user",
            content: `当前工作区上下文：\n\n${buildAIContext()}\n\n用户问题：${prompt}`,
          },
          ...recentMessages,
        ],
        { temperature: 0.4, kind: "chat" },
      );
      reply = result.text;
    } else {
      await new Promise((resolve) => setTimeout(resolve, 520));
      reply = buildMockChatReply(prompt);
    }
    article.chat.push({
      id: createId("message"),
      role: "assistant",
      content: reply,
      createdAt: nowIso(),
    });
  } catch (error) {
    article.chat.push({
      id: createId("message"),
      role: "assistant",
      content: `请求失败：${error.message}`,
      createdAt: nowIso(),
    });
  } finally {
    chatLoading = false;
    renderChat();
    markDirty();
  }
}

function htmlToMarkdown(root) {
  function convert(node) {
    if (node.nodeType === Node.TEXT_NODE)
      return node.textContent.replaceAll("\u200B", "");
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const content = [...node.childNodes].map(convert).join("");
    switch (node.tagName) {
      case "P":
        return `${content.trim()}\n\n`;
      case "DIV":
        return `${content.trim()}\n\n`;
      case "BR":
        return "\n";
      case "H1":
        return `# ${content.trim()}\n\n`;
      case "H2":
        return `## ${content.trim()}\n\n`;
      case "H3":
        return `### ${content.trim()}\n\n`;
      case "STRONG":
      case "B":
        return `**${content}**`;
      case "EM":
      case "I":
        return `*${content}*`;
      case "U":
        return `<u>${content}</u>`;
      case "S":
      case "STRIKE":
        return `~~${content}~~`;
      case "SPAN":
        return node.getAttribute("style")
          ? `<span style="${escapeHtml(node.getAttribute("style"))}">${content}</span>`
          : content;
      case "SUP":
        return `<sup>${content}</sup>`;
      case "SUB":
        return `<sub>${content}</sub>`;
      case "HR":
        return "---\n\n";
      case "TABLE": {
        const rows = [...node.querySelectorAll("tr")];
        if (!rows.length) return content;
        return `${rows
          .map((row, index) => {
            const cells = [...row.children].map((cell) =>
              convert(cell).trim().replaceAll("|", "\\|"),
            );
            const markdownRow = `| ${cells.join(" | ")} |`;
            if (index !== 0) return markdownRow;
            return `${markdownRow}\n| ${cells.map(() => "---").join(" | ")} |`;
          })
          .join("\n")}\n\n`;
      }
      case "BLOCKQUOTE":
        return `${content
          .trim()
          .split("\n")
          .map((line) => `> ${line}`)
          .join("\n")}\n\n`;
      case "UL":
        return `${[...node.children]
          .map((child) => `- ${convert(child).trim()}`)
          .join("\n")}\n\n`;
      case "OL":
        return `${[...node.children]
          .map((child, index) => `${index + 1}. ${convert(child).trim()}`)
          .join("\n")}\n\n`;
      case "LI":
        return `${content}\n`;
      case "A":
        return `[${content}](${node.getAttribute("href") || ""})`;
      case "CODE":
        return node.parentElement?.tagName === "PRE" ? content : `\`${content}\``;
      case "PRE":
        return `\`\`\`\n${content}\n\`\`\`\n\n`;
      default:
        return content;
    }
  }
  return convert(root).replace(/\n{3,}/g, "\n\n").trim();
}

function markdownToHtml(markdown) {
  const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
  const output = [];
  let listType = null;
  const closeList = () => {
    if (listType) output.push(`</${listType}>`);
    listType = null;
  };
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      return;
    }
    const heading = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = Math.min(3, heading[1].length);
      output.push(`<h${level}>${escapeHtml(heading[2])}</h${level}>`);
      return;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      if (listType !== "ul") {
        closeList();
        listType = "ul";
        output.push("<ul>");
      }
      output.push(`<li>${escapeHtml(trimmed.replace(/^[-*]\s+/, ""))}</li>`);
      return;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      if (listType !== "ol") {
        closeList();
        listType = "ol";
        output.push("<ol>");
      }
      output.push(`<li>${escapeHtml(trimmed.replace(/^\d+\.\s+/, ""))}</li>`);
      return;
    }
    closeList();
    if (/^>\s?/.test(trimmed)) {
      output.push(`<blockquote>${escapeHtml(trimmed.replace(/^>\s?/, ""))}</blockquote>`);
      return;
    }
    output.push(`<p>${escapeHtml(trimmed)}</p>`);
  });
  closeList();
  return sanitizeEditorHtml(output.join(""));
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function safeFilename(title) {
  return (title || "未命名文档").replace(/[\\/:*?"<>|]/g, "-");
}

function exportMarkdown() {
  if (!canExportCurrentArticle()) return;
  const article = getActiveArticle();
  const markdown = `# ${article.title || "未命名文档"}\n\n${htmlToMarkdown(elements.editor)}\n`;
  downloadFile(`${safeFilename(article.title)}.md`, markdown, "text/markdown;charset=utf-8");
  showToast("Markdown 已导出");
}

function exportPlainText() {
  if (!canExportCurrentArticle()) return;
  const article = getActiveArticle();
  const text = `${article.title || "未命名文档"}\n\n${elements.editor.innerText.replaceAll("\u200B", "").trim()}\n`;
  downloadFile(`${safeFilename(article.title)}.txt`, text, "text/plain;charset=utf-8");
  showToast("纯文本已导出");
}

function exportBackup() {
  saveNow();
  const payload = {
    app: "TESSO",
    exportedAt: nowIso(),
    database,
  };
  downloadFile(
    `TESSO-backup-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(payload, null, 2),
    "application/json;charset=utf-8",
  );
  showToast("本地数据备份已下载");
}

async function restoreBackupFile(file) {
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    const source = payload.database || payload;
    if (!source || !Array.isArray(source.articles) || !Array.isArray(source.projects)) {
      throw new Error("文件不是有效的 TESSO 备份");
    }
    requestConfirm({
      eyebrow: "RESTORE BACKUP",
      title: "恢复这份备份？",
      message: "当前工作区的文档、项目与设置数据将被备份中的内容替换。请确认这是正确的备份文件。",
      confirmText: "恢复备份",
      onConfirm: () => {
        database = normalizeDatabase(source);
        activeArticleId = database.activeArticleId;
        saveDatabaseToStorage(database);
        renderLibrary();
        if (document.body.dataset.view === "workspace") renderWorkspace();
        showToast("本地备份已恢复");
      },
    });
  } catch (error) {
    showToast(`恢复失败：${error.message}`);
  } finally {
    elements.backupFileInput.value = "";
  }
}

async function importMarkdownFile(file) {
  if (!file) return;
  try {
    const markdown = await file.text();
    const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
    let title = file.name.replace(/\.(md|markdown|txt)$/i, "") || "导入文档";
    const titleIndex = lines.findIndex((line) => /^#\s+/.test(line.trim()));
    if (titleIndex >= 0) {
      title = lines[titleIndex].trim().replace(/^#\s+/, "");
      lines.splice(titleIndex, 1);
    }
    const article = createArticle({ title, projectId: null });
    article.content = markdownToHtml(lines.join("\n"));
    database.articles.push(article);
    activeArticleId = article.id;
    database.activeArticleId = article.id;
    saveNow();
    openArticle(article.id);
    showToast("Markdown 已导入为独立文档");
  } catch (error) {
    showToast(`导入失败：${error.message}`);
  } finally {
    elements.markdownFileInput.value = "";
  }
}

function extractHtmlTitle(documentValue, fallback) {
  const candidates = [
    documentValue.querySelector("article h1"),
    documentValue.querySelector("main h1"),
    documentValue.querySelector('[role="main"] h1'),
    documentValue.querySelector("h1"),
    documentValue.querySelector('meta[property="og:title"]')?.getAttribute("content"),
    documentValue.querySelector('meta[name="twitter:title"]')?.getAttribute("content"),
    documentValue.title,
  ];
  const title = candidates
    .map((value) =>
      typeof value === "string" ? value : value?.textContent || "",
    )
    .map((value) => value.replace(/\s+/g, " ").trim())
    .find(Boolean);
  return title || fallback;
}

async function importSourceHtmlFile(file) {
  if (!file) return;
  try {
    if (file.size > 2.5 * 1024 * 1024) {
      throw new Error("HTML 文件超过 2.5 MB，请先精简网页内容");
    }
    const sourceText = await file.text();
    const sourceDocument = new DOMParser().parseFromString(sourceText, "text/html");
    if (!sourceDocument.body) throw new Error("文件中没有可读取的网页正文");

    const fallbackTitle = file.name.replace(/\.(html?|htm)$/i, "") || "导入网页";
    const title = extractHtmlTitle(sourceDocument, fallbackTitle);
    const contentRoot =
      sourceDocument.querySelector("article") ||
      sourceDocument.querySelector("main") ||
      sourceDocument.querySelector('[role="main"]') ||
      sourceDocument.body;
    const clone = contentRoot.cloneNode(true);
    clone
      .querySelectorAll(
        "script,style,noscript,iframe,object,embed,svg,canvas,nav,header,footer,aside,form,input,button,select,textarea,template",
      )
      .forEach((node) => node.remove());
    const firstHeading = clone.querySelector("h1");
    if (
      firstHeading &&
      firstHeading.textContent.replace(/\s+/g, " ").trim() === title
    ) {
      firstHeading.remove();
    }

    clone.querySelectorAll('a[href^="javascript:"]').forEach((link) => {
      link.removeAttribute("href");
    });
    const content = sanitizeEditorHtml(clone.innerHTML);
    if (!htmlToText(content)) throw new Error("没有提取到可导入的正文");

    pendingSourceImport = {
      htmlContent: content,
      fileName: file.name,
    };
    elements.sourceTitleInput.value = title;
    if (!elements.sourcePublisherInput.value.trim()) {
      elements.sourcePublisherInput.value = "本地 HTML 文件";
    }
    if (!elements.sourceNotesInput.value.trim()) {
      const excerpt = htmlToText(content).slice(0, 220);
      elements.sourceNotesInput.value = `从 ${file.name} 导入的网页资料。\n正文摘要：${excerpt}${excerpt.length >= 220 ? "…" : ""}`;
    }
    const textLength = compactText(htmlToText(content)).length;
    elements.sourceHtmlFileName.textContent = `已导入：${file.name} · ${textLength} 字`;
    showToast("HTML 正文已导入，请检查信息后保存资料");
  } catch (error) {
    pendingSourceImport = null;
    elements.sourceHtmlFileName.textContent = "导入失败，请选择其他 HTML 文件";
    showToast(`HTML 资料导入失败：${error.message}`);
  } finally {
    elements.sourceHtmlFileInput.value = "";
  }
}

function handleDataAction(action) {
  elements.dataMenu.open = false;
  if (action === "export-markdown") exportMarkdown();
  else if (action === "export-text") exportPlainText();
  else if (action === "import-markdown") elements.markdownFileInput.click();
  else if (action === "backup") exportBackup();
  else if (action === "restore") elements.backupFileInput.click();
}

function restoreLayout() {
  try {
    const layout = JSON.parse(localStorage.getItem(LAYOUT_KEY));
    if (Number.isFinite(layout.ideaWidth)) {
      document.documentElement.style.setProperty("--idea-width", `${layout.ideaWidth}px`);
    }
    if (Number.isFinite(layout.assistantWidth)) {
      document.documentElement.style.setProperty("--assistant-width", `${layout.assistantWidth}px`);
    }
  } catch {
    // Defaults remain in CSS.
  }
}

function saveLayout() {
  const style = getComputedStyle(document.documentElement);
  localStorage.setItem(
    LAYOUT_KEY,
    JSON.stringify({
      ideaWidth: parseFloat(style.getPropertyValue("--idea-width")),
      assistantWidth: parseFloat(style.getPropertyValue("--assistant-width")),
    }),
  );
}

function setupResizeHandle(handle, variable, direction) {
  handle.addEventListener("pointerdown", (event) => {
    if (window.innerWidth <= 900) return;
    event.preventDefault();
    const startX = event.clientX;
    const computed = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(variable));
    handle.classList.add("is-dragging");
    handle.setPointerCapture(event.pointerId);
    document.body.style.userSelect = "none";
    let latestWidth = computed;

    const onMove = (moveEvent) => {
      const delta = (moveEvent.clientX - startX) * direction;
      const min = variable === "--idea-width" ? 250 : 300;
      const max = variable === "--idea-width" ? 430 : 480;
      latestWidth = Math.min(max, Math.max(min, computed + delta));
      if (resizeFrame == null) {
        resizeFrame = requestAnimationFrame(() => {
          resizeFrame = null;
          document.documentElement.style.setProperty(variable, `${latestWidth}px`);
        });
      }
    };
    const onUp = () => {
      if (resizeFrame != null) {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = null;
        document.documentElement.style.setProperty(variable, `${latestWidth}px`);
      }
      handle.classList.remove("is-dragging");
      document.body.style.userSelect = "";
      handle.removeEventListener("pointermove", onMove);
      handle.removeEventListener("pointerup", onUp);
      saveLayout();
    };
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", onUp, { once: true });
  });
}

function syncEditorToolbarScrollbar() {
  const toolbar = elements.editorToolbar;
  const rail = elements.editorToolbarScrollbar;
  const thumb = elements.editorToolbarScrollThumb;
  if (!toolbar || !rail || !thumb) return;

  const maxScroll = Math.max(0, toolbar.scrollWidth - toolbar.clientWidth);
  const padding = 10;
  const trackWidth = Math.max(0, rail.clientWidth - padding * 2);
  const visibleRatio =
    toolbar.scrollWidth > 0 ? Math.min(1, toolbar.clientWidth / toolbar.scrollWidth) : 1;
  const thumbWidth =
    maxScroll > 0 ? Math.max(42, Math.min(trackWidth, trackWidth * visibleRatio)) : trackWidth;
  const travel = Math.max(0, trackWidth - thumbWidth);
  const progress = maxScroll > 0 ? Math.min(1, toolbar.scrollLeft / maxScroll) : 0;

  thumb.style.width = `${thumbWidth}px`;
  thumb.style.transform = `translateX(${travel * progress}px)`;
  rail.classList.toggle("is-disabled", maxScroll <= 0);
  rail.setAttribute("aria-valuemax", String(Math.round(maxScroll)));
  rail.setAttribute("aria-valuenow", String(Math.round(toolbar.scrollLeft)));
  rail.setAttribute("aria-valuetext", maxScroll > 0 ? `已滑动 ${Math.round(progress * 100)}%` : "无需滑动");
}

function scheduleEditorToolbarScrollbarSync() {
  if (toolbarScrollFrame != null) return;
  toolbarScrollFrame = requestAnimationFrame(() => {
    toolbarScrollFrame = null;
    syncEditorToolbarScrollbar();
  });
}

function setupEditorToolbarScrollbar() {
  const toolbar = elements.editorToolbar;
  const rail = elements.editorToolbarScrollbar;
  const thumb = elements.editorToolbarScrollThumb;
  if (!toolbar || !rail || !thumb) return;

  const setScrollFromPointer = (clientX) => {
    const maxScroll = Math.max(0, toolbar.scrollWidth - toolbar.clientWidth);
    const padding = 10;
    const bounds = rail.getBoundingClientRect();
    const trackWidth = Math.max(0, rail.clientWidth - padding * 2);
    const thumbWidth = thumb.getBoundingClientRect().width;
    const travel = Math.max(1, trackWidth - thumbWidth);
    const offset = Math.min(
      travel,
      Math.max(0, clientX - bounds.left - padding - thumbWidth / 2),
    );
    toolbar.scrollLeft = maxScroll * (offset / travel);
  };

  toolbar.addEventListener("scroll", scheduleEditorToolbarScrollbarSync, { passive: true });
  const handleToolbarWheel = (event) => {
    const maxScroll = toolbar.scrollWidth - toolbar.clientWidth;
    if (maxScroll <= 0) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    toolbar.scrollLeft += delta;
  };
  toolbar.addEventListener("wheel", handleToolbarWheel, { passive: false });
  rail.addEventListener("wheel", handleToolbarWheel, { passive: false });

  thumb.addEventListener("pointerdown", (event) => {
    if (toolbar.scrollWidth <= toolbar.clientWidth) return;
    event.preventDefault();
    event.stopPropagation();
    const startX = event.clientX;
    const startScroll = toolbar.scrollLeft;
    const maxScroll = toolbar.scrollWidth - toolbar.clientWidth;
    const trackWidth = Math.max(0, rail.clientWidth - 20);
    const travel = Math.max(1, trackWidth - thumb.getBoundingClientRect().width);
    thumb.classList.add("is-dragging");
    thumb.setPointerCapture(event.pointerId);

    const onMove = (moveEvent) => {
      const delta = ((moveEvent.clientX - startX) / travel) * maxScroll;
      toolbar.scrollLeft = Math.min(maxScroll, Math.max(0, startScroll + delta));
    };
    const onUp = () => {
      thumb.classList.remove("is-dragging");
      thumb.removeEventListener("pointermove", onMove);
      thumb.removeEventListener("pointerup", onUp);
      thumb.removeEventListener("pointercancel", onUp);
    };
    thumb.addEventListener("pointermove", onMove);
    thumb.addEventListener("pointerup", onUp);
    thumb.addEventListener("pointercancel", onUp);
  });

  rail.addEventListener("pointerdown", (event) => {
    if (event.target === thumb || toolbar.scrollWidth <= toolbar.clientWidth) return;
    event.preventDefault();
    setScrollFromPointer(event.clientX);
  });

  rail.addEventListener("keydown", (event) => {
    const maxScroll = toolbar.scrollWidth - toolbar.clientWidth;
    const step = Math.max(80, toolbar.clientWidth * 0.45);
    if (event.key === "ArrowLeft") toolbar.scrollLeft -= step;
    else if (event.key === "ArrowRight") toolbar.scrollLeft += step;
    else if (event.key === "Home") toolbar.scrollLeft = 0;
    else if (event.key === "End") toolbar.scrollLeft = maxScroll;
    else return;
    event.preventDefault();
  });

  new ResizeObserver(scheduleEditorToolbarScrollbarSync).observe(toolbar);
  scheduleEditorToolbarScrollbarSync();
}

function setupEventListeners() {
  document.querySelectorAll("[data-library-filter]").forEach((button) => {
    button.addEventListener("click", () => setLibraryFilter(button.dataset.libraryFilter));
  });

  elements.brandButton.addEventListener("click", showLibrary);
  elements.checkUpdatesButton.addEventListener("click", checkForUpdates);
  document.querySelectorAll("[data-menu-command]").forEach((button) => {
    button.addEventListener("click", () => runAppMenuCommand(button.dataset.menuCommand));
  });
  document.querySelectorAll("[data-submenu-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const menu = button.parentElement?.querySelector(".submenu-options");
      const willOpen = menu?.hasAttribute("hidden");
      if (!menu) return;
      menu.toggleAttribute("hidden", !willOpen);
      button.classList.toggle("is-open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
    });
  });
  document.querySelectorAll(".app-menubar details").forEach((menu) => {
    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      document.querySelectorAll(".app-menubar details[open]").forEach((other) => {
        if (other !== menu) other.open = false;
      });
    });
  });
  elements.returnToWorkspace.addEventListener("click", () => openArticle(activeArticleId));
  elements.editorFontSizeInput.addEventListener("change", () => {
    applyEditorFontSize(elements.editorFontSizeInput.value);
  });
  elements.newArticleButton.addEventListener("click", () => openArticleDialog());
  elements.newProjectButton.addEventListener("click", () => openProjectDialog());
  elements.librarySearch.addEventListener("input", () => {
    libraryQuery = elements.librarySearch.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      renderArticleList();
      renderProjectGrid();
    }, 110);
  });
  elements.librarySearch.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      elements.librarySearch.value = "";
      libraryQuery = "";
      renderArticleList();
      renderProjectGrid();
      elements.librarySearch.blur();
    }
  });

  document.querySelectorAll("[data-idea-tab]").forEach((button) => {
    button.addEventListener("click", () => switchIdeaTab(button.dataset.ideaTab));
  });
  elements.ideaNextButton.addEventListener("click", () => {
    const nextTab = {
      brief: "notes",
      notes: "sources",
      sources: "outline",
    }[activeIdeaTab];
    if (!nextTab) return;
    switchIdeaTab(nextTab);
    if (nextTab === "notes") elements.notesInput.focus();
    else if (nextTab === "sources") elements.addSourceButton.focus();
    else if (nextTab === "outline") elements.outlineInput.focus();
  });
  document.querySelectorAll("[data-assistant-tab]").forEach((button) => {
    button.addEventListener("click", () => switchAssistantTab(button.dataset.assistantTab));
  });
  document.querySelectorAll("[data-mobile-target]").forEach((button) => {
    button.addEventListener("click", () => switchMobileView(button.dataset.mobileTarget));
  });

  document.querySelectorAll("[data-idea-field]").forEach((field) => {
    field.addEventListener("input", () => {
      const article = getActiveArticle();
      article.idea[field.dataset.ideaField] = field.value;
      if (field.dataset.ideaField === "outline") scheduleOutlineRender();
      if (
        ["topic", "thesis", "angle", "audience", "notes", "outline"].includes(
          field.dataset.ideaField,
        )
      ) {
        scheduleIdeaProgress();
      }
      markDirty();
    });
  });

  elements.titleInput.addEventListener("input", () => {
    const article = getActiveArticle();
    article.title = elements.titleInput.value;
    scheduleTitleResize();
    scheduleTitleChromeUpdate();
    markDirty();
  });

  elements.articleStatusButton.addEventListener("click", () => {
    const willOpen = elements.articleStatusMenu.hidden;
    elements.articleStatusMenu.hidden = !willOpen;
    elements.articleStatusButton.setAttribute("aria-expanded", String(willOpen));
  });

  elements.articleStatusMenu.addEventListener("click", (event) => {
    const option = event.target.closest("[data-article-status]");
    if (!option) return;
    const status = option.dataset.articleStatus;
    getActiveArticle().status = status;
    renderArticleStatus(status);
    closeArticleStatusMenu(true);
    markDirty();
    showToast("文档状态已更新");
  });

  elements.editor.addEventListener("input", () => {
    contentDirtyArticleId = activeArticleId;
    scheduleMetricsUpdate();
    markDirty();
  });
  elements.editor.addEventListener("focus", scheduleToolbarStateSync);
  elements.editor.addEventListener("blur", scheduleToolbarStateSync);

  elements.editor.addEventListener("paste", (event) => {
    const html = event.clipboardData?.getData("text/html");
    const text = event.clipboardData?.getData("text/plain") || "";
    event.preventDefault();
    if (html) {
      document.execCommand("insertHTML", false, sanitizeEditorHtml(html));
    } else {
      document.execCommand("insertText", false, text);
    }
  });

  elements.editor.addEventListener("copy", (event) => {
    const selection = window.getSelection()?.toString() || "";
    if (!selection.includes("\u200B")) return;
    event.preventDefault();
    event.clipboardData?.setData("text/plain", selection.replaceAll("\u200B", ""));
  });

  document.addEventListener("selectionchange", () => {
    captureSelection();
    scheduleToolbarStateSync();
  });

  document.querySelectorAll(".toolbar-color").forEach((control) => {
    control.addEventListener("pointerdown", () => flashToolbarControl(control));
  });

  let toolbarPointerPress = null;
  let lastToolbarPointerAction = null;
  elements.editorToolbar.addEventListener("mousedown", (event) => {
    const button = event.target.closest("button");
    if (button && elements.editorToolbar.contains(button)) event.preventDefault();
  });
  elements.editorToolbar.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("button");
    if (
      !button ||
      !elements.editorToolbar.contains(button) ||
      button.disabled ||
      event.pointerType !== "mouse" ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    toolbarPointerPress = {
      button,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      range: getSelectedEditorRange(),
    };
    lastToolbarPointerAction = null;
  });
  document.addEventListener("pointermove", (event) => {
    if (
      toolbarPointerPress &&
      event.pointerId === toolbarPointerPress.pointerId &&
      Math.hypot(
        event.clientX - toolbarPointerPress.startX,
        event.clientY - toolbarPointerPress.startY,
      ) > 10
    ) {
      toolbarPointerPress = null;
    }
  });
  document.addEventListener("pointerup", (event) => {
    const press = toolbarPointerPress;
    toolbarPointerPress = null;
    if (!press || event.pointerId !== press.pointerId) return;
    const rect = press.button.getBoundingClientRect();
    const insideButton =
      event.clientX >= rect.left - 3 &&
      event.clientX <= rect.right + 3 &&
      event.clientY >= rect.top - 3 &&
      event.clientY <= rect.bottom + 3;
    if (!insideButton) return;
    if (
      press.range &&
      elements.editor.contains(press.range.commonAncestorContainer)
    ) {
      savedRange = press.range.cloneRange();
      restoreRange(press.range);
    }
    lastToolbarPointerAction = {
      button: press.button,
      at: performance.now(),
    };
    runToolbarButtonAction(press.button);
    window.setTimeout(() => {
      if (lastToolbarPointerAction?.button === press.button) {
        lastToolbarPointerAction = null;
      }
    }, 700);
  });
  document.addEventListener("pointercancel", () => {
    toolbarPointerPress = null;
  });
  elements.editorToolbar.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !elements.editorToolbar.contains(button)) return;
    if (
      event.detail > 0 &&
      lastToolbarPointerAction?.button === button &&
      performance.now() - lastToolbarPointerAction.at < 500
    ) {
      event.preventDefault();
      lastToolbarPointerAction = null;
      return;
    }
    runToolbarButtonAction(button);
  });
  elements.textColorInput.addEventListener("input", () => {
    elements.textColorGlyph.style.setProperty("--swatch", elements.textColorInput.value);
  });
  elements.textColorInput.addEventListener("change", () => {
    applyEditorColor(elements.textColorInput.value, false);
  });
  elements.highlightColorInput.addEventListener("input", () => {
    elements.highlightColorGlyph.style.setProperty(
      "--swatch",
      elements.highlightColorInput.value,
    );
  });
  elements.highlightColorInput.addEventListener("change", () => {
    applyEditorColor(elements.highlightColorInput.value, true);
  });
  elements.editor.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && moveTableCell(event.shiftKey)) {
      event.preventDefault();
    }
  });
  elements.editor.addEventListener("pointerup", commitFormatPainterSelection);
  elements.editor.addEventListener("keyup", (event) => {
    if (event.shiftKey) commitFormatPainterSelection();
  });

  elements.closeFindButton.addEventListener("click", closeFindBar);
  elements.findNextButton.addEventListener("click", findNext);
  elements.replaceOneButton.addEventListener("click", replaceCurrentMatch);
  elements.replaceAllButton.addEventListener("click", replaceAllMatches);
  elements.findInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      findNext();
    }
  });

  elements.articleMenuButton.addEventListener("click", () => openArticleDialog(getActiveArticle()));
  elements.articleForm.addEventListener("submit", submitArticleForm);
  elements.projectForm.addEventListener("submit", submitProjectForm);
  elements.projectNameInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    elements.projectSaveButton.click();
  });
  elements.projectActionMenu
    .querySelectorAll("[data-project-action]")
    .forEach((button) => {
      button.addEventListener("click", () => runProjectAction(button.dataset.projectAction));
    });
  elements.projectActionMenu.addEventListener("toggle", (event) => {
    if (event.newState === "closed") resetProjectActionMenuState();
  });
  elements.libraryView
    .querySelector(".library-sidebar")
    ?.addEventListener("scroll", closeProjectActionMenu, { passive: true });
  elements.addSourceButton.addEventListener("click", () => openSourceDialog());
  elements.sourceForm.addEventListener("submit", submitSourceForm);
  elements.sourceHtmlImportButton.addEventListener("click", () =>
    elements.sourceHtmlFileInput.click(),
  );
  elements.sourceHtmlFileInput.addEventListener("change", () =>
    importSourceHtmlFile(elements.sourceHtmlFileInput.files?.[0]),
  );
  elements.confirmActionButton.addEventListener("click", (event) => {
    event.preventDefault();
    executePendingConfirm();
  });
  elements.confirmDialog.addEventListener("close", () => {
    pendingConfirm = null;
  });

  elements.generateOutlineButton.addEventListener("click", generateOutline);
  document.querySelectorAll("[data-ai-action]").forEach((button) => {
    button.addEventListener("click", () => runAITool(button.dataset.aiAction));
  });
  elements.customToolButton.addEventListener("click", () => {
    const instruction = elements.toolInstruction.value.trim();
    if (!instruction) {
      showToast("先写下具体修改要求");
      elements.toolInstruction.focus();
      return;
    }
    runAITool("rewrite", instruction);
  });
  elements.clearToolSelection.addEventListener("click", () => {
    clearSelectionContext();
    showToast("已改为使用全文上下文");
  });

  elements.applyAIResult.addEventListener("click", applyAIResult);
  elements.insertAIResult.addEventListener("click", () => {
    if (!aiResultText) return;
    insertPlainText(aiResultText);
    showToast("AI 建议已插入光标位置");
  });
  elements.discardAIResult.addEventListener("click", resetAIResult);
  elements.copyAIResult.addEventListener("click", async () => {
    if (!aiResultText) return;
    try {
      await navigator.clipboard.writeText(aiResultText);
      showToast("建议已复制");
    } catch {
      showToast("浏览器未允许复制");
    }
  });

  elements.chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendChatMessage(elements.chatInput.value);
  });
  elements.chatInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      elements.chatForm.requestSubmit();
    }
  });
  document.querySelectorAll("[data-chat-prompt]").forEach((button) => {
    button.addEventListener("click", () => sendChatMessage(button.dataset.chatPrompt));
  });

  elements.appSettingsDialog
    .querySelector("form")
    .addEventListener("submit", saveAppSettings);
  document.querySelectorAll("[data-settings-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      switchAppSettingsPanel(button.dataset.settingsTab);
    });
  });
  elements.globalFontInput.addEventListener("change", () => {
    const stack = FONT_STACKS[elements.globalFontInput.value] || FONT_STACKS.yahei;
    elements.globalFontPreview.style.fontFamily = stack;
  });
  elements.resetShortcutSettingsButton.addEventListener("click", () => {
    shortcutDraft = { ...DEFAULT_SHORTCUTS };
    renderShortcutSettings();
    showToast("已恢复默认快捷键");
  });
  elements.aiUsageButton.addEventListener("click", openAIUsageDialog);
  elements.clearUsageLogsButton.addEventListener("click", clearAIUsageLogs);
  elements.providerInput.addEventListener("change", () => {
    rememberProviderDraft();
    fillProviderForm(elements.providerInput.value);
  });
  [elements.endpointInput, elements.modelInput, elements.apiKeyInput].forEach((field) => {
    field.addEventListener("input", () => setConnectionTestStatus("设置已更改，请重新测试", ""));
  });
  elements.testConnectionButton.addEventListener("click", testAIConnection);
  elements.clearAIConfigButton.addEventListener("click", clearAIKey);

  document.querySelectorAll("[data-data-action]").forEach((button) => {
    button.addEventListener("click", () => handleDataAction(button.dataset.dataAction));
  });
  elements.backupFileInput.addEventListener("change", () =>
    restoreBackupFile(elements.backupFileInput.files?.[0]),
  );
  elements.markdownFileInput.addEventListener("change", () =>
    importMarkdownFile(elements.markdownFileInput.files?.[0]),
  );

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".document-status")) {
      closeArticleStatusMenu();
    }
    if (!event.target.closest(".app-menubar")) {
      closeAppMenus();
    }
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const editingOutsideEditor =
      target instanceof HTMLElement &&
      !elements.editor.contains(target) &&
      (target.matches("input, textarea, select") || target.isContentEditable);
    const shortcut = keyboardEventToShortcut(event);
    if (
      !event.defaultPrevented &&
      !document.querySelector("dialog[open]") &&
      document.body.dataset.view === "workspace" &&
      !editingOutsideEditor &&
      shortcut.type === "value"
    ) {
      const configuredAction = SHORTCUT_ACTIONS.find(
        (action) => shortcutBindings[action.id] === shortcut.value,
      );
      if (configuredAction) {
        event.preventDefault();
        executeShortcutAction(configuredAction.id);
        return;
      }
      if (NATIVE_EDITOR_SHORTCUTS.has(shortcut.value)) {
        event.preventDefault();
        return;
      }
    }

    const modifier = event.ctrlKey || event.metaKey;
    if (modifier && event.key.toLowerCase() === "s") {
      event.preventDefault();
      saveNow(true);
    }
    if (modifier && event.key.toLowerCase() === "f" && document.body.dataset.view === "workspace") {
      event.preventDefault();
      openFindBar();
    }
    if (
      event.key === "/" &&
      document.body.dataset.view === "library" &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
    ) {
      event.preventDefault();
      elements.librarySearch.focus();
    }
    if (event.key === "Escape") {
      closeArticleStatusMenu(true);
      cancelFormatPainter(true);
      if (!elements.findReplaceBar.hidden) closeFindBar();
      closeAppMenus();
      closeProjectActionMenu();
    }
  });

  window.addEventListener("beforeunload", () => saveNow());
  window.addEventListener("resize", () => {
    closeAppMenus();
    closeProjectActionMenu();
    scheduleTitleResize();
  });
  setupResizeHandle(elements.ideaResizeHandle, "--idea-width", 1);
  setupResizeHandle(elements.assistantResizeHandle, "--assistant-width", -1);
  setupEditorToolbarScrollbar();
}

function initialize() {
  enhanceAppSelects();
  applyTheme(loadTheme());
  applyGlobalFont(localStorage.getItem(GLOBAL_FONT_KEY) || "yahei", false);
  applyPageSize(localStorage.getItem(PAGE_SIZE_KEY) || "standard", false);
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  let initialLanguage = "en";
  if (["en", "zh-CN"].includes(requestedLanguage)) {
    initialLanguage = requestedLanguage;
  } else if (!localStorage.getItem(DEFAULT_LANGUAGE_VERSION_KEY)) {
    localStorage.setItem(DEFAULT_LANGUAGE_VERSION_KEY, "en");
    localStorage.setItem(LANGUAGE_KEY, "en");
  } else {
    initialLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";
  }
  applyInterfaceLanguage(initialLanguage, false);
  applyEditorFontSize(localStorage.getItem(EDITOR_FONT_SIZE_KEY) || 16);
  restoreLayout();
  document.body.dataset.view = "library";
  elements.libraryView.hidden = false;
  elements.workspaceView.hidden = true;
  elements.returnToWorkspace.hidden = database.articles.length === 0;
  setupEventListeners();
  renderLibrary();
  renderBreadcrumbs();
  updateModelStatus();
  updateDocumentTitle();
  syncMobileTabs();
  setSaveStatus("已保存到本机");
}

initialize();
