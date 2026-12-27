import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = normalize(fileURLToPath(new URL("./", import.meta.url)));
const port = Number(process.env.PORT || 4173);
const serverBuild = Date.now().toString(36);
const deepSeekApiUrl =
  process.env.DEEPSEEK_API_URL || "https://api.deepseek.com/chat/completions";
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".md": "text/markdown; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendJson(response, status, data, extraHeaders = {}) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  response.end(JSON.stringify(data));
}

async function readJson(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 1_500_000) throw new Error("请求内容过大");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

async function proxyDeepSeek(request, response) {
  const apiKey = String(request.headers["x-deepseek-key"] || "").trim();
  if (!apiKey) {
    sendJson(response, 401, { error: { message: "缺少 DeepSeek API Key" } });
    return;
  }

  try {
    const body = await readJson(request);
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      sendJson(response, 400, { error: { message: "messages 不能为空" } });
      return;
    }
    if (!/^[A-Za-z0-9._-]+$/.test(body.model || "")) {
      sendJson(response, 400, { error: { message: "模型名称无效" } });
      return;
    }

    const upstreamBody = {
      model: body.model,
      messages: body.messages,
      stream: false,
    };
    if (body.model !== "deepseek-reasoner" && Number.isFinite(body.temperature)) {
      upstreamBody.temperature = Math.min(2, Math.max(0, body.temperature));
    }

    const upstream = await fetch(deepSeekApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(upstreamBody),
      signal: AbortSignal.timeout(120_000),
    });
    const responseBody = await upstream.text();
    response.writeHead(upstream.status, {
      "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-TESSO-Proxy": "deepseek",
    });
    response.end(responseBody);
  } catch (error) {
    const message =
      error.name === "TimeoutError"
        ? "DeepSeek 请求超时"
        : error.message || "DeepSeek 代理请求失败";
    sendJson(response, 502, { error: { message } }, { "X-TESSO-Proxy": "deepseek" });
  }
}

createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const pathname = decodeURIComponent(requestUrl.pathname);

  if (pathname === "/" && !requestUrl.searchParams.has("v")) {
    const params = new URLSearchParams(requestUrl.searchParams);
    params.set("v", serverBuild);
    response.writeHead(302, {
      Location: `/?${params.toString()}`,
      "Cache-Control": "no-store",
    });
    response.end();
    return;
  }

  if (pathname === "/api/deepseek/chat") {
    if (request.method !== "POST") {
      sendJson(response, 405, { error: { message: "只支持 POST" } });
      return;
    }
    await proxyDeepSeek(request, response);
    return;
  }

  const requested = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const file = normalize(join(root, requested));

  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const version = requestUrl.searchParams.get("v") || serverBuild;
  response.writeHead(200, {
    "Content-Type": types[extname(file)] || "application/octet-stream",
    "Cache-Control": "no-store",
  });
  if (extname(file) === ".html") {
    let html = readFileSync(file, "utf8");
    html = html
      .replaceAll("./styles.css", `./styles.css?v=${encodeURIComponent(version)}`)
      .replaceAll("./app.js", `./app.js?v=${encodeURIComponent(version)}`);
    response.end(html);
    return;
  }
  if (requested === "app.js") {
    const source = readFileSync(file, "utf8").replaceAll(
      '"./i18n.js"',
      `"./i18n.js?v=${encodeURIComponent(version)}"`,
    );
    response.end(source);
    return;
  }
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`TESSO: http://127.0.0.1:${port}`);
});
