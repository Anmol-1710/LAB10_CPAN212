import dotenv from "dotenv";

dotenv.config();

const parseBoolean = (value, fallback) => {
  if (value === undefined) {
    return fallback;
  }
  return ["1", "true", "yes", "on"].includes(String(value).toLowerCase());
};

export const env = {
  port: process.env.PORT || 4000,
  useHttps: parseBoolean(process.env.USE_HTTPS, true),
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "2h",
  frontendUrls: (process.env.FRONTEND_URLS || process.env.FRONTEND_URL || "http://localhost:3000,https://localhost:3000")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean),
  httpsKeyPath: process.env.HTTPS_KEY_PATH || "./certs/server.key",
  httpsCertPath: process.env.HTTPS_CERT_PATH || "./certs/server.crt",
  mongodbUri: process.env.MONGODB_URI || "",
  mongodbDbName: process.env.MONGODB_DB_NAME || "insurance",
  keycloakBaseUrl: process.env.KEYCLOAK_BASE_URL || "",
  keycloakRealm: process.env.KEYCLOAK_REALM || "",
  keycloakClientId: process.env.KEYCLOAK_CLIENT_ID || "",
  keycloakClientSecret: process.env.KEYCLOAK_CLIENT_SECRET || ""
};
