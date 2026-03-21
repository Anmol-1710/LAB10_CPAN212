import {
  assignRole,
  createUser,
  getAllUsers,
  getUserById,
  removeRole,
  setUserActivation,
  updateOwnProfile,
  updateUserByAdmin
} from "../services/userService.js";
import { roles } from "../data/store.js";
import { sanitizeUser } from "../utils/response.js";

export const getMyProfile = (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
};

export const updateMyProfile = (req, res) => {
  const user = updateOwnProfile(req.user.userId, req.body);
  res.json({ user });
};

export const listUsers = (_req, res) => {
  res.json({ users: getAllUsers() });
};

export const getUserProfile = (req, res) => {
  const user = getUserById(req.params.userId);
  res.json({ user: sanitizeUser(user) });
};

export const adminUpdateUser = (req, res) => {
  const user = updateUserByAdmin(req.params.userId, req.body);
  res.json({ user });
};

export const adminCreateUser = async (req, res, next) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
};

export const activateUser = (req, res) => {
  const user = setUserActivation(req.params.userId, true);
  res.json({ user });
};

export const deactivateUser = (req, res) => {
  const user = setUserActivation(req.params.userId, false);
  res.json({ user });
};

export const listRoles = (_req, res) => {
  res.json({ roles });
};

export const addRole = (req, res) => {
  const user = assignRole(req.params.userId, req.body.role);
  res.json({ user });
};

export const deleteRole = (req, res) => {
  const user = removeRole(req.params.userId, req.params.role);
  res.json({ user });
};
