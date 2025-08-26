const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Route to capture emails
app.post("/signup", (req, res) => {
  const email = req.body.email;
  if (!email) {
    return res.status(400).send("Email is required");
  }

  // Save to a file (emails.csv)
  fs.appendFileSync("emails.csv", `${email}\n`);
  res.send("Email saved successfully!");
});

// Home route
app.get("/", (req, res) => {
  res.send("Musklink backend is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
