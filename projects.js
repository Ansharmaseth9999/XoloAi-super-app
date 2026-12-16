(function () {
  var KEY = "xolo_projects_v1";
  var list = JSON.parse(localStorage.getItem(KEY) || "[]");
  var modal = document.createElement("div");
  modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.75);display:none;align-items:center;justify-content:center;padding:16px";
  document.body.appendChild(modal);

  function render() {
    modal.innerHTML = "";
    var box = document.createElement("div");
    box.style.cssText = "width:100%;max-width:460px;background:#171717;color:#fff;border:1px solid #333;border-radius:14px;padding:16px";
    var top = document.createElement("div");
    top.style.cssText = "display:flex;justify-content:space-between;margin-bottom:10px";
    top.innerHTML = "<strong>XoloAI Projects</strong>";
    var cls = document.createElement("button");
    cls.textContent = "Close";
    cls.onclick = function () { modal.style.display = "none"; };
    top.appendChild(cls);
    box.appendChild(top);

    var inp = document.createElement("input");
    inp.placeholder = "Project name + rules";
    inp.style.cssText = "width:100%;padding:8px;margin-bottom:8px;background:#212121;color:#fff;border:1px solid #444;border-radius:8px";
    var add = document.createElement("button");
    add.textContent = "Save Project";
    add.onclick = function () {
      if (!inp.value.trim()) return;
      list.unshift(inp.value.trim());
      localStorage.setItem(KEY, JSON.stringify(list));
      render();
    };
    box.appendChild(inp);
    box.appendChild(add);

    list.forEach(function (item, i) {
      var row = document.createElement("div");
      row.style.cssText = "display:flex;justify-content:space-between;gap:6px;margin-top:8px;font-size:13px";
      var use = document.createElement("button");
      use.textContent = item;
      use.onclick = function () {
        var m = document.getElementById("msgInp");
        if (m) { m.value = "Project: " + item + "\n"; m.focus(); }
        modal.style.display = "none";
      };
      var del = document.createElement("button");
      del.textContent = "X";
      del.onclick = function () { list.splice(i, 1); localStorage.setItem(KEY, JSON.stringify(list)); render(); };
      row.appendChild(use);
      row.appendChild(del);
      box.appendChild(row);
    });
    modal.appendChild(box);
  }

  var timer = setInterval(function () {
    var rail = document.getElementById("xoloRail");
    if (!rail || document.getElementById("xoloProjBtn")) return;
    clearInterval(timer);
    var b = document.createElement("button");
    b.type = "button";
    b.id = "xoloProjBtn";
    b.className = "xrail-item";
    b.title = "Projects";
    b.innerHTML = '<span class="xrail-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></span><span class="xrail-label">Projects</span>';
    b.onclick = function () { modal.style.display = "flex"; render(); };
    rail.appendChild(b);
  }, 200);
})();
