// Runs before `next build`: creates the first admin login from ADMIN_EMAIL / ADMIN_NAME /
// ADMIN_PASSWORD when they are set and that account doesn't exist yet.
// Create-only: an existing account (and any password changed later) is never touched.
// Never fails the build and never prints the password.
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import mariadb from "mariadb";

const log = (m) => console.log(`[bootstrap-admin] ${m}`);

const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const name = (process.env.ADMIN_NAME || "Admin").trim();
const password = process.env.ADMIN_PASSWORD || "";
const raw = process.env.DATABASE_URL;

if (!email || !password) {
  log("ADMIN_EMAIL / ADMIN_PASSWORD not set, skipping");
  process.exit(0);
}
if (!/^\S+@\S+\.\S+$/.test(email)) {
  log("ADMIN_EMAIL is not a valid email, skipping");
  process.exit(0);
}
if (password.length < 10) {
  log("ADMIN_PASSWORD is shorter than 10 characters, skipping");
  process.exit(0);
}
if (!raw) {
  log("DATABASE_URL not set, skipping");
  process.exit(0);
}

let conn;
try {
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

  const existing = await conn.query("SELECT id FROM `User` WHERE email = ?", [email]);
  if (existing.length) {
    log(`${email} already exists, leaving it unchanged`);
  } else {
    const hash = await bcrypt.hash(password, 12);
    await conn.query(
      "INSERT INTO `User` (id, email, name, passwordHash, role, isActive, createdAt, updatedAt) VALUES (?, ?, ?, ?, 'admin', 1, NOW(3), NOW(3))",
      ["c" + randomBytes(12).toString("hex"), email, name, hash],
    );
    log(`created admin ${email}`);
  }
} catch (e) {
  log(`could not create admin: ${e.code || ""} ${String(e.message).split("\n")[0].slice(0, 200)}`);
} finally {
  await conn?.end().catch(() => {});
}
process.exit(0);
