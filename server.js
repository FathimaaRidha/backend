// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();
const app = express();

// ✅ Allow JSON request body parsing
app.use(express.json());

// ✅ Allow your frontend (Render) to call backend safely
app.use(
  cors({
    origin: ["https://frontend-abce.onrender.com"], // <-- put your actual frontend Render URL here
    methods: ["GET", "POST", "DELETE"], // allow all needed HTTP methods
  })
);

// ✅ Routes
app.use("/api/students", studentRoutes);

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ✅ Test root route
app.get("/", (req, res) => {
  res.send("🎓 Student Management Backend Running Successfully!");
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
