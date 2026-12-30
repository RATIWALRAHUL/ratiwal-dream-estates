/** Run: npx tsx scripts/test-link-groups.ts */
import assert from "node:assert/strict";
import { projectLinkGroups, guideLinkGroups } from "../src/lib/link-groups";
import { getGuidesBySlug } from "../src/lib/related-guides";

const p = (slug: string, city: string, location = "Area") => ({ slug, name: slug, city, location });
const groups = projectLinkGroups([p("a", "Jaipur"), p("b", "Ajmer", ""), p("c", "Jaipur")], ["a"]);
assert.deepEqual(groups, [
  { label: "Ajmer", links: [{ href: "/properties/b", label: "b" }] },
  { label: "Jaipur", links: [{ href: "/properties/c", label: "c, Area" }] },
]);
assert.deepEqual(projectLinkGroups([p("a", "Jaipur")], ["a"]), []);
assert.equal(guideLinkGroups([{ slug: "g", title: "Guide", category: "Legal" }])[0].links[0].href, "/insights/g");
// Every guide picked by hand for /investment must exist, and an unknown slug must not become a link.
assert.equal(
  getGuidesBySlug(["evaluating-corridor-infrastructure-claims", "demystifying-land-pricing-additional-charges", "plot-loan-jda-approved-plots", "no-such-guide"]).length,
  3
);
console.log("link groups: all checks passed");
