"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { AdminRole } from "@/lib/auth/session";

const RoleContext = createContext<AdminRole>("EDITOR");

export function RoleProvider({ role, children }: { role: AdminRole; children: ReactNode }) {
  return <RoleContext.Provider value={role}>{children}</RoleContext.Provider>;
}

/** Hides publish and delete controls from Editors. The server actions check the role themselves. */
export function useIsAdmin(): boolean {
  return useContext(RoleContext) !== "EDITOR";
}
