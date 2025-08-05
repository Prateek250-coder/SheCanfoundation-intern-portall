const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

// Dummy Intern Data
const userData = {
  name: "Prateek Verma",
  referralCode: "prateek2025",
  donationsRaised: 1250,
};

// Leaderboard Data
const leaderboardData = [
  { name: "Alice Sharma", donations: 3000 },
  { name: "Prateek Verma", donations: 2500 },
  { name: "Rohan Gupta", donations: 2000 },
  { name: "Neha Mehta", donations: 1800 },
];

// User API
app.get("/api/user", (req, res) => {
  res.json(userData);
});

// Leaderboard API
app.get("/api/leaderboard", (req, res) => {
  res.json(leaderboardData);
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
