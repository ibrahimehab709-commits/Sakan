require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "5mb" }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/requests", require("./routes/requestRoutes"));
app.use("/api/listings", require("./routes/listingRoutes"));
app.use("/api/favourites", require("./routes/favouriteRoutes"));

// Database
connectDB();

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Sakan server running on port ${PORT}`);
});