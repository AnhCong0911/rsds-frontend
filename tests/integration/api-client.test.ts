import { describe, it, expect } from "vitest";
import { ApiError } from "@/lib/api/client";

describe("ApiError", () => {
  it("carries status code", () => {
    const err = new ApiError(404, "not found");
    expect(err.status).toBe(404);
    expect(err.message).toBe("not found");
  });
});
