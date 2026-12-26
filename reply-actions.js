(function () {
  var oldCss = document.getElementById("xoloReplyActCss");
  if (oldCss) oldCss.remove();

  var css = document.createElement("style");
  css.id = "xoloReplyActCss";
  css.textContent =
    ".xra-bar { display:flex; align-items:center; gap:6px; margin-top:10px; padding-top:8px; border-top:1px solid rgba(255,255,255,0.08); }" +
    ".xra-btn { width:30px; height:30px; border-radius:8px; border:1px solid rgba(255,255,255,0.12); background:#18181E; color:#D4D4D8; display:inline-flex; align-items:center; justify-content:center; cursor:pointer; transition:border-color 0.16s ease, color 0.16s ease, background 0.16s ease, transform 0.14s ease; }" +
    ".xra-btn:hover { border-color:#E0061B; color:#FFFFFF; background:#23232C; }" +
    ".xra-btn:active { transform:scale(0.92); }";
  document.head.appendChild(css);

  function svg(body) {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  var ICO = {
    copy: svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
    check: svg('<polyline points="20 6 9 17 4 12"/>'),
    share: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>'),
    save: svg('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>'),
    edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>')
  };

  function getBubbleText(bubble) {
    var clone = bubble.cloneNode(true);
    clone.querySelectorAll(".xra-bar, button").forEach(function (el) { el.remove(); });
    return (clone.textContent || "").trim();
  }

  function flashDone(btn, originalHtml) {
    btn.innerHTML = ICO.check;
    btn.style.color = "#4ADE80";
    setTimeout(function () {
      btn.innerHTML = originalHtml;
      btn.style.color = "";
    }, 1200);
  }

  function decorate(bubble) {
    if (!bubble || bubble.querySelector(".xra-bar")) return;
    var text = getBubbleText(bubble);
    if (!text) return;

    var bar = document.createElement("div");
    bar.className = "xra-bar";

    function makeBtn(html, title, onClick) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "xra-btn";
      b.title = title;
      b.setAttribute("aria-label", title);
      b.innerHTML = html;
      b.onclick = function (e) {
        e.stopPropagation();
        onClick(b, getBubbleText(bubble));
      };
      return b;
    }

    bar.appendChild(makeBtn(ICO.copy, "Copy", async function (b, t) {
      try { await navigator.clipboard.writeText(t); } catch (err) {}
      flashDone(b, ICO.copy);
    }));

    bar.appendChild(makeBtn(ICO.share, "Share", async function (b, t) {
      if (navigator.share) {
        try { await navigator.share({ title: "XoloAI Reply", text: t }); return; } catch (err) {}
      }
      try { await navigator.clipboard.writeText(t); } catch (err) {}
      flashDone(b, ICO.share);
    }));

    bar.appendChild(makeBtn(ICO.save, "Save", function (b, t) {
      var blob = new Blob([t], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "xoloai-reply-" + Date.now() + ".txt";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      flashDone(b, ICO.save);
    }));

    bar.appendChild(makeBtn(ICO.edit, "Edit", function (b, t) {
      var inp = document.getElementById("msgInp");
      if (inp) {
        inp.value = t;
        inp.focus();
      }
    }));

    bubble.appendChild(bar);
  }

  function scanAll() {
    document.querySelectorAll("#chatBox .msg.a").forEach(decorate);
  }

  scanAll();
  var box = document.getElementById("chatBox") || document.body;
  var obs = new MutationObserver(function () { scanAll(); });
  obs.observe(box, { childList: true, subtree: true });
})();
