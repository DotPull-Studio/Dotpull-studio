import { company } from "@/config/company";
import { parseContact, sendContact } from "@/server/contact";

// Limite locale à chaque instance, sans enregistrer le contenu des messages.
const recent = new Map();
function limited(request) {
  const ip = process.env.SITE_ID
    ? request.headers.get("x-nf-client-connection-ip") || "unknown"
    : "local";
  const now = Date.now();
  for (const [key, entry] of recent) {
    if (entry.until <= now) recent.delete(key);
  }
  const entry = recent.get(ip) || { count: 0, until: now + 60_000 };
  recent.set(ip, entry);
  return ++entry.count > 5;
}

function failure(status) {
  return Response.json({ sent: false }, { status });
}

export async function POST(request) {
  if (request.headers.get("sec-fetch-site") === "cross-site")
    return failure(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return failure(415);
  if (Number(request.headers.get("content-length")) > 16_384)
    return failure(413);

  const data = await request.json().catch(() => null);
  const message = parseContact(data);
  if (!message) return failure(400);

  const pass = process.env.ZIMBRA_PASSWORD;
  const user = process.env.ZIMBRA_USER?.trim() || company.email;
  if (!pass || !user || !company.email) return failure(503);
  if (limited(request)) return failure(429);

  try {
    const sent = await sendContact(message, company.email, { user, pass });
    return sent ? Response.json({ sent: true }) : failure(502);
  } catch {
    return failure(502);
  }
}
