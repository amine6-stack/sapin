import fs from "node:fs";
import path from "node:path";
import pg from "pg";

// Load .env.local or .env manually for standalone migration script
for (const file of [".env.local", ".env"]) {
  const fullPath = path.join(process.cwd(), file);
  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
      if (!(key in process.env)) {
        process.env[key] = val;
      }
    }
  }
}

const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Missing DATABASE_URL_UNPOOLED or DATABASE_URL");
  process.exit(1);
}

const client = new pg.Client({ connectionString });

async function migrate() {
  await client.connect();
  await client.query(`
    CREATE TABLE IF NOT EXISTS trees (
      code VARCHAR(16) PRIMARY KEY,
      access_code VARCHAR(16) NOT NULL,
      name TEXT NOT NULL,
      glaze VARCHAR(32) NOT NULL DEFAULT 'pine',
      topper VARCHAR(32) NOT NULL DEFAULT 'diamond',
      lights VARCHAR(32) NOT NULL DEFAULT 'warm',
      baubles VARCHAR(32) NOT NULL DEFAULT 'glass',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gifts (
      id TEXT PRIMARY KEY,
      tree_code VARCHAR(16) NOT NULL REFERENCES trees(code) ON DELETE CASCADE,
      sender_name TEXT NOT NULL,
      message TEXT NOT NULL,
      color VARCHAR(16) NOT NULL,
      ribbon_color VARCHAR(16) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_gifts_tree_code ON gifts(tree_code, created_at);
  `);
  console.log("Migration complete: trees & gifts tables ready.");
  await client.end();
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
