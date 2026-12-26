window.XOLO_USD_LINKS = {
  "199": "PASTE_YOUR_199_USD_PAYMENT_LINK",
  "499": "PASTE_YOUR_499_USD_PAYMENT_LINK",
  "999": "PASTE_YOUR_999_USD_PAYMENT_LINK"
};

(function () {
  if (document.getElementById("xoloPayTierBtn")) return;
  var btn = document.createElement("button");
  btn.id = "xoloPayTierBtn";
  btn.type = "button";
  btn.textContent = "Plans ($199–$999)";
  btn.style.cssText =
    "position:fixed;bottom:14px;left:16px;z-index:99997;padding:7px 14px;border-radius:999px;" +
    "border:1px solid #E0061B;background:#111114;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer";
  document.body.appendChild(btn);

  btn.onclick = function () {
    var old = document.getElementById("xoloPayTierModal");
    if (old) old.remove();
    var m = document.createElement("div");
    m.id = "xoloPayTierModal";
    m.style.cssText =
      "position:fixed;inset:0;z-index:2147483647;background:rgba(4,4,6,0.88);" +
      "display:flex;align-items:center;justify-content:center;padding:14px";

    var tiers = [
      ["199", "Starter", "1 location, custom reply & post setup"],
      ["499", "Growth", "5 logins, weekly tuning & follow-up scripts"],
      ["999", "Agency", "Up to 3 locations & priority support"]
    ];

    var cards = tiers.map(function (t) {
      return (
        '<div style="padding:14px;border-radius:14px;border:1px solid #2E2E35;background:#18181D">' +
          '<div style="font-size:11px;color:#F87171;font-weight:700">' + t[1].toUpperCase() + '</div>' +
          '<div style="font-size:22px;font-weight:800;margin:6px 0">$' + t[0] + '/mo</div>' +
          '<div style="font-size:12px;color:#A1A1AA;margin-bottom:12px">' + t[2] + '</div>' +
          '<button type="button" data-amt="' + t[0] + '" style="width:100%;padding:9px;border:none;border-radius:999px;background:#E0061B;color:#fff;font-weight:700;cursor:pointer">Pay $' + t[0] + '</button>' +
        '</div>'
      );
    }).join("");

    m.innerHTML =
      '<div style="width:100%;max-width:640px;background:#111114;color:#fff;border:1px solid #E0061B;border-radius:20px;padding:18px;font-family:sans-serif">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
          '<strong>Choose XoloAI Plan (USD)</strong>' +
          '<button id="xptClose" type="button" style="border:1px solid #333;background:#18181C;color:#fff;border-radius:999px;width:30px;height:30px;cursor:pointer">X</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px">' + cards + '</div>' +
      '</div>';

    document.body.appendChild(m);
    document.getElementById("xptClose").onclick = function () { m.remove(); };
    m.querySelectorAll("button[data-amt]").forEach(function (b) {
      b.onclick = function () {
        var amt = b.getAttribute("data-amt");
        var url = (window.XOLO_USD_LINKS && window.XOLO_USD_LINKS[amt]) || "";
        if (!url || url.indexOf("PASTE_YOUR_") === 0) {
          alert("$" + amt + " payment link abhi add nahi hua hai.");
          return;
        }
        window.open(url, "_blank", "noopener");
      };
    });
  };
})();
