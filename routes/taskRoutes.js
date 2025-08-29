import express from "express";
import Task from "../models/task.js";
import authMiddleware from "../middleswares/authMiddleware.js";

const taskRouter = express.Router();

// Lấy task
taskRouter.get("/", authMiddleware, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

// Thêm task mới
taskRouter.post("/", authMiddleware, async (req, res) => {
  const { title, description, dueDate } = req.body;
  const task = await Task.create({
    title,
    description,
    dueDate,
    userId: req.user.id
  });
  res.json(task);
});

export default taskRouter;
