import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { env } from "../config/env.js";
import { revokedTokens, users } from "../data/store.js";
import { HttpError } from "../utils/httpError.js";
import { sanitizeUser } from "../utils/response.js";

export const authenticateUser = async (username, password) => {
  const user = users.find((entry) => entry.username === username);
  if (!user) {
    throw new HttpError(401, "Invalid username or password.");
  }
  if (user.accountStatus !== "active") {
    throw new HttpError(403, "This account is inactive.");
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    throw new HttpError(401, "Invalid username or password.");
  }

  user.lastLoginAt = new Date().toISOString();

  const payload = {
    userId: user.userId,
    username: user.username,
    roles: user.roles
  };

  const token = jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
    jwtid: uuidv4()
  });

  return {
    token,
    user: sanitizeUser(user)
  };
};

export const verifyToken = (token) => {
  if (revokedTokens.has(token)) {
    throw new HttpError(401, "Token has been revoked.");
  }
  return jwt.verify(token, env.jwtSecret);
};

export const revokeToken = (token) => {
  revokedTokens.add(token);
};
