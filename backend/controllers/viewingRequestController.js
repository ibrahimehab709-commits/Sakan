const ViewingRequest = require("../models/ViewingRequest");
const Listing = require("../models/Listing");

// POST /api/requests - a student asks to view a listing
const createRequest = async (req, res) => {
  try {
    // only students can request a viewing
    if (req.user.role !== "student") {
      return res.status(403).json({ message: "Only students can request a viewing" });
    }

    const { listingId, preferredDate, message } = req.body;

    if (!listingId || !preferredDate) {
      return res.status(400).json({ message: "Listing and preferred date are required" });
    }

    // the listing must exist and still be available
    const listing = await Listing.findById(listingId);
    if (!listing || listing.isRented) {
      return res.status(404).json({ message: "Listing not found or already rented" });
    }

    // a student cannot send a second request while the first one is still pending
    const existing = await ViewingRequest.findOne({
      student: req.user._id,
      listing: listing._id,
      status: "pending",
    });
    if (existing) {
      return res.status(400).json({ message: "You already have a pending request for this listing" });
    }

    const request = await ViewingRequest.create({
      student: req.user._id,
      listing: listing._id,
      preferredDate,
      message,
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/requests/mine - the student sees their own requests and their status
const getMyRequests = async (req, res) => {
  try {
    const requests = await ViewingRequest.find({ student: req.user._id })
      .populate("listing", "title area price imageUrl")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/requests/incoming - the owner sees the requests sent for their listings
const getIncomingRequests = async (req, res) => {
  try {
    const ownerId = req.user._id || req.user.id;

    // find the owner's listings, then every request made for any of them
    const listings = await Listing.find({ owner: ownerId }).select("_id");
    const listingIds = listings.map((listing) => listing._id);

    const requests = await ViewingRequest.find({ listing: { $in: listingIds } })
      .populate("student", "name email phone")
      .populate("listing", "title area price")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/requests/:id/status - the owner accepts or rejects a request
const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be 'accepted' or 'rejected'" });
    }

    const request = await ViewingRequest.findById(req.params.id).populate("listing");
    if (!request || !request.listing) {
      return res.status(404).json({ message: "Request not found" });
    }

    // only the owner of the listing may answer the request
    const ownerId = String(req.user._id || req.user.id);
    if (String(request.listing.owner) !== ownerId) {
      return res.status(403).json({ message: "You can only answer requests for your own listings" });
    }

    request.status = status;
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRequest, getMyRequests, getIncomingRequests, updateRequestStatus };
