/**
 * Cloudflare Worker — contact form → Resend email
 * plus outreach open/click/site tracking.
 *
 * Deploy from dashboard (paste contact.js) or: npx wrangler deploy (from /workers)
 *
 * Variables (wrangler.jsonc / dashboard Variables):
 *   TO_EMAIL        — where leads go
 *   FROM_EMAIL      — optional; default beth.t@example.com
 *   SITE_URL        — optional; default https://aximatrix.com
 *
 * Secrets (dashboard Secrets / `wrangler secret put`):
 *   RESEND_API_KEY     — never put in wrangler.jsonc or git
 *   TRACKING_SECRET    — admin sync password, never put in git
 *
 * Optional KV binding:
 *   TRACKING           — stores opens, clicks, and site events
 */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

const PIXEL_GIF = Uint8Array.from([
  71, 73, 70, 56, 57, 97, 1, 0, 1, 0, 128, 0, 0, 0, 0, 0, 255, 255, 255, 33, 249, 4, 1,
  0, 0, 0, 0, 44, 0, 0, 0, 0, 1, 0, 1, 0, 0, 2, 2, 68, 1, 0, 59,
]);

const LEAD_ID_RE = /^[a-zA-Z0-9._-]{1,80}$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS,
    },
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidLeadId(id) {
  return LEAD_ID_RE.test(id);
}

function siteUrl(env) {
  return String(env.SITE_URL || "https://aximatrix.com").replace(/\/$/, "");
}

function destinationForLead(env, leadId) {
  const url = new URL(`${siteUrl(env)}/`);
  url.searchParams.set("utm_source", "email");
  url.searchParams.set("utm_medium", "outreach");
  url.searchParams.set("utm_campaign", "outreach");
  url.searchParams.set("utm_content", leadId);
  return url.toString();
}

async function readLead(env, leadId) {
  if (!env.TRACKING) {
    return null;
  }
  const raw = await env.TRACKING.get(`lead:${leadId}`);
  if (!raw) {
    return {
      id: leadId,
      opens: 0,
      clicks: 0,
      visits: 0,
      sections: [],
      events: [],
    };
  }
  try {
    return JSON.parse(raw);
  } catch {
    return {
      id: leadId,
      opens: 0,
      clicks: 0,
      visits: 0,
      sections: [],
      events: [],
    };
  }
}

async function writeLead(env, lead) {
  if (!env.TRACKING) {
    return;
  }
  lead.updated_at = new Date().toISOString();
  lead.events = (lead.events || []).slice(-40);
  await env.TRACKING.put(`lead:${lead.id}`, JSON.stringify(lead));
}

async function recordEvent(env, leadId, type, extra = {}) {
  if (!isValidLeadId(leadId)) {
    return null;
  }

  const lead = (await readLead(env, leadId)) || {
    id: leadId,
    opens: 0,
    clicks: 0,
    visits: 0,
    sections: [],
    events: [],
  };

  const at = new Date().toISOString();
  if (type === "open") {
    lead.opens = Number(lead.opens || 0) + 1;
    lead.opened_at = lead.opened_at || at;
    lead.last_opened_at = at;
  } else if (type === "click") {
    lead.clicks = Number(lead.clicks || 0) + 1;
    lead.clicked_at = lead.clicked_at || at;
    lead.last_clicked_at = at;
  } else if (type === "visit") {
    lead.visits = Number(lead.visits || 0) + 1;
    lead.visited_at = lead.visited_at || at;
    lead.last_visited_at = at;
  } else if (type === "section" && extra.section) {
    const sections = new Set(lead.sections || []);
    sections.add(String(extra.section));
    lead.sections = [...sections];
    lead.last_section_at = at;
  } else if (type === "form_start") {
    lead.form_started_at = lead.form_started_at || at;
  } else if (type === "form_submit") {
    lead.form_submitted_at = lead.form_submitted_at || at;
  }

  lead.events = lead.events || [];
  lead.events.push({ type, at, ...extra });
  await writeLead(env, lead);
  return lead;
}

async function listLeads(env) {
  if (!env.TRACKING) {
    return [];
  }

  const leads = [];
  let cursor;
  do {
    const page = await env.TRACKING.list({ prefix: "lead:", cursor });
    for (const key of page.keys) {
      const raw = await env.TRACKING.get(key.name);
      if (!raw) continue;
      try {
        leads.push(JSON.parse(raw));
      } catch {
        /* skip broken records */
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  return leads;
}

function authorized(request, env) {
  const secret = env.TRACKING_SECRET;
  if (!secret) {
    return false;
  }
  const header = request.headers.get("Authorization") || "";
  return header === `Bearer ${secret}`;
}

async function handleContact(request, env) {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  if (body.company) {
    return json({ ok: true });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !message) {
    return json({ ok: false, error: "All fields are required" }, 400);
  }

  if (!isValidEmail(email)) {
    return json({ ok: false, error: "Invalid email" }, 400);
  }

  if (name.length > 200 || email.length > 200 || message.length > 5000) {
    return json({ ok: false, error: "Field too long" }, 400);
  }

  const apiKey = env.RESEND_API_KEY;
  const toEmail = env.TO_EMAIL;

  if (!apiKey || !toEmail) {
    return json({ ok: false, error: "Server not configured" }, 500);
  }

  const fromEmail = env.FROM_EMAIL || "beth.t@example.com";

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `Aximatrix <${fromEmail}>`,
      to: [toEmail],
      reply_to: email,
      subject: `New lead from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, "", "Message:", message].join("\n"),
    }),
  });

  if (!resendResponse.ok) {
    const detail = await resendResponse.text();
    console.error("Resend error:", detail);
    return json({ ok: false, error: "Failed to send email" }, 502);
  }

  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const openMatch = url.pathname.match(/^\/t\/o\/([^/]+?)(?:\.gif)?$/);
    if (request.method === "GET" && openMatch) {
      const leadId = decodeURIComponent(openMatch[1]);
      await recordEvent(env, leadId, "open");
      return new Response(PIXEL_GIF, {
        status: 200,
        headers: {
          "Content-Type": "image/gif",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
          ...CORS_HEADERS,
        },
      });
    }

    const clickMatch = url.pathname.match(/^\/t\/c\/([^/]+)$/);
    if (request.method === "GET" && clickMatch) {
      const leadId = decodeURIComponent(clickMatch[1]);
      if (!isValidLeadId(leadId)) {
        return Response.redirect(siteUrl(env) + "/", 302);
      }
      await recordEvent(env, leadId, "click");
      return Response.redirect(destinationForLead(env, leadId), 302);
    }

    if (url.pathname === "/t/e" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: "Invalid JSON" }, 400);
      }

      const leadId = String(body.id || "").trim();
      const type = String(body.type || "").trim();
      const allowed = new Set(["visit", "section", "form_start", "form_submit"]);
      if (!isValidLeadId(leadId) || !allowed.has(type)) {
        return json({ ok: false, error: "Invalid event" }, 400);
      }

      await recordEvent(env, leadId, type, {
        section: body.section ? String(body.section).slice(0, 40) : undefined,
        path: body.path ? String(body.path).slice(0, 200) : undefined,
      });
      return json({ ok: true });
    }

    if (url.pathname === "/t/sync" && request.method === "GET") {
      if (!authorized(request, env)) {
        return json({ ok: false, error: "Unauthorized" }, 401);
      }
      const leads = await listLeads(env);
      return json({ ok: true, leads });
    }

    if (url.pathname === "/" || url.pathname === "") {
      return handleContact(request, env);
    }

    return json({ ok: false, error: "Not found" }, 404);
  },
};
