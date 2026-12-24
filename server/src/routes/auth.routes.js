import express from "express";
import {
  getUser,
  loginController,
  registerController,
} from "../controllers/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";



const router = express.Router();



// register API
router.post("/register", registerController);

// login API
router.post("/login", loginController);

// Get User API
router.post("/user", authMiddleware, getUser);






export default router;
