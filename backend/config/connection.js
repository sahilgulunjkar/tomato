import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export async function connectToMongoDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri =
    process.env.MONGODB_URI ||
    (process.env.MONGODB_USERNAME && process.env.MONGODB_PASSWORD
      ? `mongodb+srv://${encodeURIComponent(process.env.MONGODB_USERNAME)}:${encodeURIComponent(process.env.MONGODB_PASSWORD)}@cluster0.3bbjz3p.mongodb.net/food-delevery-app`
      : null);

  if (!mongoUri) {
    throw new Error("Missing MONGODB_URI (or MONGODB_USERNAME and MONGODB_PASSWORD) environment variable");
  }

  if (!globalThis.__mongoosePromise) {
    globalThis.__mongoosePromise = mongoose
      .connect(mongoUri)
      .then((conn) => {
        console.log("MongoDB connected successfully");
        return conn;
      })
      .catch((err) => {
        globalThis.__mongoosePromise = null;
        console.error("MongoDB connection error:", err.message || err);
        throw err;
      });
  }

  return globalThis.__mongoosePromise;
}

export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
  console.log("MongoDB disconnected");
}