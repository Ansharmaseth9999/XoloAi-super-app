const SUPABASE_URL = ["https://", "douvuamfftchicjdvgjz", ".supabase.co"].join("");
const SUPABASE_KEY = "sb_publishable_OIo-Fi1Dnia18LK3zap_Zg_vXurqUk";
const API_BASE = location.protocol.startsWith("http") ? "" : ["https://", "xoloai-super-app-v2", ".vercel.app"].join("");

const MODES = [
  { id: "vajra", name: "Vajra-X1 · General AI", sys: "You are XoloAI (Vajra-X1). Give clear, accurate, direct answers." },
  { id: "brahmastra", name: "Brahmastra-999 · App & Web Builder", sys: "You are XoloAI (Brahmastra-999). Write complete, runnable code." },
  { id: "chanakya", name: "Chanakya · SaaS & Business", sys: "You are XoloAI (Chanakya). Build actionable SaaS and sales plans." },
  { id: "sudarshan", name: "Sudarshan · DLP & Security", sys: "You are XoloAI (Sudarshan). Audit data leaks and DLP security." },
  { id: "kuber", name: "Kuber · Real Estate & Finance", sys: "You are XoloAI (Kuber). Analyze real estate ROI and unit economics." },
  { id: "garuda", name: "Garuda · Media & Reels", sys: "You are XoloAI (Garuda). Write viral reel scripts and image prompts." },
  { id: "saraswati", name: "Saraswati · Deep Research", sys: "You are XoloAI (Saraswati). Deliver structured research briefs." },
  { id: "kavach", name: "Kavach · Hinglish Mode", sys: "You are XoloAI (Kavach). Reply in natural, easy-to-read Hinglish." }
];

let sb = null, currentMode = MODES.at(0), chats = JSON.parse(localStorage.getItem("xolo_chats_v1") || "[]"), activeId = null, attached = "";
const sel = document.getElementById("modelSelect");
if (sel) { MODES.forEach((m) => sel.add(new Option(m.name, m.id))); sel.onchange = () => { currentMode = MODES.find((m) => m.id === sel.value) || MODES.at(0); }; }

function openSec(id, btn) {
  document.querySelectorAll(".sec").forEach((s) => s.classList.remove("on"));
  const t = document.getElementById("sec-" + id); if (t) t.classList.add("on");
  if (btn) { document.querySelectorAll(".nav").forEach((n) => n.classList.remove("on")); btn.classList.add("on"); }
}
function openTopic(k, btn) { openSec("chat", btn); usePrompt("Act as XoloAI " + k.toUpperCase() + " specialist and help me with: "); }
function applyTheme(bg, p, d, a, g, t, m, b) { const r = document.documentElement.style; r.setProperty("--bg", bg); r.setProperty("--panel", p); r.setProperty("--deep", d); r.setProperty("--accent", a); r.setProperty("--glow", g); r.setProperty("--text", t); r.setProperty("--muted", m); r.setProperty("--border", b); }
function usePrompt(p) { openSec("chat", document.querySelector(".nav")); const i = document.getElementById("msgInp"); i.value = p; i.focus(); }
function clearChat() { activeId = null; document.getElementById("chatBox").innerHTML = ""; appendBubble("a", "New session ready."); }

function appendBubble(role, text) {
  const h = document.getElementById("heroBox");
  if (h) h.remove();
  const box = document.getElementById("chatBox");
  const d = document.createElement("div");
  d.className = "msg " + role;

  const body = document.createElement("div");
  body.style.whiteSpace = "pre-wrap";
  body.textContent = text;
  d.appendChild(body);

  if (role === "a") {
    const bar = document.createElement("div");
    bar.style.cssText = "margin-top:8px;display:flex;gap:6px";
    const cp = document.createElement("button");
    cp.type = "button";
    cp.className = "btn-o";
    cp.style.cssText = "padding:3px 10px;font-size:11px";
    cp.textContent = "📋 Copy Code / Output";
    cp.onclick = function () {
      navigator.clipboard.writeText(text);
      cp.textContent = "✓ Copied!";
      setTimeout(function () { cp.textContent = "📋 Copy Code / Output"; }, 1500);
    };
    bar.appendChild(cp);
    d.appendChild(bar);
  }

  box.appendChild(d);
  box.scrollTop = box.scrollHeight;
}

function pickFile(inp) { const f = inp.files && inp.files.item(0); if (!f) return; const r = new FileReader(); r.onload = () => { attached = String(r.result || "").slice(0, 5000); appendBubble("a", "Attached: " + f.name); }; r.readAsText(f); }
function startSiriMic() { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return appendBubble("a", "Use Chrome for Mic."); const r = new SR(); r.lang = "en-IN"; r.onresult = (e) => { document.getElementById("msgInp").value = e.results.item(0).item(0).transcript; sendMsg(); }; r.start(); }
function speakLastReply() { if (!("speechSynthesis" in window)) return; const c = chats.find((x) => x.id === activeId); const last = c && [...c.messages].reverse().find((m) => m.role === "assistant"); if (last) speechSynthesis.speak(new SpeechSynthesisUtterance(last.content)); }

async function sendMagicLink() {
  if (!sb) return appendBubble("a", "Wait 2 sec...");
  const email = document.getElementById("emailInp").value.trim(); if (!email) return;
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin } });
  appendBubble("a", error ? error.message : "Login link sent to your email!");
}
async function logoutUser() { if (sb) await sb.auth.signOut(); location.reload(); }

async function sendMsg() {
  const inp = document.getElementById("msgInp"), btn = document.getElementById("sendBtn"), raw = inp.value.trim(); if (!raw) return;
  inp.value = ""; const full = attached ? raw + "\n\nFile:\n" + attached : raw; attached = "";
  let c = chats.find((x) => x.id === activeId); if (!c) { c = { id: "c_" + Date.now(), title: raw.slice(0, 30), messages: [] }; chats.unshift(c); activeId = c.id; }
  appendBubble("u", raw); c.messages.push({ role: "user", content: full }); btn.disabled = true;
  try {
    const res = await fetch(API_BASE + "/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: [{ role: "system", content: currentMode.sys }, ...c.messages.slice(-10)] }) });
    const data = await res.json(); if (!res.ok) throw new Error(data.error || "Error");
    c.messages.push({ role: "assistant", content: data.reply }); localStorage.setItem("xolo_chats_v1", JSON.stringify(chats.slice(0, 100)));
    appendBubble("a", data.reply);
  } catch (e) { appendBubble("a", "Error: " + e.message); } finally { btn.disabled = false; }
}

const sc = document.createElement("script");
sc.src = ["https://cdn.jsdelivr", ".net/npm/@supabase", "/supabase-js@2"].join("");
sc.onload = async () => {
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const { data: { session } } = await sb.auth.getSession();
  if (session && session.user) { document.getElementById("authState").textContent = session.user.email; document.getElementById("emailInp").style.display = "none"; document.getElementById("loginBtn").style.display = "none"; document.getElementById("logoutBtn").style.display = "inline-block"; }
};
document.head.appendChild(sc);
async function generateImageNow() {
  const inp = document.getElementById("msgInp");
  const topic = inp.value.trim() || prompt("Kis cheez ki AI Image banani hai?");
  if (!topic) return;
  inp.value = "";
  appendBubble("u", "🎨 Generate Image: " + topic);
  appendBubble("a", "Generating 8K image...");

  let finalPrompt = topic;
  try {
    const res = await fetch(API_BASE + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Write ONLY one vivid 25-word English photorealistic image generation prompt for: " + topic }] })
    });
    const d = await res.json();
    if (res.ok && d.reply) finalPrompt = d.reply.replace(/["\n]/g, " ").trim();
  } catch (e) {}

  const seed = Math.floor(Math.random() * 999999);
  const imgUrl = "https://pollinations.ai" + encodeURIComponent(finalPrompt) + "?width=1024&height=1024&nologo=true&seed=" + seed;
  const box = document.getElementById("chatBox");
  const card = document.createElement("div");
  card.className = "msg a";
  card.innerHTML = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">Prompt: ' + finalPrompt + '</div>' +
    '<img src="' + imgUrl + '" style="width:100%;max-width:360px;border-radius:10px;border:1px solid var(--border);display:block">' +
    '<a href="' + imgUrl + '" target="_blank" download="xoloai-image.png" class="btn-r" style="display:inline-block;margin-top:8px;text-decoration:none;font-size:11px">⬇️ Open / Download Full HD</a>';
  box.appendChild(card);
  box.scrollTop = box.scrollHeight;
}

function generateVideoNow() {
  const inp = document.getElementById("msgInp");
  const topic = inp.value.trim() || prompt("Kis topic par Video / Reel banani hai?");
  if (!topic) return;
  inp.value = "Create a complete 30-second viral video & reel production package for: " + topic + "\nInclude: 1) Scroll-stopping 3-sec Hook, 2) 4 Scene-by-Scene Visual Shots with camera angles, 3) Exact Hindi/English Voiceover script, 4) Background music mood & captions.";
  sendMsg();
}
function runDeepResearch() {
  const inp = document.getElementById("msgInp");
  const topic = inp.value.trim() || prompt("Kis topic par XoloAI Deep Research karni hai?");
  if (!topic) return;
  inp.value = "Act as XoloAI Deep Research Platform. Produce an executive research report on: " + topic + "\nStructure strictly into: 1) Executive Summary, 2) Market & Technical Facts, 3) Competitor & Architecture Comparison, 4) Risks & Blind Spots, 5) 30-Day Actionable Roadmap.";
  sendMsg();
}
function openEcosystem(btn) {
  openSec("eco", btn);
  if (typeof window.renderXoloEcosystem === "function") {
    window.renderXoloEcosystem("xoloEcosystem");
  }
}
