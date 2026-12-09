// Cloudflare Worker stub — DCS quote form (POST /api/quote only).
// STUB, NOT DEPLOYED: Turnstile key pending; inbox delivery (email/queue)
// is wired at deploy — see the TODO in the success branch below.
// No secret value lives in this file; the Turnstile secret comes from the
// TURNSTILE_SECRET_KEY environment variable set at deploy time.
"use strict";

const MAX = { name: 100, email: 254, phone: 30, service: 100, budget: 100, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /(https?:\/\/|www\.)/i;
const CARD_RE = /(?:\d[\s-]?){13,19}/;
const SECRET_WORDS = ["password", "passwd", "ssn", "social security"];

function json(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function badField(value, max) {
  return typeof value !== "string" || value.trim().length === 0 || value.length > max;
}

function validate(body) {
  if (!body || typeof body !== "object") return "body must be a JSON object";
  if (badField(body.name, MAX.name)) return "name is required (max 100 characters)";
  if (badField(body.email, MAX.email) || !EMAIL_RE.test(body.email.trim())) return "a valid email is required";
  if (badField(body.message, MAX.message)) return "message is required (max 5000 characters)";
  if (body.phone !== undefined && body.phone !== null && body.phone !== "" &&
      (typeof body.phone !== "string" || body.phone.length > MAX.phone)) return "phone is too long";
  if (body.service !== undefined && body.service !== null && body.service !== "" &&
      (typeof body.service !== "string" || body.service.length > MAX.service)) return "service is too long";
  if (body.budget !== undefined && body.budget !== null && body.budget !== "" &&
      (typeof body.budget !== "string" || body.budget.length > MAX.budget)) return "budget is too long";
  const msg = body.message;
  if (URL_RE.test(msg)) return "message must not contain URLs";
  if (CARD_RE.test(msg.replace(/[\s-]/g, "")) && /\d/.test(msg)) return "message must not contain card-like numbers";
  const lower = msg.toLowerCase();
  for (const w of SECRET_WORDS) {
    if (lower.includes(w)) return "message must not contain passwords or identity numbers";
  }
  return null;
}

async function verifyTurnstile(secret, token, ip) {
  const form = new URLSearchParams();
  form.set("secret", secret);
  form.set("response", token);
  if (ip) form.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: form,
  });
  const data = await res.json().catch(() => ({}));
  return data && data.success === true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/api/quote") {
      return json(404, { error: "not found" });
    }
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json(400, { error: "body must be valid JSON" });
    }
    const err = validate(body);
    if (err) return json(400, { error: err });

    // Turnstile: secret comes from env only — never from this file.
    const secret = env && env.TURNSTILE_SECRET_KEY;
    if (!secret) {
      return json(503, { error: "quote endpoint not configured — Turnstile key pending" });
    }
    const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
    if (!token) return json(400, { error: "turnstile token is required" });
    const ip = request.headers.get("CF-Connecting-IP") || "";
    let ok = false;
    try {
      ok = await verifyTurnstile(secret, token, ip);
    } catch (e) {
      return json(502, { error: "turnstile verification unavailable" });
    }
    if (!ok) return json(403, { error: "turnstile verification failed" });

    // TODO (deploy): deliver the validated quote to the inbox here —
    // e.g. env.QUOTE_QUEUE.send(...) or an email binding — then keep
    // returning 200 {ok:true} with no quote content echoed back.
    return json(200, { ok: true });
  },
};
