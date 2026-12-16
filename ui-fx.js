(function () {
  if (document.getElementById("xoloRail")) return;

  const rail = document.createElement("aside");
  rail.id = "xoloRail";
  rail.className = "xrail";
  rail.innerHTML =
    '<div class="xrail-top">' +
      '<button type="button" class="xrail-brand" id="xrailToggle" title="Expand menu">' +
        '<span class="xrail-logo">X</span>' +
        '<span class="xrail-label">XoloAI</span>' +
      '</button>' +
    '</div>' +
    '<div class="xrail-list">' +
      '<button type="button" class="xrail-item" data-act="chat" title="Chat"><span class="xrail-ico">C</span><span class="xrail-label">Chat</span></button>' +
      '<button type="button" class="xrail-item" data-act="models" title="Models"><span class="xrail-ico">M</span><span class="xrail-label">Models</span></button>' +
      '<button type="button" class="xrail-item" data-act="eco-parent" title="Ecosystem"><span class="xrail-ico">E</span><span class="xrail-label">Ecosystem</span></button>' +
      '<div class="xrail-sub" id="xrailSub" hidden>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Build an AI workflow for: ">AI Intelligence</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Automate business process for: ">Automation</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Write production code for: ">Software &amp; APIs</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Create marketing campaign for: ">Marketing &amp; Ads</button>' +
        '<button type="button" class="xrail-sub-btn" data-prompt="Create visual shot list for: ">Creative Studio</button>' +
      '</div>' +
      '<button type="button" class="xrail-item" data-act="research" title="Research"><span class="xrail-ico">R</span><span class="xrail-label">Research</span></button>' +
      '<button type="button" class="xrail-item" data-act="image" title="Image"><span class="xrail-ico">I</span><span class="xrail-label">Image</span></button>' +
      '<button type="button" class="xrail-item" data-act="video" title="Video"><span class="xrail-ico">V</span><span class="xrail-label">Video</span></button>' +
      '<button type="button" class="xrail-item" data-act="login" title="Sign In"><span class="xrail-ico">L</span><span class="xrail-label">Sign In</span></button>' +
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
