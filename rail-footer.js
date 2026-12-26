(function () {
  var oldCss = document.getElementById("xoloFooterCss");
  if (oldCss) oldCss.remove();

  var css = document.createElement("style");
  css.id = "xoloFooterCss";
  css.textContent =
    "#xfmClose { width:34px; height:34px; border-radius:50%; border:1px solid rgba(255,255,255,0.16); background:linear-gradient(145deg,#22222A,#121216); color:#E4E4E7; display:inline-flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12); transition:transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }" +
    "#xfmClose:hover { background:#E0061B; border-color:#FF2E43; color:#FFFFFF; transform:rotate(90deg) scale(1.06); }" +
    "#xfmClose:active { transform:rotate(90deg) scale(0.94); }" +
    "#xoloFooterModal .xf-row { width:100%; padding:10px 12px; border-radius:11px; border:1px solid #2E2E35; background:#1B1B22; color:#F4F4F5; text-align:left; font-size:13px; display:flex; align-items:center; justify-content:space-between; cursor:pointer; transition:border-color 0.18s ease, background 0.18s ease, transform 0.15s ease; }" +
    "#xoloFooterModal .xf-row:hover { border-color:rgba(224,6,27,0.65); background:#23232C; transform:translateX(2px); }";
  document.head.appendChild(css);

  var timer = setInterval(function () {
    var rail = document.getElementById("xoloRail");
    if (!rail || document.getElementById("xoloRailFooter")) return;
    clearInterval(timer);

    var footer = document.createElement("div");
    footer.id = "xoloRailFooter";
    footer.style.cssText =
      "margin-top:20px;padding-top:12px;" +
      "border-top:1px solid rgba(255,255,255,0.14);" +
      "display:flex;flex-direction:column;gap:6px;width:100%";

    var settingsBtn = document.createElement("button");
    settingsBtn.type = "button";
    settingsBtn.id = "xoloRailSettingsBtn";
    settingsBtn.className = "xrail-item";
    settingsBtn.title = "Settings";
    settingsBtn.innerHTML =
      '<span class="xrail-ico">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="12" cy="12" r="3"/>' +
          '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>' +
        '</svg>' +
      '</span>' +
      '<span class="xrail-label">Settings</span>';

    var helpBtn = document.createElement("button");
    helpBtn.type = "button";
    helpBtn.id = "xoloRailHelpBtn";
    helpBtn.className = "xrail-item";
    helpBtn.title = "Help Center";
    helpBtn.innerHTML =
      '<span class="xrail-ico">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="12" cy="12" r="10"/>' +
          '<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>' +
          '<line x1="12" y1="17" x2="12.01" y2="17"/>' +
        '</svg>' +
      '</span>' +
      '<span class="xrail-label">Help Center</span>';

    var CLOSE_SVG =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
        '<line x1="18" y1="6" x2="6" y2="18"/>' +
        '<line x1="6" y1="6" x2="18" y2="18"/>' +
      '</svg>';

    function closeModal() {
      var fm = document.getElementById("xoloFooterModal");
      if (fm) fm.remove();
    }

    function openPopup(title, bodyHtml) {
      closeModal();
      var m = document.createElement("div");
      m.id = "xoloFooterModal";
      m.style.cssText =
        "position:fixed;inset:0;z-index:2147483647;background:rgba(4,4,6,0.84);" +
        "backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:14px";
      m.innerHTML =
        '<div style="width:100%;max-width:460px;max-height:86vh;overflow-y:auto;background:#141418;color:#F4F4F5;border:1.5px solid #E0061B;border-radius:18px;padding:18px;font-family:sans-serif;box-shadow:0 24px 60px rgba(0,0,0,0.85)">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">' +
            '<strong style="font-size:15.5px;letter-spacing:0.01em">' + title + '</strong>' +
            '<button id="xfmClose" type="button" aria-label="Close" title="Close">' + CLOSE_SVG + '</button>' +
          '</div>' +
          bodyHtml +
        '</div>';
      document.body.appendChild(m);
      document.getElementById("xfmClose").onclick = closeModal;
      m.onclick = function (e) { if (e.target === m) closeModal(); };
    }

    settingsBtn.onclick = function () {
      openPopup(
        "Settings",
        '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<div style="font-size:11px;color:#A1A1AA;letter-spacing:0.06em">APPEARANCE &amp; SESSION</div>' +
          '<button id="xfTheme" class="xf-row" type="button"><span>Toggle Dark / Light Theme</span><span style="color:#A1A1AA">Theme</span></button>' +
          '<button id="xfClear" class="xf-row" type="button"><span>Start New Chat Session</span><span style="color:#A1A1AA">Reset</span></button>' +
          '<button id="xfWipe" class="xf-row" type="button"><span>Clear Saved Chat History</span><span style="color:#F87171">Delete</span></button>' +
          '<div style="font-size:11px;color:#A1A1AA;letter-spacing:0.06em;margin-top:6px">ACCOUNT &amp; BILLING</div>' +
          '<button id="xfAuth" class="xf-row" type="button"><span>Account &amp; Sign In</span><span style="color:#A1A1AA">Auth</span></button>' +
          '<button id="xfPlans" class="xf-row" type="button"><span>Subscription Plans (INR / USD)</span><span style="color:#A1A1AA">Plans</span></button>' +
          '<div style="font-size:11px;color:#A1A1AA;letter-spacing:0.06em;margin-top:6px">AI WORKSPACE &amp; TOOLS</div>' +
          '<button id="xfModels" class="xf-row" type="button"><span>AI Models &amp; Modes</span><span style="color:#A1A1AA">Models</span></button>' +
          '<button id="xfEco" class="xf-row" type="button"><span>Ecosystem Catalog</span><span style="color:#A1A1AA">Catalog</span></button>' +
          '<button id="xfVyapar" class="xf-row" type="button"><span>Bharat Vyapar Suite</span><span style="color:#A1A1AA">Suite</span></button>' +
        '</div>'
      );

      document.getElementById("xfTheme").onclick = function () {
        if (typeof toggleDarkMode === "function") toggleDarkMode();
      };
      document.getElementById("xfClear").onclick = function () {
        closeModal();
        if (typeof clearChat === "function") clearChat();
      };
      document.getElementById("xfWipe").onclick = function () {
        if (confirm("Saved chat history delete karni hai?")) {
          localStorage.removeItem("xolo_chats_v1");
          closeModal();
          if (typeof clearChat === "function") clearChat();
        }
      };
      document.getElementById("xfAuth").onclick = function () {
        closeModal();
        var am = document.getElementById("xoloAuthModal");
        if (am) am.style.display = "flex";
      };
      document.getElementById("xfPlans").onclick = function () {
        closeModal();
        var pm = document.getElementById("xoloPayTierBtn");
        if (pm) pm.click();
        else if (typeof openSec === "function") openSec("pay");
      };
      document.getElementById("xfModels").onclick = function () {
        closeModal();
        if (typeof openSec === "function") openSec("models");
        if (typeof window.renderXoloModelsPage === "function") window.renderXoloModelsPage("xoloModelsPage");
      };
      document.getElementById("xfEco").onclick = function () {
        closeModal();
        if (typeof openEcosystem === "function") openEcosystem();
      };
      document.getElementById("xfVyapar").onclick = function () {
        closeModal();
        var vm = document.getElementById("xoloIndiaModal");
        if (vm) vm.style.display = "flex";
      };
    };

    helpBtn.onclick = function () {
      openPopup(
        "Help Center",
        '<div style="font-size:13px;line-height:1.6;color:#D4D4D8;display:flex;flex-direction:column;gap:8px">' +
          '<div><strong>Chat &amp; Code:</strong> Type any question in English or Hinglish and press Send.</div>' +
          '<div><strong>Images:</strong> Attach a photo with + / Camera or type an image prompt to generate.</div>' +
          '<div><strong>Mobile App:</strong> Use browser menu and tap Add to Home screen.</div>' +
          '<button id="xfAskHelp" type="button" style="margin-top:6px;padding:10px 12px;border:none;border-radius:10px;background:#E0061B;color:#fff;font-weight:700;cursor:pointer">Ask XoloAI Support</button>' +
        '</div>'
      );
      document.getElementById("xfAskHelp").onclick = function () {
        closeModal();
        if (typeof usePrompt === "function") usePrompt("Help me use XoloAI features step by step: ");
      };
    };

    footer.appendChild(settingsBtn);
    footer.appendChild(helpBtn);
    rail.appendChild(footer);
  }, 250);
})();
