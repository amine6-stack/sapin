import { NextResponse } from "next/server";
import { addGiftInDb } from "@/lib/db";

export async function POST(
  req: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;
    const body = (await req.json()) as {
      from?: string;
      message?: string;
      color?: string;
      ribbonColor?: string;
    };

    if (!body.message || !body.message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const gift = await addGiftInDb(code, {
      from: body.from?.trim() || "A friend",
      message: body.message.trim(),
      color: body.color || "#a63329",
      ribbonColor: body.ribbonColor || "#b59656",
    });

    if (!gift) {
      return NextResponse.json({ error: "Tree not found" }, { status: 404 });
    }

    return NextResponse.json({ gift }, { status: 201 });
  } catch (err) {
    console.error("POST /api/trees/[code]/gifts error:", err);
    return NextResponse.json({ error: "Failed to leave gift" }, { status: 500 });
  }
}
