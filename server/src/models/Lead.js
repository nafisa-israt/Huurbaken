const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    propertyType: {
      type: String,
      required: true,
      enum: ["apartment", "house", "building", "commercial", "portfolio", "other"],
    },
    city: { type: String, required: true, trim: true, maxlength: 100 },
    units: { type: Number, min: 1, max: 10000 },
    message: { type: String, trim: true, maxlength: 1000, default: "" },
    language: { type: String, enum: ["nl", "en"], default: "nl" },
    consent: { type: Boolean, required: true },
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);