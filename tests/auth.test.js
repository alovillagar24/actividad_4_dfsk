const request = require("supertest");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");
const app = require("../src/app");

jest.mock("../src/models/User");

describe("Auth Endpoints", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.JWT_SECRET = "test_secret";
  });

  test("POST /api/auth/register crea un usuario nuevo y retorna 201 con token", async () => {
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue({
      _id: "user_123",
      name: "Bruno Díaz",
      email: "brunodiaz@gmail.com",
    });

    const res = await request(app).post("/api/auth/register").send({
      name: "Bruno Díaz",
      email: "brunodiaz@gmail.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("token");
    expect(res.body.user).toMatchObject({
      email: "brunodiaz@gmail.com",
      name: "Bruno Díaz",
    });
    expect(User.create).toHaveBeenCalledTimes(1);
  });

  test("POST /api/auth/register retorna 409 si el correo ya existe", async () => {
    User.findOne.mockResolvedValue({
      _id: "existing_user",
      email: "brunodiaz@gmail.com",
    });

    const res = await request(app).post("/api/auth/register").send({
      name: "Bruno Díaz",
      email: "brunodiaz@gmail.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(409);
    expect(res.body.message).toMatch(/registrado/i);
    expect(User.create).not.toHaveBeenCalled();
  });

  test("POST /api/auth/login retorna 200 y token JWT con credenciales válidas", async () => {
    const hashedPassword = await bcrypt.hash("password123", 10);

    User.findOne.mockResolvedValue({
      _id: "user_123",
      name: "Bruno Díaz",
      email: "brunodiaz@gmail.com",
      password: hashedPassword,
      comparePassword: async (pw) => bcrypt.compare(pw, hashedPassword),
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "brunodiaz@gmail.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    const decoded = jwt.verify(res.body.token, process.env.JWT_SECRET);
    expect(decoded.id).toBe("user_123");
  });

  test("POST /api/auth/login retorna 401 con credenciales inválidas", async () => {
    User.findOne.mockResolvedValue(null);

    const res = await request(app).post("/api/auth/login").send({
      email: "noexiste@gmail.com",
      password: "wrongpassword",
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toMatch(/inválidas/i);
  });
});