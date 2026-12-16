const crypto = require("crypto");
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

function hashKey(raw) {
  return crypto.createHash("sha256").update(raw).digest("hex");
}

module.exports = async function (req, res) {
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  const { data: authData } = await supabase.auth.getUser(token);
  if (!authData || !authData.user) {
    return res.status(401).json({ error: "Pehle Sign In karein." });
  }

  if (req.method === "POST") {
    const label = String((req.body && req.body.label) || "prod-app").slice(0, 40);
    const rawKey = "xolo_" + crypto.randomBytes(24).toString("hex");
    const { error } = await supabase.from("api_keys").insert({
      user_id: authData.user.id,
      label: label,
      key_hash: hashKey(rawKey),
      key_prefix: rawKey.slice(0, 12) + "..."
    });
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ apiKey: rawKey, label: label });
  }

  return res.status(405).json({ error: "Method not allowed" });
};
