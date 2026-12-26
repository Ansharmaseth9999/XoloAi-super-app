(function () {
  var ids = ["xoloAuthModal", "xoloTopLoginBtn"];
  for (var i = 0; i < ids.length; i++) {
    var old = document.getElementById(ids[i]);
    if (old) old.remove();
  }

  var btn = document.createElement("button");
  btn.id = "xoloTopLoginBtn";
  btn.type = "button";
  btn.textContent = "Sign In";
  btn.style.cssText = "position:fixed;top:12px;right:16px;z-index:2147483646;padding:8px 16px;border-radius:999px;border:1.5px solid #E0061B;background:#111114;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer";
  document.body.appendChild(btn);

  var modal = document.createElement("div");
  modal.id = "xoloAuthModal";
  modal.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(4,4,6,0.88);display:none;align-items:center;justify-content:center;padding:14px";

  var card = document.createElement("div");
  card.style.cssText = "width:100%;max-width:380px;border-radius:28px;padding:24px;background:linear-gradient(155deg,#17171B,#0D0D10);color:#FFFFFF;border:1px solid #E0061B;box-shadow:0 24px 60px rgba(0,0,0,0.9);font-family:sans-serif";
  card.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">' +
      '<strong style="font-size:16px">XoloAI Login</strong>' +
      '<button id="xaClose" type="button" style="border:1px solid #333;background:#18181C;color:#fff;border-radius:999px;width:30px;height:30px;cursor:pointer">X</button>' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px">' +
      '<button id="xaModeEmail" type="button" style="padding:8px;border:none;border-radius:999px;background:#E0061B;color:#fff;font-weight:700;font-size:12px;cursor:pointer">Email + Password</button>' +
      '<button id="xaModePhone" type="button" style="padding:8px;border:1px solid #333;border-radius:999px;background:#141418;color:#aaa;font-weight:600;font-size:12px;cursor:pointer">Mobile + OTP</button>' +
    '</div>' +
    '<div id="xaEmailBox" style="display:flex;flex-direction:column;gap:8px">' +
      '<input id="xaEmail" type="email" placeholder="Email address" style="padding:11px 14px;border-radius:999px;border:1px solid #2E2E35;background:#0B0B0E;color:#fff">' +
      '<input id="xaPass" type="password" placeholder="Password (min 6 chars)" style="padding:11px 14px;border-radius:999px;border:1px solid #2E2E35;background:#0B0B0E;color:#fff">' +
    '</div>' +
    '<div id="xaPhoneBox" style="display:none;flex-direction:column;gap:8px">' +
      '<input id="xaPhone" type="tel" placeholder="+919876543210" style="padding:11px 14px;border-radius:999px;border:1px solid #2E2E35;background:#0B0B0E;color:#fff">' +
      '<input id="xaOtp" type="text" placeholder="6-digit OTP" style="display:none;padding:11px 14px;border-radius:999px;border:1px solid #2E2E35;background:#0B0B0E;color:#fff">' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px">' +
      '<button id="xaSignIn" type="button" style="padding:10px;border:none;border-radius:999px;background:#E0061B;color:#fff;font-weight:700;cursor:pointer">Sign In</button>' +
      '<button id="xaJoin" type="button" style="padding:10px;border:1px solid #444;border-radius:999px;background:#18181C;color:#fff;font-weight:700;cursor:pointer">Join</button>' +
    '</div>' +
    '<div id="xaMsg" style="margin-top:10px;font-size:12px;text-align:center;color:#F87171;min-height:16px"></div>';

  modal.appendChild(card);
  document.body.appendChild(modal);

  var mode = "email";
  var otpSent = false;
  var msg = document.getElementById("xaMsg");

  btn.onclick = function () { modal.style.display = "flex"; };
  document.getElementById("xaClose").onclick = function () { modal.style.display = "none"; };

  document.getElementById("xaModeEmail").onclick = function () {
    mode = "email";
    this.style.background = "#E0061B";
    this.style.color = "#fff";
    document.getElementById("xaModePhone").style.background = "#141418";
    document.getElementById("xaModePhone").style.color = "#aaa";
    document.getElementById("xaEmailBox").style.display = "flex";
    document.getElementById("xaPhoneBox").style.display = "none";
  };

  document.getElementById("xaModePhone").onclick = function () {
    mode = "phone";
    otpSent = false;
    this.style.background = "#E0061B";
    this.style.color = "#fff";
    document.getElementById("xaModeEmail").style.background = "#141418";
    document.getElementById("xaModeEmail").style.color = "#aaa";
    document.getElementById("xaEmailBox").style.display = "none";
    document.getElementById("xaPhoneBox").style.display = "flex";
    document.getElementById("xaOtp").style.display = "none";
  };

  async function runAuth(isJoin) {
    msg.style.color = "#F87171";
    if (typeof sb === "undefined" || !sb) {
      msg.textContent = "Auth ready nahi hai, 2 sec baad try karein.";
      return;
    }
    try {
      if (mode === "email") {
        var em = document.getElementById("xaEmail").value.trim();
        var pw = document.getElementById("xaPass").value;
        var res = isJoin
          ? await sb.auth.signUp({ email: em, password: pw })
          : await sb.auth.signInWithPassword({ email: em, password: pw });
        if (res.error) throw res.error;
        msg.style.color = "#4ADE80";
        msg.textContent = "Success!";
        if (res.data && res.data.user && res.data.user.email) {
          btn.textContent = res.data.user.email.split("@")[0];
        }
        setTimeout(function () { modal.style.display = "none"; }, 600);
      } else {
        var ph = document.getElementById("xaPhone").value.trim();
        if (!otpSent) {
          var s = await sb.auth.signInWithOtp({ phone: ph });
          if (s.error) throw s.error;
          otpSent = true;
          document.getElementById("xaOtp").style.display = "block";
          msg.style.color = "#4ADE80";
          msg.textContent = "OTP sent.";
        } else {
          var code = document.getElementById("xaOtp").value.trim();
          var v = await sb.auth.verifyOtp({ phone: ph, token: code, type: "sms" });
          if (v.error) throw v.error;
          msg.style.color = "#4ADE80";
          msg.textContent = "Verified!";
          btn.textContent = ph.slice(-4);
          setTimeout(function () { modal.style.display = "none"; }, 600);
        }
      }
    } catch (e) {
      msg.textContent = e.message || "Error";
    }
  }

  document.getElementById("xaSignIn").onclick = function () { runAuth(false); };
  document.getElementById("xaJoin").onclick = function () { runAuth(true); };
})();
