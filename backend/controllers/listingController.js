const Listing = require("../models/Listing");
const ViewingRequest = require("../models/ViewingRequest");
const User = require("../models/User");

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

// GET /api/listings/mine - the owner sees all of their own listings, rented ones too
const getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({ owner: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/listings/:id - the details of one listing
const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate("owner", "name phone");
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/listings/:id - the owner edits a listing or marks it as rented
const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (String(listing.owner) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can only edit your own listings" });
    }

    const { title, area, address, price, rooms, description, isRented } = req.body;

    if (title !== undefined) listing.title = title;
    if (area !== undefined) listing.area = area;
    if (address !== undefined) listing.address = address;
    if (price !== undefined) listing.price = price;
    if (rooms !== undefined) listing.rooms = rooms;
    if (description !== undefined) listing.description = description;
    if (isRented !== undefined) listing.isRented = isRented;

    await listing.save();

    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/listings/:id - the owner deletes a listing
const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (String(listing.owner) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can only delete your own listings" });
    }

    await listing.deleteOne();

    // clean up: remove its viewing requests and take it out of everyone's favourites
    await ViewingRequest.deleteMany({ listing: listing._id });
    await User.updateMany({}, { $pull: { favourites: listing._id } });

    res.status(200).json({ message: "Listing deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createListing,
  getListings,
  getMyListings,
  getListingById,
  updateListing,
  deleteListing,
};