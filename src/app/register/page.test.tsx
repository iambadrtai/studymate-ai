
import { describe, it, expect, vi } from "vitest";
import RegisterPage from "./page";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { authClient } from "@/lib/auth-client";

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    signUp: {
      email: vi.fn(),
    },
  },
}));

describe("RegisterPage", () => {
  it("renders the full name input", () => {
    render(<RegisterPage />);
    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
  });

  it("renders the email input", () => {
    render(<RegisterPage />);
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
  });

  it("renders the password input", () => {
    render(<RegisterPage />);
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("renders the Continue button", () => {
    render(<RegisterPage />);
    expect(
      screen.getByRole("button", { name: "Continue" })
    ).toBeInTheDocument();
  });

  it("calls the registration function with user information", async () => {
    vi.mocked(authClient.signUp.email).mockResolvedValue({
      error: null,
    });

    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "John Doe" },
    });

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "john@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "Password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    await waitFor(() => {
      expect(authClient.signUp.email).toHaveBeenCalledWith({
        name: "John Doe",
        email: "john@example.com",
        password: "Password123",
      });
    });
  });

  it("displays an error when registration fails", async () => {
    vi.mocked(authClient.signUp.email).mockResolvedValue({
      error: {
        message: "Email already exists",
      },
    });

    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "John Doe" },
    });

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "john@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "Password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(
      await screen.findByText("Email already exists")
    ).toBeInTheDocument();
  });

  it("displays a success message when registration succeeds", async () => {
    vi.mocked(authClient.signUp.email).mockResolvedValue({
      error: null,
    });

    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "John Doe" },
    });

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "john@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "Password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(
      await screen.findByText(
        "Registration successful! Your account has been created."
      )
    ).toBeInTheDocument();
  });

  it("shows a loading state while registration is processing", () => {
    vi.mocked(authClient.signUp.email).mockReturnValue(
      new Promise(() => {})
    );

    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "John Doe" },
    });

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "john@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "Password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(
      screen.getByRole("button", { name: "Creating account..." })
    ).toBeInTheDocument();
  });

  it("displays a generic error when registration throws an exception", async () => {
    vi.mocked(authClient.signUp.email).mockRejectedValue(
      new Error("Network error")
    );

    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "John Doe" },
    });

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "john@example.com" },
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
