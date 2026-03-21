import { Router } from "express";
import {
  activateUser,
  addRole,
  adminCreateUser,
  adminUpdateUser,
  deactivateUser,
  deleteRole,
  getMyProfile,
  getUserProfile,
  listRoles,
  listUsers,
  updateMyProfile
} from "../controllers/userController.js";
import { authenticate, requireRoles, requireSelfOrRoles } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/me", getMyProfile);
router.put("/me", updateMyProfile);
router.get("/", requireRoles("admin", "compliance_officer"), listUsers);
router.post("/", requireRoles("admin"), adminCreateUser);
router.get("/roles", requireRoles("admin", "compliance_officer"), listRoles);
router.get("/:userId", requireSelfOrRoles("userId", "admin", "compliance_officer"), getUserProfile);
router.put("/:userId", requireRoles("admin"), adminUpdateUser);
router.patch("/:userId/activate", requireRoles("admin"), activateUser);
router.patch("/:userId/deactivate", requireRoles("admin"), deactivateUser);
router.post("/:userId/roles", requireRoles("admin"), addRole);
router.delete("/:userId/roles/:role", requireRoles("admin"), deleteRole);

export default router;
