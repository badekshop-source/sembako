import { NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { profiles, storeSettings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth/auth-helpers";

const STORE_KEYS = [
  "storeName",
  "storeAddress",
  "storePhone",
  "storeEmail",
  "storeDescription",
] as const;

export async function GET() {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [profile] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.id, session.id))
    .limit(1);

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  // Fetch store settings
  const rows = await db.select().from(storeSettings);
  const store: Record<string, string> = {};
  for (const row of rows) {
    store[row.key] = row.value;
  }

  return NextResponse.json({
    profile: {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
    },
    store: {
      storeName: store.storeName || "Pusat Sembako Situbondo",
      storeAddress: store.storeAddress || "",
      storePhone: store.storePhone || "",
      storeEmail: store.storeEmail || "",
      storeDescription: store.storeDescription || "",
    },
  });
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { name, phone, store } = body;

  // Update profile fields
  const updateData: Record<string, unknown> = {};
  if (name !== undefined) updateData.name = name;
  if (phone !== undefined) updateData.phone = phone;

  if (Object.keys(updateData).length > 0) {
    updateData.updatedAt = new Date();
    await db
      .update(profiles)
      .set(updateData)
      .where(eq(profiles.id, session.id));
  }

  // Update store settings
  if (store && typeof store === "object") {
    for (const key of STORE_KEYS) {
      if (store[key] !== undefined) {
        await db
          .insert(storeSettings)
          .values({ key, value: store[key], updatedAt: new Date() })
          .onConflictDoUpdate({
            target: storeSettings.key,
            set: { value: store[key], updatedAt: new Date() },
          });
      }
    }
  }

  return NextResponse.json({ success: true });
}
