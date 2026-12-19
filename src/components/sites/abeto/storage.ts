import type { GiftItem, SavedTree, TreeConfig } from "./types";

const STORAGE_KEY = "abeto_trees_v1";

function randomChars(chars: string, len: number): string {
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function loadSavedTrees(): Record<string, SavedTree> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, SavedTree>) : {};
  } catch {
    return {};
  }
}

export function getSavedTree(code: string): SavedTree | null {
  const all = loadSavedTrees();
  return all[code.toLowerCase()] ?? null;
}

export function saveTreeRecord(tree: SavedTree): void {
  const all = loadSavedTrees();
  all[tree.code.toLowerCase()] = tree;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
}

export function createSavedTree(config: TreeConfig): SavedTree {
  const code = randomChars("abcdefghjkmnpqrstuvwxyz23456789", 6);
  const part1 = randomChars("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 4);
  const part2 = randomChars("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 4);
  const accessCode = `${part1}-${part2}`;

  const tree: SavedTree = {
    ...config,
    code,
    accessCode,
    gifts: [],
    createdAt: new Date().toISOString(),
  };

  const all = loadSavedTrees();
  all[code] = tree;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
  return tree;
}

export function addGiftToTree(code: string, gift: Omit<GiftItem, "id" | "createdAt">): SavedTree | null {
  const all = loadSavedTrees();
  const key = code.toLowerCase();
  const existing = all[key] ?? {
    code: key,
    accessCode: "",
    name: "Abeto",
    glaze: "pine" as const,
    topper: "diamond" as const,
    lights: "warm" as const,
    baubles: "glass" as const,
    gifts: [],
    createdAt: new Date().toISOString(),
  };

  const newGift: GiftItem = {
    ...gift,
    id: Math.random().toString(36).slice(2, 10),
    createdAt: new Date().toISOString(),
  };

  const updated: SavedTree = {
    ...existing,
    gifts: [...existing.gifts, newGift],
  };

  all[key] = updated;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}
