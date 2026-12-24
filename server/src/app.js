import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import cors from "cors"

// creating the server
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors())

// connecting routes to server
app.use("/api/auth", authRoutes);

export default app;
