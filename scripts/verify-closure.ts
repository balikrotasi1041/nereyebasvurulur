import worker from "../src/closure";
import paths from "../docs/closure/retired-public-paths.json";

const assert = {
  equal(actual: unknown, expected: unknown, label = "") {
    if (actual !== expected) throw new Error(`Mismatch ${label}: ${actual} != ${expected}`);
  },
  match(actual: string, expression: RegExp, label = "") {
    if (!expression.test(actual)) throw new Error(`Missing ${expression} ${label}`);
  },
  doesNotMatch(actual: string, expression: RegExp) {
    if (expression.test(actual)) throw new Error(`Unexpected match: ${expression}`);
  },
  deepEqual(actual: unknown, expected: unknown) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("Unexpected health payload");
  },
};
const apex = "https://nereyebasvurulur.com";
const sha = "closure-test-sha";
const read = (path: string, method = "GET", origin = apex) => worker.fetch(new Request(origin + path, { method }), { CLOSURE_DEPLOY_SHA: sha });
const home = await read("/");
assert.equal(home.status, 200);
assert.match(home.headers.get("x-robots-tag")!, /noindex/);
assert.match(home.headers.get("cache-control")!, /no-store/);
assert.match(home.headers.get("content-security-policy")!, /frame-ancestors 'none'/);
const html = await home.text();
assert.match(html, /yayını sona ermiştir/);
assert.match(html, /name="google-site-verification" content="5Vmhgh-JkZi7cm_gjUHEwjNymv-Sds3VmXmLpmDp3KU"/);
assert.match(html, /name="yandex-verification" content="3fa0665bc8ba3bb6"/);
assert.doesNotMatch(html, /<script|<form|FAQPage|googletagmanager/);
assert.equal(await (await read("/", "HEAD")).text(), "");
assert.equal(paths.length, new Set(paths).size);
for (const path of paths) {
  const res = await read(path);
  assert.equal(res.status, 410, path);
  assert.match(res.headers.get("x-robots-tag")!, /noindex/, path);
  assert.equal(res.headers.get("location"), null, path);
}
for (const path of ["/konu/onceki-bir-sayfa", "/ara?q=test", "/sitemap.xml", "/duyurular/", "/askerlik-subeleri/duyurular/", "/dilekce-olustur/"]) {
  assert.equal((await read(path)).status, 410, path);
  const head = await read(path, "HEAD");
  assert.equal(head.status, 410);
  assert.equal(await head.text(), "");
}
for (const path of ["/admin/dashboard/", "/admin/api/data", "/wp-login.php", "/backup/.git/HEAD", "/%ZZ", "/unknown-new-page"])
  assert.equal((await read(path)).status, 404, path);
assert.equal((await read("/", "POST")).status, 405);
const robots = await (await read("/robots.txt")).text();
assert.equal(robots, "User-agent: *\nAllow: /\n");
assert.equal(await (await read("/b1493a8a691bb36804ec62b677f59d5b.txt")).text(), "b1493a8a691bb36804ec62b677f59d5b");
const h = await (await read("/health")).json();
assert.deepEqual(h, { status:"retired", release:"retired-2026-12-22", sha });
const www = await read("/konu/eski/?q=1", "GET", "https://www.nereyebasvurulur.com");
assert.equal(www.status, 308);
assert.equal(www.headers.get("location"), apex + "/konu/eski/?q=1");
assert.equal((await read("/", "GET", "https://example.com")).status, 404);
console.log(`Closure verification passed: ${paths.length} archived URLs and host, robots, HEAD, security, verification metadata, and health checks.`);
