import { Pool } from "pg";
import { decryptMessage, encryptMessage } from "@/lib/crypto";
import type { GiftItem, SavedTree, TreeConfig } from "@/components/sites/abeto/types";

const globalForPg = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool;
}

function randomChars(chars: string, len: number): string {
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export async function createTreeInDb(config: TreeConfig): Promise<SavedTree> {
  const code = randomChars("abcdefghjkmnpqrstuvwxyz23456789", 6);
  const part1 = randomChars("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 4);
  const part2 = randomChars("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 4);
  const accessCode = `${part1}-${part2}`;

  const result = await pool.query<{
    code: string;
    access_code: string;
    name: string;
    glaze: TreeConfig["glaze"];
    topper: TreeConfig["topper"];
    lights: TreeConfig["lights"];
    baubles: TreeConfig["baubles"];
    created_at: Date;
  }>(
    `INSERT INTO trees (code, access_code, name, glaze, topper, lights, baubles)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING code, access_code, name, glaze, topper, lights, baubles, created_at`,
    [code, accessCode, config.name.trim(), config.glaze, config.topper, config.lights, config.baubles]
  );

  const row = result.rows[0];
  return {
    code: row.code,
    accessCode: row.access_code,
    name: row.name,
    glaze: row.glaze,
    topper: row.topper,
    lights: row.lights,
    baubles: row.baubles,
    gifts: [],
    createdAt: row.created_at.toISOString(),
  };
}

export interface TreeResponse {
  tree: Omit<SavedTree, "accessCode"> & { isOwner: boolean };
}

export async function getTreeFromDb(code: string, key?: string): Promise<TreeResponse | null> {
  const cleanCode = code.toLowerCase();
  const treeRes = await pool.query<{
    code: string;
    access_code: string;
    name: string;
    glaze: TreeConfig["glaze"];
    topper: TreeConfig["topper"];
    lights: TreeConfig["lights"];
    baubles: TreeConfig["baubles"];
    created_at: Date;
  }>(
    `SELECT code, access_code, name, glaze, topper, lights, baubles, created_at
     FROM trees WHERE code = $1`,
    [cleanCode]
  );

  if (treeRes.rows.length === 0) return null;
  const row = treeRes.rows[0];
  const isOwner = Boolean(key && key.trim().toUpperCase() === row.access_code.toUpperCase());

  const giftsRes = await pool.query<{
    id: string;
    sender_name: string;
    message: string;
    color: string;
    ribbon_color: string;
    created_at: Date;
  }>(
    `SELECT id, sender_name, message, color, ribbon_color, created_at
     FROM gifts WHERE tree_code = $1 ORDER BY created_at ASC`,
    [cleanCode]
  );

  const gifts: GiftItem[] = giftsRes.rows.map((g) => ({
    id: g.id,
    from: g.sender_name,
    message: isOwner ? decryptMessage(g.message) : "",
    color: g.color,
    ribbonColor: g.ribbon_color,
    createdAt: g.created_at.toISOString(),
  }));

  return {
    tree: {
      code: row.code,
      name: row.name,
      glaze: row.glaze,
      topper: row.topper,
      lights: row.lights,
      baubles: row.baubles,
      gifts,
      createdAt: row.created_at.toISOString(),
      isOwner,
    },
  };
}

export async function addGiftInDb(
  treeCode: string,
  gift: Omit<GiftItem, "id" | "createdAt">
): Promise<GiftItem | null> {
  const cleanCode = treeCode.toLowerCase();
  const exists = await pool.query(`SELECT 1 FROM trees WHERE code = $1`, [cleanCode]);
  if (exists.rows.length === 0) return null;

  const id = Math.random().toString(36).slice(2, 12);
  const encryptedMessage = encryptMessage(gift.message);
  const res = await pool.query<{
    id: string;
    sender_name: string;
    message: string;
    color: string;
    ribbon_color: string;
    created_at: Date;
  }>(
    `INSERT INTO gifts (id, tree_code, sender_name, message, color, ribbon_color)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, sender_name, message, color, ribbon_color, created_at`,
    [id, cleanCode, gift.from, encryptedMessage, gift.color, gift.ribbonColor]
  );

  const row = res.rows[0];
  return {
    id: row.id,
    from: row.sender_name,
    message: decryptMessage(row.message),
    color: row.color,
    ribbonColor: row.ribbon_color,
    createdAt: row.created_at.toISOString(),
  };
}
