const headers = { "Cache-Control": "no-store" };
const reply = (status) => new Response(null, { status, headers });

export function onRequest({ request, env }) {
  if (request.method !== "POST") return reply(405);
  const url = new URL(request.url);
  // Preview deployments, cross-origin traffic, and privacy opt-outs do not
  // enter the dataset. No request data is written to Analytics Engine.
  if (url.hostname !== "fukuoka-laundry-guide.com" ||
      request.headers.get("Origin") !== url.origin ||
      request.headers.get("Sec-Fetch-Site") !== "same-origin" ||
      request.headers.get("Sec-Fetch-Mode") === "navigate") {
    return reply(403);
  }
  if (request.headers.get("Sec-GPC") === "1" || request.headers.get("DNT") === "1") return reply(204);
  if (!env.PR_CLICKS || typeof env.PR_CLICKS.writeDataPoint !== "function") return reply(503);
  const placement = request.headers.get("X-Laundry-Verification") === "1" ? "guide_futon_pr_verification" : "guide_futon_pr";
  env.PR_CLICKS.writeDataPoint({ indexes: [placement] });
  return reply(204);
}
