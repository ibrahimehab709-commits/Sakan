const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  getFavourites,
  addFavourite,
  removeFavourite,
} = require("../controllers/favouriteController");

const router = express.Router();

router.get("/", protect, getFavourites);
router.post("/:listingId", protect, addFavourite);
router.delete("/:listingId", protect, removeFavourite);

module.exports = router;
