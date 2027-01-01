const express = require("express");
const Book = require("../models/Book");
const asyncHandler = require("../middleware/asyncHandler");
const validateObjectId = require("../utils/validateObjectId");

const router = express.Router();

// CREATE a book
router.post("/", asyncHandler(async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json({ success: true, message: "Book created successfully", data: book });
}));

// READ all books
router.get("/", asyncHandler(async (req, res) => {
  const books = await Book.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: books.length, data: books });
}));

// READ one book
router.get("/:id", validateObjectId, asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ success: false, message: "Book not found" });
  res.status(200).json({ success: true, data: book });
}));

// UPDATE a book
router.put("/:id", validateObjectId, asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!book) return res.status(404).json({ success: false, message: "Book not found" });
  res.status(200).json({ success: true, message: "Book updated successfully", data: book });
}));

// DELETE a book
router.delete("/:id", validateObjectId, asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ success: false, message: "Book not found" });
  res.status(200).json({ success: true, message: "Book deleted successfully", data: book });
}));

module.exports = router;
