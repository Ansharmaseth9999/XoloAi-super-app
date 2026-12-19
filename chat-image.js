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

  document.addEventListener("change", function (e) {
    var f = e.target && e.target.files && e.target.files[0];
    if (!f || !f.type || f.type.indexOf("image/") !== 0) return;
    var reader = new FileReader();
    reader.onload = function () {
      resizeDataUrl(String(reader.result || ""), function (cleanPng) {
        activePhotoDataUrl = cleanPng;
        if (typeof appendBubble === "function") {
          appendBubble("a", "Photo ready: " + f.name + ". Ab likho isme kya change karna hai.");
        }
      });
    };
    reader.readAsDataURL(f);
  }, true);

  function wantsImage(text) {
    if (activePhotoDataUrl) return true;
    return /(image|photo|pic|picture|poster|banner|logo|portrait|palace|architecture|suit|banao|bana do|banake|generate image|edit photo)/i.test(text);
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

  var form = document.querySelector("form.dock");
  var inp = document.getElementById("msgInp");
  if (form && inp) {
    form.addEventListener("submit", function (e) {
      var text = inp.value.trim();
      if (!text) return;
      if (wantsImage(text)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        inp.value = "";
        runImageFlow(text);
      }
    }, true);
  }
})();
