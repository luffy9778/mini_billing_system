require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/database");
const User = require("../models/user.model");

const seedUser = async () => {
  try {
    await connectDB();

    const userData = {
      name: "user1",
      email: "user1@gmail.com",
      password: "user1@123",
    };

    const existingUser = await User.findOne({
      email: userData.email,
    });

    if (existingUser) {
      console.log("Test user already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 12);

    await User.create({
      ...userData,
      password: hashedPassword,
    });

    console.log("Test user created successfully");
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedUser();
