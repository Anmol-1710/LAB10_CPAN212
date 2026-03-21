import { Router } from "express";
import {
  addPolicy,
  decideAmendment,
  decideClaim,
  decideReduction,
  getPolicy,
  listAmendments,
  listClaims,
  listPolicies,
  listReductions,
  submitAmendment,
  submitClaim,
  submitReduction
} from "../controllers/policyController.js";
import { authenticate, requireRoles } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/policies", listPolicies);
router.get("/policies/:policyId", getPolicy);
router.post("/policies", requireRoles("agent", "admin"), addPolicy);

router.get("/amendments", listAmendments);
router.post("/amendments", requireRoles("customer", "agent", "admin"), submitAmendment);
router.patch("/amendments/:amendmentId/review", requireRoles("underwriter", "admin"), decideAmendment);

router.get("/reductions", listReductions);
router.post("/reductions", requireRoles("customer", "agent", "admin"), submitReduction);
router.patch("/reductions/:reductionId/review", requireRoles("underwriter", "admin"), decideReduction);

router.get("/claims", listClaims);
router.post("/claims", requireRoles("customer", "customer_service", "admin"), submitClaim);
router.patch("/claims/:claimId/review", requireRoles("claims_adjuster", "admin"), decideClaim);

export default router;
