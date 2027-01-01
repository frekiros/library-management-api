const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      minlength: [1, "Book title cannot be empty"],
      maxlength: [200, "Book title cannot exceed 200 characters"]
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
      minlength: [1, "Author cannot be empty"],
      maxlength: [120, "Author cannot exceed 120 characters"]
    },
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      trim: true,
      unique: true,
      minlength: [10, "ISBN must contain at least 10 characters"],
      maxlength: [17, "ISBN cannot exceed 17 characters"]
    },
    publishedYear: {
      type: Number,
      required: [true, "Published year is required"],
      min: [0, "Published year must be a positive year"],
      max: [new Date().getFullYear(), "Published year cannot be in the future"],
      validate: {
        validator: Number.isInteger,
        message: "Published year must be a whole number"
      }
    },
    availability: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
