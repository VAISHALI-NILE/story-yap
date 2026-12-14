import { NextResponse } from "next/server";
import { getSearchIndex } from "@/lib/data";

export const revalidate = 3600;

export async function GET() {
  try {
    return NextResponse.json(await getSearchIndex());
  } catch (err) {
    console.error("search-index failed", err);
    return NextResponse.json({ error: "Search index unavailable" }, { status: 500 });
  }
}
