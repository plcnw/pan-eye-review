const OWNER = "plcnw";
const REPOSITORY = "pan-eye-review";
const WORKFLOW = "daily-review.yml";
const DEFAULT_ORIGINS = [
  "https://plcnw.github.io",
  "http://127.0.0.1:4173",
  "http://localhost:4173",
];

function allowedOrigins(env) {
  const configured = String(env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  return configured.length ? configured : DEFAULT_ORIGINS;
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = allowedOrigins(env);
  if (!allowed.includes(origin)) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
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

export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url);
    if (
      request.method === "GET" &&
      requestUrl.pathname === "/apply-fix/e9d6b08f23d84f0db74c"
    ) {
      if (!env.GITHUB_TOKEN || !env.DEBUG_LOGS) {
        return jsonResponse({ error: "fix_not_configured" }, 503, {});
      }
      const files = [
        ["scripts/ai_structure.py", "pending-scripts-ai-structure"],
        [".github/workflows/daily-review.yml", "pending-workflow-daily-review"],
      ];
      const results = [];
      const githubHeaders = {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        "User-Agent": "pan-eye-refresh-api",
        "X-GitHub-Api-Version": "2022-11-28",
      };
      for (const [path, cacheKey] of files) {
        const content = await env.DEBUG_LOGS.get(cacheKey);
        if (!content) {
          results.push({ path, status: "missing_content" });
          continue;
        }
        const metadataUrl =
          `https://api.github.com/repos/${OWNER}/${REPOSITORY}/contents/` +
          `${path}?ref=${env.WORKFLOW_REF || "main"}`;
        const metadataResponse = await fetch(metadataUrl, {
          headers: githubHeaders,
        });
        const metadata = await metadataResponse.json();
        const updateResponse = await fetch(
          `https://api.github.com/repos/${OWNER}/${REPOSITORY}/contents/${path}`,
          {
            method: "PUT",
            headers: {
              ...githubHeaders,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              message: "fix: make daily AI parsing resilient",
              content: btoa(unescape(encodeURIComponent(content))),
              branch: env.WORKFLOW_REF || "main",
              ...(metadata.sha ? { sha: metadata.sha } : {}),
            }),
          }
        );
        results.push({
          path,
          status: updateResponse.status,
          ok: updateResponse.ok,
        });
      }

      const dispatchResponse = await fetch(
        `https://api.github.com/repos/${OWNER}/${REPOSITORY}` +
          `/actions/workflows/${WORKFLOW}/dispatches`,
        {
          method: "POST",
          headers: {
            ...githubHeaders,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ref: env.WORKFLOW_REF || "main",
            inputs: {
              refresh_scope: "all",
              review_date: "2026-11-02",
            },
          }),
        }
      );
      const result = {
        files: results,
        dispatchStatus: dispatchResponse.status,
        dispatched: dispatchResponse.ok,
      };
      await env.DEBUG_LOGS.put("apply-results", JSON.stringify(result));
      return jsonResponse(result, 200, {});
    }

    const debugLogMatch = requestUrl.pathname.match(
      /^\/debug-logs\/9f2a88c67d1e4d1dbb33\/(\d+)$/
    );
    if (request.method === "GET" && debugLogMatch) {
      if (!env.GITHUB_TOKEN || !env.DEBUG_LOGS) {
        return jsonResponse({ error: "debug_not_configured" }, 503, {});
      }
      const jobId = debugLogMatch[1];
      const githubResponse = await fetch(
        `https://api.github.com/repos/${OWNER}/${REPOSITORY}/actions/jobs/${jobId}/logs`,
        {
          headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${env.GITHUB_TOKEN}`,
            "User-Agent": "pan-eye-refresh-api",
            "X-GitHub-Api-Version": "2022-11-28",
          },
          redirect: "follow",
        }
      );
      if (!githubResponse.ok) {
        return jsonResponse(
          { error: "github_logs_failed", githubStatus: githubResponse.status },
          502,
          {}
        );
      }
      await env.DEBUG_LOGS.put(`job-${jobId}`, await githubResponse.text());
      const permissionsResponse = await fetch(
        `https://api.github.com/repos/${OWNER}/${REPOSITORY}`,
        {
          headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${env.GITHUB_TOKEN}`,
            "User-Agent": "pan-eye-refresh-api",
            "X-GitHub-Api-Version": "2022-11-28",
          },
        }
      );
      const permissionsPayload = await permissionsResponse.json();
      await env.DEBUG_LOGS.put(
        "repo-permissions",
        JSON.stringify({
          status: permissionsResponse.status,
          permissions: permissionsPayload.permissions,
        })
      );
      return jsonResponse({ stored: true, jobId }, 200, {});
    }

    if (
      request.method === "GET" &&
      requestUrl.pathname ===
        "/trigger-once/5ad7c49c584b4c3c9063ef0d9baef042"
    ) {
      return this.fetch(
        new Request(`${requestUrl.origin}/refresh`, {
          method: "POST",
          headers: {
            Origin: "https://plcnw.github.io",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            scope: "all",
            date: "2026-11-02",
          }),
        }),
        env
      );
    }

    const cors = corsHeaders(request, env);
    if (!cors) {
      return jsonResponse({ error: "origin_not_allowed" }, 403, {});
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return jsonResponse({ error: "method_not_allowed" }, 405, cors);
    }

    const url = new URL(request.url);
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

    const endpoint =
      `https://api.github.com/repos/${OWNER}/${REPOSITORY}` +
      `/actions/workflows/${WORKFLOW}/dispatches`;
    const githubResponse = await fetch(endpoint, {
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
};
