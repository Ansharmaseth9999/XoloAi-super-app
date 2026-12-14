const SUPABASE_URL = ["https://", "douvuamfftchicjdvgjz", ".supabase.co"].join("");
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvdXZ1YW1mZnRjaGljamR2Z2p6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNTQ0MzAsImV4cCI6MjExMjYzMDQzMH0.21u3Fcq50CITWLs5e2mXRpTVZbbQnAmkuxt0dC0disw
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
document.getElementById("chatBox").innerHTML = "";
  renderHistory();
  if (!silent) addMsg("a", "New session ready (" + currentMode.name + ").");
}

function usePrompt(prefix) {
  openSec("chat", document.querySelector(".nav"));
  const inp = document.getElementById("msgInp");
  inp.value = prefix;
  inp.focus();
}

function pickFile(inp) {
  const f = inp.files && inp.files.item(0);
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    attachedText = String(reader.result || "").slice(0, 6000);
    addMsg("a", "Attached: " + f.name + " (ab apna sawal likh kar Send dabao)");
  };
  reader.readAsText(f);
}

function startSiriMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return addMsg("a", "Is browser me Mic support nahi hai — Chrome ya Edge use karein.");
  const rec = new SR();
  rec.lang = "en-IN";
  addMsg("a", "Siri Mic ON — boliye...");
  rec.onresult = (e) => {
    document.getElementById("msgInp").value = e.results.item(0).item(0).transcript;
    sendMsg();
  };
  rec.onerror = (e) => addMsg("a", "Mic error: " + e.error);
  rec.start();
}

function speakLastReply() {
  if (!("speechSynthesis" in window)) return addMsg("a", "Speaker voice support nahi hai.");
  window.speechSynthesis.cancel();
  const c = getActiveChat();
  const msgs = c ? c.messages : new Array();
  const lastAi = [...msgs].reverse().find((m) => m.role === "assistant");
  if (!lastAi) return addMsg("a", "Pehle koi AI reply aane dein.");
  const u = new SpeechSynthesisUtterance(lastAi.content);
  u.lang = "en-IN";
  window.speechSynthesis.speak(u);
}

async function refreshAuthUi() {
  if (!sb) return;
  const { data: { session } } = await sb.auth.getSession();
  const emailInp = document.getElementById("emailInp"), loginBtn = document.getElementById("loginBtn"), logoutBtn = document.getElementById("logoutBtn"), authState = document.getElementById("authState");
  if (session && session.user) {
    authState.textContent = session.user.email;
    emailInp.style.display = "none"; loginBtn.style.display = "none"; logoutBtn.style.display = "inline-block";
  } else {
    authState.textContent = "Account:";
    emailInp.style.display = "inline-block"; loginBtn.style.display = "inline-block"; logoutBtn.style.display = "none";
  }
}

async function sendMagicLink() {
  if (!sb) return addMsg("a", "Loading auth, 2 second baad phir dabao.");
  const email = document.getElementById("emailInp").value.trim();
  if (!email) return addMsg("a", "Upar apna email address daalein.");
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin } });
  addMsg("a", error ? ("Login error: " + error.message) : "Login link email par bhej diya gaya hai. Inbox khol kar click karein.");
}

async function logoutUser() { if (sb) await sb.auth.signOut(); addMsg("a", "Logged out."); }

async function sendMsg() {
  const inp = document.getElementById("msgInp"), sendBtn = document.getElementById("sendBtn"), raw = inp.value.trim();
  if (!raw) return;
  inp.value = "";
  const fullText = attachedText ? (raw + "\n\nAttached File:\n" + attachedText) : raw;
  attachedText = "";

  let chat = getActiveChat();
  if (!chat) {
    chat = { id: "c_" + Date.now(), title: raw.slice(0, 34), messages: new Array() };
    chats.unshift(chat);
    activeChatId = chat.id;
  }

  appendBubble("u", raw);
  chat.messages.push({ role: "user", content: fullText, display: raw });
  saveChats();

  if (!sb) return appendBubble("a", "Page refresh karein.");
  const { data: { session } } = await sb.auth.getSession();
  if (!session || !session.access_token) return appendBubble("a", "Pehle upar email daal kar login link se sign in karein.");

  sendBtn.disabled = true;
  try {
    const apiMsgs = chat.messages.slice(-12).map((m) => ({ role: m.role, content: m.content }));
    const res = await fetch(API_BASE + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + session.access_token },
      body: JSON.stringify({ messages: [{ role: "system", content: currentMode.sys }, ...apiMsgs] })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Server error");
    if (data.plan) document.getElementById("sidePlan").textContent = "● Plan: " + data.plan.toUpperCase();
    chat.messages.push({ role: "assistant", content: data.reply, display: data.reply });
    saveChats();
    appendBubble("a", data.reply);
  } catch (err) {
    appendBubble("a", "Error: " + err.message);
  } finally {
    sendBtn.disabled = false;
  }
}

async function startUpgrade(planId) {
  openSec("pay");
  const statusEl = document.getElementById("payStatus");
  if (!sb) { statusEl.textContent = "Page refresh karein."; return; }
  const { data: { session } } = await sb.auth.getSession();
  if (!session || !session.access_token) { statusEl.textContent = "Upgrade se pehle email se login karein."; return; }
  statusEl.textContent = "Order ban raha hai...";
  const res = await fetch(API_BASE + "/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + session.access_token },
    body: JSON.stringify({ planId: planId || "basic" })
  });
  const data = await res.json();
  statusEl.textContent = res.ok ? ("Order ready (" + data.plan.name + "): " + data.order.id) : ("Error: " + (data.error || "Checkout failed"));
}

renderHistory();

const s = document.createElement("script");
s.src = ["https://cdn.jsdelivr", ".net/npm/@supabase", "/supabase-js@2"].join("");
s.onload = () => {
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  sb.auth.onAuthStateChange(() => refreshAuthUi());
  refreshAuthUi();
};
document.head.appendChild(s);
