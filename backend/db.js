
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.DB_NAME || "hrms_lab7",
      serverSelectionTimeoutMS: 10000,
    });

    console.log("Successfully connected to MongoDB!");
    console.log("Database:", conn.connection.name);
    console.log("Connection state:", conn.connection.readyState);

    return conn;
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    throw err;
  }
};

export default connectDB;
