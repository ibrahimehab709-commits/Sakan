const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
  role: { type: String, enum: ["student", "owner"], default: "student" },
  phone: { type: String },
  favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Listing" }],
});

module.exports = mongoose.model("User", userSchema);
