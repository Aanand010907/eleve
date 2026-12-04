import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/cms/store";

export async function GET() {
  return NextResponse.json({
    ok: true,
    storageMode: isSupabaseConfigured() ? "supabase" : "local-cms",
  });
}
