import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("barberApp");
    const barbers = await db.collection("barbers").find({}).toArray();
    return NextResponse.json(barbers);
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch barbers" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const client = await clientPromise;
    const db = client.db("barberApp");
    const result = await db.collection("barbers").insertOne(data);
    return NextResponse.json({ insertedId: result.insertedId });
  } catch (e) {
    return NextResponse.json({ error: "Failed to add barber" }, { status: 500 });
  }
}
