/**
 * Unit checks for src/lib/redirects.ts (pure functions, no database, no server).
 * Usage: npx tsx scripts/test-redirect-rules.ts
 */
import assert from "node:assert/strict";
import { findRedirect, normalizePath, planSlugChange, type ExistingRule, type RedirectRuleLite } from "../src/lib/redirects";

const rule = (s: string, d: string, t: RedirectRuleLite["redirectType"] = "301"): RedirectRuleLite => ({ sourcePath: s, destinationPath: d, redirectType: t });

// normalizePath
assert.equal(normalizePath("/Properties/Old-Slug/?x=1#y"), "/properties/old-slug");
assert.equal(normalizePath("/"), "/");

// basic match, case/slash/query insensitive
const rules = [rule("/properties/old", "/properties/new")];
assert.deepEqual(findRedirect(rules, "/properties/old"), { destination: "/properties/new", status: 301 });
assert.deepEqual(findRedirect(rules, "/Properties/OLD/?utm=1"), { destination: "/properties/new", status: 301 });
assert.equal(findRedirect(rules, "/properties/other"), null);

// 308 type preserved
assert.equal(findRedirect([rule("/a", "/b", "308")], "/a")?.status, 308);

// chain is followed to the final destination (max 3 hops)
assert.equal(findRedirect([rule("/p/a", "/p/b"), rule("/p/b", "/p/c")], "/p/a")?.destination, "/p/c");

// loops never redirect
assert.equal(findRedirect([rule("/p/a", "/p/b"), rule("/p/b", "/p/a")], "/p/a"), null);
assert.equal(findRedirect([rule("/p/a", "/p/a")], "/p/a"), null);

// never redirect off-site
assert.equal(findRedirect([rule("/p/a", "https://evil.example/x")], "/p/a"), null);

// planSlugChange: collapses chains and deactivates shadowing rules
const existing: ExistingRule[] = [
  { id: "r1", sourcePath: "/properties/ancient", destinationPath: "/properties/old", redirectType: "301", status: "ACTIVE" }, // points at old -> repoint
  { id: "r2", sourcePath: "/properties/new", destinationPath: "/properties/legacy", redirectType: "301", status: "ACTIVE" }, // shadows live page -> deactivate
  { id: "r3", sourcePath: "/properties/x", destinationPath: "/properties/old", redirectType: "301", status: "INACTIVE" }, // inactive -> ignored
];
const plan = planSlugChange(existing, "/properties/old", "/properties/new");
assert.deepEqual(plan.upsert, { sourcePath: "/properties/old", destinationPath: "/properties/new", redirectType: "301" });
assert.deepEqual(plan.repoint, ["r1"]);
assert.deepEqual(plan.deactivate, ["r2"]);
assert.throws(() => planSlugChange([], "/properties/a", "/properties/A/"), /identical/);

console.log("redirect rule checks: ALL PASSED");
