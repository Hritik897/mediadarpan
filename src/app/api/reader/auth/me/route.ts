import { NextResponse } from "next/server";
import { getReaderSession } from "@/lib/auth";

export async function GET() {
  const session = await getReaderSession();
  if (!session) {
    return NextResponse.json({ user: null });
  }
  return NextResponse.json({ user: session });
}
