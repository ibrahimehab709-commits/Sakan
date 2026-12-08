const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  getIncomingRequests,
  updateRequestStatus,
} = require("../controllers/viewingRequestController");

const router = express.Router();

router.get("/incoming", protect, getIncomingRequests);
router.put("/:id/status", protect, updateRequestStatus);

module.exports = router;