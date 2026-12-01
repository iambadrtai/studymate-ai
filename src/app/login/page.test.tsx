
import { describe, it, expect, vi } from "vitest";
import LoginPage from "./page";
import { authClient } from "@/lib/auth-client";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const { mockPush } = vi.hoisted(() => ({
  mockPush: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    signIn: {
      email: vi.fn(),
    },
  },
}));

describe("LoginPage", () => {
  it("renders the email input", () => {
    render(<LoginPage />);

    expect(
      screen.getByLabelText("Email address")
    ).toBeInTheDocument();
  });
  it("renders the password input", () => {
  render(<LoginPage />);

  expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });
  it("renders the Continue button", () => {
  render(<LoginPage />);

  expect(
    screen.getByRole("button", { name: "Continue" })
  ).toBeInTheDocument();
  });

  it("prevents the default form submission", () => {
  render(<LoginPage />);

  const form = screen.getByRole("button", { name: "Continue" }).closest("form");

  const event = new Event("submit", {
    bubbles: true,
    cancelable: true,
  });

  form?.dispatchEvent(event);

  expect(event.defaultPrevented).toBe(true);
  });
  it("displays an error when login fails", async () => {
    vi.mocked(authClient.signIn.email).mockResolvedValue({
  error: {
    message: "Invalid email or password",
  },
 });
  render(<LoginPage />);

  const emailInput = screen.getByLabelText("Email address");
  const passwordInput = screen.getByLabelText("Password");

  fireEvent.change(emailInput, {
    target: { value: "student@example.com" },
  });

  fireEvent.change(passwordInput, {
    target: { value: "WrongPassword123" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Continue" }));

  expect(
    await screen.findByText("Invalid email or password")
  ).toBeInTheDocument();
  });
  it("redirects to /app when login succeeds", async () => {
  vi.mocked(authClient.signIn.email).mockResolvedValue({
    error: null,
  });

  render(<LoginPage />);

  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "student@example.com" },
  });

  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "Password123" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Continue" }));

  await waitFor(() => {
    expect(mockPush).toHaveBeenCalledWith("/app");
  });
  });

  it("shows Signing in while login is processing", () => {
  vi.mocked(authClient.signIn.email).mockReturnValue(
    new Promise(() => {})
  );

  render(<LoginPage />);

  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "student@example.com" },
  });

  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "Password123" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Continue" }));

  expect(
    screen.getByRole("button", { name: "Signing in..." })
  ).toBeInTheDocument();
});

it("disables the button while login is processing", () => {
  vi.mocked(authClient.signIn.email).mockReturnValue(
    new Promise(() => {})
  );

  render(<LoginPage />);

  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "student@example.com" },
  });

  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "Password123" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Continue" }));

  expect(
    screen.getByRole("button", { name: "Signing in..." })
  ).toBeDisabled();
});

it("displays a generic error when login throws an exception", async () => {
  vi.mocked(authClient.signIn.email).mockRejectedValue(
    new Error("Network error")
  );

  render(<LoginPage />);

  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "student@example.com" },
  });

  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "Password123" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Continue" }));

  expect(
    await screen.findByText("Something went wrong. Please try again.")
  ).toBeInTheDocument();
});

  
});
