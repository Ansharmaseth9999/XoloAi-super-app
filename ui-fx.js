(function () {
  var old = document.getElementById("xoloRail");
  if (old) old.remove();

  function ico(d) {
  var LOGO = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="5" width="18" height="2.4"/><rect x="3" y="10.8" width="18" height="2.4"/><rect x="3" y="16.6" width="18" height="2.4"/></svg>';
var LOGO = (function () {
    var s = '<svg width="30" height="30" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="49" fill="#000000"/>';
    for (var arm = 0; arm < 4; arm++) {
      var col = arm % 2 === 0 ? "#FF0014" : "#FFFFFF";
      var base = arm * (Math.PI / 2);
      for (var r = 10; r <= 44; r += 4.2) {
        var count = Math.max(2, Math.round(r / 7));
        for (var j = 0; j < count; j++) {
          var a = base + (r * 0.055) + (j * 0.14);
          var x = (50 + Math.cos(a) * r).toFixed(1);
          var y = (50 + Math.sin(a) * r).toFixed(1);
          var rad = (0.7 + (r / 44) * 1.65).toFixed(2);
          s += '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + col + '"/>';
        }
      }
    }
    return s + '</svg>';
  })();
  var items = [
    ["command", "XoloAI Command Chat", ico('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>')],
    ["chat", "Chat", ico('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>')],
    ["coding", "Coding Lab & Business Dev Ops", ico('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>')],
    ["prompt", "Prompt Generator", ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>')],
    ["image", "AI Image Generator", ico('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="M21 15l-5-5L5 21"/>')],
    ["video", "AI Video Generator", ico('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4V8z"/>')],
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
  rail.style.zIndex = "9999";

  var brand = document.createElement("button");
  brand.type = "button";
  brand.className = "xrail-brand";
brand.innerHTML = '<span class="xrail-logo-brand">' + LOGO + '</span><span class="xrail-label xolo-wordmark">XOLOAI</span>';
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
      if (act === "command" && typeof usePrompt === "function") usePrompt("XoloAI Command: ");
      if (act === "chat" && typeof openSec === "function") openSec("chat");
      if (act === "coding" && typeof usePrompt === "function") usePrompt("Act as XoloAI Coding Lab and Business Development Ops: ");
      if (act === "prompt" && typeof usePrompt === "function") usePrompt("Write 5 structured prompts for: ");
      if (act === "image" && typeof generateImageNow === "function") generateImageNow();
      if (act === "video" && typeof generateVideoNow === "function") generateVideoNow();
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

  var modules = [
    ["Frontend · index.html", "Explain or update XoloAI index.html: "],
    ["Frontend · styles.css", "Explain or update XoloAI styles.css: "],
    ["Frontend · app.js", "Explain or update XoloAI app.js: "],
    ["Frontend · ui-fx.js", "Explain or update XoloAI ui-fx.js: "],
    ["Catalog · catalog.js", "Open XoloAI 15-Ecosystem catalog workflow: "],
    ["Models · models.js", "Configure XoloAI 10 preset models: "],
    ["Enterprise · enterprise.js", "Run XoloAI Enterprise Architecture or Pilot review: "],
    ["Backend · api/chat.js", "Audit or update XoloAI api/chat.js backend: "],
    ["Auth · Supabase", "Check XoloAI Supabase auth and database setup: "],
    ["PWA · manifest.json & sw.js", "Check XoloAI installable PWA setup: "]
  ];

  var projBtn = document.createElement("button");
  projBtn.type = "button";
  projBtn.className = "xrail-item";
  projBtn.title = "Project Overview";
  projBtn.innerHTML = '<span class="xrail-ico">' + ico('<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>') + '</span><span class="xrail-label">Project Overview</span>';

  var projTree = document.createElement("div");
  projTree.style.cssText = "display:none;flex-direction:column;gap:2px;margin:2px 0 6px 26px;padding-left:8px;border-left:1px solid #303030";

  modules.forEach(function (m) {
    var sub = document.createElement("button");
    sub.type = "button";
    sub.textContent = m[0];
    sub.style.cssText = "background:transparent;border:none;color:#B4B4B4;font-size:12px;text-align:left;padding:4px 6px;border-radius:6px;cursor:pointer";
    sub.onclick = function () {
      if (typeof usePrompt === "function") usePrompt(m[1]);
    };
    projTree.appendChild(sub);
  });

  projBtn.onclick = function () {
    rail.classList.add("open");
    projTree.style.display = projTree.style.display === "none" ? "flex" : "none";
  };

  rail.appendChild(projBtn);
  rail.appendChild(projTree);
  document.body.appendChild(rail);
})();
