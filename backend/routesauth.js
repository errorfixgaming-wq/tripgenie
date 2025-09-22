const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("./modelsuser");

const router = express.Router();
const SECRET = "supersecretkey"; // move to .env in production

// Signup
router.post("/signup", (req, res) => {
  const { username, email, password } = req.body;
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: err });
    User.createUser(username, email, hash, (err, id) => {
      if (err) return res.status(400).json({ error: "User already exists" });
      res.json({ message: "Account created", id });
    });
  });
});

// Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  User.findUserByUsername(username, (err, user) => {
    if (!user) return res.status(400).json({ error: "User not found" });

    bcrypt.compare(password, user.password, (err, same) => {
      if (!same) return res.status(400).json({ error: "Invalid password" });

      const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: "1h" });
      res.json({ message: "Login successful", token });
    });
  });
});

module.exports = router;
