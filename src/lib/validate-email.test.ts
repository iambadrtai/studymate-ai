import { describe, it, expect } from "vitest";
import { isValidEmail } from "./validate-email";

describe("isValidEmail", () => {
  it("returns true for a valid email", () => {
    expect(isValidEmail("student@example.com")).toBe(true);
  });

  it("returns false for an invalid email", () => {
    expect(isValidEmail("studentexample.com")).toBe(false);
  });

  it("returns false for an empty string", () => {
    expect(isValidEmail("")).toBe(false);
  });
  it("returns false when email has no domain", () => {
  expect(isValidEmail("student@")).toBe(false);
   });

it("returns false when email has no @ symbol", () => {
  expect(isValidEmail("studentgmail.com")).toBe(false);
   });

it("returns true for another valid email", () => {
  expect(isValidEmail("hello@studymate.com")).toBe(true);
   });
   
it("accepts an email with surrounding spaces", () => {
  expect(isValidEmail(" student@gmail.com ")).toBe(true);
});
});