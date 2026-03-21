import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { roles, users } from "../data/store.js";
import { HttpError } from "../utils/httpError.js";
import { pick, publicProfileFields, sanitizeUser } from "../utils/response.js";

export const getAllUsers = () => users.map(sanitizeUser);

export const getUserById = (userId) => {
  const user = users.find((entry) => entry.userId === userId);
  if (!user) {
    throw new HttpError(404, "User not found.");
  }
  return user;
};

export const createUser = async (payload) => {
  if (users.some((user) => user.username === payload.username)) {
    throw new HttpError(409, "Username already exists.");
  }

  const newUser = {
    userId: `u-${uuidv4()}`,
    username: payload.username,
    passwordHash: await bcrypt.hash(payload.password, 10),
    accountStatus: payload.accountStatus || "active",
    roles: payload.roles?.length ? payload.roles : ["customer"],
    lastLoginAt: null,
    userType: payload.userType || "customer",
    profile: {
      ...payload.profile,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: payload.profile?.status || "active"
    }
  };

  users.push(newUser);
  return sanitizeUser(newUser);
};

export const updateOwnProfile = (userId, payload) => {
  const user = getUserById(userId);
  user.profile = {
    ...user.profile,
    ...pick(payload, publicProfileFields),
    updatedAt: new Date().toISOString()
  };
  return sanitizeUser(user);
};

export const updateUserByAdmin = (userId, payload) => {
  const user = getUserById(userId);
  const nextRoles = payload.roles || user.roles;
  const invalidRole = nextRoles.find((role) => !roles.includes(role));
  if (invalidRole) {
    throw new HttpError(400, `Unknown role: ${invalidRole}`);
  }

  user.accountStatus = payload.accountStatus || user.accountStatus;
  user.userType = payload.userType || user.userType;
  user.roles = nextRoles;
  user.profile = {
    ...user.profile,
    ...(payload.profile || {}),
    updatedAt: new Date().toISOString()
  };

  return sanitizeUser(user);
};

export const setUserActivation = (userId, active) => {
  const user = getUserById(userId);
  user.accountStatus = active ? "active" : "inactive";
  user.profile.status = user.accountStatus;
  user.profile.updatedAt = new Date().toISOString();
  return sanitizeUser(user);
};

export const assignRole = (userId, role) => {
  if (!roles.includes(role)) {
    throw new HttpError(400, "Unknown role.");
  }

  const user = getUserById(userId);
  if (!user.roles.includes(role)) {
    user.roles.push(role);
  }
  return sanitizeUser(user);
};

export const removeRole = (userId, role) => {
  const user = getUserById(userId);
  user.roles = user.roles.filter((entry) => entry !== role);
  return sanitizeUser(user);
};
