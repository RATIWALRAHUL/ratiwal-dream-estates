/** Pages kept in the app but left out of the menus for now. Delete a line to show that page again. */
const HIDDEN_NAV = new Set([
  "/dashboard/tasks",
  "/dashboard/inventory",
  "/dashboard/deals",
  "/dashboard/holds",
  "/dashboard/payments",
  "/dashboard/kyc",
  "/dashboard/partners",
  "/dashboard/commissions",
  "/dashboard/legal-vault",
]);

/** Whether the menu shows this page to the signed-in person. Trash is for Admins only. */
export function showInNav(href: string, role: string): boolean {
  return !HIDDEN_NAV.has(href) && (href !== "/dashboard/trash" || role !== "EDITOR");
}
