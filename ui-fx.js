(function () {
  var old = document.getElementById("xoloRail");
  if (old) old.remove();

  function ico(d) {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  }

  var LOGO = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="5" width="18" height="2.4"/><rect x="3" y="10.8" width="18" height="2.4"/><rect x="3" y="16.6" width="18" height="2.4"/></svg>';

  var items = [
   ["studio", "BG & Banner Studio", ico('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/>')],
    ["command", "XoloAI Command Chat", ico('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>')],
    ["chat", "Chat", ico('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>')],
    ["coding", "Coding Lab & Business Dev Ops", ico('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>')],
    ["prompt", "Prompt Generator", ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>')],
    ["image", "AI Image Generator", ico('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="M21 15l-5-5L5 21"/>')],
    ["video", "AI Video Generator", ico('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4V8z"/>')],
    ["studio", "BG & Banner Studio", ico('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/>')],
    ["models", "Models", ico('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>')],
    ["eco", "Ecosystem", ico('<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>')],
    ["apikey", "XoloAI API Keys", ico('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M19 4l2 2"/>')],
    ["plugin", "XoloAI Plugins", ico('<path d="M12 2v5M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v6"/>')],
    ["plans", "Subscription Plans", ico('<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>')],
    ["login", "Sign In", ico('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')]
  ];

  var rail = document.createElement("aside");
  rail.id = "xoloRail";
  rail.className = "xrail";
  rail.style.cssText = "position:fixed;left:12px;top:50%;transform:translateY(-50%);z-index:99999;display:flex;flex-direction:column";

  var brand = document.createElement("button");
  brand.type = "button";
  brand.className = "xrail-brand";
  brand.innerHTML = '<span class="xrail-logo-brand">' + LOGO + '</span><span class="xrail-label">XOLOAI</span>';
  brand.onclick = function () { rail.classList.toggle("open"); };
  rail.appendChild(brand);

  items.forEach(function (it) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "xrail-item";
    b.title = it[1];
    b.innerHTML = '<span class="xrail-ico">' + it[2] + '</span><span class="xrail-label">' + it[1] + '</span>';
    b.onclick = function () {
      var act = it[0];
     if (act === "studio") {
        var sm = document.getElementById("xoloStudioModal");
        if (sm) sm.style.display = "flex";
      }
      if (act === "command" && typeof usePrompt === "function") usePrompt("XoloAI Command: ");
      if (act === "chat" && typeof openSec === "function") openSec("chat");
      if (act === "coding" && typeof usePrompt === "function") usePrompt("Act as XoloAI Coding Lab and Business Development Ops: ");
      if (act === "prompt" && typeof usePrompt === "function") usePrompt("Write 5 structured prompts for: ");
      if (act === "image" && typeof generateImageNow === "function") generateImageNow();
      if (act === "video" && typeof generateVideoNow === "function") generateVideoNow();
      if (act === "studio") {
        var sm = document.getElementById("xoloStudioModal");
        if (sm) sm.style.display = "flex";
      }
      if (act === "models" && typeof openSec === "function") {
        openSec("models");
        if (typeof window.renderXoloModelsPage === "function") window.renderXoloModelsPage("xoloModelsPage");
      }
      if (act === "eco" && typeof openEcosystem === "function") openEcosystem();
      if (act === "plans" && typeof openSec === "function") openSec("pay");
      if (act === "apikey") {
        var lbl = prompt("API key label:", "prod-app");
        if (lbl) alert("Key create karne ke liye pehle Sign In karein (/api/keys).");
      }
      if (act === "plugin" && typeof usePrompt === "function") usePrompt("Enable Hinglish and DLP secret check for: ");
      if (act === "login" && typeof sendMagicLink === "function") {
        var em = prompt("Sign In email address:");
        var ei = document.getElementById("emailInp");
        if (em && ei) { ei.value = em; sendMagicLink(); }
      }
    };
    rail.appendChild(b);
  });

  document.body.appendChild(rail);
})();
