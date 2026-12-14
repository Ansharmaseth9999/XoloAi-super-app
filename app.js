const XOLO_INFRA = {
  mode: "cloud-serverless",
  computeEndpoint: API_BASE + "/api/chat",
  publishEndpoint: API_BASE + "/api/site",
  dlpPolicyLevel: "strict-enterprise",
  enterpriseReady: false
};

const SUPABASE_URL = ["https://", "douvuamfftchicjdvgjz", ".supabase.co"].join("");
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OI0-Fi1Dniai8LK3zap_Zg_vXurqUkJ";
const API_BASE = location.protocol.startsWith("http") ? "" : ["https://", "xoloai-super-app-v2", ".vercel.app"].join("");

const MODES = [
  { id: "vajra", name: "Vajra-X1 · General", sys: "You are XoloAI (Vajra-X1). Give clear, accurate, direct answers." },
  { id: "brahmastra", name: "Brahmastra-999 · Coding", sys: "You are XoloAI (Brahmastra-999). Write clean, working code." },
  { id: "chanakya", name: "Chanakya-Biz · Strategy", sys: "You are XoloAI (Chanakya-Biz). Focus on practical business execution and sales." },
  { id: "kuber", name: "Kuber-Quant · Finance", sys: "You are XoloAI (Kuber-Quant). Break down numbers and unit economics clearly." },
  { id: "agni", name: "Agni-Turbo · Fast Brief", sys: "You are XoloAI (Agni-Turbo). Answer in 5 crisp bullet points maximum." },
  { id: "garuda", name: "Garuda-Cinema · Video", sys: "You are XoloAI (Garuda-Cinema). Write hooks, scene scripts, and visual prompts." },
  { id: "saraswati", name: "Saraswati · Study", sys: "You are XoloAI (Saraswati). Explain concepts simply with examples." },
  { id: "hanuman", name: "Hanuman · Shop & Ops", sys: "You are XoloAI (Hanuman). Help with retail shop replies and operations." },
  { id: "trishul", name: "Trishul · Analysis", sys: "You are XoloAI (Trishul). Compare options with pros, cons, and risks." },
  { id: "nandi", name: "Nandi · Docs & Mail", sys: "You are XoloAI (Nandi). Draft ready-to-send emails and proposals." },
  { id: "kalki", name: "Kalki-Omega · Architect", sys: "You are XoloAI (Kalki-Omega). Design clean system architectures." },
  { id: "sudarshan", name: "Sudarshan · Security", sys: "You are XoloAI (Sudarshan). Review code and workflows for security." },
  { id: "rudra", name: "Rudra · Debug & Fix", sys: "You are XoloAI (Rudra). Find root causes of errors and give exact fixes." },
  { id: "kavach", name: "Kavach · Hinglish", sys: "You are XoloAI (Kavach). Reply in natural, easy-to-read Hinglish." },
  { id: "astra", name: "Astra · Global English", sys: "You are XoloAI (Astra). Write polished international business English." },
  { id: "phantom", name: "Phantom · Minimalist", sys: "You are XoloAI (Phantom). Give the shortest possible correct answer." }
];

let sb = null;
let currentMode = MODES.at(0);
let history = new Array();
let attachedText = "";

const modelSelect = document.getElementById("modelSelect");
const modesGrid = document.getElementById("modesGrid");

MODES.forEach((m) => {
  const opt = document.createElement("option");
  opt.value = m.id;
  opt.textContent = m.name;
  modelSelect.appendChild(opt);

  const card = document.createElement("div");
  card.className = "fcard";
  const t = document.createElement("div");
  t.className = "imp";
  t.textContent = m.name;
  const sub = document.createElement("div");
  sub.style.cssText = "font-size:11px;color:var(--muted);margin-top:4px";
  sub.textContent = m.sys;
  card.appendChild(t);
  card.appendChild(sub);
  card.onclick = () => { selectMode(m.id); openSec("chat", document.querySelector(".nav")); };
  modesGrid.appendChild(card);
});

modelSelect.addEventListener("change", () => selectMode(modelSelect.value));

function selectMode(id) {
  currentMode = MODES.find((m) => m.id === id) || MODES.at(0);
  modelSelect.value = currentMode.id;
  addMsg("a", "Switched to " + currentMode.name);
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

function addMsg(role, text) {
  const hero = document.getElementById("heroBox");
  if (hero) hero.remove();
  const box = document.getElementById("chatBox");
  const d = document.createElement("div");
  d.className = "msg " + role;
  d.textContent = text;
  box.appendChild(d);
  box.scrollTop = box.scrollHeight;
}

function clearChat() {
  history = new Array();
  attachedText = "";
  document.getElementById("chatBox").innerHTML = "";
  addMsg("a", "New session (" + currentMode.name + ").");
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
  const lastAi = [...history].reverse().find((m) => m.role === "assistant");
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
  addMsg("u", raw);
  history.push({ role: "user", content: fullText });
  if (!sb) return addMsg("a", "Page refresh karein.");
  const { data: { session } } = await sb.auth.getSession();
  if (!session || !session.access_token) return addMsg("a", "Pehle upar email daal kar login link se sign in karein.");
  sendBtn.disabled = true;
  try {
    const res = await fetch(API_BASE + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + session.access_token },
      body: JSON.stringify({ messages: [{ role: "system", content: currentMode.sys }, ...history.slice(-12)] })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Server error");
    if (data.plan) document.getElementById("sidePlan").textContent = "● Plan: " + data.plan.toUpperCase();
    history.push({ role: "assistant", content: data.reply });
    addMsg("a", data.reply);
  } catch (err) {
    addMsg("a", "Error: " + err.message);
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

const s = document.createElement("script");
s.src = ["https://cdn.jsdelivr", ".net/npm/@supabase", "/supabase-js@2"].join("");
s.onload = () => {
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  sb.auth.onAuthStateChange(() => refreshAuthUi());
  refreshAuthUi();
};
document.head.appendChild(s);
