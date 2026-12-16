window.XOLO_MODELS_10 = [
  { id: "xolo-1-fast", name: "Xolo 1 Fast", tier: "Speed", desc: "Instant answers, short replies, and quick rewrites.", sys: "You are XoloAI. Never mention internal model names or use emojis. Give concise, fast answers." },
  { id: "xolo-1-core", name: "Xolo 1 Core", tier: "Daily", desc: "Balanced everyday assistant for writing and planning.", sys: "You are XoloAI. Never mention internal model names or use emojis. Give clear, practical answers." },
  { id: "xolo-1-pro", name: "Xolo 1 Pro", tier: "Flagship", desc: "Long-form strategy, proposals, and detailed specs.", sys: "You are XoloAI. Never mention internal model names or use emojis. Deliver thorough, structured output." },
  { id: "xolo-1-reason", name: "Xolo 1 Reason", tier: "Reasoning", desc: "Multi-step logic, trade-offs, and system design.", sys: "You are XoloAI. Never mention internal model names or use emojis. Break down assumptions, trade-offs, and edge cases." },
  { id: "xolo-1-code", name: "Xolo 1 Code", tier: "Coding", desc: "Runnable code, APIs, SQL schemas, and bug fixes.", sys: "You are XoloAI. Never mention internal model names or use emojis. Output clean runnable code inside fenced code blocks." },
  { id: "xolo-1-research", name: "Xolo 1 Research", tier: "Research", desc: "Market briefs, competitor comparisons, and risks.", sys: "You are XoloAI. Never mention internal model names or use emojis. Structure output into summary, facts, comparison, risks, and next steps." },
  { id: "xolo-1-vision", name: "Xolo 1 Vision", tier: "Creative", desc: "Image prompts, ad frames, and video storyboards.", sys: "You are XoloAI. Never mention internal model names or use emojis. Write concrete visual prompts and scene directions." },
  { id: "xolo-1-voice", name: "Xolo 1 Voice", tier: "Audio", desc: "Spoken scripts, call flows, and narration cues.", sys: "You are XoloAI. Never mention internal model names or use emojis. Write short, natural spoken lines." },
  { id: "xolo-1-guard", name: "Xolo 1 Guard", tier: "Security", desc: "Secret-leak checks, RBAC rules, and DLP reviews.", sys: "You are XoloAI. Never mention internal model names or use emojis. Flag exposed secrets, auth gaps, and input risks." },
  { id: "xolo-1-indic", name: "Xolo 1 Indic", tier: "Hinglish", desc: "Natural Hindi and Hinglish replies for Indian teams.", sys: "You are XoloAI. Never mention internal model names or use emojis. Reply in clear, natural Hinglish." }
];

window.renderXoloModelsPage = function (targetId) {
  const host = document.getElementById(targetId);
  if (!host) return;
  host.textContent = "";

  const grid = document.createElement("div");
  grid.className = "grid";

  window.XOLO_MODELS_10.forEach(function (m) {
    const card = document.createElement("div");
    card.className = "card";

    const head = document.createElement("div");
    head.className = "imp";
    head.textContent = m.name + " · " + m.tier;

    const desc = document.createElement("div");
    desc.style.cssText = "font-size:12px;color:var(--muted);margin:6px 0 10px";
    desc.textContent = m.desc;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-o";
    btn.textContent = "Use in XoloAI";
    btn.onclick = function () {
      window.currentMode = { id: m.id, name: "XoloAI", sys: m.sys };
      if (typeof openSec === "function") openSec("chat", document.querySelector(".nav"));
    };

    card.appendChild(head);
    card.appendChild(desc);
    card.appendChild(btn);
    grid.appendChild(card);
  });

  host.appendChild(grid);
}
