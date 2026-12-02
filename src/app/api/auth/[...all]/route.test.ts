
import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET, POST } from "./route";
import { auth } from "@/lib/auth";

vi.mock("@/lib/auth", () => ({
  auth: {
    handler: vi.fn(),
  },
}));

describe("Authentication API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("exports a GET handler", () => {
    expect(GET).toBeDefined();
    expect(typeof GET).toBe("function");
  });

  it("exports a POST handler", () => {
    expect(POST).toBeDefined();
    expect(typeof POST).toBe("function");
  });

  it("forwards GET requests to Better Auth", async () => {
    const mockResponse = new Response("GET successful");

    vi.mocked(auth.handler).mockResolvedValue(mockResponse);

    const request = new Request(
      "http://localhost:3000/api/auth/session"
    );

    const response = await GET(request);

    expect(auth.handler).toHaveBeenCalledWith(request);
    expect(response).toBe(mockResponse);
  });

  it("forwards POST requests to Better Auth", async () => {
    const mockResponse = new Response("POST successful");

    vi.mocked(auth.handler).mockResolvedValue(mockResponse);

    const request = new Request(
      "http://localhost:3000/api/auth/sign-in/email",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "john@example.com",
          password: "Password123",
        }),
      }
    );

    const response = await POST(request);

    expect(auth.handler).toHaveBeenCalledWith(request);
    expect(response).toBe(mockResponse);
  });
});
