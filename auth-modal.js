(function () {
  ["xoloAuthModal", "xoloAuth3DCss"].forEach(function (id) {
    var old = document.getElementById(id);
    if (old) old.remove();
  });

  var css = document.createElement("style");
  css.id = "xoloAuth3DCss";
  css.textContent = [
    "@keyframes xoloSpinArc { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }",
    "#xoloAuthModal .xa-card {",
    "  width: 100%; max-width: 390px; border-radius: 34px; padding: 26px 24px 28px;",
    "  background: linear-gradient(155deg, #17171B 0%, #0D0D10 100%);",
    "  color: #F4F4F5; border: 1px solid rgba(224, 6, 27, 0.35);",
    "  box-shadow: 20px 24px 55px rgba(0, 0, 0, 0.88), -8px -8px 24px rgba(255, 255, 255, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.1);",
    "  transform-style: preserve-3d; transition: transform 0.2s ease;",
    "}",
    "#xoloAuthModal .xa-well {",
    "  background: #0B0B0E; border-radius: 999px; padding: 5px;",
    "  box-shadow: inset 4px 4px 10px rgba(0, 0, 0, 0.85), inset -3px -3px 8px rgba(255, 255, 255, 0.04);",
    "}",
    "#xoloAuthModal .xa-ring-wrap {",
    "  position: relative; width: 88px; height: 88px; margin: 18px auto 14px;",
    "  border-radius: 50%; display: flex; align-items: center; justify-content: center;",
    "  background: linear-gradient(145deg, #19191E, #0C0C0F);",
    "  box-shadow: 10px 10px 24px rgba(0, 0, 0, 0.82), -6px -6px 16px rgba(255, 255, 255, 0.035);",
    "}",
    "#xoloAuthModal .xa-ring-arc {",
    "  position: absolute; inset: 4px; border-radius: 50%;",
    "  border: 2.5px solid transparent; border-top-color: #E0061B; border-right-color: #E0061B;",
    "  animation: xoloSpinArc 2.8s linear infinite;",
    "}",
    "#xoloAuthModal .xa-ring-wrap.busy .xa-ring-arc { animation-duration: 0.7s; }",
    "#xoloAuthModal .xa-ring-wrap.ok .xa-ring-arc { border-color: #E0061B; animation: none; }",
    "#xoloAuthModal .xa-inp {",
    "  width: 100%; border: none; outline: none; border-radius: 999px;",
    "  padding: 13px 16px; font-size: 13.5px; color: #FFFFFF; background: #0B0B0E;",
    "  box-shadow: inset 4px 4px 10px rgba(0, 0, 0, 0.9), inset -2px -2px 7px rgba(255, 255, 255, 0.04);",
    "}",
    "#xoloAuthModal .xa-arrow-btn {",
    "  width: 66px; height: 66px; border-radius: 50%; border: 1.5px solid rgba(224, 6, 27, 0.45);",
    "  margin: 14px auto 0; display: flex; align-items: center; justify-content: center;",
    "  background: linear-gradient(145deg, #1B1B21, #0C0C0F); color: #FFFFFF; cursor: pointer;",
    "  box-shadow: 10px 10px 24px rgba(0, 0, 0, 0.85), -5px -5px 14px rgba(255, 255, 255, 0.04);",
    "  transition: transform 0.16s ease, border-color 0.2s ease, box-shadow 0.2s ease;",
    "}",
    "#xoloAuthModal .xa-arrow-btn:hover { border-color: #E0061B; box-shadow: 0 0 22px rgba(224, 6, 27, 0.4); }",
    "#xoloAuthModal .xa-arrow-btn:active { transform: scale(0.93); }"
  ].join("\n");
  document.head.appendChild(css);

  var modal = document.createElement("div");
  modal.id = "xoloAuthModal";
  modal.style.cssText =
    "position:fixed;inset:0;z-index:100001;background:rgba(4,4,6,0.86);" +
    "backdrop-filter:blur(12px);display:none;align-items:center;justify-content:center;padding:14px;perspective:1100px";

  modal.innerHTML =
    '<div class="xa-card" id="xaCard3D">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
        '<div class="xa-well" style="display:inline-flex;gap:4px">' +
          '<button id="xaTabIn" type="button" style="border:none;border-radius:999px;padding:7px 16px;font-size:12px;font-weight:700;cursor:pointer;background:#E0061B;color:#FFFFFF">Sign in</button>' +
          '<button id="xaTabUp" type="button" style="border:none;border-radius:999px;padding:7px 16px;font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:#A1A1AA">Join</button>' +
        '</div>' +
        '<button id="xaClose" type="button" style="width:32px;height:32px;border-radius:50%;border:1px solid #2C2C32;background:#141418;color:#A1A1AA;cursor:pointer;font-size:13px">X</button>' +
      '</div>' +

      '<div class="xa-ring-wrap" id="xaRing">' +
        '<div class="xa-ring-arc"></div>' +
        '<svg id="xaRingIcon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M12 11a2 2 0 0 0-2 2c0 2.5.5 4.5 1.5 6.5"/>' +
          '<path d="M14 13c0 2-.3 3.5-1 5"/>' +
          '<path d="M8 13a4 4 0 0 1 8 0c0 1.5-.2 2.8-.6 4"/>' +
          '<path d="M5.5 11.5a6.5 6.5 0 0 1 13 0"/>' +
          '<path d="M9 6.3A6.5 6.5 0 0 1 17 9"/>' +
        '</svg>' +
      '</div>' +

      '<div style="text-align:center;margin-bottom:14px">' +
        '<div id="xaTitle" style="font-size:21px;font-weight:800;letter-spacing:-0.01em">Welcome back</div>' +
        '<div id="xaSub" style="font-size:12px;color:#8E8E98;margin-top:3px">Sign in to your XoloAI workspace</div>' +
      '</div>' +

      '<div class="xa-well" style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:12px">' +
        '<button id="xaMethodEmail" type="button" style="border:none;border-radius:999px;padding:7px;font-size:11.5px;font-weight:700;cursor:pointer;background:#1F1F26;color:#FFFFFF">Email + Password</button>' +
        '<button id="xaMethodPhone" type="button" style="border:none;border-radius:999px;padding:7px;font-size:11.5px;font-weight:600;cursor:pointer;background:transparent;color:#8E8E98">Mobile + OTP</button>' +
      '</div>' +

      '<div id="xaEmailFields" style="display:flex;flex-direction:column;gap:9px">' +
        '<input id="xaName" class="xa-inp" type="text" placeholder="Full name" style="display:none">' +
        '<input id="xaEmail" class="xa-inp" type="email" placeholder="Email address">' +
        '<div style="position:relative">' +
          '<input id="xaPass" class="xa-inp" type="password" placeholder="Password (min 6 chars)" style="padding-right:54px">' +
          '<button id="xaShowPass" type="button" style="position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;color:#8E8E98;font-size:11px;cursor:pointer">Show</button>' +
        '</div>' +
      '</div>' +

      '<div id="xaPhoneFields" style="display:none;flex-direction:column;gap:9px">' +
        '<input id="xaPhone" class="xa-inp" type="tel" placeholder="Mobile (+919876543210)">' +
        '<input id="xaOtp" class="xa-inp" type="text" inputmode="numeric" placeholder="6-digit OTP" style="display:none;letter-spacing:0.22em;text-align:center">' +
      '</div>' +

      '<div style="display:flex;justify-content:center;gap:5px;margin-top:12px">' +
        '<span id="xaDot1" style="width:14px;height:4px;border-radius:99px;background:#E0061B"></span>' +
        '<span id="xaDot2" style="width:4px;height:4px;border-radius:99px;background:#3F3F46"></span>' +
        '<span id="xaDot3" style="width:4px;height:4px;border-radius:99px;background:#3F3F46"></span>' +
      '</div>' +

      '<button id="xaSubmit" class="xa-arrow-btn" type="button" title="Continue">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>' +
      '</button>' +

      '<div id="xaMsg" style="margin-top:10px;text-align:center;font-size:12px;color:#F87171;min-height:16px"></div>' +
    '</div>';

  document.body.appendChild(modal);

  var card = document.getElementById("xaCard3D");
  card.addEventListener("pointermove", function (e) {
    var r = card.getBoundingClientRect();
    var rx = (((e.clientY - r.top) / r.height) - 0.5) * -7;
    var ry = (((e.clientX - r.left) / r.width) - 0.5) * 7;
    card.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
  });
  card.addEventListener("pointerleave", function () {
    card.style.transform = "";
  });

  var authMode = "signin";
  var method = "email";
  var otpSent = false;

  var ring = document.getElementById("xaRing");
  var ringIcon = document.getElementById("xaRingIcon");
  var msgBox = document.getElementById("xaMsg");
  var submitBtn = document.getElementById("xaSubmit");
  var dot1 = document.getElementById("xaDot1");
  var dot2 = document.getElementById("xaDot2");
  var dot3 = document.getElementById("xaDot3");

  function setStepDot(step) {
    [dot1, dot2, dot3].forEach(function (d, idx) {
      var active = idx === step;
      d.style.width = active ? "14px" : "4px";
      d.style.background = active ? "#E0061B" : "#3F3F46";
    });
  }

  function showSuccess(label) {
    ring.classList.remove("busy");
    ring.classList.add("ok");
    ringIcon.innerHTML = '<polyline points="20 6 9 17 4 12" stroke="#E0061B" stroke-width="2.6"/>';
    document.getElementById("xaTitle").textContent = "You're in";
    document.getElementById("xaSub").textContent = label || "Signed in securely";
    setStepDot(2);
    msgBox.style.color = "#4ADE80";
    msgBox.textContent = "Login successful!";
    setTimeout(function () { modal.style.display = "none"; }, 850);
  }

  function setAuthMode(next) {
    authMode = next;
    var isIn = next === "signin";
    document.getElementById("xaTabIn").style.background = isIn ? "#E0061B" : "transparent";
    document.getElementById("xaTabIn").style.color = isIn ? "#FFFFFF" : "#A1A1AA";
    document.getElementById("xaTabUp").style.background = !isIn ? "#E0061B" : "transparent";
    document.getElementById("xaTabUp").style.color = !isIn ? "#FFFFFF" : "#A1A1AA";
    document.getElementById("xaName").style.display = (!isIn && method === "email") ? "block" : "none";
    document.getElementById("xaTitle").textContent = isIn ? "Welcome back" : "Create account";
    document.getElementById("xaSub").textContent = isIn ? "Sign in to your XoloAI workspace" : "It takes ten seconds";
    msgBox.textContent = "";
