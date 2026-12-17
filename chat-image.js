(function () {
  var lastImagePrompt = "";
  var uploadedPhotoName = "";

  function isImageIntent(text) {
    var t = String(text || "").toLowerCase();
    var createWords = /(image|photo|pic|picture|poster|banner|logo|architecture|palace|portrait|suit|wallpaper|banao|bana do|banake|generate|draw)/i;
    var editWords = /(is ?me|isme|change|badal|edit|background|sunset|night|dress|coat|suit|color|colour|lighting|hd)/i;
    if (createWords.test(t) && /(banao|bana|banake|generate|create|design|draw|photo|image|poster|banner|logo|palace|architecture)/i.test(t)) {
      return true;
    }
    if (lastImagePrompt && editWords.test(t)) {
      return true;
    }
    return false;
  }

  function trackFile(e) {
    var f = e.target && e.target.files && e.target.files[0];
    if (f && f.type && f.type.indexOf("image/") === 0) {
      uploadedPhotoName = f.name;
    }
  }
  document.addEventListener("change", trackFile, true);

  async function runChatImage(userText) {
    if (typeof appendBubble === "function") {
      appendBubble("u", userText);
    }
    var box = document.getElementById("chatBox");
    var card = document.createElement("div");
    card.className = "msg a";
    var status = document.createElement("div");
    status.style.cssText = "font-size:12px;color:var(--muted);margin-bottom:6px";
    status.textContent = lastImagePrompt ? "Updating image..." : "Creating image...";
    card.appendChild(status);
    if (box) {
      box.appendChild(card);
      box.scrollTop = box.scrollHeight;
    }

    try {
      var res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userText,
          previousPrompt: lastImagePrompt,
          hasPhoto: Boolean(uploadedPhotoName)
        })
      });
      var data = await res.json();
      if (!res.ok || !data.imageUrl) {
        throw new Error(data.error || "Image generation failed");
      }
      lastImagePrompt = data.prompt || userText;
      uploadedPhotoName = "";

      var img = document.createElement("img");
      img.alt = userText;
      img.src = data.imageUrl;
      img.style.cssText = "width:100%;max-width:380px;border-radius:12px;border:1px solid var(--border);display:block";

      var dl = document.createElement("a");
      dl.href = data.imageUrl;
      dl.download = "xoloai-image.png";
      dl.target = "_blank";
      dl.rel = "noopener";
      dl.textContent = "Download Image";
      dl.style.cssText = "display:inline-block;margin-top:8px;font-size:12px;color:var(--text);text-decoration:underline";

      img.onload = function () {
        status.textContent = data.note || "Done. Isi chat me likh kar koi bhi change bata sakte ho (e.g. 'isme sunset kar do').";
        if (box) box.scrollTop = box.scrollHeight;
      };
      img.onerror = function () {
        status.textContent = "Image load hone me delay aa raha hai — neeche link se kholo ya dubara try karo.";
      };

      card.appendChild(img);
      card.appendChild(dl);
    } catch (err) {
      status.textContent = "Error: " + err.message;
    }
  }

  function wrapSend() {
    if (typeof window.sendMsg !== "function" || window.sendMsg._xoloImgWrapped) return;
    var origSend = window.sendMsg;
    var wrapped = function () {
      var inp = document.getElementById("msgInp");
      var text = inp ? inp.value.trim() : "";
      if (text && isImageIntent(text)) {
        inp.value = "";
        runChatImage(text);
        return;
      }
      return origSend.apply(this, arguments);
    };
    wrapped._xoloImgWrapped = true;
    window.sendMsg = wrapped;
  }

  wrapSend();
  setTimeout(wrapSend, 500);
})();
