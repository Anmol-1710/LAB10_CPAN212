import { Router } from "express";
import { getSession, login, logout } from "../controllers/authController.js";
import { authenticate } from "../middleware/auth.js";
import { requireFields } from "../middleware/validators.js";

const router = Router();

router.post("/login", requireFields(["username", "password"]), login);
router.post("/logout", authenticate, logout);
router.get("/session", authenticate, getSession);

export default router;
