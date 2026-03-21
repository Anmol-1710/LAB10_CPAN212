import { users } from "../data/store.js";
import { verifyToken } from "../services/authService.js";
import { HttpError } from "../utils/httpError.js";

const extractBearerToken = (headerValue) => {
  if (!headerValue?.startsWith("Bearer ")) {
    return null;
  }
  return headerValue.slice(7);
};

export const authenticate = (req, _res, next) => {
  try {
    const token = extractBearerToken(req.headers.authorization);
    if (!token) {
      throw new HttpError(401, "Missing bearer token.");
    }

    const decoded = verifyToken(token);
    const currentUser = users.find((user) => user.userId === decoded.userId);
    if (!currentUser || currentUser.accountStatus !== "active") {
      throw new HttpError(401, "Account is not available.");
    }

    req.token = token;
    req.user = currentUser;
    req.auth = decoded;
    next();
  } catch (error) {
    next(error);
  }
};

export const requireRoles = (...allowedRoles) => (req, _res, next) => {
  if (!req.user) {
    return next(new HttpError(401, "Authentication required."));
  }

  const allowed = req.user.roles.some((role) => allowedRoles.includes(role));
  if (!allowed) {
    return next(new HttpError(403, "You do not have access to this resource."));
  }

  next();
};

export const requireSelfOrRoles = (paramName, ...allowedRoles) => (req, _res, next) => {
  const targetId = req.params[paramName];
  const sameUser = req.user.userId === targetId;
  const elevated = req.user.roles.some((role) => allowedRoles.includes(role));
  if (!sameUser && !elevated) {
    return next(new HttpError(403, "You cannot access this record."));
  }
  next();
};
