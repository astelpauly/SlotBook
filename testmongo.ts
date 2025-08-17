import { MongoClient, Db } from "mongodb";

// Replace <username>, <password>, and <cluster-url> with your info
const uri = "mongodb+srv://astelpauly2002:Astel%40123@cluster0.r06yjny.mongodb.net/SlotBook?retryWrites=true&w=majority&appName=Cluster0";

const client: MongoClient = new MongoClient(uri);

async function testConnection() {
  try {
    await client.connect();
    console.log("✅ MongoDB connection successful!");

    // Explicitly type 'db' as Db
    const db: Db = client.db("SlotBook");
    console.log("Database selected:", db.databaseName);

    // Optional: list collections
    const collections = await db.collections();
    console.log("Collections in SlotBook:", collections.map(c => c.collectionName));
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
  } finally {
    await client.close();
  }
}

testConnection();
