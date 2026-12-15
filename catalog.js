window.XOLO_BRAND = {
  company: "XOLOAI SOFTWARE COMPANY PRIVATE LIMITED",
  industry: "Artificial Intelligence & Global Technology",
  tagline: "ONE VISION. EVERYWHERE.",
  founder: "ANSHARMA SETH",
  role: "Founder & Global Chairman",
  hq: "Lucknow, India",
  colors: "Premium Red & Black",
  mission: "To develop intelligent technology that empowers people, transforms businesses and creates new possibilities for the world.",
  vision: "To build XOLOAI into a globally recognized AI, software, cloud computing and advanced technology ecosystem."
};

window.XOLO_TOPICS_40 = [
  "Artificial Intelligence (AI)", "Advanced AI Models", "Machine Learning", "Deep Learning",
  "Generative AI", "AI Research & Development", "AI Agents & Automation", "Natural Language Processing (NLP)",
  "Computer Vision", "AI Image Generation", "AI Video Generation", "Speech & Audio Intelligence",
  "AI-Powered Search & Research", "Software Development", "Software as a Service (SaaS)", "Cloud Computing",
  "Cloud Infrastructure", "AI Data Centres", "AI Supercomputing", "High-Performance Computing (HPC)",
  "AI Research Platforms", "AI Infrastructure", "AI Model Training Infrastructure", "GPU Computing",
  "AI Semiconductor Research", "API & Developer Ecosystem", "Enterprise Software", "Cybersecurity",
  "Data Science & Analytics", "Robotics & Automation", "Digital Transformation", "Global Technology Infrastructure",
  "Distributed Computing", "AI Model Hosting", "AI Safety & Reliability Engineering", "Cloud Storage & Networking",
  "Autonomous AI Systems", "Edge AI Computing", "AI Hardware Research", "Scientific Computing"
];

window.XOLO_VALUES_20 = [
  "Innovation", "Intelligence", "Reliability", "Security", "Creativity",
  "Performance", "Transparency", "Global Accessibility", "Customer Trust", "Continuous Development",
  "Research Excellence", "Technological Independence", "Responsible AI", "Quality", "Long-Term Vision",
  "Customer Satisfaction", "Integrity", "Collaboration", "Sustainability", "Excellence"
];

window.XOLO_PILLARS = [
  {
    id: "p1",
    title: "Pillar 1 · AI & Intelligence",
    items: [
      "Artificial Intelligence", "Advanced AI Models", "Foundation Models", "Machine Learning",
      "Deep Learning", "Generative AI", "AI Agents", "Advanced Reasoning",
      "Multimodal AI", "AI Research", "AI Safety", "AI Automation"
    ]
  },
  {
    id: "p2",
    title: "Pillar 2 · Software & SaaS",
    items: [
      "AI Software Applications", "SaaS Platforms", "Enterprise Software", "Business Automation",
      "AI Coding Tools", "Website & App Development", "Office Productivity Suite", "CRM & ERP",
      "Developer Platforms", "API Ecosystem", "Collaboration Software", "Digital Business Solutions"
    ]
  },
  {
    id: "p3",
    title: "Pillar 3 · Cloud & Computing",
    items: [
      "Cloud Computing", "GPU Computing", "Cloud Storage", "Cloud Databases",
      "Virtual Machines", "AI Model Hosting", "Cloud Networking", "Distributed Computing",
      "Serverless Computing", "Edge Computing", "Cloud Security", "Global Computing Network"
    ]
  },
  {
    id: "p4",
    title: "Pillar 4 · Data Centres & Supercomputing",
    items: [
      "AI Data Centres", "AI Supercomputers", "High-Performance Computing", "GPU Clusters",
      "AI Training Clusters", "Advanced Computing Infrastructure", "Global Data Centre Network", "AI Hardware Infrastructure",
      "Computing Research Facilities", "High-Speed Networking", "Storage Infrastructure", "Energy-Efficient Computing"
    ]
  },
  {
    id: "p5",
    title: "Pillar 5 · Research & Advanced Technology",
    items: [
      "AI Research & Development", "Advanced AI Research Laboratories", "Foundation Model Research", "AI Semiconductor Research",
      "Robotics Research", "Autonomous Systems", "Scientific Research", "Quantum Computing Research",
      "AI Safety Research", "Next-Generation Computing", "Emerging Technologies", "Future Technology Innovation"
    ]
  }
];

window.renderXoloEcosystem = function (targetId) {
  const host = document.getElementById(targetId);
  if (!host) return;
  host.textContent = "";

  const b = window.XOLO_BRAND;
  const header = document.createElement("div");
  header.className = "card";
  const hTitle = document.createElement("div");
  hTitle.className = "imp";
  hTitle.textContent = b.company;
  const hMeta = document.createElement("div");
  hMeta.style.cssText = "font-size:12px;color:var(--muted);margin-top:4px";
  hMeta.textContent = b.tagline + " · " + b.founder + " (" + b.role + ") · HQ Vision: " + b.hq;
  const hMission = document.createElement("p");
  hMission.style.cssText = "font-size:12.5px;margin-top:8px";
  hMission.textContent = "Mission: " + b.mission + " Vision: " + b.vision;
  header.appendChild(hTitle);
  header.appendChild(hMeta);
  header.appendChild(hMission);
  host.appendChild(header);

  window.XOLO_PILLARS.forEach(function (pillar) {
    const card = document.createElement("div");
    card.className = "card";
    const pt = document.createElement("div");
    pt.className = "imp";
    pt.textContent = pillar.title;
    card.appendChild(pt);

    const grid = document.createElement("div");
    grid.className = "grid";
    pillar.items.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-o";
      btn.textContent = item;
      btn.onclick = function () {
        if (typeof usePrompt === "function") {
          usePrompt("Act as XOLOAI (" + pillar.title + ") architect and build a practical blueprint for: " + item);
        }
      };
      grid.appendChild(btn);
    });
    card.appendChild(grid);
    host.appendChild(card);
  });

  const extra = document.createElement("div");
  extra.className = "card";
  const t40 = document.createElement("div");
  t40.style.cssText = "font-size:12px;color:var(--muted);margin-bottom:6px";
  t40.textContent = "40 Core Technology Topics: " + window.XOLO_TOPICS_40.join(" · ");
  const v20 = document.createElement("div");
  v20.style.cssText = "font-size:12px;color:var(--muted)";
  v20.textContent = "20 Core Values: " + window.XOLO_VALUES_20.join(" · ");
  extra.appendChild(t40);
  extra.appendChild(v20);
  host.appendChild(extra);
};
