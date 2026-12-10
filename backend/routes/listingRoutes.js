const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createListing,
  getListings,
  getMyListings,
  getListingById,
  updateListing,
  deleteListing,
} = require("../controllers/listingController");

const router = express.Router();

router.get("/", getListings);
router.post("/", protect, createListing);

// Yehia: the owner's listings, then edit and delete
// "/mine" must come before "/:id", or Express would treat the word "mine" as an id
router.get("/mine", protect, getMyListings);

router.get("/:id", getListingById);

// protect runs first, so only a logged-in user can edit or delete
router.put("/:id", protect, updateListing);
router.delete("/:id", protect, deleteListing);

module.exports = router;