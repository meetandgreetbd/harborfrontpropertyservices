/**
 * Prints an SQL statement that creates (or resets) an admin login, for databases you can only
 * reach through phpMyAdmin (e.g. shared hosting). The password is typed hidden and only its
 * bcrypt hash appears in the output.
 *
 *   node scripts/admin-sql.mjs
 */
import readline from "node:readline";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";

const tty = Boolean(process.stdin.isTTY);
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: tty });
// Typed characters are echoed through this hook; swallow them while a password is being entered.
let hidden = false;
rl._writeToOutput = (s) => {
  if (!hidden) process.stdout.write(s);
  else if (s.includes("\n") || s.includes("\r")) process.stdout.write("\n");
};
// The async iterator buffers lines, so this also works when input is piped in all at once.
const lines = rl[Symbol.asyncIterator]();
const ask = async (q, hide = false) => {
  process.stdout.write(q);
  hidden = hide && tty;
  const { value } = await lines.next();
  hidden = false;
  if (!tty) process.stdout.write("\n");
  return (value ?? "").trim();
};

const email = (await ask("Admin email: ")).toLowerCase();
const name = await ask("Admin name: ");
const password = await ask("Password (hidden, 10+ characters): ", true);
const confirm = await ask("Repeat password: ", true);
rl.close();

if (!/^\S+@\S+\.\S+$/.test(email) || !name) {
  console.error("\nA valid email and a name are required.");
  process.exit(1);
}
if (password.length < 10) {
  console.error("\nPassword must be at least 10 characters.");
  process.exit(1);
}
if (password !== confirm) {
  console.error("\nThe passwords don't match.");
  process.exit(1);
}

const q = (s) => `'${s.replace(/\\/g, "\\\\").replace(/'/g, "''")}'`;
const hash = await bcrypt.hash(password, 12);
const id = "c" + randomBytes(12).toString("hex");

console.log("\nPaste this into phpMyAdmin → your database → SQL, then click Go:\n");
console.log(
  `INSERT INTO \`User\` (id, email, name, passwordHash, role, isActive, createdAt, updatedAt)\n` +
    `VALUES (${q(id)}, ${q(email)}, ${q(name)}, ${q(hash)}, 'admin', 1, NOW(3), NOW(3))\n` +
    `ON DUPLICATE KEY UPDATE name = VALUES(name), passwordHash = VALUES(passwordHash), role = 'admin', isActive = 1, updatedAt = NOW(3);\n`,
);
