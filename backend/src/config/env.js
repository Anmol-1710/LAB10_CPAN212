import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "2h",
  frontendUrls: (process.env.FRONTEND_URLS || process.env.FRONTEND_URL || "http://localhost:3000,https://localhost:3000")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean),
  httpsKeyPath: process.env.HTTPS_KEY_PATH || "./certs/server.key",
  httpsCertPath: process.env.HTTPS_CERT_PATH || "./certs/server.crt"
};
