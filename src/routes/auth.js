const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

const demoUser = { id: 1, username: "user1", password: "password" };
const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

router.post("/", (req, res) => {
  const { username, password } = req.body || {};
  if (username === demoUser.username && password === demoUser.password) {
    const token = jwt.sign({ sub: demoUser.id, username: demoUser.username }, JWT_SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }
  return res.status(401).json({ message: "Invalid credentials" });
});

module.exports = router;