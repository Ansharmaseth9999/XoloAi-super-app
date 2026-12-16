(function () {
  const oldRail = document.getElementById("xoloRail");
  if (oldRail) oldRail.remove();

  function ico(body) {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  const ICONS = {
    brand: '<svg width="18" height="18" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="15.5" stroke="#E0061B" stroke-width="2.2"/><path d="M12.5 12.5l11 11M23.5 12.5l-11 11" stroke="#E0061B" stroke-width="2.4" stroke-linecap="round"/></svg>',
    command: ico('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'),
    chat: ico('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
    coding: ico('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
    studio: ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    models: ico('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'),
    eco: ico('<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>'),
    plans: ico('<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>'),
    login: ico('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')
  };

  const rail = document.createElement("aside");
  rail.id = "xoloRail";
  rail.className = "xrail";
  rail.innerHTML =
    '<button type="button" class="xrail-brand" id="xrailToggle" title="Expand menu">' +
      '<span class="xrail-logo-brand">' + ICONS.brand + '</span>' +
      '<span class="xrail-label">XoloAI</span>' +
    '</button>' +
    '<button type="button" class="xrail-item" data-act="command" title="XoloAI Command Chat"><span class="xrail-ico">' + ICONS.command + '</span><span class="xrail-label">XoloAI Command Chat</span></button>' +
    '<button type="button" class="xrail-item" data-act="chat" title="Chat"><span class="xrail-ico">' + ICONS.chat + '</span><span class="xrail-label">Chat</span></button>' +
    '<button type="button" class="xrail-item" data-act="coding" title="Coding Lab & Business Development Ops"><span class="xrail-ico">' + ICONS.coding + '</span><span class="xrail-label">Coding Lab &amp; Business Dev Ops</span></button>' +
    '<button type="button" class="xrail-item" data-act="studio" title="Prompt Script & Studio"><span class="xrail-ico">' + ICONS.studio + '</span><span class="xrail-label">Prompt Script &amp; Studio</span></button>' +
    '<button type="button" class="xrail-item" data-act="models" title="Models"><span class="xrail-ico">' + ICONS.models + '</span><span class="xrail-label">Models</span></button>' +
    '<button type="button" class="xrail-item" data-act="eco" title="Ecosystem"><span class="xrail-ico">' + ICONS.eco + '</span><span class="xrail-label">Ecosystem</span></button>' +
    '<button type="button" class="xrail-item" data-act="plans" title="Subscription Plans"><span class="xrail-ico">' + ICONS.plans + '</span><span class="xrail-label">Subscription Plans</span></button>' +
    '<button type="button" class="xrail-item" data-act="login" title="Sign In"><span class="xrail-ico">' + ICONS.login + '</span><span class="xrail-label">Sign In</span></button>';
  document.body.appendChild(rail);

  document.getElementById("xrailToggle").onclick = function () {
    rail.classList.toggle("open");
  };

  rail.querySelectorAll(".xrail-item").forEach(function (btn) {
    btn.onclick = function () {
      const act = btn.getAttribute("data-act");
      if (act === "command" && typeof usePrompt === "function") usePrompt("XoloAI Command: ");
      if (act === "chat" && typeof openSec === "function") openSec("chat");
      if (act === "coding" && typeof usePrompt === "function") usePrompt("Act as XoloAI Coding Lab and Business Development Ops: ");
      if (act === "studio" && typeof usePrompt === "function") usePrompt("Act as XoloAI Prompt Script and Studio: ");
      if (act === "models" && typeof openSec === "function") {
        openSec("models");
        if (typeof window.renderXoloModelsPage === "function") window.renderXoloModelsPage("xoloModelsPage");
      }
      if (act === "eco" && typeof openEcosystem === "function") openEcosystem();
      if (act === "plans") {
        const pm = document.getElementById("xoloPlansModal");
        if (pm) pm.hidden = false;
        else if (typeof openSec === "function") openSec("pay");
      }
      if (act === "login") {
        const lm = document.getElementById("xoloNeuLogin");
        if (lm) lm.hidden = false;
      }
    };
  });
})();
