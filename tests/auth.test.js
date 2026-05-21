
const request = require("supertest");
const app = require("../src/app");

describe("Auth API", () => {
  test("POST /login with valid credentials returns token", async () => {
    const res = await request(app)
      .post("/login")
      .send({ username: "user1", password: "password" });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});