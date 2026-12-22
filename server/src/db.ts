import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDb(): Promise<void> {
  try {
    await mongoose.connect(env.mongodbUri);
  } catch {
    console.error(
      "Could not connect to MongoDB. Check MONGODB_URI in server/.env.",
    );
    process.exit(1);
  }
  console.log("Connected to MongoDB");
}
