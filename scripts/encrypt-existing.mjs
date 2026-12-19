import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import pg from "pg";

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
const keyHex = process.env.MESSAGE_ENCRYPTION_KEY?.trim();

if (!connectionString || !keyHex || keyHex.length !== 64) {
  console.error("Missing DATABASE_URL or valid 64-char MESSAGE_ENCRYPTION_KEY.");
  process.exit(1);
}

const key = Buffer.from(keyHex, "hex");
const PREFIX = "enc:v1:";

function encrypt(plainText) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${PREFIX}${iv.toString("hex")}:${authTag.toString("hex")}:${encrypted.toString("hex")}`;
}

async function run() {
  const client = new pg.Client({ connectionString });
  await client.connect();
  const res = await client.query(`SELECT id, message FROM gifts WHERE message NOT LIKE 'enc:v1:%'`);
  let count = 0;
  for (const row of res.rows) {
    const encrypted = encrypt(row.message);
    await client.query(`UPDATE gifts SET message = $1 WHERE id = $2`, [encrypted, row.id]);
    count++;
  }
  console.log(`Encrypted ${count} existing gift message(s) in Neon Postgres.`);
  await client.end();
}

run().catch((err) => {
  console.error("Encryption migration failed:", err);
  process.exit(1);
});
