import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export async function connectToMongoDB() {
  try {
    const mongoUri =
      process.env.MONGODB_URI ||
      (process.env.MONGODB_USERNAME && process.env.MONGODB_PASSWORD
        ? `mongodb+srv://${encodeURIComponent(process.env.MONGODB_USERNAME)}:${encodeURIComponent(process.env.MONGODB_PASSWORD)}@cluster0.3bbjz3p.mongodb.net/food-delevery-app`
        : null);

    if (!mongoUri) {
      throw new Error("Missing MONGODB_URI (or MONGODB_USERNAME and MONGODB_PASSWORD) environment variable");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err.message || err);
    throw err;
  }
}

export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
  console.log("MongoDB disconnected");
}