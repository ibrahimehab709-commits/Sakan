const User = require("../models/User");
const Listing = require("../models/Listing");

// GET /api/favourites - the student sees their saved listings
const getFavourites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: "favourites",
      populate: { path: "owner", select: "name phone" },
    });

    res.status(200).json(user.favourites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/favourites/:listingId - the student saves a listing
const addFavourite = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.listingId);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // $addToSet only adds the id if it is not already in the list
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { favourites: listing._id } },
      { returnDocument: "after" }
    );

    res.status(200).json(user.favourites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/favourites/:listingId - the student removes a saved listing
const removeFavourite = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { favourites: req.params.listingId } },
      { returnDocument: "after" }
    );

    res.status(200).json(user.favourites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFavourites, addFavourite, removeFavourite };
