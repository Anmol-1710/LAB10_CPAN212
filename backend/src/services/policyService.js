import { v4 as uuidv4 } from "uuid";
import { amendments, claims, policies, reductions } from "../data/store.js";
import { HttpError } from "../utils/httpError.js";

export const getPolicyById = (policyId) => {
  const policy = policies.find((entry) => entry.policyId === policyId);
  if (!policy) {
    throw new HttpError(404, "Policy not found.");
  }
  return policy;
};

export const listPoliciesForUser = (user) => {
  if (user.roles.includes("admin")) {
    return policies;
  }
  if (user.roles.includes("customer")) {
    return policies.filter((policy) => policy.customerId === user.userId);
  }
  if (
    user.roles.some((role) =>
      ["agent", "underwriter", "claims_adjuster", "customer_service", "compliance_officer"].includes(role)
    )
  ) {
    return policies;
  }
  return [];
};

export const createPolicy = (payload, createdBy) => {
  const policy = {
    policyId: `pol-${uuidv4()}`,
    policyNumber: payload.policyNumber,
    insuranceType: payload.insuranceType,
    customerId: payload.customerId,
    coverageAmount: Number(payload.coverageAmount),
    premiumAmount: Number(payload.premiumAmount),
    currency: payload.currency || "CAD",
    effectiveDate: payload.effectiveDate,
    expiryDate: payload.expiryDate,
    status: payload.status || "active",
    createdBy,
    assignedAgentId: payload.assignedAgentId || createdBy,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...payload.productDetails
  };
  policies.push(policy);
  return policy;
};

export const createAmendment = (payload, requestedBy) => {
  const record = {
    amendmentId: `amd-${uuidv4()}`,
    policyId: payload.policyId,
    requestedBy,
    requestType: payload.requestType,
    currentValue: payload.currentValue,
    requestedValue: payload.requestedValue,
    reason: payload.reason,
    status: "pending",
    reviewedBy: null,
    reviewComment: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  amendments.push(record);
  return record;
};

export const reviewAmendment = (amendmentId, reviewerId, status, reviewComment) => {
  const amendment = amendments.find((entry) => entry.amendmentId === amendmentId);
  if (!amendment) {
    throw new HttpError(404, "Amendment not found.");
  }
  amendment.status = status;
  amendment.reviewedBy = reviewerId;
  amendment.reviewComment = reviewComment || "";
  amendment.updatedAt = new Date().toISOString();
  return amendment;
};

export const createReduction = (payload, requestedBy) => {
  const record = {
    reductionId: `red-${uuidv4()}`,
    policyId: payload.policyId,
    requestedBy,
    currentCoverage: Number(payload.currentCoverage),
    requestedCoverage: Number(payload.requestedCoverage),
    reason: payload.reason,
    status: "pending",
    reviewedBy: null,
    reviewComment: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  reductions.push(record);
  return record;
};

export const reviewReduction = (reductionId, reviewerId, status, reviewComment) => {
  const reduction = reductions.find((entry) => entry.reductionId === reductionId);
  if (!reduction) {
    throw new HttpError(404, "Reduction not found.");
  }
  reduction.status = status;
  reduction.reviewedBy = reviewerId;
  reduction.reviewComment = reviewComment || "";
  reduction.updatedAt = new Date().toISOString();
  return reduction;
};

export const createClaim = (payload, submittedBy) => {
  const record = {
    claimId: `clm-${uuidv4()}`,
    policyId: payload.policyId,
    submittedBy,
    claimType: payload.claimType,
    incidentDate: payload.incidentDate,
    claimAmount: Number(payload.claimAmount),
    description: payload.description,
    status: "submitted",
    assignedAdjuster: payload.assignedAdjuster || null,
    decisionComment: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  claims.push(record);
  return record;
};

export const reviewClaim = (claimId, reviewerId, status, decisionComment) => {
  const claim = claims.find((entry) => entry.claimId === claimId);
  if (!claim) {
    throw new HttpError(404, "Claim not found.");
  }
  claim.status = status;
  claim.assignedAdjuster = reviewerId;
  claim.decisionComment = decisionComment || "";
  claim.updatedAt = new Date().toISOString();
  return claim;
};

export const listAmendmentsForUser = (user) => {
  if (user.roles.includes("customer")) {
    return amendments.filter((entry) => entry.requestedBy === user.userId);
  }
  return amendments;
};

export const listReductionsForUser = (user) => {
  if (user.roles.includes("customer")) {
    return reductions.filter((entry) => entry.requestedBy === user.userId);
  }
  return reductions;
};

export const listClaimsForUser = (user) => {
  if (user.roles.includes("customer")) {
    return claims.filter((entry) => entry.submittedBy === user.userId);
  }
  return claims;
};
