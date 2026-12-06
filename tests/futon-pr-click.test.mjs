import test from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/api/futon-pr-click.js";

const origin = "https://fukuoka-laundry-guide.com";
const calls = [];
const env = { PR_CLICKS: { writeDataPoint: (point) => calls.push(point) } };
const request = (options = {}) => new Request((options.host ?? origin) + "/api/futon-pr-click", {
  method: options.method ?? "POST",
  headers: { Origin: origin, "Sec-Fetch-Site": "same-origin", ...options.headers },
});

test("one click records only a fixed placement ID", () => {
  const r = onRequest({ request: request(), env });
  assert.equal(r.status, 204);
  assert.equal(r.headers.get("Cache-Control"), "no-store");
  assert.deepEqual(calls.splice(0), [{ indexes: ["guide_futon_pr"] }]);
});
test("read requests, external traffic, preview, and privacy opt-outs never record", () => {
  for (const [options, status] of [
    [{ method: "GET" }, 405],
    [{ host: "https://preview.pages.dev" }, 403],
    [{ headers: { Origin: "https://example.com" } }, 403],
    [{ headers: { "Sec-Fetch-Site": "cross-site" } }, 403],
    [{ headers: { "Sec-Fetch-Mode": "navigate" } }, 403],
    [{ headers: { "Sec-GPC": "1" } }, 204],
    [{ headers: { DNT: "1" } }, 204],
  ]) assert.equal(onRequest({ request: request(options), env }).status, status);
  assert.equal(calls.length, 0);
});
test("reports missing Analytics Engine binding without recording", () => {
  assert.equal(onRequest({ request: request(), env: {} }).status, 503);
});

test("the rollout verification uses a separate index", () => {
  assert.equal(onRequest({ request: request({ headers: { "X-Laundry-Verification": "1" } }), env }).status, 204);
  assert.deepEqual(calls.splice(0), [{ indexes: ["guide_futon_pr_verification"] }]);
});