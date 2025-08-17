import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { phone, password } = await req.json();
    if (!phone || !password) {
      return NextResponse.json({ error: "phone and password required" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("barberApp");
    const user = await db.collection("users").findOne({ phone });

    if (!user || !user.passwordHash) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Later: set a real session/JWT. For now just return flags.
    return NextResponse.json({ ok: true, isBarber: !!user.isBarber, name: user.name ?? null });
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
