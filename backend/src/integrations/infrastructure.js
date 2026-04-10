import { MongoClient } from "mongodb";
import { env } from "../config/env.js";

let mongoClient = null;
let mongoConnected = false;
let mongoError = null;

const normalizeUrl = (value) => value.replace(/\/$/, "");

const keycloakOpenIdConfigUrl = () => {
  if (!env.keycloakBaseUrl || !env.keycloakRealm) {
    return null;
  }
  return `${normalizeUrl(env.keycloakBaseUrl)}/realms/${env.keycloakRealm}/.well-known/openid-configuration`;
};

export const connectMongo = async () => {
  if (!env.mongodbUri) {
    return {
      configured: false,
      connected: false
    };
  }

  if (mongoClient && mongoConnected) {
    return {
      configured: true,
      connected: true
    };
  }

  try {
    if (!mongoClient) {
      mongoClient = new MongoClient(env.mongodbUri, {
        serverSelectionTimeoutMS: 5000
      });
    }

    await mongoClient.connect();
    await mongoClient.db(env.mongodbDbName).command({ ping: 1 });
    mongoConnected = true;
    mongoError = null;

    return {
      configured: true,
      connected: true
    };
  } catch (error) {
    mongoConnected = false;
    mongoError = error?.message || "Unable to connect to MongoDB.";

    return {
      configured: true,
      connected: false,
      error: mongoError
    };
  }
};

export const getMongoHealth = async () => {
  if (!env.mongodbUri) {
    return {
      configured: false,
      connected: false
    };
  }

  if (!mongoClient || !mongoConnected) {
    return connectMongo();
  }

  try {
    await mongoClient.db(env.mongodbDbName).command({ ping: 1 });
    return {
      configured: true,
      connected: true
    };
  } catch (error) {
    mongoConnected = false;
    mongoError = error?.message || "Unable to ping MongoDB.";

    return {
      configured: true,
      connected: false,
      error: mongoError
    };
  }
};

export const getKeycloakHealth = async () => {
  const openIdUrl = keycloakOpenIdConfigUrl();
  if (!openIdUrl) {
    return {
      configured: false,
      reachable: false
    };
  }

  try {
    const response = await fetch(openIdUrl, {
      signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
      return {
        configured: true,
        reachable: false,
        statusCode: response.status,
        openIdUrl
      };
    }

    const payload = await response.json();
    return {
      configured: true,
      reachable: true,
      issuer: payload.issuer,
      openIdUrl
    };
  } catch (error) {
    return {
      configured: true,
      reachable: false,
      openIdUrl,
      error: error?.message || "Unable to reach Keycloak."
    };
  }
};

export const getInfrastructureHealth = async () => {
  const [mongodb, keycloak] = await Promise.all([getMongoHealth(), getKeycloakHealth()]);
  return { mongodb, keycloak };
};

export const initializeInfrastructure = async () => {
  const [mongodb, keycloak] = await Promise.all([connectMongo(), getKeycloakHealth()]);

  if (mongodb.configured && !mongodb.connected) {
    console.warn(`MongoDB integration is configured but unavailable: ${mongodb.error || "unknown error"}`);
  }

  if (keycloak.configured && !keycloak.reachable) {
    console.warn("Keycloak integration is configured but unavailable at startup.");
  }
};

export const closeInfrastructureConnections = async () => {
  if (mongoClient) {
    await mongoClient.close();
    mongoClient = null;
    mongoConnected = false;
  }
};
