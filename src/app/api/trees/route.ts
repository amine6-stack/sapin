import { NextResponse } from "next/server";
import { createTreeInDb } from "@/lib/db";
import type { TreeConfig } from "@/components/sites/abeto/types";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<TreeConfig>;
    if (!body.name || !body.name.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    const tree = await createTreeInDb({
      name: body.name.trim(),
      glaze: body.glaze ?? "pine",
      topper: body.topper ?? "diamond",
      lights: body.lights ?? "warm",
      baubles: body.baubles ?? "glass",
    });
    return NextResponse.json(tree, { status: 201 });
  } catch (err) {
    console.error("POST /api/trees error:", err);
    return NextResponse.json({ error: "Failed to create tree" }, { status: 500 });
  }
}
