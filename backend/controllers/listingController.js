const Listing = require("../models/Listing");

// POST /api/listings - an owner adds a new listing
const createListing = async (req, res) => {
  try {
    if (req.user.role !== "owner") {
      return res.status(403).json({ message: "Only owners can add listings" });
    }

    const { title, area, address, price, rooms, description, imageUrl } = req.body;

    if (!title || !area || !address || !price || !rooms) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    const listing = await Listing.create({
      owner: req.user._id,
      title,
      area,
      address,
      price,
      rooms,
      description,
      imageUrl,

    });

    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/listings - everyone sees the available listings
const getListings = async (req, res) => {
  try {
    const listings = await Listing.find({ isRented: false })
      .populate("owner", "name phone")
      .sort({ createdAt: -1 });

    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createListing, getListings };