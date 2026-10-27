import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export async function connectToMongoDB() {
  try {
    await mongoose.connect(`mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.3bbjz3p.mongodb.net/food-delevery-app`)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.dir(err));  
  } catch (err) {
    console.dir(err);
  }
}

export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
  console.log("MongoDB disconnected");
}