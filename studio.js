(function () {
  var old = document.getElementById("xoloStudioModal");
  if (old) old.remove();

  var loadedImg = null;

  var modal = document.createElement("div");
  modal.id = "xoloStudioModal";
  modal.style.cssText =
    "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.78);" +
    "display:none;align-items:center;justify-content:center;padding:12px";

  modal.innerHTML =
    '<div style="width:100%;max-width:760px;max-height:90vh;overflow-y:auto;background:#171717;color:#ECECEC;border:1px solid #333;border-radius:16px;padding:16px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
        '<strong style="font-size:15px">XoloAI Photo, BG Remover &amp; Banner Studio</strong>' +
        '<button id="xsClose" type="button" style="background:#262626;color:#fff;border:1px solid #444;border-radius:8px;padding:5px 10px;cursor:pointer">Close</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">' +
        '<input id="xsFile" type="file" accept="image/*" style="grid-column:1/-1;font-size:12.5px">' +
        '<input id="xsTitle" type="text" placeholder="Shop / Banner heading (e.g. Sharma Mobile)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
        '<input id="xsSub" type="text" placeholder="Offer / Phone (e.g. 20% Off · Karhal)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
        '<label style="font-size:12px;color:#B4B4B4;display:flex;align-items:center;gap:6px">BG Tolerance <input id="xsTol" type="range" min="10" max="110" value="42" style="flex:1"></label>' +
        '<select id="xsSize" style="padding:7px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<option value="1080x1080">Poster 1080x1080</option>' +
          '<option value="1280x720">Banner 1280x720</option>' +
        '</select>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' +
        '<button id="xsRemoveBg" type="button" style="padding:7px 11px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer;font-size:12px">Remove BG</button>' +
        '<button id="xsHd" type="button" style="padding:7px 11px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer;font-size:12px">HD Enhance</button>' +
        '<button id="xsBanner" type="button" style="padding:7px 11px;border-radius:8px;border:none;background:#fff;color:#111;font-weight:700;cursor:pointer;font-size:12px">Make Banner</button>' +
        '<button id="xsDlPng" type="button" style="padding:7px 11px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer;font-size:12px">Download PNG</button>' +
        '<button id="xsDlSvg" type="button" style="padding:7px 11px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer;font-size:12px">Download SVG</button>' +
      '</div>' +
      '<div id="xsNote" style="font-size:11.5px;color:#A1A1AA;margin-bottom:8px">Plain ya single-color background wali photo par Remove BG sabse saaf chalta hai.</div>' +
      '<canvas id="xsCanvas" width="720" height="420" style="width:100%;max-height:380px;object-fit:contain;border-radius:10px;border:1px solid #333;background:repeating-conic-gradient(#262626 0% 25%,#1b1b1b 0% 50%) 50%/16px 16px"></canvas>' +
    '</div>';

  document.body.appendChild(modal);

  var canvas = document.getElementById("xsCanvas");
  var ctx = canvas.getContext("2d");
  var note = document.getElementById("xsNote");

  document.getElementById("xsClose").onclick = function () {
    modal.style.display = "none";
  };

  document.getElementById("xsFile").onchange = function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var url = URL.createObjectURL(f);
    var img = new Image();
    img.onload = function () {
      loadedImg = img;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      note.textContent = "Loaded: " + f.name + " (" + canvas.width + "x" + canvas.height + ")";
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  document.getElementById("xsRemoveBg").onclick = function () {
    if (!loadedImg) { note.textContent = "Pehle photo upload karo."; return; }
    var w = canvas.width;
    var h = canvas.height;
    var imgData = ctx.getImageData(0, 0, w, h);
    var d = imgData.data;
    var corners = [0, (w - 1) * 4, ((h - 1) * w) * 4, ((h - 1) * w + (w - 1)) * 4];
    var rBg = 0, gBg = 0, bBg = 0;
    corners.forEach(function (i) {
      rBg += d[i];
      gBg += d[i + 1];
      bBg += d[i + 2];
    });
    rBg /= 4;
    gBg /= 4;
    bBg /= 4;
    var tol = Number(document.getElementById("xsTol").value) || 42;
    for (var p = 0; p < d.length; p += 4) {
      var dr = d[p] - rBg;
      var dg = d[p + 1] - gBg;
      var db = d[p + 2] - bBg;
      if (Math.sqrt(dr * dr + dg * dg + db * db) < tol) {
        d[p + 3] = 0;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    note.textContent = "Corner background removed. Transparent PNG download kar lo.";
  };

  document.getElementById("xsHd").onclick = function () {
    if (!loadedImg) { note.textContent = "Pehle photo upload karo."; return; }
    var w = Math.min(2048, canvas.width * 2);
    var h = Math.min(2048, canvas.height * 2);
    var tmp = document.createElement("canvas");
    tmp.width = canvas.width;
    tmp.height = canvas.height;
    tmp.getContext("2d").drawImage(canvas, 0, 0);
    canvas.width = w;
    canvas.height = h;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "contrast(1.12) saturate(1.1) brightness(1.03)";
    ctx.drawImage(tmp, 0, 0, w, h);
    ctx.filter = "none";
    note.textContent = "HD enhanced (" + w + "x" + h + ").";
  };

  document.getElementById("xsBanner").onclick = function () {
    var sz = document.getElementById("xsSize").value.split("x");
    var w = Number(sz[0]);
    var h = Number(sz[1]);
    var snap = document.createElement("canvas");
    snap.width = canvas.width;
    snap.height = canvas.height;
    snap.getContext("2d").drawImage(canvas, 0, 0);

    canvas.width = w;
    canvas.height = h;
    var grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#111111");
    grad.addColorStop(1, "#2A090E");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (loadedImg) {
      var maxW = w * 0.44;
      var maxH = h * 0.72;
      var ratio = Math.min(maxW / snap.width, maxH / snap.height);
      var dw = snap.width * ratio;
      var dh = snap.height * ratio;
      ctx.drawImage(snap, w - dw - 48, (h - dh) / 2, dw, dh);
    }

    var title = document.getElementById("xsTitle").value.trim() || "XOLOAI STUDIO";
    var sub = document.getElementById("xsSub").value.trim() || "Special Offer · Contact Today";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold " + Math.round(w * 0.055) + "px sans-serif";
    ctx.fillText(title, 54, Math.round(h * 0.44), w * 0.46);
    ctx.fillStyle = "#E4E4E7";
    ctx.font = Math.round(w * 0.028) + "px sans-serif";
    ctx.fillText(sub, 54, Math.round(h * 0.54), w * 0.46);
    note.textContent = "Banner ready (" + w + "x" + h + "). PNG ya SVG download karo.";
  };

  document.getElementById("xsDlPng").onclick = function () {
    var a = document.createElement("a");
    a.download = "xoloai-studio.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  document.getElementById("xsDlSvg").onclick = function () {
    var png = canvas.toDataURL("image/png");
    var svg =
      '<svg xmlns="http://w3.org" width="' + canvas.width + '" height="' + canvas.height + '" viewBox="0 0 ' + canvas.width + ' ' + canvas.height + '">' +
      '<image href="' + png + '" width="' + canvas.width + '" height="' + canvas.height + '"/></svg>';
    var blob = new Blob([svg], { type: "image/svg+xml" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.download = "xoloai-studio.svg";
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
  };

  var timer = setInterval(function () {
    var rail = document.getElementById("xoloRail");
    if (!rail || document.getElementById("xoloStudioRailBtn")) return;
    clearInterval(timer);
    var b = document.createElement("button");
    b.type = "button";
    b.id = "xoloStudioRailBtn";
    b.className = "xrail-item";
    b.title = "BG Remover & Banner Studio";
    b.innerHTML =
      '<span class="xrail-ico">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="M21 15l-5-5L5 21"/>' +
        '</svg>' +
      '</span>' +
      '<span class="xrail-label">BG &amp; Banner Studio</span>';
    b.onclick = function () {
      modal.style.display = "flex";
    };
    rail.appendChild(b);
  }, 250);
})();
