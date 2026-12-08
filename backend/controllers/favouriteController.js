const User = require("../models/User");

// POST /api/favourites/:listingId - the student saves a listing
const addFavourite = async (req, res) => {
  res.status(501).json({ message: "Not built yet" });
};

// DELETE /api/favourites/:listingId - the student removes a saved listing
const removeFavourite = async (req, res) => {
  res.status(501).json({ message: "Not built yet" });
};

module.exports = { addFavourite, removeFavourite };
