import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "./app.js";

describe("Backend API", () => {
  it("should return a message", async () => {
    const res = await request(app).get("/api/message");

    expect(res.status).toBe(200);
    expect(res.body.message).toBe(
      "Hello from the backend!"
    );
  });

  it("should be healthy", async () => {
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("healthy");
  });

  it("should return a version", async () => {
    const res = await request(app).get("/api/version");

    expect(res.status).toBe(200);
    expect(res.body.version).toBeDefined();
  });
});