
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Sakan server running on port ${PORT}`);
});
