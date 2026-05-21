
const express = require("express");
const authenticate = require("../middleware/auth");
const router = express.Router();

const tasks = [{ id: 1, title: "sample task", owner: 1 }];

router.get("/", (req, res) => res.json(tasks));

router.post("/", authenticate, (req, res) => {
  const { title } = req.body || {};
  if (!title) return res.status(400).json({ message: "title required" });
  const newTask = { id: tasks.length + 1, title, owner: req.user.sub };
  tasks.push(newTask);
  return res.status(201).json(newTask);
});

module.exports = router;