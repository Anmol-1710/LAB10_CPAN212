import fs from "fs";
import https from "https";
import path from "path";
import { fileURLToPath } from "url";
import selfsigned from "selfsigned";
import { app } from "./app.js";
import { env } from "./config/env.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const keyPath = path.resolve(projectRoot, env.httpsKeyPath);
const certPath = path.resolve(projectRoot, env.httpsCertPath);

const ensureDevCertificates = async () => {
  if (fs.existsSync(keyPath) && fs.existsSync(certPath)) {
    return;
  }

  fs.mkdirSync(path.dirname(keyPath), { recursive: true });
  const attrs = [{ name: "commonName", value: "localhost" }];
  const pems = await selfsigned.generate(attrs, {
    algorithm: "sha256",
    days: 365,
    keySize: 2048
  });

  fs.writeFileSync(keyPath, pems.private);
  fs.writeFileSync(certPath, pems.cert);
  console.log("Generated development HTTPS certificates in backend/certs.");
};

await ensureDevCertificates();

https
  .createServer(
    {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath)
    },
    app
  )
  .listen(env.port, () => {
    console.log(`NorthStar Insurance API running at https://localhost:${env.port}`);
  });
