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

  var state = {
    projects: loadProjects(),
    activeId: null
  };
  if (state.projects.length) {
    state.activeId = state.projects[0].id;
  }

  function getActive() {
    return state.projects.find(function (p) { return p.id === state.activeId; }) || null;
  }

  function el(tag, css, text) {
    var node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function addRailButton() {
    var rail = document.getElementById("xoloRail");
    if (!rail || document.getElementById("xoloProjectsRailBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "xoloProjectsRailBtn";
    btn.className = "xrail-item";
    btn.title = "Projects";
    btn.innerHTML =
      '<span class="xrail-ico">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>' +
        '</svg>' +
      '</span>' +
      '<span class="xrail-label">Projects</span>';
    btn.onclick = function () {
      openProjectsModal();
    };
    rail.appendChild(btn);
  }

  var overlay = document.createElement("div");
  overlay.id = "xoloProjectsModal";
  overlay.hidden = true;
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:1400;background:rgba(0,0,0,0.72);" +
    "backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:14px";
  document.body.appendChild(overlay);

  function closeProjectsModal() {
    overlay.hidden = true;
    overlay.style.display = "none";
  }

  function openProjectsModal() {
    overlay.hidden = false;
    overlay.style.display = "flex";
    renderModal();
  }

  function applyProjectToChat(extraTask) {
    var p = getActive();
    if (!p) return;
    var parts = ["Project: " + p.name];
    if (p.instructions) parts.push("Instructions:\n" + p.instructions);
    if (p.files.length) {
      var fileText = p.files.map(function (f) {
        return "File (" + f.name + "):\n" + f.content.slice(0, 2500);
      }).join("\n\n");
      parts.push("Knowledge Files:\n" + fileText);
    }
    if (extraTask) parts.push("Task:\n" + extraTask);
    var combined = parts.join("\n\n");
    var inp = document.getElementById("msgInp");
    if (inp) {
      inp.value = combined;
      inp.focus();
    }
    if (typeof openSec === "function") openSec("chat");
    closeProjectsModal();
  }

  function renderModal() {
    overlay.innerHTML = "";
    var shell = el(
      "div",
      "width:100%;max-width:780px;max-height:88vh;overflow-y:auto;" +
      "background:#171717;color:#ECECEC;border:1px solid #333333;border-radius:18px;padding:18px"
    );

    var top = el("div", "display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px");
    top.appendChild(el("div", "font-size:16px;font-weight:700", "XoloAI Projects"));
    var closeBtn = el("button", "background:#262626;color:#FFFFFF;border:1px solid #404040;border-radius:8px;padding:5px 11px;cursor:pointer", "Close");
    closeBtn.type = "button";
    closeBtn.onclick = closeProjectsModal;
    top.appendChild(closeBtn);
    shell.appendChild(top);

    var createRow = el("div", "display:flex;gap:8px;margin-bottom:14px");
    var nameInp = el("input", "flex:1;padding:9px 11px;border-radius:8px;border:1px solid #3A3A3A;background:#212121;color:#FFFFFF;outline:none");
    nameInp.type = "text";
    nameInp.placeholder = "New project name (e.g. Client Website, SaaS App)";
    var createBtn = el("button", "padding:9px 14px;border-radius:8px;border:none;background:#FFFFFF;color:#111111;font-weight:700;cursor:pointer", "Create Project");
    createBtn.type = "button";
    createBtn.onclick = function () {
      var nm = nameInp.value.trim();
      if (!nm) return;
      var item = {
        id: "prj_" + Date.now(),
        name: nm,
        instructions: "",
        files: [],
        notes: []
      };
      state.projects.unshift(item);
      state.activeId = item.id;
      saveProjects(state.projects);
      renderModal();
    };
    createRow.appendChild(nameInp);
    createRow.appendChild(createBtn);
    shell.appendChild(createRow);

    if (!state.projects.length) {
      shell.appendChild(el("div", "font-size:13px;color:#A1A1AA;padding:18px 0", "Abhi koi project nahi hai. Upar naam likh kar pehla project banao."));
      overlay.appendChild(shell);
      return;
    }

    var tabs = el("div", "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px");
    state.projects.forEach(function (p) {
      var isOn = p.id === state.activeId;
      var t = el(
        "button",
        "padding:6px 11px;border-radius:8px;cursor:pointer;font-size:12.5px;" +
        (isOn ? "background:#FFFFFF;color:#111111;border:1px solid #FFFFFF;font-weight:700" : "background:#262626;color:#E4E4E7;border:1px solid #3F3F46"),
        p.name
      );
      t.type = "button";
      t.onclick = function () {
        state.activeId = p.id;
        renderModal();
      };
      tabs.appendChild(t);
    });
    shell.appendChild(tabs);

    var active = getActive() || state.projects[0];
    state.activeId = active.id;

    shell.appendChild(el("div", "font-size:12px;color:#A1A1AA;margin-bottom:4px", "Custom Instructions (tone, tech stack, client rules)"));
    var instBox = el("textarea", "width:100%;min-height:76px;padding:9px 11px;border-radius:8px;border:1px solid #3A3A3A;background:#212121;color:#FFFFFF;resize:vertical;font-family:inherit;font-size:13px");
    instBox.value = active.instructions || "";
    instBox.placeholder = "e.g. Reply in clean Hinglish. Use HTML, CSS, and vanilla JS.";
    instBox.onchange = function () {
      active.instructions = instBox.value;
      saveProjects(state.projects);
    };
    shell.appendChild(instBox);

    var fileHead = el("div", "display:flex;justify-content:space-between;align-items:center;margin:12px 0 6px");
    fileHead.appendChild(el("div", "font-size:12px;color:#A1A1AA", "Knowledge Files (" + active.files.length + ")"));
    var fileInp = document.createElement("input");
    fileInp.type = "file";
    fileInp.accept = ".txt,.md,.json,.csv,.js,.html,.css";
    fileInp.onchange = function () {
      var f = fileInp.files && fileInp.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        active.files.push({
          name: f.name,
          content: String(reader.result || "").slice(0, 15000)
        });
        saveProjects(state.projects);
        renderModal();
      };
      reader.readAsText(f);
    };
    fileHead.appendChild(fileInp);
    shell.appendChild(fileHead);

    active.files.forEach(function (f, idx) {
      var fRow = el("div", "display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border:1px solid #303030;border-radius:8px;margin-bottom:5px;font-size:12.5px");
      fRow.appendChild(el("span", "", f.name + " (" + f.content.length + " chars)"));
      var rm = el("button", "background:#262626;color:#F87171;border:1px solid #3F3F46;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:11.5px", "Remove");
      rm.type = "button";
      rm.onclick = function () {
        active.files.splice(idx, 1);
        saveProjects(state.projects);
        renderModal();
      };
      fRow.appendChild(rm);
      shell.appendChild(fRow);
    });

    shell.appendChild(el("div", "font-size:12px;color:#A1A1AA;margin:12px 0 4px", "Saved Project Notes / Prompts (" + active.notes.length + ")"));
    var noteRow = el("div", "display:flex;gap:8px;margin-bottom:8px");
    var noteInp = el("input", "flex:1;padding:8px 10px;border-radius:8px;border:1px solid #3A3A3A;background:#212121;color:#FFFFFF;outline:none");
    noteInp.type = "text";
    noteInp.placeholder = "Save a task, prompt, or client requirement inside this project";
    var addNoteBtn = el("button", "padding:8px 12px;border-radius:8px;border:1px solid #404040;background:#262626;color:#FFFFFF;cursor:pointer;font-size:12.5px", "Save Note");
    addNoteBtn.type = "button";
    addNoteBtn.onclick = function () {
      var val = noteInp.value.trim();
      if (!val) return;
      active.notes.unshift(val);
      saveProjects(state.projects);
      renderModal();
    };
    noteRow.appendChild(noteInp);
    noteRow.appendChild(addNoteBtn);
    shell.appendChild(noteRow);

    active.notes.forEach(function (nt, idx) {
      var nRow = el("div", "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;border:1px solid #303030;border-radius:8px;margin-bottom:5px;font-size:12.5px");
      var nTxt = el("span", "flex:1;word-break:break-word", nt);
      var useBtn = el("button", "background:#FFFFFF;color:#111111;border:none;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:11.5px;font-weight:600", "Use");
      useBtn.type = "button";
      useBtn.onclick = function () { applyProjectToChat(nt); };
      var delBtn = el("button", "background:#262626;color:#A1A1AA;border:1px solid #3F3F46;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:11.5px", "Delete");
      delBtn.type = "button";
      delBtn.onclick = function () {
        active.notes.splice(idx, 1);
        saveProjects(state.projects);
        renderModal();
      };
      nRow.appendChild(nTxt);
      nRow.appendChild(useBtn);
      nRow.appendChild(delBtn);
      shell.appendChild(nRow);
    });
