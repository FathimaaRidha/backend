// backend/routes/studentRoutes.js
import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// GET all students
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// POST add student
router.post("/", async (req, res) => {
  const { name, age, course } = req.body;
  const newStudent = new Student({ name, age, course });
  await newStudent.save();
  res.json(newStudent);
});

// DELETE student
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

export default router;
