const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

module.exports = async function handler(req, res) {
  if (req.method === "GET") {
    const id = String((req.query && req.query.id) || "").replace(/[^a-z0-9-]/gi, "");
    if (!id) return res.status(400).send("Missing site id");
    const { data, error } = await supabase.from("sites").select("html").eq("id", id).maybeSingle();
    if (error || !data) return res.status(404).send("<h1>Site not found</h1>");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:; frame-ancestors 'self';");
    return res.status(200).send(data.html);
  }

  if (req.method === "POST") {
    const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
    const { data: authData } = await supabase.auth.getUser(token);
    if (!authData || !authData.user) return res.status(401).json({ error: "Login required" });

    const html = String((req.body && req.body.html) || "");
    if (!html || html.length > 200000) return res.status(400).json({ error: "Invalid HTML size" });

    const slug = "xolo-" + Math.random().toString(36).slice(2, 8);
    const { error } = await supabase.from("sites").insert({
      id: slug,
      user_id: authData.user.id,
      title: String((req.body && req.body.title) || "XoloAI Live App").slice(0, 60),
      html: html
    });
    if (error) return res.status(500).json({ error: error.message });

    const host = req.headers.host || "xoloai-super-app-v2.vercel.app";
    return res.status(200).json({ id: slug, url: "https://" + host + "/api/site?id=" + slug });
  }

  return res.status(405).json({ error: "Method not allowed" });
};
