const OWNER = "plcnw";
const REPOSITORY = "pan-eye-review";
const WORKFLOW = "daily-review.yml";
const DEFAULT_ORIGINS = [
  "https://plcnw.github.io",
  "http://127.0.0.1:4173",
  "http://localhost:4173",
  "null",
];

function allowedOrigins(env) {
  const configured = String(env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  return configured.length
    ? [...new Set([...configured, "null"])]
    : DEFAULT_ORIGINS;
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = allowedOrigins(env);
  if (!allowed.includes(origin)) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, PUT, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(body, status, headers) {
  return Response.json(body, {
    status,
    headers: {
      ...headers,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function validScope(value) {
  return ["all", "article", "market"].includes(value);
}

function validDate(value) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().startsWith(value);
}

function shanghaiDate(input = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(input);
  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );
  return `${values.year}-${values.month}-${values.day}`;
}

async function dispatchReview(env, scope, date) {
  const endpoint =
    `https://api.github.com/repos/${OWNER}/${REPOSITORY}` +
    `/actions/workflows/${WORKFLOW}/dispatches`;
  return fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "pan-eye-refresh-api",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify({
      ref: env.WORKFLOW_REF || "main",
      inputs: {
        refresh_scope: scope,
        review_date: date,
      },
    }),
  });
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (!cors) {
      return jsonResponse({ error: "origin_not_allowed" }, 403, {});
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    if (url.pathname === "/pools") {
      return handlePools(request, env, cors, url);
    }
    if (request.method !== "POST") {
      return jsonResponse({ error: "method_not_allowed" }, 405, cors);
    }
    if (url.pathname !== "/refresh") {
      return jsonResponse({ error: "not_found" }, 404, cors);
    }
    if (!env.GITHUB_TOKEN) {
      return jsonResponse({ error: "github_token_not_configured" }, 503, cors);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: "invalid_json" }, 400, cors);
    }

    const scope = String(payload?.scope || "");
    const date = String(payload?.date || "");
    if (!validScope(scope)) {
      return jsonResponse({ error: "invalid_scope" }, 400, cors);
    }
    if (!validDate(date)) {
      return jsonResponse({ error: "invalid_date" }, 400, cors);
    }

    const githubResponse = await dispatchReview(env, scope, date);
    if (!githubResponse.ok) {
      console.error("GitHub workflow dispatch failed", {
        status: githubResponse.status,
        scope,
        date,
      });
      return jsonResponse(
        { error: "github_dispatch_failed", githubStatus: githubResponse.status },
        502,
        cors
      );
    }

    return jsonResponse(
      {
        accepted: true,
        scope,
        date: date || null,
        workflowUrl: `https://github.com/${OWNER}/${REPOSITORY}/actions/workflows/${WORKFLOW}`,
      },
      202,
      cors
    );
  },

  async scheduled(controller, env, ctx) {
    if (!env.GITHUB_TOKEN) {
      console.error("Scheduled refresh skipped: GITHUB_TOKEN is missing");
      return;
    }
    ctx.waitUntil(
      (async () => {
        const date = shanghaiDate(new Date(controller.scheduledTime));
        const existingResponse = await fetch(
          `https://api.github.com/repos/${OWNER}/${REPOSITORY}/contents/` +
            `data/review/${date}.json?ref=${env.WORKFLOW_REF || "main"}`,
          {
            headers: {
              Accept: "application/vnd.github+json",
              "User-Agent": "pan-eye-refresh-api",
              "X-GitHub-Api-Version": "2022-11-28",
            },
          }
        );
        if (existingResponse.ok) {
          console.log("Scheduled refresh skipped: review already exists", {
            date,
          });
          return;
        }
        const response = await dispatchReview(env, "all", date);
        if (!response.ok) {
          console.error("Scheduled GitHub dispatch failed", {
            status: response.status,
            date,
          });
        }
      })()
    );
  },
};

async function handlePools(request, env, cors, url) {
  if (!env.PAN_EYE_POOLS) {
    return jsonResponse({ error: "pool_storage_not_configured" }, 503, cors);
  }
  const key = String(url.searchParams.get("key") || "").toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(key)) {
    return jsonResponse({ error: "invalid_sync_key" }, 400, cors);
  }
  const storageKey = `pools:${key}`;

  if (request.method === "GET") {
    const stored = await env.PAN_EYE_POOLS.get(storageKey, "text");
    if (!stored) {
      return jsonResponse({ error: "pools_not_found" }, 404, cors);
    }
    return new Response(stored, {
      status: 200,
      headers: {
        ...cors,
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  if (request.method !== "PUT") {
    return jsonResponse({ error: "method_not_allowed" }, 405, cors);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "invalid_json" }, 400, cors);
  }
  if (
    payload?.version === 2 &&
    payload.plaintext === true &&
    Array.isArray(payload.pools)
  ) {
    const serialized = JSON.stringify({
      version: 2,
      plaintext: true,
      pools: payload.pools,
      models: Array.isArray(payload.models) ? payload.models : [],
      modelPool:
        payload.modelPool && typeof payload.modelPool === "object"
          ? payload.modelPool
          : { stocks: [] },
      orders:
        payload.orders && typeof payload.orders === "object"
          ? payload.orders
          : {},
      updatedAt: payload.updatedAt || new Date().toISOString(),
      savedAt: new Date().toISOString(),
    });
    if (serialized.length > 500000) {
      return jsonResponse({ error: "plain_pool_payload_too_large" }, 413, cors);
    }
    await env.PAN_EYE_POOLS.put(storageKey, serialized);
    return jsonResponse({ saved: true, plaintext: true }, 200, cors);
  }

  // 兼容旧版仍在使用 AES-GCM 的客户端。
  if (
    payload?.version === 1 &&
    payload.algorithm === "AES-GCM" &&
    typeof payload.iv === "string" &&
    typeof payload.ciphertext === "string" &&
    payload.ciphertext.length <= 500000
  ) {
    const serialized = JSON.stringify({
      version: 1,
      algorithm: "AES-GCM",
      iv: payload.iv,
      ciphertext: payload.ciphertext,
      savedAt: new Date().toISOString(),
    });
    await env.PAN_EYE_POOLS.put(storageKey, serialized);
    return jsonResponse({ saved: true }, 200, cors);
  }

  return jsonResponse({ error: "invalid_pool_payload" }, 400, cors);
}
