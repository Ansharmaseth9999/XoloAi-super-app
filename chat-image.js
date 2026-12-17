(function () {
  var lastImagePrompt = "";
  var uploadedPhotoName = "";

  function svg(body) {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  var ICO = {
    dl: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
    share: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>'),
    edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    dots: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
    close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>')
  };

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

  document.addEventListener("change", function (e) {
    var f = e.target && e.target.files && e.target.files[0];
    if (f && f.type && f.type.indexOf("image/") === 0) {
      uploadedPhotoName = f.name;
    }
  }, true);

  function triggerDownload(url) {
    var a = document.createElement("a");
    a.href = url;
    a.download = "xoloai-image.png";
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function triggerShare(url, titleText) {
    if (navigator.share) {
      try {
        await navigator.share({ title: "XoloAI Image", text: titleText || "XoloAI Image", url: url });
        return;
      } catch (e) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      alert("Image link copy ho gaya.");
    } catch (e) {
      prompt("Copy image link:", url);
    }
  }

  function triggerEdit(promptText) {
    var inp = document.getElementById("msgInp");
    if (inp) {
      inp.value = "Isme change karo (" + (promptText || "image") + "): ";
      inp.focus();
    }
  }

  function openImageViewer(url, promptText) {
    var old = document.getElementById("xoloImgViewer");
    if (old) old.remove();

    var overlay = document.createElement("div");
    overlay.id = "xoloImgViewer";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,0.9);" +
      "backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:24px";

    var topBar = document.createElement("div");
    topBar.style.cssText =
      "position:fixed;top:16px;right:18px;display:flex;align-items:center;gap:10px;z-index:100002";

    function iconBtn(html, title) {
      var b = document.createElement("button");
      b.type = "button";
      b.title = title;
      b.setAttribute("aria-label", title);
      b.innerHTML = html;
      b.style.cssText =
        "width:38px;height:38px;border-radius:50%;border:1px solid #3F3F46;" +
        "background:#18181B;color:#FFFFFF;display:inline-flex;align-items:center;justify-content:center;cursor:pointer";
      return b;
    }

    var editBtn = iconBtn(ICO.edit, "Edit");
    editBtn.onclick = function (e) {
      e.stopPropagation();
      overlay.remove();
      triggerEdit(promptText);
    };

    var shareBtn = iconBtn(ICO.share, "Share");
    shareBtn.onclick = function (e) {
      e.stopPropagation();
      triggerShare(url, promptText);
    };

    var dotsWrap = document.createElement("div");
    dotsWrap.style.cssText = "position:relative;display:inline-flex";
    var dotsBtn = iconBtn(ICO.dots, "More options");

    var menu = document.createElement("div");
    menu.style.cssText =
      "display:none;position:absolute;top:44px;right:0;min-width:190px;" +
      "background:#18181B;border:1px solid #3F3F46;border-radius:12px;padding:6px;" +
      "box-shadow:0 16px 40px rgba(0,0,0,0.6);flex-direction:column;gap:2px";

    function menuItem(label, onClick) {
      var m = document.createElement("button");
      m.type = "button";
      m.textContent = label;
      m.style.cssText =
        "width:100%;text-align:left;padding:8px 10px;border:none;border-radius:8px;" +
        "background:transparent;color:#F4F4F5;font-size:13px;cursor:pointer";
      m.onmouseenter = function () { m.style.background = "#27272A"; };
      m.onmouseleave = function () { m.style.background = "transparent"; };
      m.onclick = function (e) {
        e.stopPropagation();
        menu.style.display = "none";
        onClick();
      };
      return m;
    }

    menu.appendChild(menuItem("Edit", function () {
      overlay.remove();
      triggerEdit(promptText);
    }));
    menu.appendChild(menuItem("Share", function () {
      triggerShare(url, promptText);
    }));
    menu.appendChild(menuItem("Learn more XoloAI", function () {
      overlay.remove();
      if (typeof openEcosystem === "function") openEcosystem();
      else if (typeof usePrompt === "function") usePrompt("Explain XoloAI image studio and platform capabilities.");
    }));

    dotsBtn.onclick = function (e) {
      e.stopPropagation();
      menu.style.display = menu.style.display === "none" ? "flex" : "none";
    };
    dotsWrap.appendChild(dotsBtn);
    dotsWrap.appendChild(menu);

    var dlBtn = iconBtn(ICO.dl, "Download");
    dlBtn.style.marginLeft = "10px";
    dlBtn.onclick = function (e) {
      e.stopPropagation();
      triggerDownload(url);
    };

    var closeBtn = iconBtn(ICO.close, "Close");
    closeBtn.onclick = function (e) {
      e.stopPropagation();
      overlay.remove();
    };

    topBar.appendChild(editBtn);
    topBar.appendChild(shareBtn);
    topBar.appendChild(dotsWrap);
    topBar.appendChild(dlBtn);
    topBar.appendChild(closeBtn);

    var fullImg = document.createElement("img");
    fullImg.src = url;
    fullImg.alt = promptText || "XoloAI Image";
    fullImg.style.cssText = "max-width:92vw;max-height:84vh;border-radius:14px;border:1px solid #303030;object-fit:contain";
    fullImg.onclick = function (e) { e.stopPropagation(); };

    overlay.onclick = function () {
      if (menu.style.display === "flex") menu.style.display = "none";
      else overlay.remove();
    };

    overlay.appendChild(topBar);
    overlay.appendChild(fullImg);
    document.body.appendChild(overlay);
  }

  async function runChatImage(userText) {
    if (typeof appendBubble === "function") appendBubble("u", userText);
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
      img.style.cssText = "width:100%;max-width:380px;border-radius:12px;border:1px solid var(--border);display:block;cursor:zoom-in";
      img.onclick = function () {
        openImageViewer(data.imageUrl, lastImagePrompt);
      };

      img.onload = function () {
        status.remove();
        if (box) box.scrollTop = box.scrollHeight;
      };
      img.onerror = function () {
        status.textContent = "Image load nahi hui. Dubara try karo.";
      };

      card.appendChild(img);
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
