import { describe, it, expect } from "vitest";
import { isValidPassword } from "./validate-password";

describe("isValidPassword", () => {
  it("returns true when password meets all requirements", () => {
    expect(isValidPassword("Password123")).toBe(true);
  });

  it("returns false when password has fewer than 8 characters", () => {
    expect(isValidPassword("1234567")).toBe(false);
  });

  it("returns false when password has no uppercase letter", () => {
    expect(isValidPassword("password123")).toBe(false);
  });

  it("returns false when password has no number", () => {
    expect(isValidPassword("PasswordABC")).toBe(false);
  });

  it("returns false when password is too short despite having uppercase and numbers", () => {
    expect(isValidPassword("A123456")).toBe(false);
  });

  it("returns false when password is too short and has no number", () => {
    expect(isValidPassword("Password")).toBe(false);
  });
});
