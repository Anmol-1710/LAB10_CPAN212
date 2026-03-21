import { authenticateUser, revokeToken } from "../services/authService.js";

export const login = async (req, res, next) => {
  try {
    const result = await authenticateUser(req.body.username, req.body.password);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  revokeToken(req.token);
  res.json({ message: "Logout successful." });
};

export const getSession = (req, res) => {
  res.json({
    user: {
      userId: req.user.userId,
      username: req.user.username,
      roles: req.user.roles,
      accountStatus: req.user.accountStatus,
      userType: req.user.userType,
      profile: req.user.profile
    }
  });
};
