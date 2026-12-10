const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    area: { type: String, required: true },
    address: { type: String, required: true },
    price: { type: Number, required: true }, // monthly rent in EGP
    rooms: { type: Number, required: true },
    description: { type: String },
    isRented: { type: Boolean, default: false },
        imageUrl: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Listing", listingSchema);