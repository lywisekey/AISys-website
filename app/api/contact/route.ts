// Contact form endpoint (port of the old site's api/contact.js).
//
// Configuration, all from Vercel environment variables — unchanged from the old site:
//   RESEND_API_KEY  required. Never sent to the client bundle.
//   CONTACT_TO      where leads land, one address or several comma-separated. default greenlabs80@gmail.com
//   CONTACT_FROM    envelope sender on a Resend-verified domain.               default AISys <no-reply@aisys.vn>

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Capped so that a mistyped variable cannot quietly turn this into a relay.
const TO = (process.env.CONTACT_TO || "greenlabs80@gmail.com")
  .split(",")
  .map((a) => a.trim())
  .filter((a) => EMAIL.test(a))
  .slice(0, 20);

const FROM = process.env.CONTACT_FROM || "AISys <no-reply@aisys.vn>";

const LIMITS = { name: 120, company: 160, email: 200, line: 5000 };

// Best-effort throttle: serverless instances are recycled, so this only slows a burst
// that reuses one warm instance. The honeypot does the real work.
const hits = new Map<string, { n: number; t: number }>();
function throttled(ip: string) {
  const now = Date.now();
  const rec = hits.get(ip) ?? { n: 0, t: now };
  if (now - rec.t > 60_000) {
    rec.n = 0;
    rec.t = now;
  }
  rec.n += 1;
  hits.set(ip, rec);
  if (hits.size > 500) hits.clear();
  return rec.n > 5;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    body = {};
  }

  // Honeypot: answer 200 so a bot cannot tell it was caught.
  if (clean(body.website, 200)) return json(200, { ok: true });

  const name = clean(body.name, LIMITS.name);
  const company = clean(body.company, LIMITS.company);
  const email = clean(body.email, LIMITS.email);
  const line = clean(body.line, LIMITS.line);

  if (!name || !company || !line || !EMAIL.test(email)) return json(400, { ok: false, error: "invalid_input" });

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (throttled(ip)) return json(429, { ok: false, error: "rate_limited" });

  if (!process.env.RESEND_API_KEY) {
    console.error("contact: RESEND_API_KEY is not set");
    return json(500, { ok: false, error: "not_configured" });
  }
  if (!TO.length) {
    console.error("contact: CONTACT_TO has no valid address");
    return json(500, { ok: false, error: "not_configured" });
  }

  const text = `${name} — ${company}\n${email}\n\n${line}\n\n— gửi từ biểu mẫu aisys.vn`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      // reply_to so hitting Reply in the inbox answers the person, not the robot
      body: JSON.stringify({ from: FROM, to: TO, reply_to: email, subject: `[${company}] ${name}`, text }),
    });

    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.error("contact: resend rejected", r.status, detail.slice(0, 500));
      // A category, never the raw message — that body can echo back parts of the request.
      const reason =
        r.status === 401
          ? "provider_auth"
          : r.status === 403
            ? "sender_not_allowed"
            : r.status === 422
              ? "provider_rejected"
              : r.status === 429
                ? "provider_throttled"
                : "send_failed";
      return json(502, { ok: false, error: reason });
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error("contact: send threw", err instanceof Error ? err.message : err);
    return json(502, { ok: false, error: "send_failed" });
  }
}
