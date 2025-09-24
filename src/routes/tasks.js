import express from "express";
import { sendMessage } from "../kafka/producer.js";

const router = express.Router();

// Route to create a task
router.post("/create", async (req, res) => {
  const { action, website, details } = req.body;

  try {
    const task = { action, website, details };
    await sendMessage("automation-requests", task);

    res.status(201).json({ message: "Task queued for processing", task });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to queue task", details: err.message });
  }
});

export default router;
