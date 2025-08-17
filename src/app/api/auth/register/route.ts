import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { phone, name, password } = await req.json();
    if (!phone || !name || !password) {
      return NextResponse.json({ error: "phone, name, password required" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("barberApp");
    const users = db.collection("users");

    // optional but good: ensure unique phone index
    await users.createIndex({ phone: 1 }, { unique: true });

    const existing = await users.findOne({ phone });

    const passwordHash = await bcrypt.hash(password, 10);

    if (existing) {
      // If user exists but no password yet, allow completing profile
      if (!existing.passwordHash) {
        await users.updateOne(
          { _id: existing._id },
          { $set: { name, passwordHash } }
        );
        return NextResponse.json({ ok: true, completed: true });
      }
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    await users.insertOne({
      phone,
      name,
      passwordHash,
      isBarber: false, // becomes true after shop details are saved
      createdAt: new Date(),
    });

    return NextResponse.json({ ok: true, created: true });
  } catch (e: any) {
    // duplicate key safety
    if (e?.code === 11000) {
      return NextResponse.json({ error: "Phone already registered" }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to register" }, { status: 500 });
  }
}
