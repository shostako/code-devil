import { NextResponse } from "next/server";
import { getLanguages } from "@/lib/data";

export async function GET() {
  const languages = await getLanguages();
  return NextResponse.json(languages);
}
