
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    );

    const admin = await User.findOneAndUpdate(
      { email },
      {
        name: process.env.ADMIN_NAME.trim(),
        email,
        studentId: process.env.ADMIN_STUDENT_ID.trim(),
        password: hashedPassword,
        role: "admin",
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    console.log("Admin account created/updated successfully!");
    console.log("Admin email:", admin.email);
    console.log("Admin role:", admin.role);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
