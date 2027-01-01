const express = require("express");
const Member = require("../models/Member");
const asyncHandler = require("../middleware/asyncHandler");
const validateObjectId = require("../utils/validateObjectId");

const router = express.Router();

// CREATE a member
router.post("/", asyncHandler(async (req, res) => {
  const member = await Member.create(req.body);
  res.status(201).json({ success: true, message: "Member created successfully", data: member });
}));

// READ all members
router.get("/", asyncHandler(async (req, res) => {
  const members = await Member.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: members.length, data: members });
}));

// READ one member
router.get("/:id", validateObjectId, asyncHandler(async (req, res) => {
  const member = await Member.findById(req.params.id);
  if (!member) return res.status(404).json({ success: false, message: "Member not found" });
  res.status(200).json({ success: true, data: member });
}));

// UPDATE a member
router.put("/:id", validateObjectId, asyncHandler(async (req, res) => {
  const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!member) return res.status(404).json({ success: false, message: "Member not found" });
  res.status(200).json({ success: true, message: "Member updated successfully", data: member });
}));

// DELETE a member
router.delete("/:id", validateObjectId, asyncHandler(async (req, res) => {
  const member = await Member.findByIdAndDelete(req.params.id);
  if (!member) return res.status(404).json({ success: false, message: "Member not found" });
  res.status(200).json({ success: true, message: "Member deleted successfully", data: member });
}));

module.exports = router;
