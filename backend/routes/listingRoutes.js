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
// "/mine" must come before "/:id", or Express would read "mine" as an id
router.get("/mine", protect, getMyListings);
router.get("/:id", getListingById);
router.put("/:id", protect, updateListing);
router.delete("/:id", protect, deleteListing);

module.exports = router;
