const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createRequest,
  getMyRequests,
  getIncomingRequests,
  updateRequestStatus,
} = require("../controllers/viewingRequestController");

const router = express.Router();

router.post("/", protect, createRequest);
router.get("/mine", protect, getMyRequests);
router.get("/incoming", protect, getIncomingRequests);
router.put("/:id/status", protect, updateRequestStatus);

module.exports = router;
