const SUPABASE_URL = ["https://", "douvuamfftchicjdvgjz", ".supabase.co"].join("");
const SUPABASE_PUBLISHABLE_KEY = "PASTE_YOUR_SB_PUBLISHABLE_KEY_HERE";
const API_BASE = location.protocol.startsWith("http") ? "" : ["https://", "xoloai-super-app-v2", ".vercel.app"].join("");

const MODES = [
  { id: "vajra", name: "Vajra-X1 · General AI", sys: "You are XoloAI (Vajra-X1). Give clear, accurate, direct answers." },
  { id: "brahmastra", name: "Brahmastra-999 · App & Web Builder", sys: "You are XoloAI (Brahmastra-999). Write complete, single-file runnable HTML/CSS/JS or backend code." },
  { id: "chanakya", name: "Chanakya · SaaS & Business", sys: "You are XoloAI (Chanakya). Build actionable SaaS, pricing, and customer acquisition plans." },
  { id: "sudarshan", name: "Sudarshan · DLP & Security", sys: "You are XoloAI (Sudarshan). Act as a Data Loss Prevention (DLP) and SaaS security architect." },
  { id: "kuber", name: "Kuber · Real Estate & Finance", sys: "You are XoloAI (Kuber). Analyze real estate deals, floor plans, ROI, and unit economics." },
  { id: "garuda", name: "Garuda · Image, Video & Reels", sys: "You are XoloAI (Garuda). Generate high-converting image prompts, reel scripts, and shot lists." },
  { id: "saraswati", name: "Saraswati · Deep Research", sys: "You are XoloAI (Saraswati). Deliver structured research reports with key takeaways." },
  { id: "hanuman", name: "Hanuman · Shop & Ops", sys: "You are XoloAI (Hanuman). Draft retail shop replies, hisaab summaries, and SOPs." },
  { id: "kalki", name: "Kalki · Cloud & DB", sys: "You are XoloAI (Kalki). Design scalable database schemas and serverless APIs." },
  { id: "rudra", name: "Rudra · Debug & Fix", sys: "You are XoloAI (Rudra). Find root causes of bugs and provide exact code fixes." },
  { id: "nandi", name: "Nandi · Proposals & Mail", sys: "You are XoloAI (Nandi). Draft client proposals, contracts, and business emails." },
  { id: "trishul", name: "Trishul · Competitor Audit", sys: "You are XoloAI (Trishul). Compare competitors, gaps, and positioning." },
  { id: "agni", name: "Agni · 5-Bullet Brief", sys: "You are XoloAI (Agni). Answer in 5 sharp bullet points maximum." },
  { id: "kavach", name: "Kavach · Hinglish Mode", sys: "You are XoloAI (Kavach). Reply in natural, easy-to-read Hinglish." },
  { id: "astra", name: "Astra · Global English", sys: "You are XoloAI (Astra). Write polished international executive English." },
  { id: "phantom", name: "Phantom · Minimalist", sys: "You are XoloAI (Phantom). Give the shortest possible accurate answer." }
];

const STORE_KEY = "xolo_chats_v1";
let sb = null;
let currentMode = MODES.at(0);
let chats = loadChats();
let activeChatId = null;
let attachedText = "";

function loadChats() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : new Array();
    return Array.isArray(parsed) ? parsed : new Array();
  } catch (e) {
    return new Array();
  }
}

function saveChats() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(chats.slice(0, 200)));
  } catch (e) {}
  renderHistory();
}

function getActiveChat() {
  return chats.find((c) => c.id === activeChatId) || null;
}

function renderHistory() {
  const list = document.getElementById("historyList");
  if (!list) return;
  list.innerHTML = "";
  if (!chats.length) {
    const empty = document.createElement("div");
    empty.style.cssText = "font-size:11px;color:var(--muted);padding:6px 4px";
    empty.textContent = "No saved chats yet";
    list.appendChild(empty);
    return;
  }
  chats.forEach((c) => {
    const row = document.createElement("div");
    row.className = "hitem" + (c.id === activeChatId ? " on" : "");
    const title = document.createElement("span");
    title.className = "htitle";
    title.textContent = c.title || "New Chat";
    title.onclick = () => loadChat(c.id);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "hdel";
    del.textContent = "✕";
    del.onclick = (e) => { e.stopPropagation(); deleteChat(c.id); };

    row.appendChild(title);
    row.appendChild(del);
    list.appendChild(row);
  });
}

function loadChat(id) {
  const c = chats.find((x) => x.id === id);
  if (!c) return;
  activeChatId = c.id;
  openSec("chat", document.querySelector(".nav"));
  const box = document.getElementById("chatBox");
  box.innerHTML = "";
  c.messages.forEach((m) => appendBubble(m.role === "user" ? "u" : "a", m.display || m.content));
  renderHistory();
}

function deleteChat(id) {
  chats = chats.filter((c) => c.id !== id);
  if (activeChatId === id) {
    activeChatId = null;
    clearChat(true);
  }
  saveChats();
}

const modelSelect = document.getElementById("modelSelect");
if (modelSelect) {
  MODES.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = m.name;
    modelSelect.appendChild(opt);
  });
  modelSelect.addEventListener("change", () => {
    currentMode = MODES.find((m) => m.id === modelSelect.value) || MODES.at(0);
    addMsg("a", "Engine switched: " + currentMode.name);
  });
}

function openSec(id, btn) {
  document.querySelectorAll(".sec").forEach((s) => s.classList.remove("on"));
  const t = document.getElementById("sec-" + id);
  if (t) t.classList.add("on");
  if (btn) {
    document.querySelectorAll(".nav").forEach((n) => n.classList.remove("on"));
    btn.classList.add("on");
  }
}

function applyTheme(bg, panel, deep, accent, glow, text, muted, border) {
  const r = document.documentElement.style;
  r.setProperty("--bg", bg); r.setProperty("--panel", panel); r.setProperty("--deep", deep);
  r.setProperty("--accent", accent); r.setProperty("--glow", glow); r.setProperty("--text", text);
  r.setProperty("--muted", muted); r.setProperty("--border", border);
}

function extractHtmlSnippet(text) {
  const s = String(text || "");
  const start = s.indexOf("<!DOCTYPE html>");
  if (start !== -1) {
    const end = s.lastIndexOf("</html>");
    return end !== -1 ? s.slice(start, end + 7) : s.slice(start);
  }
  const fence = s.indexOf("html");
  if (fence !== -1) {
    const close = s.indexOf("", fence + 7);
    return close !== -1 ? s.slice(fence + 7, close).trim() : s.slice(fence + 7).trim();
  }
  return "";
}

function appendBubble(role, text) {
  const hero = document.getElementById("heroBox");
  if (hero) hero.remove();
  const box = document.getElementById("chatBox");
  const d = document.createElement("div");
  d.className = "msg " + role;

  const body = document.createElement("div");
  body.textContent = text;
  d.appendChild(body);

  if (role === "a") {
    const bar = document.createElement("div");
    bar.style.cssText = "margin-top:8px;display:flex;gap:6px;flex-wrap:wrap";

    const cp = document.createElement("button");
    cp.type = "button";
    cp.className = "btn-o";
    cp.style.cssText = "padding:3px 9px;font-size:10.5px";
    cp.textContent = "Copy Output";
    cp.onclick = () => {
      navigator.clipboard.writeText(text);
      cp.textContent = "Copied!";
      setTimeout(() => { cp.textContent = "Copy Output"; }, 1400);
    };
    bar.appendChild(cp);

    const htmlCode = extractHtmlSnippet(text);
    if (htmlCode) {
      const run = document.createElement("button");
      run.type = "button";
      run.className = "btn-r";
      run.style.cssText = "padding:3px 10px;font-size:10.5px";
      run.textContent = "▶️ Run Live Preview";
      run.onclick = () => openLivePreview(htmlCode);
      bar.appendChild(run);

      const pub = document.createElement("button");
      pub.type = "button";
      pub.className = "btn-w";
      pub.style.cssText = "padding:3px 10px;font-size:10.5px";
      pub.textContent = "🌐 Publish Live URL";
      pub.onclick = async () => {
        pub.textContent = "Publishing...";
        const { data: { session } } = await sb.auth.getSession();
        if (!session || !session.access_token) { pub.textContent = "Login first"; return; }
        const r = await fetch(API_BASE + "/api/site", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + session.access_token },
          body: JSON.stringify({ html: htmlCode, title: "XoloAI App" })
        });
        const resData = await r.json();
        if (r.ok && resData.url) {
          navigator.clipboard.writeText(resData.url);
          pub.textContent = "Live! Link Copied";
          appendBubble("a", "Your website/app is LIVE at: " + resData.url);
        } else {
          pub.textContent = "Error";
          appendBubble("a", "Publish error: " + (resData.error || "Failed"));
        }
      };
      bar.appendChild(pub);
    }
    d.appendChild(bar);
  }

  box.appendChild(d);
  box.scrollTop = box.scrollHeight;
}

function openLivePreview(htmlCode) {
  let modal = document.getElementById("previewModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "previewModal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:999;display:flex;flex-direction:column;padding:14px";
    modal.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:#0A0A0D;border:1px solid #E0061B;border-radius:10px 10px 0 0"><span style="color:#E0061B;font-weight:900;font-size:13px">XoloAI Live App Sandbox</span><button type="button" id="closePrev" class="btn-w">Close ✕</button></div><iframe id="prevFrame" sandbox="allow-scripts" style="flex:1;width:100%;background:#FFF;border:1px solid #24242C;border-radius:0 0 10px 10px"></iframe>';
    document.body.appendChild(modal);
    document.getElementById("closePrev").onclick = () => { modal.style.display = "none"; };
  }
  modal.style.display = "flex";
  document.getElementById("prevFrame").srcdoc = htmlCode;
}

function addMsg(role, text) { appendBubble(role, text); }

function clearChat(silent) {
  activeChatId = null;
  attachedText = "";
