import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.model.js";

const createAdmin = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/blood_bank_db");
    console.log("Connected to database");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: "admin@gmail.com" });
    if (existingAdmin) {
      console.log("Admin user already exists!");
      process.exit(0);
    }

    // Create admin user
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      name: "Admin User",
      email: "admin@gmail.com",
      password: adminPassword,
      role: "ADMIN"
    });

    console.log("Admin user created successfully!");
    console.log("Email: admin@gmail.com");
    console.log("Password: admin123");

    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();