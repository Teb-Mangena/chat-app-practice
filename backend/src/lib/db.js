import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  const connection = ENV.MONGO_URI;
  
  try {
    await mongoose.connect(connection);

    console.log("DB connected successfully");
  } catch (error) {
    console.log("Error connecting to DB",error);
    process.exit(1);
  }
}