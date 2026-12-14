import { NextResponse } from "next/server";

// Small helpers so every route returns errors the same way.
export function json(data, init) {
  return NextResponse.json(data, init);
}

export function notFound(what = "Resource") {
  return NextResponse.json({ error: `${what} not found` }, { status: 404 });
}

export async function handle(fn) {
  try {
    return await fn();
  } catch (err) {
    console.error("[api]", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
