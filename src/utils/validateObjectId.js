const mongoose = require("mongoose");

function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid record ID"
    });
  }
  next();
}

module.exports = validateObjectId;
