const mongoose = require("mongoose");
const Product = require("../models/Product");

const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, stock } = req.body;
    const ownerId = req.user?.id || req.user?._id || req.userId;

    if (!name || price === undefined || price === null) {
      return res
        .status(400)
        .json({ message: "El nombre y el precio son obligatorios" });
    }

    if (!ownerId) {
      return res
        .status(401)
        .json({ message: "Usuario no autenticado en la petición" });
    }

    const product = await Product.create({
      name: String(name).trim(),
      description: description ? String(description).trim() : "",
      price: Number(price),
      stock: stock !== undefined && stock !== null && stock !== "" ? Number(stock) : 0,
      userId: ownerId,
    });

    return res.status(201).json(product);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.status(200).json(products);
  } catch (error) {
    return next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID de producto no válido" });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    return res.status(200).json(product);
  } catch (error) {
    return next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID de producto no válido" });
    }

    const { name, description, price, stock } = req.body;
    const updatePayload = {};

    if (name !== undefined) updatePayload.name = String(name).trim();
    if (description !== undefined) updatePayload.description = String(description).trim();
    if (price !== undefined) updatePayload.price = Number(price);
    if (stock !== undefined) updatePayload.stock = Number(stock);

    const updated = await Product.findByIdAndUpdate(id, updatePayload, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    return res.status(200).json(updated);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID de producto no válido" });
    }

    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    return res
      .status(200)
      .json({ message: "Producto eliminado correctamente", id: deleted._id });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};