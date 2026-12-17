const SUPABASE_URL = "https://supabase.co";
const SUPABASE_KEY = "sb_publishable_OIo-Fi1Dnia18LK3zap_Zg_vXurqUk";
const API_BASE = location.protocol.startsWith("http") ? "" : "https://vercel.app";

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

document.documentElement.classList.add("dark-mode");
function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle("dark-mode");
  const btn = document.getElementById("darkModeBtn");
  if (btn) btn.textContent = isDark ? "Dark Mode: ON" : "Dark Mode: OFF";
}

function openSec(id, btn) {
  document.querySelectorAll(".sec").forEach((s) => s.classList.remove("on"));
  const t = document.getElementById("sec-" + id); if (t) t.classList.add("on");
  if (btn) { document.querySelectorAll(".nav").forEach((n) => n.classList.remove("on")); btn.classList.add("on"); }
}
function openTopic(k, btn) { openSec("chat", btn); usePrompt("Act as XoloAI " + k.toUpperCase() + " specialist and help me with: "); }
function usePrompt(p) { openSec("chat", document.querySelector(".nav")); const i = document.getElementById("msgInp"); i.value = p; i.focus(); }
function clearChat() { activeId = null; document.getElementById("chatBox").innerHTML = ""; appendBubble("a", "New session ready."); }

function openEcosystem(btn) {
  openSec("eco", btn);
  const host = document.getElementById("xoloEcosystem");
  const toggleBtn = document.getElementById("ecoToggleBtn");
  if (host) host.hidden = true;
  if (toggleBtn) toggleBtn.textContent = "Show Ecosystem";
}
function toggleEcosystemDetails() {
  const host = document.getElementById("xoloEcosystem");
  const toggleBtn = document.getElementById("ecoToggleBtn");
  if (!host) return;
  if (host.hidden) {
    if (!host.dataset.ready && typeof window.renderXoloEcosystem === "function") {
      window.renderXoloEcosystem("xoloEcosystem");
      host.dataset.ready = "1";
    }
    host.hidden = false;
    if (toggleBtn) toggleBtn.textContent = "Hide Ecosystem";
  } else {
    host.hidden = true;
    if (toggleBtn) toggleBtn.textContent = "Show Ecosystem";
  }
}

function extractCodeBlock(text) {
  const s = String(text || "");
  const fence = "\x60\x60\x60";
  const start = s.indexOf(fence);
  if (start === -1) return "";
  const firstLineEnd = s.indexOf("\n", start + 3);
  const codeStart = firstLineEnd !== -1 ? firstLineEnd + 1 : start + 3;
  const end = s.indexOf(fence, codeStart);
  return (end !== -1 ? s.slice(codeStart, end) : s.slice(codeStart)).trim();
}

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
    const codeText = extractCodeBlock(text);
    if (codeText) {
      const bar = document.createElement("div");
      bar.style.cssText = "margin-top:8px;display:flex;gap:6px";
      const cp = document.createElement("button");
      cp.type = "button";
      cp.className = "icon-btn";
      cp.title = "Copy code";
      cp.setAttribute("aria-label", "Copy code");
      cp.style.cssText = "width:30px;height:30px;padding:0;display:inline-flex;align-items:center;justify-content:center";
      const copySvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
      const checkSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
      cp.innerHTML = copySvg;
      cp.onclick = function () {
        navigator.clipboard.writeText(codeText);
        cp.innerHTML = checkSvg;
        setTimeout(function () { cp.innerHTML = copySvg; }, 1400);
      };
      bar.appendChild(cp);
      d.appendChild(bar);
    }
  }

  box.appendChild(d);
  box.scrollTop = box.scrollHeight;
}
function pickFile(inp) { const f = inp.files && inp.files.item(0); if (!f) return; const r = new FileReader(); r.onload = () => { attached = String(r.result || "").slice(0, 5000); appendBubble("a", "Attached: " + f.name); }; r.readAsText(f); }
function startSiriMic() { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return appendBubble("a", "Use Chrome for Mic."); const r = new SR(); r.lang = "en-IN"; r.onresult = (e) => { document.getElementById("msgInp").value = e.results.item(0).item(0).transcript; sendMsg(); }; r.start(); }
function speakLastReply() { if (!("speechSynthesis" in window)) return; const c = chats.find((x) => x.id === activeId); const last = c && [...c.messages].reverse().find((m) => m.role === "assistant"); if (last) speechSynthesis.speak(new SpeechSynthesisUtterance(last.content)); }

async function generateImageNow() {
  const inp = document.getElementById("msgInp");
  const topic = (inp && inp.value.trim()) || prompt("Kis cheez ki image banani hai?");
  if (!topic) return;
  if (inp) inp.value = "";
  appendBubble("u", "Generate Image: " + topic);

  let finalPrompt = topic;
  try {
    const res = await fetch(API_BASE + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: "Return ONLY a single concise English image generation prompt (max 30 words). No quotes, no intro, no markdown." },
          { role: "user", content: topic }
        ]
      })
    });
    const d = await res.json();
    if (res.ok && d.reply) {
      finalPrompt = String(d.reply).replace(/["`\n]/g, " ").trim().slice(0, 260);
    }
  } catch (e) {}

  const seed = Math.floor(Math.random() * 999999);
  const imgHost = ["image", "pollinations", "ai"].join(".");
  const primaryUrl = "https://" + imgHost + "/prompt/" + encodeURIComponent(finalPrompt) + "?width=1024&height=1024&nologo=true&seed=" + seed;
  const fallbackUrl = "https://" + imgHost + "/prompt/" + encodeURIComponent(topic) + "?width=768&height=768&model=flux&nologo=true&seed=" + seed;

  const box = document.getElementById("chatBox");
  const card = document.createElement("div");
  card.className = "msg a";

  const status = document.createElement("div");
  status.style.cssText = "font-size:12px;color:var(--muted);margin-bottom:6px";
  status.textContent = "Generating image...";
  card.appendChild(status);

  const img = document.createElement("img");
  img.alt = topic;
  img.style.cssText = "width:100%;max-width:360px;border-radius:10px;border:1px solid var(--border);display:none";

  const link = document.createElement("a");
  link.target = "_blank";
  link.rel = "noopener";
  link.download = "xoloai-image.png";
  link.textContent = "Open / Download Image";
  link.style.cssText = "display:none;margin-top:8px;font-size:12px;color:var(--text);text-decoration:underline";

  let triedFallback = false;
  img.onload = function () {
    status.textContent = "Prompt: " + finalPrompt;
    img.style.display = "block";
    link.href = img.src;
    link.style.display = "inline-block";
    box.scrollTop = box.scrollHeight;
  };
  img.onerror = function () {
    if (!triedFallback) {
      triedFallback = true;
      status.textContent = "Retrying image render...";
      img.src = fallbackUrl;
    } else {
      status.textContent = "Image service busy right now. Retry in a few seconds or open direct link.";
      link.href = fallbackUrl;
      link.style.display = "inline-block";
    }
  };

  card.appendChild(img);
  card.appendChild(link);
  box.appendChild(card);
  box.scrollTop = box.scrollHeight;
  img.src = primaryUrl;
}
function generateVideoNow() {
  const inp = document.getElementById("msgInp");
  const topic = inp.value.trim() || prompt("Kis topic par Video / Reel banani hai?");
  if (!topic) return;
  inp.value = "Create a 30-second viral video script with hook, 4 visual shots, and Hindi/English voiceover for: " + topic;
  sendMsg();
}
function runDeepResearch() {
  const inp = document.getElementById("msgInp");
  const topic = inp.value.trim() || prompt("Kis topic par Deep Research karni hai?");
  if (!topic) return;
  inp.value = "Produce an executive research report (Summary, Facts, Competitors, Risks, 30-Day Plan) for: " + topic;
  sendMsg();
}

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

const msgBoxEl = document.getElementById("msgInp");
if (msgBoxEl) { msgBoxEl.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMsg(); } }); }

const sc = document.createElement("script");
sc.src = "https://jsdelivr.net";
sc.onload = async () => {
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const { data: { session } } = await sb.auth.getSession();
  if (session && session.user) { document.getElementById("authState").textContent = session.user.email; document.getElementById("emailInp").style.display = "none"; document.getElementById("loginBtn").style.display = "none"; document.getElementById("logoutBtn").style.display = "inline-block"; }
};
document.head.appendChild(sc);
<script src="chat-image.js"></script>
