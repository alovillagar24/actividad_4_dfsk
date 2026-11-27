const request = require("supertest");
const jwt = require("jsonwebtoken");
const app = require("../src/app");
const Product = require("../src/models/Product");

jest.mock("../src/models/Product");

describe("Pruebas de Productos y JWT (productController & productRoutes)", () => {
  let validToken;

  beforeAll(() => {
    process.env.JWT_SECRET = "test_secret_key";
    validToken = jwt.sign(
      { id: "507f1f77bcf86cd799439011", email: "ana@ejemplo.com" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /api/products - rechaza petición sin token con 401", async () => {
    const res = await request(app).get("/api/products");
    expect(res.statusCode).toBe(401);
  });

  test("GET /api/products - rechaza token inválido con 401", async () => {
    const res = await request(app)
      .get("/api/products")
      .set("Authorization", "Bearer token_invalido");
    expect(res.statusCode).toBe(401);
  });

  test("POST /api/products - crea un producto con token válido y devuelve 201", async () => {
    const mockProduct = {
      _id: "65f1a2b3c4d5e6f7a8b9c0d1",
      name: "Teclado Mecánico",
      price: 1200,
      stock: 10,
      userId: "507f1f77bcf86cd799439011"
    };
    Product.create.mockResolvedValue(mockProduct);

    const res = await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${validToken}`)
      .send({ name: "Teclado Mecánico", price: 1200, stock: 10 });

    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe("Teclado Mecánico");
  });

  test("GET /api/products - lista productos cuando está autenticado", async () => {
    Product.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([{ _id: "1", name: "Mouse", price: 350 }])
    });

    const res = await request(app)
      .get("/api/products")
      .set("Authorization", `Bearer ${validToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toHaveLength(1);
  });

  test("GET /api/products/:id - devuelve 404 si el producto no existe", async () => {
    Product.findById.mockResolvedValue(null);

    const res = await request(app)
      .get("/api/products/65f1a2b3c4d5e6f7a8b9c0d1")
      .set("Authorization", `Bearer ${validToken}`);

    expect(res.statusCode).toBe(404);
  });

  test("PUT /api/products/:id - actualiza un producto existente", async () => {
    Product.findByIdAndUpdate.mockResolvedValue({
      _id: "65f1a2b3c4d5e6f7a8b9c0d1",
      name: "Teclado Pro",
      price: 1500
    });

    const res = await request(app)
      .put("/api/products/65f1a2b3c4d5e6f7a8b9c0d1")
      .set("Authorization", `Bearer ${validToken}`)
      .send({ name: "Teclado Pro", price: 1500 });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Teclado Pro");
  });

  test("DELETE /api/products/:id - elimina un producto existente", async () => {
    Product.findByIdAndDelete.mockResolvedValue({
      _id: "65f1a2b3c4d5e6f7a8b9c0d1"
    });

    const res = await request(app)
      .delete("/api/products/65f1a2b3c4d5e6f7a8b9c0d1")
      .set("Authorization", `Bearer ${validToken}`);

    expect(res.statusCode).toBe(200);
  });
});