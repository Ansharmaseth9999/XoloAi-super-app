const SUPABASE_URL = ["https://", "douvuamfftchicjdvgjz", ".supabase.co"].join("");
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OIo-Fi1Dnia18LK3zap_Zg_vXurqUk";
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

const TOPICS = {
  research: {
    title: "🔍 Research & Study",
    sub: "AI Research Platform · Market, Competitor, Academic & Fact Engine",
    tools: [
      ["Deep Market Research", "Conduct a structured market research report with TAM, trends, and buyer pain points for: "],
      ["Competitor Teardown", "Analyze top 5 competitors, their pricing, weaknesses, and how to beat them in: "],
      ["Academic & Exam Tutor", "Explain this topic from basics to advanced with examples and 5 practice questions: "],
      ["Executive PDF/Notes Brief", "Summarize these notes into key decisions, risks, and action items:\n"],
      ["Trend & Opportunity Finder", "Identify emerging profitable niches and software opportunities in: "]
    ]
  },
  studio: {
    title: "🎨 Media & Reel Studio",
    sub: "Image Generator Prompts · Video & Reel Scripts · Voiceover & Ads",
    tools: [
      ["AI Image Prompt Generator", "Generate 5 ultra-detailed photorealistic image prompts for: "],
      ["Viral Reel & Shorts Script", "Write a 30-second high-retention Instagram Reel script with hook, body, and CTA for: "],
      ["YouTube & Promo Video Script", "Write a scene-by-scene video script with visual cues and voiceover for: "],
      ["Reel Demo & Product Showcase", "Create a 45-second live product demo script showing problem -> solution for: "],
      ["High-CTR Ad Copy & Hooks", "Write 5 ad headlines, primary text, and scroll-stopping hooks for: "]
    ]
  },
  builder: {
    title: "💻 Website & App Builder",
    sub: "Live Website Builder · Web App Generator · Full-Stack Code & APIs",
    tools: [
      ["Live Website Builder (HTML/CSS/JS)", "Build a complete, modern single-file responsive website with clean UI for: "],
      ["Live Web-App Builder", "Build a complete interactive single-file web application with working JS logic for: "],
      ["SaaS Landing Page + Pricing", "Create a high-converting dark-mode SaaS landing page with pricing cards for: "],
      ["REST API & Database Architect", "Design database tables and serverless API endpoints for: "],
      ["Instant Code Debugger", "Find the exact bug in this code and provide the fixed version:\n"]
    ]
  },
  realestate: {
    title: "🏢 Real Estate & Business",
    sub: "Real Estate Research · Floor Planner · Retail Shop & Client Ops",
    tools: [
      ["Real Estate Deal & ROI Research", "Analyze rental yield, appreciation potential, risks, and checklist for property in: "],
      ["3D Floor & Building Planner", "Design a practical room-by-room floor layout with dimensions and flow for plot size: "],
      ["Property Listing & Sales Pitch", "Write a high-converting property brochure description and WhatsApp pitch for: "],
      ["Shop Udhaar & Client Reminder", "Write a polite Hinglish payment reminder message with UPI details for: "],
      ["Daily Business & Hisaab Summary", "Calculate revenue, expenses, net profit, and restock priorities from:\n"]
    ]
  },
  saas: {
    title: "🚀 Cloud, DLP & AI Compute",
    sub: "XoloAI Cloud & Servers · Supercomputer AI Compute · DLP Security · White-Label SaaS",
    tools: [
      ["XoloAI Cloud & Server Architect", "Design a complete cloud server infrastructure, load balancer, auto-scaling, and database setup for: "],
      ["AI Supercompute & GPU Cluster Plan", "Design an AI training and high-speed inference compute cluster architecture for: "],
      ["Data Center & Enterprise Roadmap", "Create a phased enterprise infrastructure roadmap from cloud MVP to dedicated AI data center for: "],
      ["DLP Policy & Data Leak Scanner", "Audit this text/code/workflow for sensitive data leaks (PII, API keys, secrets) and write a strict DLP policy:\n"],
      ["Online Software Business Builder", "Create a complete SaaS MVP blueprint, tech stack, pricing tiers, and 30-day launch plan for: "],
      ["White-Label SaaS API & Key", "Generate a ready-to-use REST API integration guide (Node.js, Python, cURL) for: "]
    ]
  }
};

const STORE_KEY = "xolo_chats_v1";
let sb = null;
let currentMode = MODES[0];
let chats = loadChats();
let activeChatId = null;
let attachedText = "";

function loadChats() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveChats() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(chats.slice(0, 200))); } catch (e) {}
  renderHistory();
}

function getActiveChat() { return chats.find((c) => c.id === activeChatId) || null; }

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
  if (activeChatId === id) { activeChatId = null; clearChat(true); }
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
    currentMode = MODES.find((m) => m.id === modelSelect.value) || MODES[0];
    addMsg("a", "Engine switched: " + currentMode.name);
  });
}

function openTopic(key, btn) {
  const t = TOPICS[key];
  if (!t) return;
  openSec("topic", btn);
  document.getElementById("topicTitle").textContent = t.title;
  document.getElementById("topicSub").textContent = t.sub;
  const grid = document.getElementById("topicGrid");
  grid.innerHTML = "";
  t.tools.forEach((pair) => {
    const card = document.createElement("div");
    card.className = "fcard";
    const h = document.createElement("div");
    h.className = "imp";
    h.textContent = pair[0];
    const p = document.createElement("div");
    p.style.cssText = "font-size:11.5px;color:var(--muted);margin-top:4px";
    p.textContent = "Click to launch in AI workspace →";
    card.appendChild(h);
    card.appendChild(p);
    card.onclick = () => usePrompt(pair[1]);
    grid.appendChild(card);
  });
}

function openSec(id, btn) {
  document.querySelectorAll(".sec").forEach((s) => s.classList.remove("on"));
