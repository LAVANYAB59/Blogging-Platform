const express = require("express");
const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  // Dummy check
  if (username === "admin" && password === "admin123") {
    res.json({ token: "demo-token", username });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

module.exports = router;
