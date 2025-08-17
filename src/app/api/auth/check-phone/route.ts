import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const { phone } = await req.json();
    if (!phone) {
      return NextResponse.json({ error: "Phone is required" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("barberApp");
    const user = await db.collection("users").findOne({ phone });

    return NextResponse.json({
      exists: !!user,
      hasPassword: !!user?.passwordHash,
      isBarber: !!user?.isBarber,
      name: user?.name ?? null,
    });
  } catch (e) {
    return NextResponse.json({ error: "Failed to check phone" }, { status: 500 });
  }
}
