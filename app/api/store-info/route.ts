import { NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { storeSettings } from "@/lib/db/schema";

let cache: { data: Record<string, string>; ts: number } | null = null;
const CACHE_TTL = 60_000; // 1 minute

export async function GET() {
  const now = Date.now();
  if (cache && now - cache.ts < CACHE_TTL) {
    return NextResponse.json(cache.data, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" },
    });
  }

  const rows = await db.select().from(storeSettings);
  const store: Record<string, string> = {};
  for (const row of rows) {
    store[row.key] = row.value;
  }

  const result = {
    storeName: store.storeName || "Pusat Sembako Situbondo",
    storeAddress: store.storeAddress || "",
    storePhone: store.storePhone || "",
    storeEmail: store.storeEmail || "",
    storeDescription: store.storeDescription || "",
  };

  cache = { data: result, ts: now };

  return NextResponse.json(result, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" },
  });
}
