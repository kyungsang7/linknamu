import { NextResponse, type NextRequest } from "next/server";
import { findLink } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

/** 링크 클릭 1회 기록 */
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/links/[id]/click">) {
  const { id } = await ctx.params;
  if (!findLink(id)) {
    return NextResponse.json({ error: "unknown link" }, { status: 404 });
  }

  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not set" }, { status: 503 });
  }

  await db
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: id },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );

  return new NextResponse(null, { status: 204 });
}

/** 링크의 누적 클릭 수 조회 */
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/links/[id]/click">) {
  const { id } = await ctx.params;
  if (!findLink(id)) {
    return NextResponse.json({ error: "unknown link" }, { status: 404 });
  }

  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: "MONGODB_URI is not set" }, { status: 503 });
  }

  const doc = await db.collection<ClickDoc>("clicks").findOne({ _id: id });
  return NextResponse.json({ id, count: doc?.count ?? 0 });
}
