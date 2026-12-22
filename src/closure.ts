// Independent retirement entry point. The former worker and its datasets remain intact.
import archivedPaths from "../docs/closure/retired-public-paths.json";

const ORIGIN = "https://nereyebasvurulur.com";
const RELEASE = "retired-2026-12-22";
const GOOGLE = "5Vmhgh-JkZi7cm_gjUHEwjNymv-Sds3VmXmLpmDp3KU";
const YANDEX = "3fa0665bc8ba3bb6";
const INDEXNOW = "b1493a8a691bb36804ec62b677f59d5b";
const retired = new Set(archivedPaths.map(path => path.replace(/\/$/, "")));
const legacy = /^\/(?:konu|duyuru|duyurular|askerlik-subeleri|dilekce-olustur|ara)(?:\/|$)/;

const notice = `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Nereye Başvurulur? | Yayın sona erdi</title>
<meta name="robots" content="noindex, nofollow"><meta name="google-site-verification" content="${GOOGLE}"><meta name="yandex-verification" content="${YANDEX}">
<style>body{margin:0;background:#f6f7f9;color:#243042;font:1rem/1.6 system-ui,sans-serif}main{max-width:42rem;margin:10vh auto;padding:1.8rem;background:white;border:1px solid #e2e6ed;border-radius:1rem}h1{line-height:1.2;font-size:clamp(1.6rem,5vw,2.2rem)}a{color:#1453a1}a:focus-visible{outline:3px solid #1453a1;outline-offset:3px}@media(max-width:680px){main{margin:2rem 1rem;padding:1.3rem}}</style>
</head><body><main><h1>Nereye Başvurulur?</h1><p><strong>Bu rehberin yayını sona ermiştir.</strong></p>
<p>Eski başvuru rehberleri ve duyurular artık güncellenmemektedir ve yayından kaldırılmıştır.</p>
<p>Güncel işlemleriniz için <a href="https://www.turkiye.gov.tr/">e-Devlet Kapısı</a> veya ilgili kurumun resmî internet sitesini kullanabilirsiniz.</p>
<p>Bugüne kadar bizi ziyaret ettiğiniz için teşekkür ederiz.</p></main></body></html>`;

type ClosureEnv = Env & { CLOSURE_DEPLOY_SHA?: string };
function reply(request: Request, body: string, status: number, type = "text/plain; charset=utf-8", extra: Record<string,string> = {}): Response {
  return new Response(request.method === "HEAD" ? null : body, {
    status,
    headers: {
      "content-type": type,
      "cache-control": "no-store, max-age=0",
      "x-robots-tag": "noindex, nofollow, noarchive",
      "strict-transport-security": "max-age=31536000; includeSubDomains",
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "referrer-policy": "no-referrer",
      "permissions-policy": "camera=(), microphone=(), geolocation=()",
      "x-closure-release": RELEASE,
      ...extra,
    }
  });
}

export default {
  async fetch(request: Request, env: ClosureEnv): Promise<Response> {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") return reply(request, "Method Not Allowed", 405, undefined, { allow: "GET, HEAD" });
    // Preserve the site's existing host canonicalization, never redirect retired pages to the homepage.
    if (url.hostname === "www.nereyebasvurulur.com")
      return reply(request, "", 308, undefined, { location: ORIGIN + url.pathname + url.search });
    if (url.hostname !== "nereyebasvurulur.com" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1")
      return reply(request, "Not Found", 404);
    const path = url.pathname;
    if (path === "/health") return reply(request, JSON.stringify({ status: "retired", release: RELEASE, sha: env.CLOSURE_DEPLOY_SHA ?? null }), 200, "application/json; charset=utf-8");
    if (path === "/robots.txt") return reply(request, "User-agent: *\nAllow: /\n", 200);
    // Keep the existing publicly hosted verification key. No automatic notification is sent.
    if (path === `/${INDEXNOW}.txt`) return reply(request, INDEXNOW, 200);
    if (path === "/") return reply(request, notice, 200, "text/html; charset=utf-8");
    if (path === "/sitemap.xml" || retired.has(path.replace(/\/$/, "")) || legacy.test(path))
      return reply(request, notice, 410, "text/html; charset=utf-8");
    return reply(request, "Not Found", 404);
  }
};
