(function () {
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

    function openPopup(title, bodyHtml) {
      var old = document.getElementById("xoloFooterModal");
      if (old) old.remove();
      var m = document.createElement("div");
      m.id = "xoloFooterModal";
      m.style.cssText =
        "position:fixed;inset:0;z-index:2147483647;background:rgba(4,4,6,0.84);" +
        "backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:14px";
      m.innerHTML =
        '<div style="width:100%;max-width:440px;background:#141418;color:#F4F4F5;border:1.5px solid #E0061B;border-radius:18px;padding:18px;font-family:sans-serif">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
            '<strong style="font-size:15px">' + title + '</strong>' +
            '<button id="xfmClose" type="button" style="width:30px;height:30px;border-radius:50%;border:1px solid #333;background:#1E1E24;color:#fff;cursor:pointer">X</button>' +
          '</div>' +
          bodyHtml +
        '</div>';
      document.body.appendChild(m);
      document.getElementById("xfmClose").onclick = function () { m.remove(); };
      m.onclick = function (e) { if (e.target === m) m.remove(); };
    }

    settingsBtn.onclick = function () {
      openPopup(
        "Settings",
        '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<button id="xfTheme" type="button" style="padding:10px 12px;border-radius:10px;border:1px solid #2E2E35;background:#1D1D24;color:#fff;text-align:left;cursor:pointer">Toggle Dark / Light Theme</button>' +
          '<button id="xfClear" type="button" style="padding:10px 12px;border-radius:10px;border:1px solid #2E2E35;background:#1D1D24;color:#fff;text-align:left;cursor:pointer">Start New Chat Session</button>' +
          '<button id="xfAuth" type="button" style="padding:10px 12px;border-radius:10px;border:1px solid #2E2E35;background:#1D1D24;color:#fff;text-align:left;cursor:pointer">Account &amp; Sign In</button>' +
        '</div>'
      );
      document.getElementById("xfTheme").onclick = function () {
        if (typeof toggleDarkMode === "function") toggleDarkMode();
      };
      document.getElementById("xfClear").onclick = function () {
        var fm = document.getElementById("xoloFooterModal");
        if (fm) fm.remove();
        if (typeof clearChat === "function") clearChat();
      };
      document.getElementById("xfAuth").onclick = function () {
        var fm = document.getElementById("xoloFooterModal");
        if (fm) fm.remove();
        var am = document.getElementById("xoloAuthModal");
        if (am) am.style.display = "flex";
      };
    };

    helpBtn.onclick = function () {
      openPopup(
        "Help Center",
        '<div style="font-size:13px;line-height:1.6;color:#D4D4D8;display:flex;flex-direction:column;gap:8px">' +
          '<div><strong>Chat &amp; Code:</strong> Type any question in English or Hinglish and press Send.</div>' +
          '<div><strong>Images:</strong> Attach a photo with + / Camera or type an image prompt to generate.</div>' +
          '<div><strong>Mobile App:</strong> Use browser menu and tap Add to Home screen.</div>' +
          '<button id="xfAskHelp" type="button" style="margin-top:6px;padding:9px 12px;border:none;border-radius:10px;background:#E0061B;color:#fff;font-weight:700;cursor:pointer">Ask XoloAI Support</button>' +
        '</div>'
      );
      document.getElementById("xfAskHelp").onclick = function () {
        var fm = document.getElementById("xoloFooterModal");
        if (fm) fm.remove();
        if (typeof usePrompt === "function") usePrompt("Help me use XoloAI features step by step: ");
      };
    };

    footer.appendChild(settingsBtn);
    footer.appendChild(helpBtn);
    rail.appendChild(footer);
  }, 250);
})();
