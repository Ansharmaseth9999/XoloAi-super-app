window.XOLO_ENTERPRISE_TRACKS = [
  {
    id: "arch-review",
    title: "1. CTO Architecture & Latency Review",
    prompt: "Act as a Principal Systems Architect. Produce a technical architecture review covering request flow, latency bottlenecks, failover strategy, cost per 100k requests, and observability metrics for: "
  },
  {
    id: "sec-questionnaire",
    title: "2. Enterprise Security & Compliance Pack",
    prompt: "Draft an honest enterprise security readiness response (separating implemented controls from roadmap items) covering encryption in transit/at rest, RBAC, audit logging, secret rotation, DPDP/GDPR data handling, and incident response for: "
  },
  {
    id: "poc-scope",
    title: "3. 14-Day Paid Pilot (POC) Proposal",
    prompt: "Write a 14-day paid enterprise pilot scope with measurable KPIs, sandbox boundaries, data isolation rules, team roles, acceptance criteria, and annual contract conversion pricing for: "
  },
  {
    id: "roi-model",
    title: "4. Engineering Cost & ROI Calculator Brief",
    prompt: "Build a conservative CFO-ready ROI comparison (current manual engineering/ops cost vs XoloAI workflow automation, assumptions, payback period, and sensitivity risks) for: "
  }
];

window.renderEnterpriseDesk = function (targetId) {
  const host = document.getElementById(targetId);
  if (!host) return;
  host.textContent = "";

  const card = document.createElement("div");
  card.className = "card";

  const head = document.createElement("div");
  head.className = "imp";
  head.textContent = "Enterprise Deal & Engineering Desk";

  const sub = document.createElement("div");
  sub.style.cssText = "font-size:12px;color:var(--muted);margin-top:4px";
  sub.textContent = "CTO architecture review, security pack, 14-day pilot scope aur CFO ROI brief.";

  const inp = document.createElement("input");
  inp.id = "entClientInp";
  inp.type = "text";
  inp.placeholder = "Client ya company use-case likho (e.g. FinTech support & code audit)";
  inp.style.cssText = "width:100%;margin-top:8px";

  const grid = document.createElement("div");
  grid.className = "grid";
  grid.style.marginTop = "10px";

  window.XOLO_ENTERPRISE_TRACKS.forEach(function (track) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-o";
    btn.style.textAlign = "left";
    btn.textContent = track.title;
    btn.onclick = function () {
      const ctx = inp.value.trim() || "Enterprise AI & Software Workflow";
      if (typeof usePrompt === "function") {
        usePrompt(track.prompt + ctx);
      }
    };
    grid.appendChild(btn);
  });

  card.appendChild(head);
  card.appendChild(sub);
  card.appendChild(inp);
  card.appendChild(grid);
  host.appendChild(card);
};
