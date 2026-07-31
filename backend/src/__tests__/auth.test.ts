import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../app.js";
import { clearDatabase } from "./helpers/database.js";
import type supertest from "supertest";

const BASE = "/api/v1/auth";

const validUser = {
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  password: "StrongP@ss1",
};

const deviceHeader = { "x-device-name": "TestDevice" };

beforeEach(async () => {
  await clearDatabase();
});

function extractRefreshToken(res: supertest.Response): string {
  const setCookie = res.headers["set-cookie"];
  if (!setCookie) throw new Error("No set-cookie header");

  const cookie = Array.isArray(setCookie) ? setCookie[0] : setCookie;
  const match = cookie.match(/refreshToken=([^;]+)/);
  if (!match?.[1]) throw new Error("refreshToken not found in cookie");

  return match[1];
}

function extractSetCookieHeader(res: supertest.Response): string {
  const setCookie = res.headers["set-cookie"];
  if (!setCookie) throw new Error("No set-cookie header");
  return Array.isArray(setCookie) ? setCookie[0] : setCookie;
}

describe("POST /auth/register", () => {
  it("registers a new user", async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .set(deviceHeader)
      .send(validUser);

    expect(res.status).toBe(201);
    expect(res.body.user).toBeDefined();
    expect(res.body.user.email).toBe(validUser.email);
    expect(res.body.user.firstName).toBe(validUser.firstName);
    expect(res.body.user.lastName).toBe(validUser.lastName);
    expect(res.body.user.passwordHash).toBeUndefined();
    expect(res.body.accessToken).toBeDefined();
    expect(typeof res.body.accessToken).toBe("string");
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("rejects a duplicate email", async () => {
    await request(app)
      .post(`${BASE}/register`)
      .send(validUser);

    const res = await request(app)
      .post(`${BASE}/register`)
      .send(validUser);

    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/already exists/i);
  });

  it("rejects missing required fields", async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .send({});

    expect(res.status).toBe(422);
    expect(res.body.errors).toBeDefined();
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

  it("rejects a weak password", async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .send({ ...validUser, password: "weak" });

    expect(res.status).toBe(422);
  });

  it("rejects invalid email", async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .send({ ...validUser, email: "not-an-email" });

    expect(res.status).toBe(422);
  });

  it("accepts optional phone field", async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .send({
        ...validUser,
        phone: { country: "EG", number: "01000000000" },
      });

    expect(res.status).toBe(201);
    expect(res.body.user.phone).toBeDefined();
    expect(res.body.user.phone.country).toBe("EG");
  });
});

describe("POST /auth/login", () => {
  beforeEach(async () => {
    await request(app)
      .post(`${BASE}/register`)
      .send(validUser);
  });

  it("logs in with valid credentials", async () => {
    const res = await request(app)
      .post(`${BASE}/login`)
      .send({ email: validUser.email, password: validUser.password });

    expect(res.status).toBe(200);
    expect(res.body.user).toBeDefined();
    expect(res.body.user.email).toBe(validUser.email);
    expect(res.body.accessToken).toBeDefined();
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("rejects wrong password", async () => {
    const res = await request(app)
      .post(`${BASE}/login`)
      .send({ email: validUser.email, password: "WrongPass1!" });

    expect(res.status).toBe(401);
  });

  it("rejects non-existent email", async () => {
    const res = await request(app)
      .post(`${BASE}/login`)
      .send({ email: "nobody@example.com", password: validUser.password });

    expect(res.status).toBe(401);
  });
});

describe("POST /auth/refresh", () => {
  let refreshToken: string;

  beforeEach(async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .set(deviceHeader)
      .send(validUser);

    refreshToken = extractRefreshToken(res);
  });

  it("returns new tokens with valid refresh token cookie", async () => {
    const cookieStr = `refreshToken=${refreshToken}`;

    const res = await request(app)
      .post(`${BASE}/refresh`)
      .set("Cookie", cookieStr);

    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeDefined();
    expect(res.body.user).toBeDefined();
    expect(res.body.user.email).toBe(validUser.email);
    const newCookie = extractSetCookieHeader(res);
    expect(newCookie).toContain("refreshToken=");
    expect(newCookie).not.toContain(refreshToken);
  });

  it("rejects request without refresh token cookie", async () => {
    const res = await request(app)
      .post(`${BASE}/refresh`);

    expect(res.status).toBe(401);
  });

  it("rejects an invalid refresh token", async () => {
    const res = await request(app)
      .post(`${BASE}/refresh`)
      .set("Cookie", "refreshToken=invalid-token");

    expect(res.status).toBe(401);
  });
});

describe("POST /auth/logout", () => {
  let refreshToken: string;

  beforeEach(async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .set(deviceHeader)
      .send(validUser);

    refreshToken = extractRefreshToken(res);
  });

  it("logs out successfully", async () => {
    const res = await request(app)
      .post(`${BASE}/logout`)
      .set("Cookie", `refreshToken=${refreshToken}`);

    expect(res.status).toBe(204);
  });

  it("rejects logout without refresh token", async () => {
    const res = await request(app)
      .post(`${BASE}/logout`);

    expect(res.status).toBe(401);
  });
});

describe("POST /auth/logout-all", () => {
  let accessToken: string;

  beforeEach(async () => {
    const res = await request(app)
      .post(`${BASE}/register`)
      .set(deviceHeader)
      .send(validUser);

    accessToken = res.body.accessToken;
  });

  it("logs out all devices", async () => {
    const res = await request(app)
      .post(`${BASE}/logout-all`)
      .set("Authorization", `Bearer ${accessToken}`);

    expect(res.status).toBe(204);
  });

  it("rejects without access token", async () => {
    const res = await request(app)
      .post(`${BASE}/logout-all`);

    expect(res.status).toBe(401);
  });
});
