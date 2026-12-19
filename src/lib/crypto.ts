import crypto from "node:crypto";

const PREFIX = "enc:v1:";

function getKey(): Buffer {
  const hex = process.env.MESSAGE_ENCRYPTION_KEY?.trim();
  if (!hex || hex.length !== 64) {
    throw new Error("MESSAGE_ENCRYPTION_KEY must be a 64-character hex string (32 bytes).");
  }
  return Buffer.from(hex, "hex");
}

export function encryptMessage(plainText: string): string {
  if (plainText.startsWith(PREFIX)) return plainText;
  const key = getKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${PREFIX}${iv.toString("hex")}:${authTag.toString("hex")}:${encrypted.toString("hex")}`;
}

export function decryptMessage(stored: string): string {
  if (!stored.startsWith(PREFIX)) return stored;
  try {
    const parts = stored.slice(PREFIX.length).split(":");
    if (parts.length !== 3) return stored;
    const [ivHex, tagHex, dataHex] = parts;
    const key = getKey();
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivHex, "hex"));
    decipher.setAuthTag(Buffer.from(tagHex, "hex"));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(dataHex, "hex")),
      decipher.final(),
    ]);
    return decrypted.toString("utf8");
  } catch {
    return "[Encrypted message]";
  }
}
