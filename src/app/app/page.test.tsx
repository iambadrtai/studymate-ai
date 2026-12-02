
import { describe, it, expect, vi, beforeEach } from "vitest";
import DashboardPage from "./page";
import { getSession } from "@/lib/get-session";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import type { ReactElement, ReactNode } from "react";

vi.mock("@/lib/get-session", () => ({
  getSession: vi.fn(),
}));

vi.mock("@/lib/auth", () => ({
  auth: {
    api: {
      signOut: vi.fn(),
    },
  },
}));

vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
}));

vi.mock("next/headers", () => ({
  headers: vi.fn(),
}));

describe("DashboardPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirects to login when the user is not logged in", async () => {
    vi.mocked(getSession).mockResolvedValue(null);

    vi.mocked(redirect).mockImplementation(() => {
      throw new Error("NEXT_REDIRECT");
    });

    await expect(DashboardPage()).rejects.toThrow("NEXT_REDIRECT");

    expect(redirect).toHaveBeenCalledWith("/login");
  });

  it("allows logged-in users to access the dashboard", async () => {
    vi.mocked(getSession).mockResolvedValue({
      user: {
        id: "user-123",
        name: "John Doe",
        email: "john@example.com",
        emailVerified: true,
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      session: {
        id: "session-123",
        userId: "user-123",
        token: "test-token",
        expiresAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
        ipAddress: null,
        userAgent: null,
      },
    });

    const page = await DashboardPage();

    expect(redirect).not.toHaveBeenCalled();
    expect(page).toBeDefined();
  });

  it("signs out the user and redirects to login", async () => {
    vi.mocked(getSession).mockResolvedValue({
      user: {
        id: "user-123",
        name: "John Doe",
        email: "john@example.com",
        emailVerified: true,
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      session: {
        id: "session-123",
        userId: "user-123",
        token: "test-token",
        expiresAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
        ipAddress: null,
        userAgent: null,
      },
    });

    vi.mocked(headers).mockResolvedValue(new Headers());

    vi.mocked(auth.api.signOut).mockResolvedValue({} as never);

    vi.mocked(redirect).mockImplementation(() => {
      throw new Error("NEXT_REDIRECT");
    });

    const page = await DashboardPage();

    const children = page.props.children as unknown as ReactNode[];

    const form = children[2] as ReactElement<{
      action: () => Promise<void>;
    }>;

    await expect(form.props.action()).rejects.toThrow("NEXT_REDIRECT");

    expect(auth.api.signOut).toHaveBeenCalled();
    expect(redirect).toHaveBeenCalledWith("/login");
  });
});
