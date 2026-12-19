(function () {
  var activePhotoDataUrl = "";

  function resizeDataUrl(dataUrl, cb) {
    var img = new Image();
    img.onload = function () {
      var maxSide = 1024;
      var w = img.naturalWidth || 512;
      var h = img.naturalHeight || 512;
      if (w > maxSide || h > maxSide) {
        var r = Math.min(maxSide / w, maxSide / h);
        w = Math.round(w * r);
        h = Math.round(h * r);
      }
      var c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      cb(c.toDataURL("image/png"));
    };
    img.src = dataUrl;
  }

  function bindFileInputs() {
    ["filePick", "camPick"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el._xoloBound) return;
      el._xoloBound = true;
      el.onchange = function () {
        var f = el.files && el.files[0];
        if (!f) return;
        if (f.type && f.type.indexOf("image/") === 0) {
          var reader = new FileReader();
          reader.onload = function () {
            resizeDataUrl(String(reader.result || ""), function (cleanPng) {
              activePhotoDataUrl = cleanPng;
              if (typeof appendBubble === "function") {
                appendBubble("a", "Photo attached: " + f.name + ". Ab likho isme kya change karna hai.");
              }
            });
          };
          reader.readAsDataURL(f);
        } else if (typeof pickFile === "function") {
          pickFile(el);
        }
      };
    });
  }

 function wantsImage(text) {
    if (activePhotoDataUrl) return true;
    var t = String(text || "").toLowerCase();
    return /\b(image|images|photo|photos|pic|pics|picture|poster|banner|logo|wallpaper|illustration|sketch|drawing|portrait|art|design)\b/.test(t) &&
      /\b(banao|bana|banake|dikhao|create|generate|make|draw|design)\b/.test(t);
  }

  async function runImageFlow(text) {
    if (typeof appendBubble === "function") appendBubble("u", text);
    var box = document.getElementById("chatBox");
    var card = document.createElement("div");
    card.className = "msg a";
    var status = document.createElement("div");
    status.style.cssText = "font-size:12px;color:var(--muted);margin-bottom:6px";
    status.textContent = activePhotoDataUrl ? "Photo edit ho rahi hai..." : "Image ban rahi hai...";
    card.appendChild(status);
    if (box) {
      box.appendChild(card);
      box.scrollTop = box.scrollHeight;
    }

    try {
      var res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text, imageDataUrl: activePhotoDataUrl })
      });
      var data = await res.json();
      if (!res.ok || !data.imageUrl) throw new Error(data.error || "Image failed");

      activePhotoDataUrl = data.imageUrl;
      status.remove();

      var img = document.createElement("img");
      img.src = data.imageUrl;
      img.alt = text;
      img.style.cssText = "width:100%;max-width:380px;border-radius:12px;border:1px solid var(--border);display:block";
      card.appendChild(img);

      var dl = document.createElement("a");
      dl.href = data.imageUrl;
      dl.download = "xoloai-image.png";
      dl.textContent = "Download";
      dl.style.cssText = "display:inline-block;margin-top:6px;font-size:12px;color:var(--text)";
      card.appendChild(dl);

      if (box) box.scrollTop = box.scrollHeight;
    } catch (err) {
      status.textContent = "Error: " + err.message;
    }
  }

 function handleSend(e) {
    var inp = document.getElementById("msgInp");
    if (!inp) return;
    var text = inp.value.trim();
    if (!text) return;
    if (wantsImage(text)) {
      if (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      inp.value = "";
      runImageFlow(text);
    } else if (typeof window.sendMsg === "function") {
      if (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      window.sendMsg();
    }
  }

  function bindSend() {
    var btn = document.getElementById("sendBtn");
    var inp = document.getElementById("msgInp");
    if (btn && !btn._xoloSendBound) {
      btn._xoloSendBound = true;
      btn.type = "button";
      btn.addEventListener("click", handleSend, true);
    }
    if (inp && !inp._xoloKeyBound) {
      inp._xoloKeyBound = true;
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.shiftKey) handleSend(e);
      }, true);
    }
  }

  bindFileInputs();
  bindSend();
  setTimeout(function () { bindFileInputs(); bindSend(); }, 400);
})();
