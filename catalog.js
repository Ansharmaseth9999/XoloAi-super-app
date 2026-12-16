window.XOLO_BRAND_V2 = {
  company: "XOLOAI SOFTWARE COMPANY PVT. LTD.",
  subtitle: "ALL-IN-ONE AI TECHNOLOGY & SAAS COMPANY",
  vision: "ONE PLATFORM. MULTIPLE INDUSTRIES. UNLIMITED POSSIBILITIES."
};

window.XOLO_ECOSYSTEMS_15 = [
  { name: "1. AI Intelligence Ecosystem", items: ["AI Chatbot", "AI Reasoning", "AI Research", "AI Knowledge Base", "AI Memory", "Multi-Model AI", "AI Agents", "Multi-Agent Collaboration", "AI Assistant", "Voice AI"] },
  { name: "2. AI Business Automation Ecosystem", items: ["Business Process Automation", "Workflow Automation", "AI Employee Automation", "Invoice Automation", "HR Automation", "Customer Support Automation", "Sales Automation", "Marketing Automation", "WhatsApp Automation", "Email Automation"] },
  { name: "3. AI Office Ecosystem", items: ["Xolo Docs", "Xolo Sheets", "Xolo Slides", "Xolo Gmail", "Xolo Meet", "Xolo Calendar", "Xolo Drive", "Xolo PDF", "Xolo Notes", "Xolo Workspace"] },
  { name: "4. AI Software Development Ecosystem", items: ["AI Coding", "Website Builder", "App Builder", "No-Code Development", "Low-Code Development", "AI Debugging", "Code Generation", "API Builder", "Database Builder", "Software Testing"] },
  { name: "5. AI Marketing & Advertising Ecosystem", items: ["AI Social Media Manager", "AI Advertisement Generator", "AI SEO", "AI Content Writer", "AI Video Ads", "AI Brand Builder", "AI Email Campaigns", "AI Lead Generation", "AI Customer Acquisition", "Marketing Analytics"] },
  { name: "6. AI Creative Studio Ecosystem", items: ["AI Image Generator", "AI Video Generator", "AI Voice Generator", "AI Music Generator", "AI Logo Designer", "AI Graphic Designer", "AI Presentation Maker", "AI Animation", "AI Photo Editor", "AI Video Editor"] },
  { name: "7. AI Enterprise Ecosystem", items: ["Enterprise AI Assistant", "Enterprise Knowledge Management", "Employee Management", "Department Automation", "Project Management", "Financial Analytics", "Business Intelligence", "Enterprise Reporting", "Team Collaboration", "Custom AI Agents"] },
  { name: "8. AI Finance & Accounting Ecosystem", items: ["Accounting Assistant", "Invoice Management", "Expense Tracking", "Financial Reporting", "Budget Planning", "Cash Flow Analysis", "Tax Document Assistance", "Payment Reconciliation", "Business Financial Analytics"] },
  { name: "9. AI E-Commerce Ecosystem", items: ["Online Store Builder", "Product Listing Generator", "Inventory Management", "Order Management", "AI Shopping Assistant", "Customer Support", "Sales Analytics", "Product Recommendation", "E-Commerce Automation", "Multi-Store Management"] },
  { name: "10. AI Customer Relationship Ecosystem", items: ["AI CRM", "Customer Database", "Lead Management", "Customer Tracking", "Sales Pipeline", "Customer Segmentation", "Customer Behaviour Analytics", "Follow-up Automation", "Customer Retention"] },
  { name: "11. AI Data & Analytics Ecosystem", items: ["Data Analysis", "Excel Analysis", "Database Analytics", "Predictive Analytics", "Business Forecasting", "Data Visualization", "Report Generation", "Dashboard Builder", "Real-Time Analytics", "AI Decision Support"] },
  { name: "12. AI Education & Research Ecosystem", items: ["AI Learning Assistant", "AI Tutor", "Research Assistant", "Academic Writing Assistance", "Document Research", "Knowledge Management", "Training Automation", "Corporate Learning", "Educational Content Creation"] },
  { name: "13. AI Communication Ecosystem", items: ["AI Voice Calling", "AI Receptionist", "AI Meeting Assistant", "Meeting Transcription", "Translation", "Multilingual Communication", "AI Chat Support", "Email Management", "Team Communication"] },
  { name: "14. AI Infrastructure Ecosystem", items: ["AI Cloud Platform", "AI API Platform", "AI Model Hosting", "GPU Computing", "AI Data Centres", "AI Model Training Infrastructure", "AI Storage", "AI Deployment", "AI Monitoring", "AI Security Infrastructure"] },
  { name: "15. AI Security & Governance Ecosystem", items: ["Data Encryption", "Role-Based Access", "User Permissions", "Audit Logs", "Enterprise Security", "AI Governance", "Data Privacy", "Backup & Recovery", "Threat Monitoring", "Compliance Management"] }
];

window.XOLO_PLANS_V2 = [
  {
    name: "BASIC PLAN - $199/MONTH",
    items: ["Multi-Model AI Access", "10 AI Agents", "Standard AI Automation", "AI Research", "AI Coding", "AI Image Generation Credits", "AI Video Generation Credits", "AI Office Suite", "Basic CRM", "Standard Analytics", "AI Marketing", "Basic E-Commerce", "Limited API Access", "5 Team Members", "Standard Integrations", "Priority Support"]
  },
  {
    name: "PRO PLAN - $499/MONTH",
    items: ["Advanced Multi-Model AI Access", "50 AI Agents", "Advanced AI Automation", "Advanced AI Research", "Advanced AI Coding", "Higher AI Image Credits", "Higher AI Video Credits", "Complete AI Office Suite", "Advanced CRM", "Advanced Analytics", "Advanced AI Marketing", "Advanced E-Commerce", "Higher API Limits", "15 Team Members", "Advanced Integrations", "Premium Priority Support"]
  }
];

window.XOLO_INDUSTRIES_10 = [
  "Software Companies", "Marketing Agencies", "E-Commerce Companies", "Real Estate Companies", "Manufacturing Companies",
  "Finance Companies", "Educational Institutions", "Healthcare Businesses", "Corporate Enterprises", "Startups"
];

window.XOLO_LEVELS_3 = [
  { name: "Level 1 - XoloAI Applications", items: ["AI Software", "AI SaaS", "AI Business Tools", "AI Productivity"] },
  { name: "Level 2 - XoloAI Intelligence", items: ["AI Models", "AI Research", "AI Agents", "AI Intelligence Engine"] },
  { name: "Level 3 - XoloAI Infrastructure", items: ["AI Cloud", "AI APIs", "AI Data Centres", "AI Supercomputing", "AI Infrastructure"] }
];

window.XOLO_MARKETS = [
  { name: "Indian Market", items: ["Hindi AI", "Indian Language Support", "UPI Payments", "GST Workflows", "WhatsApp Business Integration", "Indian Business Templates", "INR Billing", "DPDP Compliance"] },
  { name: "International Market", items: ["English AI", "Multilingual AI", "International Payments", "International Tax Workflows", "Global Business Integrations", "Global Business Templates", "USD Billing", "GDPR Compliance"] }
];

window.renderXoloEcosystem = function (targetId) {
  const host = document.getElementById(targetId);
  if (!host) return;
  host.textContent = "";

  const b = window.XOLO_BRAND_V2;
  const hero = document.createElement("div");
  hero.className = "card";
  const ht = document.createElement("div");
  ht.className = "imp";
  ht.textContent = b.company;
  const hs = document.createElement("div");
  hs.style.cssText = "font-size:12px;color:var(--muted);margin-top:4px";
  hs.textContent = b.subtitle + " · " + b.vision;
  hero.appendChild(ht);
  hero.appendChild(hs);
  host.appendChild(hero);

  function addGroupCard(titleText, items, promptPrefix) {
    const card = document.createElement("div");
    card.className = "card";
    const t = document.createElement("div");
    t.className = "imp";
    t.textContent = titleText;
    card.appendChild(t);
    const grid = document.createElement("div");
    grid.className = "grid";
    grid.style.marginTop = "8px";
    items.forEach(function (label) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-o";
      btn.textContent = label;
      btn.onclick = function () {
        if (typeof usePrompt === "function") {
          usePrompt(promptPrefix + label + ": ");
        }
      };
      grid.appendChild(btn);
    });
    card.appendChild(grid);
    host.appendChild(card);
  }

  window.XOLO_ECOSYSTEMS_15.forEach(function (eco) {
    addGroupCard(eco.name, eco.items, "Act as XoloAI (" + eco.name + ") and build a complete workflow for ");
  });
  window.XOLO_PLANS_V2.forEach(function (plan) {
    addGroupCard(plan.name, plan.items, "Explain and configure " + plan.name + " feature: ");
  });
  addGroupCard("Target Customer Industries (10)", window.XOLO_INDUSTRIES_10, "Build a complete XoloAI solution package for ");
  window.XOLO_LEVELS_3.forEach(function (lvl) {
    addGroupCard(lvl.name, lvl.items, "Architect " + lvl.name + " module: ");
  });
  window.XOLO_MARKETS.forEach(function (mk) {
    addGroupCard(mk.name, mk.items, "Configure " + mk.name + " capability: ");
  });
};
