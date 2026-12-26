(function () {
  var oldStyle = document.getElementById("xoloIconicCss");
  if (oldStyle) oldStyle.remove();

  var style = document.createElement("style");
  style.id = "xoloIconicCss";
  style.textContent = [
    ".xrail {",
    "  background: rgba(14, 16, 20, 0.72) !important;",
    "  backdrop-filter: blur(18px) saturate(150%) !important;",
    "  -webkit-backdrop-filter: blur(18px) saturate(150%) !important;",
    "  box-shadow: 0 22px 55px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;",
    "}",
    ".xrail-item, .xrail-brand, #sendBtn, #heroBox button {",
    "  position: relative !important;",
    "  overflow: hidden !important;",
    "  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background 0.22s ease, border-color 0.22s ease !important;",
    "  will-change: transform;",
    "}",
    ".xrail-item::before, #heroBox button::before {",
    "  content: '';",
    "  position: absolute;",
    "  inset: 0;",
    "  pointer-events: none;",
    "  opacity: 0;",
    "  transition: opacity 0.22s ease;",
    "  background: radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.22), rgba(224, 6, 27, 0.14) 45%, transparent 72%);",
    "}",
    ".xrail-item:hover::before, #heroBox button:hover::before {",
    "  opacity: 1;",
    "}",
    ".xrail-item:hover {",
    "  border-color: rgba(255, 255, 255, 0.26) !important;",
    "  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;",
    "}",
    ".xrail-item:active, #sendBtn:active, #heroBox button:active {",
    "  transform: translateY(2px) scale(0.96) !important;",
    "}",
    "#heroBox button {",
    "  border-radius: 999px !important;",
    "  background: rgba(255, 255, 255, 0.06) !important;",
    "  backdrop-filter: blur(12px) !important;",
    "  border: 1px solid rgba(255, 255, 255, 0.16) !important;",
    "  box-shadow: 0 6px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;",
    "}",
    "#heroBox button:hover {",
    "  border-color: rgba(224, 6, 27, 0.7) !important;",
    "  box-shadow: 0 8px 20px rgba(224, 6, 27, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.25) !important;",
    "}",
    "#sendBtn {",
    "  box-shadow: 0 4px 0 #9F1239, 0 10px 24px rgba(224, 6, 27, 0.35) !important;",
    "}",
    "#sendBtn:active {",
    "  box-shadow: 0 1px 0 #9F1239 !important;",
    "}",
    ".xolo-ripple {",
    "  position: absolute;",
    "  border-radius: 50%;",
    "  transform: scale(0);",
    "  animation: xoloRippleAnim 0.55s ease-out forwards;",
    "  background: rgba(255, 255, 255, 0.32);",
    "  pointer-events: none;",
    "}",
    "@keyframes xoloRippleAnim {",
    "  to { transform: scale(3.2); opacity: 0; }",
    "}",
    "#xoloAuthModal > div {",
    "  background: linear-gradient(145deg, #191B20, #0F1014) !important;",
    "  box-shadow: 16px 16px 36px rgba(0, 0, 0, 0.78), -6px -6px 20px rgba(255, 255, 255, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;",
    "}",
    "#xaSubmit {",
    "  border-radius: 999px !important;",
    "  box-shadow: 0 5px 0 #A1A1AA, 0 12px 26px rgba(255, 255, 255, 0.18) !important;",
    "}"
  ].join("\n");
  document.head.appendChild(style);

  function removeDuplicateStudioBtns() {
    var seen = false;
    document.querySelectorAll("#xoloRail button").forEach(function (b) {
      if (/BG\s*&\s*Banner\s*Studio/i.test(b.textContent || "")) {
        if (seen) b.remove();
        else seen = true;
      }
    });
  }

  function attachInteractions(el) {
    if (!el || el._xoloIconic) return;
    el._xoloIconic = true;

    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var x = e.clientX - r.left;
      var y = e.clientY - r.top;
      el.style.setProperty("--mx", x + "px");
      el.style.setProperty("--my", y + "px");
      var dx = ((x / r.width) - 0.5) * 6;
      var dy = ((y / r.height) - 0.5) * 4;
      el.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
    });

    el.addEventListener("pointerleave", function () {
      el.style.transform = "";
    });

    el.addEventListener("pointerdown", function (e) {
      var r = el.getBoundingClientRect();
      var dot = document.createElement("span");
      dot.className = "xolo-ripple";
      var sz = Math.max(r.width, r.height) * 0.5;
      dot.style.width = sz + "px";
      dot.style.height = sz + "px";
      dot.style.left = (e.clientX - r.left - sz / 2) + "px";
      dot.style.top = (e.clientY - r.top - sz / 2) + "px";
      el.appendChild(dot);
      setTimeout(function () { dot.remove(); }, 580);
    });
  }

  function scan() {
    removeDuplicateStudioBtns();
    document.querySelectorAll(".xrail-item, .xrail-brand, #heroBox button, #sendBtn").forEach(attachInteractions);
  }

  scan();
  setTimeout(scan, 400);
  setTimeout(scan, 1200);
})();
