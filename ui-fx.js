(function () {
  ["xoloRail", "xoloNeuLogin", "xoloPlansModal", "xoloApiModal", "xoloPlugModal"].forEach(function (id) {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  function ico(body) {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  const XOLO_LOGO = '<svg width="24" height="24" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="15.5" stroke="#E0061B" stroke-width="2.4"/><path d="M12.5 12.5l11 11M23.5 12.5l-11 11" stroke="#E0061B" stroke-width="2.6" stroke-linecap="round"/></svg>';

  const ICONS = {
    brand: XOLO_LOGO,
    command: ico('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'),
    chat: ico('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
    coding: ico('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
    prompt: ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    image: ico('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="M21 15l-5-5L5 21"/>'),
    video: ico('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4V8z"/>'),
    models: ico('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'),
    eco: ico('<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>'),
    apikey: ico('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M19 4l2 2"/>'),
    plugin: ico('<path d="M12 2v5M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v6"/>'),
    plans: ico('<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>'),
    login: ico('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')
  };

  const rail = document.createElement("aside");
  rail.id = "xoloRail";
  rail.className = "xrail";
  rail.innerHTML =
    '<button type="button" class="xrail-brand" id="xrailToggle" title="Expand menu"><span class="xrail-logo-brand">' + ICONS.brand + '</span><span class="xrail-label">XoloAI</span></button>' +
    '<button type="button" class="xrail-item" data-act="command" title="XoloAI Command Chat"><span class="xrail-ico">' + ICONS.command + '</span><span class="xrail-label">XoloAI Command Chat</span></button>' +
    '<button type="button" class="xrail-item" data-act="chat" title="Chat"><span class="xrail-ico">' + ICONS.chat + '</span><span class="xrail-label">Chat</span></button>' +
    '<button type="button" class="xrail-item" data-act="coding" title="Coding Lab & Business Dev Ops"><span class="xrail-ico">' + ICONS.coding + '</span><span class="xrail-label">Coding Lab &amp; Business Dev Ops</span></button>' +
    '<button type="button" class="xrail-item" data-act="prompt" title="Prompt Generator"><span class="xrail-ico">' + ICONS.prompt + '</span><span class="xrail-label">Prompt Generator</span></button>' +
    '<button type="button" class="xrail-item" data-act="image" title="AI Image Generator"><span class="xrail-ico">' + ICONS.image + '</span><span class="xrail-label">AI Image Generator</span></button>' +
    '<button type="button" class="xrail-item" data-act="video" title="AI Video Generator"><span class="xrail-ico">' + ICONS.video + '</span><span class="xrail-label">AI Video Generator</span></button>' +
    '<button type="button" class="xrail-item" data-act="models" title="Models"><span class="xrail-ico">' + ICONS.models + '</span><span class="xrail-label">Models</span></button>' +
    '<button type="button" class="xrail-item" data-act="eco" title="Ecosystem"><span class="xrail-ico">' + ICONS.eco + '</span><span class="xrail-label">Ecosystem</span></button>' +
    '<button type="button" class="xrail-item" data-act="apikey" title="XoloAI API Keys"><span class="xrail-ico">' + ICONS.apikey + '</span><span class="xrail-label">XoloAI API Keys</span></button>' +
    '<button type="button" class="xrail-item" data-act="plugin" title="XoloAI Plugins"><span class="xrail-ico">' + ICONS.plugin + '</span><span class="xrail-label">XoloAI Plugins</span></button>' +
    '<button type="button" class="xrail-item" data-act="plans" title="Subscription Plans"><span class="xrail-ico">' + ICONS.plans + '</span><span class="xrail-label">Subscription Plans</span></button>' +
    '<button type="button" class="xrail-item" data-act="login" title="Sign In"><span class="xrail-ico">' + ICONS.login + '</span><span class="xrail-label">Sign In</span></button>';
  document.body.appendChild(rail);

  const loginModal = document.createElement("div");
  loginModal.id = "xoloNeuLogin";
  loginModal.className = "xrb-overlay";
  loginModal.hidden = true;
  loginModal.innerHTML =
    '<div class="xrb-shell">' +
      '<button type="button" class="xrb-close" id="xneuClose" aria-label="Close">x</button>' +
      '<div class="xrb-brand">' + XOLO_LOGO + '<span>XoloAI</span></div>' +
      '<div class="xrb-white-card">' +
        '<div class="xrb-left">' +
          '<div class="xrb-lock" id="xneuLock">' +
            '<div class="xrb-shackle"></div>' +
            '<div class="xrb-body"><span class="xrb-dot"></span><span class="xrb-check">OK</span></div>' +
          '</div>' +
          '<div class="xrb-foot">System Protected</div>' +
        '</div>' +
        '<div class="xrb-right">' +
          '<div class="xrb-kicker">AUTHENTICATION</div>' +
          '<h3 class="xrb-title">Welcome back</h3>' +
          '<input id="xneuEmail" class="xrb-input" type="email" placeholder="you@company.com">' +
          '<div class="xrb-otp" id="xneuOtp">' +
            '<input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric">' +
            '<input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric">' +
          '</div>' +
          '<button type="button" id="xneuSubmit" class="xrb-submit">SIGN IN</button>' +
          '<div id="xneuStatus" class="xrb-status"></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(loginModal);

  const apiModal = document.createElement("div");
  apiModal.id = "xoloApiModal";
  apiModal.className = "xrb-overlay";
  apiModal.hidden = true;
  apiModal.innerHTML =
    '<div class="xrb-shell">' +
      '<button type="button" class="xrb-close" id="xapiClose" aria-label="Close">x</button>' +
      '<div class="xrb-brand">' + XOLO_LOGO + '<span>XoloAI API Keys</span></div>' +
      '<div class="xrb-white-card xrb-single">' +
        '<input id="xapiLabel" class="xrb-input" type="text" placeholder="Key label (e.g. prod-app)">' +
        '<button type="button" id="xapiCreate" class="xrb-submit">Generate Local Demo Key</button>' +
        '<div id="xapiOut" class="xrb-status"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(apiModal);

  const plugModal = document.createElement("div");
  plugModal.id = "xoloPlugModal";
  plugModal.className = "xrb-overlay";
  plugModal.hidden = true;
  plugModal.innerHTML =
    '<div class="xrb-shell">' +
      '<button type="button" class="xrb-close" id="xplugClose" aria-label="Close">x</button>' +
      '<div class="xrb-brand">' + XOLO_LOGO + '<span>XoloAI Plugins</span></div>' +
      '<div class="xrb-white-card xrb-single" id="xplugList"></div>' +
    '</div>';
  document.body.appendChild(plugModal);

  const PLUGINS = [
    ["SEO & Schema", "Include meta title, description, and JSON-LD schema."],
    ["Hinglish Client Mode", "Reply in clear, respectful Hinglish."],
    ["DLP Secret Guard", "Flag exposed API keys, passwords, and phone numbers."],
    ["WhatsApp Sales Closer", "Add a short follow-up message at the end."]
  ];

  function renderPlugins() {
    const box = document.getElementById("xplugList");
    const saved = JSON.parse(localStorage.getItem("xolo_plugins_v1") || "{}");
    box.innerHTML = "";
    PLUGINS.forEach(function (p) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #E5E7EB";
      const txt = document.createElement("div");
      txt.innerHTML = '<strong style="font-size:13px;color:#09090B">' + p[0] + '</strong><div style="font-size:11.5px;color:#52525B">' + p[1] + '</div>';
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "xrb-mini-btn";
      btn.textContent = saved[p[0]] ? "ON" : "OFF";
      btn.onclick = function () {
        saved[p[0]] = !saved[p[0]];
        localStorage.setItem("xolo_plugins_v1", JSON.stringify(saved));
        renderPlugins();
      };
      row.appendChild(txt);
      row.appendChild(btn);
      box.appendChild(row);
    });
  }

  document.getElementById("xrailToggle").onclick = function () { rail.classList.toggle("open"); };
  document.getElementById("xneuClose").onclick = function () { loginModal.hidden = true; };
  document.getElementById("xapiClose").onclick = function () { apiModal.hidden = true; };
  document.getElementById("xplugClose").onclick = function () { plugModal.hidden = true; };

document.getElementById("xapiCreate").onclick = async function () {
    const label = document.getElementById("xapiLabel").value.trim() || "default";
    const out = document.getElementById("xapiOut");
    if (typeof sb === "undefined" || !sb) {
      out.textContent = "Pehle Sign In karein.";
      return;
    }
    const sessRes = await sb.auth.getSession();
    const token = sessRes.data && sessRes.data.session && sessRes.data.session.access_token;
    if (!token) {
      out.textContent = "Real key banane ke liye pehle Sign In karein.";
      return;
    }
    out.textContent = "Key ban rahi hai...";
    const res = await fetch("/api/keys", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ label: label })
    });
    const data = await res.json();
    out.textContent = res.ok
      ? (data.label + ": " + data.apiKey + " (abhi copy kar lein)")
      : ("Error: " + (data.error || "Failed"));
  };

  rail.querySelectorAll(".xrail-item").forEach(function (btn) {
    btn.onclick = function () {
      const act = btn.getAttribute("data-act");
