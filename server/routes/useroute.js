import express from "express";
import { register, login } from "../controllers/usercontroller.js";

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Health check
router.get("/", (req, res) => {
  res.json({ message: "🚀 AI Form Builder API is running!" });
});

export default router;