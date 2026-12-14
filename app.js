const XOLO_INFRA = {
  mode: "cloud-serverless",
  computeEndpoint: API_BASE + "/api/chat",
  publishEndpoint: API_BASE + "/api/site",
  dlpPolicyLevel: "strict-enterprise",
  enterpriseReady: false
};
saas: {
    title: "🚀 Cloud, DLP & AI Compute",
    sub: "XoloAI Cloud & Servers · Supercomputer AI Compute · DLP Security · White-Label SaaS",
    tools: [
      ["XoloAI Cloud & Server Architect", "Design a complete cloud server infrastructure, load balancer, auto-scaling, and database setup for: "],
      ["AI Supercompute & GPU Cluster Plan", "Design an AI training and high-speed inference compute cluster architecture, latency budget, and cost model for: "],
      ["Data Center & Enterprise Roadmap", "Create a phased enterprise infrastructure roadmap from cloud MVP to dedicated AI data center capacity for: "],
      ["DLP Policy & Data Leak Scanner", "Audit this text/code/workflow for sensitive data leaks (PII, API keys, secrets) and write a strict DLP policy:\n"],
      ["Online Software Business Builder", "Create a complete SaaS MVP blueprint, tech stack, pricing tiers, and 30-day launch plan for: "],
      ["White-Label SaaS API & Key", "Generate a ready-to-use REST API integration guide (Node.js, Python, cURL) to connect any app to XoloAI /api/chat for: "]
    ]
  }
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
          body: JSON.stringify({ html: htmlMatch[1], title: "XoloAI App" })
        });
        const d = await r.json();
        if (r.ok && d.url) {
          navigator.clipboard.writeText(d.url);
          pub.textContent = "Live! Link Copied";
          appendBubble("a", "Your website/app is LIVE at: " + d.url);
        } else {
          pub.textContent = "Error";
          appendBubble("a", "Publish error: " + (d.error || "Failed"));
        }
      };
      bar.appendChild(pub);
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
      setTimeout(() => { cp.textContent = "Copy Output"; }, 1500);
    };
    bar.appendChild(cp);

    const htmlMatch = text.match(/html\s*([\s\(\S\)]*?)/i) || (text.includes("<!DOCTYPE html>") ? [text, text] : null);
    if (htmlMatch) {
      const run = document.createElement("button");
      run.type = "button";
      run.className = "btn-r";
      run.style.cssText = "padding:3px 10px;font-size:10.5px";
      run.textContent = "▶️ Run Live Preview";
      run.onclick = () => openLivePreview(htmlMatch[1]);
      bar.appendChild(run);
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
const PRODUCT_LAYERS = [
  {
    head: "XoloAI Platform",
    tag: "What you use",
    items: [
      ["XoloAI Chat", "Start an executive AI conversation on: "],
      ["XoloAI Image", "Generate 5 photorealistic AI image prompts for: "],
      ["XoloAI Video", "Write a scene-by-scene video script and shot list for: "],
      ["XoloAI Research", "Run Deep Research with citations, risks, and action plan on: "],
      ["XoloAI Coding", "Build complete production-ready code with setup steps for: "],
      ["XoloAI Business", "Create a 30-day revenue, pricing, and sales execution plan for: "],
      ["XoloAI Documents", "Draft a clean business document, contract, or SOP for: "],
      ["XoloAI Voice", "Write a natural voiceover script with tone and pause markers for: "],
      ["XoloAI Agents", "Design an autonomous multi-step AI agent workflow for: "]
    ]
  },
  {
    head: "XoloAI Ecosystem",
    tag: "What you build with",
    items: [
      ["XoloAI Mobile", "Design a mobile-first workflow and offline draft checklist for: "],
      ["XoloAI for Enterprise", "Create an enterprise DLP, RBAC, and compliance rollout plan for: "],
      ["XoloAI API Keys", "OPEN_API_SANDBOX"],
      ["Agent Marketplace", "Build a sellable custom AI agent package with pricing for: "],
      ["Team Workspace", "Create a shared team project tracker and approval SOP for: "],
      ["Brand Integrations", "Write a webhook and CRM/WhatsApp integration guide for: "]
    ]
  },
  {
    head: "XoloAI Technology",
    tag: "What powers it",
    items: [
      ["XoloAI Models", "Compare model latency, context window, and best use-cases for: "],
      ["Indian Language AI", "Translate and localize into natural Hindi, Hinglish, and English:\n"],
      ["Agents Platform", "Architect tool-calling, memory, and guardrails for an AI agent doing: "],
      ["Training and Inference", "Design a low-latency inference and GPU scaling architecture for: "],
      ["Security and Data Control", "Audit this workflow/code for data leaks and write a DLP policy:\n"],
      ["Developer Tools", "Generate JavaScript & Python SDK starter code for XoloAI API for: "]
    ]
  }
];

const WORKSPACES_17 = [
  ["Content Studio", "AI Blog Writer, Email Composer, SEO Optimizer", "Write an SEO-optimized blog post and email campaign for: "],
  ["Chat & Agents", "Smart Chat Assistant, Custom AI Agents, WhatsApp Bot", "Build a WhatsApp customer support & sales bot script for: "],
  ["Image & Design", "Text-to-Image, Logo Maker, Brand Kit", "Create a complete brand identity, color palette, and logo brief for: "],
  ["Video & Audio", "Text-to-Video, Auto Subtitles, Text-to-Speech", "Write a video storyboard, subtitles, and voiceover script for: "],
  ["Code & Dev", "Code Generator, Bug Finder, SQL Assistant", "Write complete runnable code (or SQL schema) for: "],
  ["Data & Analytics", "Dashboard Builder, Forecasting, Document Extractor", "Analyze these numbers/notes and build a KPI forecast:\n"],
  ["Automation", "Workflow Builder, Lead Scoring, Invoice Generator", "Generate an itemized client invoice and follow-up workflow for: "],
  ["Admin & Security", "Role-Based Access, Audit Logs, DLP Controls", "Design RBAC permissions, audit log rules, and DLP policy for: "],
  ["API Studio", "API Key Builder, Key Rotation, Webhook Manager", "OPEN_API_SANDBOX"],
  ["Developer Platform", "JavaScript SDK, Python SDK, Prompt Playground", "Write working JavaScript and Python SDK code to call XoloAI for: "],
  ["Research Lab", "Deep Research Mode, Citation Builder, Fact Checker", "Conduct a structured deep-research brief with pros, cons, and facts on: "],
  ["Creator Studio", "Content Calendar, Thumbnail Studio, Short-Form Clipper", "Create a 14-day Reels/YouTube content calendar and thumbnail ideas for: "],
  ["Editor Suite", "Timeline Assistant, Smart Color Grading, Review & Approval", "Create a video post-production edit checklist and color grade guide for: "],
  ["Enterprise", "Private Cloud Deployment, Compliance Center, SSO & SCIM Sync", "Create an enterprise private-cloud deployment and SSO checklist for: "],
  ["Mobile App", "Mobile App, Voice Capture, Offline Drafts", "Outline a mobile app MVP screen flow and API spec for: "],
  ["XoloAI Rewards", "Usage Tracker, Impact Score, Partner Tiers", "Design a customer referral and usage rewards tier system for: "],
  ["Collaboration", "Shared Projects, Live Co-Editing, Client Portals", "Draft a client portal onboarding checklist and project milestone plan for: "]
];

function openArchitecture(btn) {
  openSec("arch", btn);
  const wrap = document.getElementById("archWrap");
  if (!wrap || wrap.dataset.ready) return;
  wrap.dataset.ready = "1";

  PRODUCT_LAYERS.forEach((layer) => {
    const box = document.createElement("div");
    box.style.cssText = "background:var(--deep);border:1px solid var(--border);border-radius:12px;padding:12px;margin-top:10px";
    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
      '<span class="imp" style="font-size:13px">' + layer.head + '</span>' +
      '<span style="font-size:10.5px;color:var(--muted)">' + layer.tag + '</span></div>' +
      '<div class="grid" style="margin-top:0"></div>';
    const g = box.querySelector(".grid");
    layer.items.forEach((pair) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn-o";
      b.style.cssText = "padding:8px 10px;text-align:center;font-size:11.5px;border-radius:8px";
      b.textContent = pair.at(0);
      b.onclick = () => pair.at(1) === "OPEN_API_SANDBOX" ? openApiSandbox() : usePrompt(pair.at(1));
      g.appendChild(b);
    });
    wrap.appendChild(box);
  });

  const table = document.getElementById("wsTable");
  WORKSPACES_17.forEach((row) => {
    const tr = document.createElement("div");
    tr.className = "fcard";
    tr.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px";
    tr.innerHTML =
      '<div style="min-width:145px;font-weight:800;font-size:12.5px;color:#FFF">' + row.at(0) + '</div>' +
      '<div style="flex:1;font-size:11.5px;color:var(--muted)">' + row.at(1) + '</div>' +
      '<span class="imp" style="font-size:11px;white-space:nowrap">Launch →</span>';
    tr.onclick = () => row.at(2) === "OPEN_API_SANDBOX" ? openApiSandbox() : usePrompt(row.at(2));
    table.appendChild(tr);
  });
}

function openApiSandbox() {
  openSec("arch");
  const box = document.getElementById("apiSandboxBox");
  if (!box) return;
  box.style.display = "block";
  box.scrollIntoView({ behavior: "smooth" });
}

function generateDemoApiKey() {
  const name = (document.getElementById("apiKeyName")?.value || "prod-app").trim();
  const scope = document.getElementById("apiKeyScope")?.value || "chat:write";
  const rand = "xolo_live_" + Math.random().toString(36).slice(2, 14) + Math.random().toString(36).slice(2, 10);
  const out = document.getElementById("apiKeyOut");
  if (out) {
    out.textContent = "Key (" + name + " | " + scope + "): " + rand;
    navigator.clipboard.writeText(rand);
  }
}
const TRENDING_IMAGES = [
  {
    title: "Cyberpunk AI Data Center",
    tag: "3D Render · 8K",
    img: "https://unsplash.com",
    prompt: "Ultra-detailed futuristic black and crimson AI supercomputer server room, glowing red fiber optics, volumetric lighting, 8k octane render"
  },
  {
    title: "Luxury SaaS Founder Studio",
    tag: "Editorial · Dark",
    img: "https://unsplash.com",
    prompt: "Minimalist matte black executive tech workspace with holographic code screens, red rim lighting, Leica 35mm photography, 8k"
  },
  {
    title: "Next-Gen Humanoid Robotics",
    tag: "Concept Art",
    img: "https://unsplash.com",
    prompt: "Sleek obsidian and brushed titanium humanoid AI assistant in a modern glass skyscraper, dramatic studio lighting, hyper-realistic"
  },
  {
    title: "Modern Glass Villa Architecture",
    tag: "Real Estate · 3D",
    img: "https://unsplash.com",
    prompt: "Architectural 3D render of a luxury modern black steel and glass villa at twilight, infinity pool, warm interior glow, photorealistic 8k"
  }
];

function openLibrary(btn) {
  openSec("lib", btn);
  renderTrending();
  renderLibrary();
}

function renderTrending() {
  const grid = document.getElementById("trendingGrid");
  if (!grid || grid.dataset.ready) return;
  grid.dataset.ready = "1";
  TRENDING_IMAGES.forEach((item) => {
    const card = document.createElement("div");
    card.className = "fcard";
    card.style.padding = "0";
    card.style.overflow = "hidden";
    card.innerHTML =
      '<img src="' + item.img + '" alt="' + item.title + '" style="width:100%;height:125px;object-fit:cover;display:block">' +
      '<div style="padding:10px">' +
      '<div style="font-size:10px;color:var(--accent);font-weight:800">' + item.tag + '</div>' +
      '<div style="font-size:13px;font-weight:800;margin-top:2px">' + item.title + '</div>' +
      '<div style="display:flex;gap:6px;margin-top:8px">' +
      '<button type="button" class="btn-r" style="padding:4px 8px;font-size:10.5px">Use Prompt</button>' +
      '<button type="button" class="btn-o" style="padding:4px 8px;font-size:10.5px">Copy</button>' +
      '</div></div>';
    const btns = card.querySelectorAll("button");
    btns[0].onclick = () => usePrompt("Create 3 variations and a video scene prompt based on: " + item.prompt);
    btns[1].onclick = () => {
      navigator.clipboard.writeText(item.prompt);
      btns[1].textContent = "Copied!";
      setTimeout(() => { btns[1].textContent = "Copy"; }, 1400);
    };
    grid.appendChild(card);
  });
}

function renderLibrary() {
  const list = document.getElementById("libList");
  if (!list) return;
  const q = (document.getElementById("libSearch")?.value || "").toLowerCase().trim();
  list.innerHTML = "";
  const filtered = chats.filter((c) => {
    if (!q) return true;
    const blob = (c.title + " " + c.messages.map((m) => m.display || m.content).join(" ")).toLowerCase();
    return blob.includes(q);
  });

  if (!filtered.length) {
    list.innerHTML = '<div style="font-size:12px;color:var(--muted);padding:8px">No matching items in library.</div>';
    return;
  }

  filtered.forEach((c) => {
    const row = document.createElement("div");
    row.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--deep);border:1px solid var(--border);padding:9px 11px;border-radius:10px";
    const info = document.createElement("div");
    info.style.cssText = "flex:1;min-width:0;cursor:pointer";
    info.innerHTML = '<div style="font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (c.title || "Untitled") + '</div>' +
      '<div style="font-size:11px;color:var(--muted)">' + c.messages.length + ' messages saved</div>';
    info.onclick = () => loadChat(c.id);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "btn-o";
    del.style.cssText = "color:var(--accent);border-color:var(--accent);padding:4px 9px;font-size:11px";
    del.textContent = "Delete ✕";
    del.onclick = () => {
      deleteChat(c.id);
      renderLibrary();
    };

    row.appendChild(info);
    row.appendChild(del);
    list.appendChild(row);
  });
}

function clearAllLibrary() {
  chats = new Array();
  activeChatId = null;
  saveChats();
  clearChat(true);
  renderLibrary();
}
