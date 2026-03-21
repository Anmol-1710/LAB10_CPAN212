export const sanitizeUser = (user) => ({
  userId: user.userId,
  username: user.username,
  accountStatus: user.accountStatus,
  roles: user.roles,
  lastLoginAt: user.lastLoginAt,
  userType: user.userType,
  profile: user.profile
});

export const publicProfileFields = [
  "firstName",
  "lastName",
  "dateOfBirth",
  "email",
  "phoneNumber",
  "addressLine1",
  "addressLine2",
  "city",
  "provinceState",
  "postalCode",
  "country",
  "preferredContactMethod",
  "emergencyContactName",
  "emergencyContactPhone"
];

export const pick = (source, allowed) =>
  Object.fromEntries(Object.entries(source).filter(([key]) => allowed.includes(key)));
