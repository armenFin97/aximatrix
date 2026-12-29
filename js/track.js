/**
 * Site engagement tracking for outreach visits.
 * Sends events to Google Tag Manager dataLayer and the tracking worker.
 */

const TRACK_ENDPOINT = "https://aximatrix-contact.armenfin97.workers.dev/t/e";
const LEAD_KEY = "aximatrix.leadId";
const SECTIONS = ["about", "cases", "services", "contacts"];

function readLeadId() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = (params.get("utm_content") || "").trim();
  if (fromUrl) {
    sessionStorage.setItem(LEAD_KEY, fromUrl);
    return fromUrl;
  }
  return (sessionStorage.getItem(LEAD_KEY) || "").trim();
}

function pushDataLayer(eventName, payload) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...payload,
  });
}

function sendWorkerEvent(leadId, type, extra = {}) {
  if (!leadId) {
    return;
  }

  const body = JSON.stringify({
    id: leadId,
    type,
    path: window.location.pathname,
    ...extra,
  });

  fetch(TRACK_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
    mode: "cors",
  }).catch(() => {});
}

function track(leadId, type, extra = {}) {
  pushDataLayer(`aximatrix_${type}`, {
    lead_id: leadId || undefined,
    ...extra,
  });
  sendWorkerEvent(leadId, type, extra);
}

function observeSections(leadId) {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const seen = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.45) {
          return;
        }
        const section = entry.target.id;
        if (!section || seen.has(section)) {
          return;
        }
        seen.add(section);
        track(leadId, "section", { section });
      });
    },
    { threshold: [0.45] }
  );

  SECTIONS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      observer.observe(el);
    }
  });
}

export function initTracking() {
  const leadId = readLeadId();
  track(leadId, "visit");
  observeSections(leadId);

  const form = document.querySelector(".contacts__form");
  if (!form) {
    return;
  }

  let started = false;
  form.addEventListener("focusin", () => {
    if (started) {
      return;
    }
    started = true;
    track(leadId, "form_start");
  });

  form.addEventListener("aximatrix:form-success", () => {
    track(leadId, "form_submit");
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "generate_lead" });
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead");
    }
  });
}
