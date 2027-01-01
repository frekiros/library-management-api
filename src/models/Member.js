const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Member name is required"],
      trim: true,
      minlength: [2, "Name must contain at least 2 characters"],
      maxlength: [120, "Name cannot exceed 120 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"]
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^\+?[0-9\s()-]{7,20}$/, "Please provide a valid phone number"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
