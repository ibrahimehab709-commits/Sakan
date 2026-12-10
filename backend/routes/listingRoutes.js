const express = require("express");
const protect = require("../middleware/authMiddleware");
const { createListing, getListings } = require("../controllers/listingController");

const router = express.Router();

router.get("/", getListings);
router.post("/", protect, createListing);

module.exports = router;