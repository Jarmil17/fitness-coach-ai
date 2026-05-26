const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const path = require("path");

// Load env vars
dotenv.config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const User = require("./src/models/User");

const [, , emailToReset, newPass] = process.argv;

if (!emailToReset || !newPass) {
  console.error("Usage: node reset-password.js <email> <new-password>");
  process.exit(1);
}

const resetPassword = async (email, newPassword) => {
  try {
    console.log(`Connecting to MongoDB...`);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected successfully!");

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      console.error(`User with email ${email} not found.`);
      process.exit(1);
    }

    user.password = newPassword;
    await user.save();

    console.log(`Successfully updated password for ${email}`);
    process.exit(0);
  } catch (error) {
    console.error("Error resetting password:", error.message);
    process.exit(1);
  }
};

resetPassword(emailToReset, newPass);
