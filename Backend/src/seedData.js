import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.model.js";
import DonorProfile from "./models/DonorProfile.model.js";
import BloodUnit from "./models/BloodUnit.model.js";
import BloodRequest from "./models/BloodRequest.model.js";
import DonationRecord from "./models/DonationRecord.model.js";

const seedData = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/blood_bank_db");
    console.log("Connected to database");

    // Clear existing data
    await User.deleteMany({});
    await DonorProfile.deleteMany({});
    await BloodUnit.deleteMany({});
    await BloodRequest.deleteMany({});
    await DonationRecord.deleteMany({});

    // Create admin user
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      name: "Admin User",
      email: "admin@bloodbank.com",
      password: adminPassword,
      role: "ADMIN"
    });

    // Create donor users
    const donorPassword = await bcrypt.hash("donor123", 10);
    const donor1 = await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: donorPassword,
      role: "DONOR"
    });

    const donor2 = await User.create({
      name: "Jane Smith",
      email: "jane@example.com",
      password: donorPassword,
      role: "DONOR"
    });

    // Create requester user
    const requesterPassword = await bcrypt.hash("requester123", 10);
    const requester = await User.create({
      name: "Hospital User",
      email: "hospital@example.com",
      password: requesterPassword,
      role: "REQUESTER"
    });

    // Create donor profiles
    const donorProfile1 = await DonorProfile.create({
      user: donor1._id,
      bloodGroup: "O+",
      isEligible: false,
      lastDonationDate: new Date()
    });

    const donorProfile2 = await DonorProfile.create({
      user: donor2._id,
      bloodGroup: "A+",
      isEligible: false,
      lastDonationDate: new Date()
    });

    // Create blood units
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 35);

    await BloodUnit.create({
      bloodGroup: "O+",
      quantity: 5,
      expiryDate,
      status: "AVAILABLE"
    });

    await BloodUnit.create({
      bloodGroup: "A+",
      quantity: 3,
      expiryDate,
      status: "AVAILABLE"
    });

    await BloodUnit.create({
      bloodGroup: "B+",
      quantity: 2,
      expiryDate,
      status: "AVAILABLE"
    });

    await BloodUnit.create({
      bloodGroup: "AB+",
      quantity: 1,
      expiryDate,
      status: "AVAILABLE"
    });

    // Create donation records
    await DonationRecord.create({
      donor: donorProfile1._id,
      quantity: 5
    });

    await DonationRecord.create({
      donor: donorProfile2._id,
      quantity: 3
    });

    // Create blood requests
    await BloodRequest.create({
      requester: requester._id,
      bloodGroup: "O+",
      quantity: 2,
      urgency: "HIGH",
      status: "PENDING"
    });

    await BloodRequest.create({
      requester: requester._id,
      bloodGroup: "A+",
      quantity: 1,
      urgency: "MEDIUM",
      status: "PENDING"
    });

    console.log("Sample data created successfully!");
    console.log("Admin login: admin@bloodbank.com / admin123");
    console.log("Donor login: john@example.com / donor123");
    console.log("Requester login: hospital@example.com / requester123");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();