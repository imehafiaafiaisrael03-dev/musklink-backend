// Import dependencies
const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

// Create express app
const app = express();
const PORT = process.env.PORT || 3000;

// ✅ Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// ✅ Default homepage
app.get("/", (req, res) => {
  res.send("musklink backend is running 🚀");
});

// ✅ Early access route
app.post("/api/early-access", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "❌ Email is required" });
  }

  // For now, just confirm receipt
  res.json({ message: `✅ Email received: ${email}` });
});

// (Optional) Old signup route
app.post("/signup", (req, res) => {
  const { email } = req.body;
  res.json({ message: `Signup route working for ${email}` });
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
