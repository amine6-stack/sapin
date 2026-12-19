import { NextResponse } from "next/server";
import { getTreeFromDb } from "@/lib/db";

export async function GET(
  req: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;
    const url = new URL(req.url);
    const key = url.searchParams.get("key") ?? req.headers.get("x-access-code") ?? undefined;
    const data = await getTreeFromDb(code, key);
    if (!data) {
      return NextResponse.json({ error: "Tree not found" }, { status: 404 });
    }
    return NextResponse.json(data);
  } catch (err) {
    console.error("GET /api/trees/[code] error:", err);
    return NextResponse.json({ error: "Failed to load tree" }, { status: 500 });
  }
}
