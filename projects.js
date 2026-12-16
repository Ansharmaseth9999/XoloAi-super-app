(function () {
  var STORE_KEY = "xolo_projects_v1";

  function loadProjects() {
    try {
      var list = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function saveProjects(list) {
    localStorage.setItem(STORE_KEY, JSON.stringify(list));
  }

  var state = { projects: loadProjects(), activeId: null };
  if (state.projects.length) state.activeId = state.projects.at(0).id;

  function getActive() {
    return state.projects.find(function (p) { return p.id === state.activeId; }) || null;
  }

  function el(tag, css, text) {
    var node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var oldOverlay = document.getElementById("xoloProjectsModal");
  if (oldOverlay) oldOverlay.remove();

  var overlay = document.createElement("div");
  overlay.id = "xoloProjectsModal";
  overlay.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.72);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px";
  document.body.appendChild(overlay);

  function closeModal() {
    overlay.style.display = "none";
  }

  function openModal() {
    overlay.style.display = "flex";
    renderModal();
  }

  function applyToChat(extraTask) {
    var p = getActive();
    if (!p) return;
    var parts = ["Project: " + p.name];
    if (p.instructions) parts.push("Instructions:\n" + p.instructions);
    if (p.files.length) {
      parts.push("Knowledge Files:\n" + p.files.map(function (f) {
        return "File (" + f.name + "):\n" + f.content.slice(0, 2500);
      }).join("\n\n"));
    }
    if (extraTask) parts.push("Task:\n" + extraTask);
    var inp = document.getElementById("msgInp");
    if (inp) {
      inp.value = parts.join("\n\n");
      inp.focus();
    }
    if (typeof openSec === "function") openSec("chat");
    closeModal();
  }

  function renderModal() {
    overlay.innerHTML = "";
    var shell = el("div", "width:100%;max-width:740px;max-height:86vh;overflow-y:auto;background:#171717;color:#ECECEC;border:1px solid #333333;border-radius:18px;padding:18px");

    var top = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px");
    top.appendChild(el("div", "font-size:16px;font-weight:700", "XoloAI Projects"));
    var closeBtn = el("button", "background:#262626;color:#FFFFFF;border:1px solid #404040;border-radius:8px;padding:5px 11px;cursor:pointer", "Close");
    closeBtn.type = "button";
    closeBtn.onclick = closeModal;
    top.appendChild(closeBtn);
    shell.appendChild(top);

    var createRow = el("div", "display:flex;gap:8px;margin-bottom:14px");
    var nameInp = el("input", "flex:1;padding:9px 11px;border-radius:8px;border:1px solid #3A3A3A;background:#212121;color:#FFFFFF;outline:none");
    nameInp.type = "text";
    nameInp.placeholder = "New project name (e.g. Client Website, SaaS App)";
    var createBtn = el("button", "padding:9px 14px;border-radius:8px;border:none;background:#FFFFFF;color:#111111;font-weight:700;cursor:pointer", "Create");
    createBtn.type = "button";
    createBtn.onclick = function () {
      var nm = nameInp.value.trim();
      if (!nm) return;
      var item = { id: "prj_" + Date.now(), name: nm, instructions: "", files: [], notes: [] };
      state.projects.unshift(item);
      state.activeId = item.id;
      saveProjects(state.projects);
      renderModal();
    };
    createRow.appendChild(nameInp);
    createRow.appendChild(createBtn);
    shell.appendChild(createRow);

    if (!state.projects.length) {
      shell.appendChild(el("div", "font-size:13px;color:#A1A1AA;padding:14px 0", "Abhi koi project nahi hai. Upar naam likh kar pehla project banao."));
      overlay.appendChild(shell);
      return;
    }

    var tabs = el("div", "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px");
    state.projects.forEach(function (p) {
      var on = p.id === state.activeId;
      var t = el("button", "padding:6px 11px;border-radius:8px;cursor:pointer;font-size:12.5px;" + (on ? "background:#FFFFFF;color:#111111;border:1px solid #FFFFFF;font-weight:700" : "background:#262626;color:#E4E4E7;border:1px solid #3F3F46"), p.name);
      t.type = "button";
      t.onclick = function () { state.activeId = p.id; renderModal(); };
      tabs.appendChild(t);
    });
    shell.appendChild(tabs);

    var active = getActive() || state.projects.at(0);
    state.activeId = active.id;

    shell.appendChild(el("div", "font-size:12px;color:#A1A1AA;margin-bottom:4px", "Custom Instructions"));
    var instBox = el("textarea", "width:100%;min-height:74px;padding:9px 11px;border-radius:8px;border:1px solid #3A3A3A;background:#212121;color:#FFFFFF;resize:vertical;font-family:inherit;font-size:13px");
    instBox.value = active.instructions || "";
    instBox.placeholder = "Tone, tech stack, ya client rules likho...";
    instBox.onchange = function () { active.instructions = instBox.value; saveProjects(state.projects); };
    shell.appendChild(instBox);

    var fileHead = el("div", "display:flex;justify-content:space-between;align-items:center;margin:12px 0 6px");
    fileHead.appendChild(el("div", "font-size:12px;color:#A1A1AA", "Knowledge Files (" + active.files.length + ")"));
    var fileInp = document.createElement("input");
    fileInp.type = "file";
    fileInp.accept = ".txt,.md,.json,.csv,.js,.html,.css";
    fileInp.onchange = function () {
      var f = fileInp.files && fileInp.files.item(0);
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        active.files.push({ name: f.name, content: String(reader.result || "").slice(0, 15000) });
        saveProjects(state.projects);
        renderModal();
      };
      reader.readAsText(f);
    };
    fileHead.appendChild(fileInp);
    shell.appendChild(fileHead);

    active.files.forEach(function (f, idx) {
      var fRow = el("div", "display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border:1px solid #303030;border-radius:8px;margin-bottom:5px;font-size:12.5px");
      fRow.appendChild(el("span", "", f.name));
      var rm = el("button", "background:#262626;color:#F87171;border:1px solid #3F3F46;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:11.5px", "Remove");
      rm.type = "button";
      rm.onclick = function () { active.files.splice(idx, 1); saveProjects(state.projects); renderModal(); };
      fRow.appendChild(rm);
      shell.appendChild(fRow);
    });

    shell.appendChild(el("div", "font-size:12px;color:#A1A1AA;margin:12px 0 4px", "Saved Notes (" + active.notes.length + ")"));
    var noteRow = el("div", "display:flex;gap:8px;margin-bottom:8px");
    var noteInp = el("input", "flex:1;padding:8px 10px;border-radius:8px;border:1px solid #3A3A3A;background:#212121;color:#FFFFFF;outline:none");
    noteInp.type = "text";
    noteInp.placeholder = "Project prompt ya client requirement save karo";
    var addNote = el("button", "padding:8px 12px;border-radius:8px;border:1px solid #404040;background:#262626;color:#FFFFFF;cursor:pointer;font-size:12.5px", "Save");
    addNote.type = "button";
    addNote.onclick = function () {
      var v = noteInp.value.trim();
      if (!v) return;
      active.notes.unshift(v);
      saveProjects(state.projects);
      renderModal();
    };
    noteRow.appendChild(noteInp);
    noteRow.appendChild(addNote);
    shell.appendChild(noteRow);

    active.notes.forEach(function (nt, idx) {
      var nRow = el("div", "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;border:1px solid #303030;border-radius:8px;margin-bottom:5px;font-size:12.5px");
      nRow.appendChild(el("span", "flex:1;word-break:break-word", nt));
      var useBtn = el("button", "background:#FFFFFF;color:#111111;border:none;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:11.5px;font-weight:600", "Use");
      useBtn.type = "button";
      useBtn.onclick = function () { applyToChat(nt); };
      var delBtn = el("button", "background:#262626;color:#A1A1AA;border:1px solid #3F3F46;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:11.5px", "Delete");
      delBtn.type = "button";
      delBtn.onclick = function () { active.notes.splice(idx, 1); saveProjects(state.projects); renderModal(); };
      nRow.appendChild(useBtn);
      nRow.appendChild(delBtn);
      shell.appendChild(nRow);
    });

    var foot = el("div", "display:flex;justify-content:space-between;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid #2E2E2E");
    var left = el("div", "display:flex;gap:8px");
    var useProj = el("button", "padding:8px 13px;border-radius:8px;border:none;background:#FFFFFF;color:#111111;font-weight:700;cursor:pointer;font-size:12.5px", "Use in Chat");
    useProj.type = "button";
    useProj.onclick = function () { active.instructions = instBox.value; saveProjects(state.projects); applyToChat(""); };
    var expBtn = el("button", "padding:8px 12px;border-radius:8px;border:1px solid #404040;background:#262626;color:#FFFFFF;cursor:pointer;font-size:12.5px", "Export JSON");
    expBtn.type = "button";
    expBtn.onclick = function () {
      var blob = new Blob([JSON.stringify(active, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = active.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
      a.click();
      URL.revokeObjectURL(url);
    };
    left.appendChild(useProj);
    left.appendChild(expBtn);

    var delProj = el("button", "padding:8px 12px;border-radius:8px;border:1px solid #7F1D1D;background:#2A1215;color:#FCA5A5;cursor:pointer;font-size:12.5px", "Delete Project");
    delProj.type = "button";
    delProj.onclick = function () {
