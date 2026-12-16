(function () {
  if (document.getElementById("xoloRail")) return;

  function ico(body) {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  const ICONS = {
    brand: ico('<path d="M5 5l14 14M19 5L5 19"/>'),
    chat: ico('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
    models: ico('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'),
    eco: ico('<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>'),
    research: ico('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    image: ico('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="M21 15l-5-5L5 21"/>'),
    video: ico('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4V8z"/>'),
    login: ico('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')
  };

  const rail = document.createElement("aside");
  rail.id = "xoloRail";
  rail.className = "xrail";
  rail.innerHTML =
    '<div class="xrail-top">' +
      '<button type="button" class="xrail-brand" id="xrailToggle" title="Expand menu">' +
        '<span class="xrail-logo">' + ICONS.brand + '</span>' +
        '<span class="xrail-label">XoloAI</span>' +
      '</button>' +
    '</div>' +
    '<div class="xrail-list">' +
      '<button type="button" class="xrail-item" data-act="chat" title="Chat"><span class="xrail-ico">' + ICONS.chat + '</span><span class="xrail-label">Chat</span></button>' +
      '<button type="button" class="xrail-item" data-act="models" title="Models"><span class="xrail-ico">' + ICONS.models + '</span><span class="xrail-label">Models</span></button>' +
      '<button type="button" class="xrail-item" data-act="eco-parent" title="Ecosystem"><span class="xrail-ico">' + ICONS.eco + '</span><span class="xrail-label">Ecosystem</span></button>' +
      '<div class="xrail-sub" id="xrailSub" hidden>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Build an AI workflow for: ">AI Intelligence</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Automate business process for: ">Automation</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Write production code for: ">Software &amp; APIs</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Create marketing campaign for: ">Marketing &amp; Ads</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Create visual shot list for: ">Creative Studio</button>' +
      '</div>' +
      '<button type="button" class="xrail-item" data-act="research" title="Research"><span class="xrail-ico">' + ICONS.research + '</span><span class="xrail-label">Research</span></button>' +
      '<button type="button" class="xrail-item" data-act="image" title="Image"><span class="xrail-ico">' + ICONS.image + '</span><span class="xrail-label">Image</span></button>' +
      '<button type="button" class="xrail-item" data-act="video" title="Video"><span class="xrail-ico">' + ICONS.video + '</span><span class="xrail-label">Video</span></button>' +
      '<button type="button" class="xrail-item" data-act="login" title="Sign In"><span class="xrail-ico">' + ICONS.login + '</span><span class="xrail-label">Sign In</span></button>' +
    '</div>';
  document.body.appendChild(rail);

  const modal = document.createElement("div");
  modal.id = "xoloNeuLogin";
  modal.className = "xneu-overlay";
  modal.hidden = true;
  modal.innerHTML =
    '<div class="xneu-card">' +
      '<button type="button" class="xneu-close" id="xneuClose" aria-label="Close">x</button>' +
      '<div class="xneu-left">' +
        '<div class="xneu-lock" id="xneuLock">' +
          '<div class="xneu-shackle"></div>' +
          '<div class="xneu-body"><span class="xneu-dot"></span><span class="xneu-check">OK</span></div>' +
        '</div>' +
        '<div class="xneu-foot">System Protected</div>' +
      '</div>' +
      '<div class="xneu-right">' +
        '<div class="xneu-kicker">AUTHENTICATION</div>' +
        '<h3 class="xneu-title">Welcome back</h3>' +
        '<input id="xneuEmail" class="xneu-input" type="email" placeholder="you@company.com">' +
        '<div class="xneu-otp" id="xneuOtp">' +
          '<input maxlength="1" inputmode="numeric">' +
          '<input maxlength="1" inputmode="numeric">' +
          '<input maxlength="1" inputmode="numeric">' +
          '<input maxlength="1" inputmode="numeric">' +
          '<input maxlength="1" inputmode="numeric">' +
          '<input maxlength="1" inputmode="numeric">' +
        '</div>' +
        '<button type="button" id="xneuSubmit" class="xneu-submit">SIGN IN</button>' +
        '<div id="xneuStatus" class="xneu-status"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  document.getElementById("xrailToggle").onclick = function () {
    rail.classList.toggle("open");
  };

  rail.querySelectorAll(".xrail-item").forEach(function (btn) {
    btn.onclick = function () {
      const act = btn.getAttribute("data-act");
      if (act === "chat" && typeof openSec === "function") openSec("chat");
      if (act === "models" && typeof openSec === "function") {
        openSec("models");
        if (typeof window.renderXoloModelsPage === "function") {
          window.renderXoloModelsPage("xoloModelsPage");
        }
      }
      if (act === "eco-parent") {
        rail.classList.add("open");
        const sub = document.getElementById("xrailSub");
        sub.hidden = !sub.hidden;
        if (typeof openEcosystem === "function") openEcosystem();
      }
      if (act === "research" && typeof runDeepResearch === "function") runDeepResearch();
      if (act === "image" && typeof generateImageNow === "function") generateImageNow();
      if (act === "video" && typeof generateVideoNow === "function") generateVideoNow();
      if (act === "login") modal.hidden = false;
    };
  });

  rail.querySelectorAll(".xrail-sub-btn").forEach(function (sbBtn) {
    sbBtn.onclick = function () {
      if (typeof usePrompt === "function") usePrompt(sbBtn.getAttribute("data-prompt"));
    };
  });

  const otpBoxes = Array.from(modal.querySelectorAll("#xneuOtp input"));
  otpBoxes.forEach(function (box, idx) {
    box.oninput = function () {
      if (box.value && otpBoxes[idx + 1]) otpBoxes[idx + 1].focus();
    };
    box.onkeydown = function (e) {
      if (e.key === "Backspace" && !box.value && otpBoxes[idx - 1]) otpBoxes[idx - 1].focus();
    };
  });

  document.getElementById("xneuClose").onclick = function () {
    modal.hidden = true;
  };

  document.getElementById("xneuSubmit").onclick = async function () {
    const email = document.getElementById("xneuEmail").value.trim();
    const status = document.getElementById("xneuStatus");
    const lock = document.getElementById("xneuLock");
    if (!email) {
      status.textContent = "Enter email address first.";
      return;
    }
    const topEmail = document.getElementById("emailInp");
    if (topEmail) topEmail.value = email;
    if (typeof sendMagicLink === "function") await sendMagicLink();
    lock.classList.add("unlocked");
    status.textContent = "Access link requested for " + email;
    setTimeout(function () {
      modal.hidden = true;
      lock.classList.remove("unlocked");
    }, 1500);
  };
})();
