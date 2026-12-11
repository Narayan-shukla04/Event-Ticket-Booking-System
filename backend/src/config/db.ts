import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  const uri = process.env.MONGO_URI|| ""

  
try {
    await mongoose.connect(uri);
  console.log("MongoDB connected");
} catch (error) {
    console.log("error in MongoDB connection");
    
}
  
};