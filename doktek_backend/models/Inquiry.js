const mongoose = require("mongoose");

const InquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    service: {
      type: String,
      required: true,
      default: "Web Development",
    },
    message: {
      type: String,
      required: true,
      maxlength: 3000,
    },
    ip: {
      type: String,
      default: null,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.models.Inquiry || mongoose.model("Inquiry", InquirySchema);
