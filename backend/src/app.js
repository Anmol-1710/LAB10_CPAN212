import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import policyRoutes from "./routes/policyRoutes.js";
import userRoutes from "./routes/userRoutes.js";

export const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || env.frontendUrls.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: false
  })
);
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.json({
    message: "NorthStar Insurance API is running.",
    protocol: "https",
    availableRoutes: {
      health: "/api/health",
      login: "/api/auth/login",
      session: "/api/auth/session"
    }
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "NorthStar Insurance API",
    protocol: "https"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api", policyRoutes);

app.use(errorHandler);
