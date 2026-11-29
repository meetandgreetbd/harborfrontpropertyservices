// Runs before `next build`: creates the admin from prisma/seed-data/admin.json if that account
// doesn't exist yet. Create-only: an existing account (and any password changed later) is never
// touched. Never fails the build.
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import mariadb from "mariadb";

const log = (m) => console.log(`[bootstrap-admin] ${m}`);
const raw = process.env.DATABASE_URL;
if (!raw) {
  log("DATABASE_URL not set, skipping");
  process.exit(0);
}

let conn;
try {
  const admin = JSON.parse(readFileSync(new URL("../prisma/seed-data/admin.json", import.meta.url), "utf8"));
  const url = new URL(raw);
  const host = ["localhost", "host"].includes(url.hostname.toLowerCase()) ? "127.0.0.1" : url.hostname;
  conn = await mariadb.createConnection({
    host,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ""),
    connectTimeout: 10000,
    allowPublicKeyRetrieval: true,
  });

  const existing = await conn.query("SELECT id FROM `User` WHERE email = ?", [admin.email]);
  if (existing.length) {
    log(`${admin.email} already exists, leaving it unchanged`);
  } else {
    await conn.query(
      "INSERT INTO `User` (id, email, name, passwordHash, role, isActive, createdAt, updatedAt) VALUES (?, ?, ?, ?, 'admin', 1, NOW(3), NOW(3))",
      ["c" + randomBytes(12).toString("hex"), admin.email, admin.name, admin.passwordHash],
    );
    log(`created admin ${admin.email}`);
  }
} catch (e) {
  log(`could not create admin: ${e.code || ""} ${String(e.message).split("\n")[0].slice(0, 200)}`);
} finally {
  await conn?.end().catch(() => {});
}
process.exit(0);
