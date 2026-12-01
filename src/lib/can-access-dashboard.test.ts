import { describe, it, expect } from "vitest";
import { canAccessDashboard } from "./can-access-dashboard";

describe("canAccessDashboard", () => {
  it("returns true when user is logged in", () => {
    expect(canAccessDashboard(true)).toBe(true);
  });

  it("returns false when user is not logged in", () => {
    expect(canAccessDashboard(false)).toBe(false);
  });
});