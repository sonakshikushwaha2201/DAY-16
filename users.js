const express = require("express");
const router = express.Router();

// Dummy in-memory users
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

// GET /api/users
router.get("/", (req, res) => {
  res.status(200).json(users);
});

// GET /api/users/:id
router.get("/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

// POST /api/users
router.post("/", (req, res) => {
  console.log(req.body);
  res.status(201).json({ message: "User data received" });
});

module.exports = router;