(function () {
  var oldIds = ["xoloAuthModal", "xoloAuthLuxCss"];
  for (var i = 0; i < oldIds.length; i++) {
    var old = document.getElementById(oldIds[i]);
    if (old) old.remove();
  }

  var SB_URL = "https://supabase.co";
  var SB_KEY = "sb_publishable_OIo-Fi1Dnia18LK3zap_Zg_vXurqUk";

  function getClient() {
    if (typeof sb !== "undefined" && sb) return sb;
    if (window._xoloSb) return window._xoloSb;
    if (window.supabase && typeof window.supabase.createClient === "function") {
      window._xoloSb = window.supabase.createClient(SB_URL, SB_KEY);
      return window._xoloSb;
    }
    return null;
  }

  function ensureSupabase(cb) {
    var c = getClient();
    if (c) return cb(c);
    var s = document.createElement("script");
    s.src = "https://jsdelivr.net";
    s.onload = function () { cb(getClient()); };
    s.onerror = function () { cb(null); };
    document.head.appendChild(s);
  }

  var css = document.createElement("style");
  css.id = "xoloAuthLuxCss";
  css.textContent =
    "@keyframes xoloOrbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }" +
    "#xoloAuthModal { position:fixed; inset:0; z-index:2147483647; display:none; align-items:center; justify-content:center; padding:16px; background:radial-gradient(circle at 50% 25%, rgba(224,6,27,0.16), rgba(4,4,6,0.92) 60%); backdrop-filter:blur(14px); font-family:Inter,system-ui,sans-serif; }" +
    "#xoloAuthModal .xl-card { width:100%; max-width:396px; border-radius:32px; padding:26px 24px 28px; background:linear-gradient(160deg,#18181D 0%,#0B0B0E 100%); color:#F5F5F7; border:1px solid rgba(255,255,255,0.09); box-shadow:0 32px 80px rgba(0,0,0,0.92), 0 0 0 1px rgba(224,6,27,0.22), inset 0 1px 0 rgba(255,255,255,0.12); transition:transform 0.18s ease; }" +
    "#xoloAuthModal .xl-pill { background:#09090C; border-radius:999px; padding:4px; box-shadow:inset 3px 3px 8px rgba(0,0,0,0.9), inset -2px -2px 6px rgba(255,255,255,0.04); }" +
    "#xoloAuthModal .xl-ring { position:relative; width:86px; height:86px; margin:16px auto 12px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:linear-gradient(145deg,#1A1A20,#0B0B0E); box-shadow:10px 10px 26px rgba(0,0,0,0.86), -5px -5px 14px rgba(255,255,255,0.035); }" +
    "#xoloAuthModal .xl-arc { position:absolute; inset:4px; border-radius:50%; border:2.5px solid rgba(255,255,255,0.06); border-top-color:#E0061B; border-right-color:#E0061B; animation:xoloOrbit 3s linear infinite; }" +
    "#xoloAuthModal .xl-ring.busy .xl-arc { animation-duration:0.65s; }" +
    "#xoloAuthModal .xl-ring.ok .xl-arc { border-color:#E0061B; animation:none; }" +
    "#xoloAuthModal .xl-inp { width:100%; box-sizing:border-box; border:1px solid rgba(255,255,255,0.06); outline:none; border-radius:999px; padding:13px 16px; font-size:13.5px; color:#FFFFFF; background:#09090C; box-shadow:inset 4px 4px 10px rgba(0,0,0,0.92), inset -2px -2px 6px rgba(255,255,255,0.03); transition:border-color 0.2s ease; }" +
    "#xoloAuthModal .xl-inp:focus { border-color:rgba(224,6,27,0.75); }" +
    "#xoloAuthModal .xl-go { width:64px; height:64px; border-radius:50%; border:1.5px solid rgba(224,6,27,0.55); margin:16px auto 0; display:flex; align-items:center; justify-content:center; background:linear-gradient(145deg,#1D1D24,#0B0B0E); color:#FFFFFF; font-size:21px; cursor:pointer; box-shadow:10px 10px 24px rgba(0,0,0,0.88), -4px -4px 12px rgba(255,255,255,0.04); transition:transform 0.16s ease, box-shadow 0.2s ease, background 0.2s ease; }" +
    "#xoloAuthModal .xl-go:hover { background:linear-gradient(145deg,#E0061B,#9F0413); box-shadow:0 0 28px rgba(224,6,27,0.45); }" +
    "#xoloAuthModal .xl-go:active { transform:scale(0.93); }";
  document.head.appendChild(css);

  var modal = document.createElement("div");
  modal.id = "xoloAuthModal";
  modal.innerHTML =
    '<div class="xl-card" id="xlCard">' +
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
        '<div class="xl-pill" style="display:inline-flex;gap:4px">' +
          '<button id="xaTabIn" type="button" style="border:none;border-radius:999px;padding:7px 16px;font-size:12px;font-weight:700;cursor:pointer;background:#E0061B;color:#FFFFFF">Sign in</button>' +
          '<button id="xaTabUp" type="button" style="border:none;border-radius:999px;padding:7px 16px;font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:#9CA3AF">Join</button>' +
        '</div>' +
        '<button id="xaClose" type="button" style="width:32px;height:32px;border-radius:50%;border:1px solid #2A2A32;background:#121216;color:#9CA3AF;cursor:pointer;font-size:13px">X</button>' +
      '</div>' +
      '<div class="xl-ring" id="xaRing">' +
        '<div class="xl-arc"></div>' +
        '<span id="xaRingGlyph" style="font-size:20px;font-weight:900;letter-spacing:0.04em;color:#FFFFFF">X</span>' +
      '</div>' +
      '<div style="text-align:center;margin-bottom:14px">' +
        '<div id="xaTitle" style="font-size:21px;font-weight:800;letter-spacing:-0.02em">Welcome back</div>' +
        '<div style="font-size:12px;color:#8E8E98;margin-top:3px">XoloAI Private Executive Workspace</div>' +
      '</div>' +
      '<div class="xl-pill" style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:12px">' +
        '<button id="xaModeEmail" type="button" style="border:none;border-radius:999px;padding:8px;font-size:11.5px;font-weight:700;cursor:pointer;background:#1D1D24;color:#FFFFFF">Email + Password</button>' +
        '<button id="xaModePhone" type="button" style="border:none;border-radius:999px;padding:8px;font-size:11.5px;font-weight:600;cursor:pointer;background:transparent;color:#8E8E98">Mobile + OTP</button>' +
      '</div>' +
      '<div id="xaEmailBox" style="display:flex;flex-direction:column;gap:9px">' +
        '<input id="xaEmail" class="xl-inp" type="email" placeholder="Email address">' +
        '<div style="position:relative">' +
          '<input id="xaPass" class="xl-inp" type="password" placeholder="Password (min 6 chars)" style="padding-right:54px">' +
          '<button id="xaEye" type="button" style="position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;color:#8E8E98;font-size:11px;cursor:pointer">Show</button>' +
        '</div>' +
      '</div>' +
      '<div id="xaPhoneBox" style="display:none;flex-direction:column;gap:9px">' +
        '<input id="xaPhone" class="xl-inp" type="tel" placeholder="+919876543210">' +
        '<input id="xaOtp" class="xl-inp" type="text" inputmode="numeric" placeholder="6-digit OTP" style="display:none;text-align:center;letter-spacing:0.2em">' +
      '</div>' +
      '<button id="xaGo" class="xl-go" type="button" title="Continue">&#8594;</button>' +
      '<div id="xaMsg" style="margin-top:11px;font-size:12px;text-align:center;color:#F87171;min-height:16px"></div>' +
    '</div>';
  document.body.appendChild(modal);

  var card = document.getElementById("xlCard");
  card.addEventListener("pointermove", function (e) {
    var r = card.getBoundingClientRect();
    var rx = (((e.clientY - r.top) / r.height) - 0.5) * -6;
    var ry = (((e.clientX - r.left) / r.width) - 0.5) * 6;
    card.style.transform = "perspective(1000px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
  });
  card.addEventListener("pointerleave", function () { card.style.transform = ""; });

  var isJoin = false;
  var mode = "email";
  var otpSent = false;
  var msg = document.getElementById("xaMsg");
  var ring = document.getElementById("xaRing");
  var glyph = document.getElementById("xaRingGlyph");

  document.getElementById("xaClose").onclick = function () { modal.style.display = "none"; };
  document.getElementById("xaEye").onclick = function () {
    var p = document.getElementById("xaPass");
    var show = p.type === "password";
    p.type = show ? "text" : "password";
    this.textContent = show ? "Hide" : "Show";
  };

  document.getElementById("xaTabIn").onclick = function () {
    isJoin = false;
    this.style.background = "#E0061B";
    this.style.color = "#FFFFFF";
    document.getElementById("xaTabUp").style.background = "transparent";
    document.getElementById("xaTabUp").style.color = "#9CA3AF";
    document.getElementById("xaTitle").textContent = "Welcome back";
    msg.textContent = "";
  };

  document.getElementById("xaTabUp").onclick = function () {
    isJoin = true;
    this.style.background = "#E0061B";
    this.style.color = "#FFFFFF";
    document.getElementById("xaTabIn").style.background = "transparent";
    document.getElementById("xaTabIn").style.color = "#9CA3AF";
    document.getElementById("xaTitle").textContent = "Create account";
    msg.textContent = "";
  };

  document.getElementById("xaModeEmail").onclick = function () {
    mode = "email";
    otpSent = false;
    this.style.background = "#1D1D24";
    this.style.color = "#FFFFFF";
    document.getElementById("xaModePhone").style.background = "transparent";
    document.getElementById("xaModePhone").style.color = "#8E8E98";
    document.getElementById("xaEmailBox").style.display = "flex";
    document.getElementById("xaPhoneBox").style.display = "none";
    msg.textContent = "";
  };

  document.getElementById("xaModePhone").onclick = function () {
    mode = "phone";
    otpSent = false;
    this.style.background = "#1D1D24";
    this.style.color = "#FFFFFF";
    document.getElementById("xaModeEmail").style.background = "transparent";
    document.getElementById("xaModeEmail").style.color = "#8E8E98";
    document.getElementById("xaEmailBox").style.display = "none";
    document.getElementById("xaPhoneBox").style.display = "flex";
    document.getElementById("xaOtp").style.display = "none";
    msg.textContent = "";
  };

  function finishOk(label) {
    ring.classList.remove("busy");
    ring.classList.add("ok");
    glyph.textContent = "OK";
