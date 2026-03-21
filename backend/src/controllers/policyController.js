import {
  createAmendment,
  createClaim,
  createPolicy,
  createReduction,
  getPolicyById,
  listAmendmentsForUser,
  listClaimsForUser,
  listPoliciesForUser,
  listReductionsForUser,
  reviewAmendment,
  reviewClaim,
  reviewReduction
} from "../services/policyService.js";
import { HttpError } from "../utils/httpError.js";

const userOwnsPolicy = (user, policy) => user.roles.includes("customer") && policy.customerId === user.userId;

const canAccessPolicy = (user, policy) =>
  user.roles.includes("admin") ||
  userOwnsPolicy(user, policy) ||
  user.roles.some((role) =>
    ["agent", "underwriter", "claims_adjuster", "customer_service", "compliance_officer"].includes(role)
  );

export const listPolicies = (req, res) => {
  res.json({ policies: listPoliciesForUser(req.user) });
};

export const getPolicy = (req, res, next) => {
  try {
    const policy = getPolicyById(req.params.policyId);
    if (!canAccessPolicy(req.user, policy)) {
      throw new HttpError(403, "You do not have access to this policy.");
    }
    res.json({ policy });
  } catch (error) {
    next(error);
  }
};

export const addPolicy = (req, res) => {
  const policy = createPolicy(req.body, req.user.userId);
  res.status(201).json({ policy });
};

export const listAmendments = (req, res) => {
  res.json({ amendments: listAmendmentsForUser(req.user) });
};

export const submitAmendment = (req, res) => {
  const amendment = createAmendment(req.body, req.user.userId);
  res.status(201).json({ amendment });
};

export const decideAmendment = (req, res) => {
  const amendment = reviewAmendment(
    req.params.amendmentId,
    req.user.userId,
    req.body.status,
    req.body.reviewComment
  );
  res.json({ amendment });
};

export const listReductions = (req, res) => {
  res.json({ reductions: listReductionsForUser(req.user) });
};

export const submitReduction = (req, res) => {
  const reduction = createReduction(req.body, req.user.userId);
  res.status(201).json({ reduction });
};

export const decideReduction = (req, res) => {
  const reduction = reviewReduction(
    req.params.reductionId,
    req.user.userId,
    req.body.status,
    req.body.reviewComment
  );
  res.json({ reduction });
};

export const listClaims = (req, res) => {
  res.json({ claims: listClaimsForUser(req.user) });
};

export const submitClaim = (req, res) => {
  const claim = createClaim(req.body, req.user.userId);
  res.status(201).json({ claim });
};

export const decideClaim = (req, res) => {
  const claim = reviewClaim(req.params.claimId, req.user.userId, req.body.status, req.body.decisionComment);
  res.json({ claim });
};
