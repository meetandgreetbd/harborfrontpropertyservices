// Runs before `next build`: writes a fresh ID that next.config.mjs reads as `deploymentId`,
// both during the build and when the server starts, so the two always match. Browsers holding
// a page from an older build then get a full reload instead of "Failed to find Server Action".
import { writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

const id = `${Date.now().toString(36)}-${randomBytes(3).toString("hex")}`;
writeFileSync(new URL("../deployment-id.txt", import.meta.url), id + "\n");
console.log(`[deployment-id] ${id}`);
