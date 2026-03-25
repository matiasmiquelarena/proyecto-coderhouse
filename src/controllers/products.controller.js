// src/controllers/products.controller.js
import ProductRepository from "../repositories/product.repository.js";

const productRepo = new ProductRepository();

export const getAllProducts = async (req, res) => {
  const products = await productRepo.getAllProducts();
  res.json(products);
};

export const getProductById = async (req, res) => {
  const product = await productRepo.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(product);
};

export const createProduct = async (req, res) => {
  const product = await productRepo.createProduct(req.body);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await productRepo.updateProduct(req.params.id, req.body);
  if (!product) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  const product = await productRepo.deleteProduct(req.params.id);
  if (!product) return res.status(404).json({ error: "Producto no encontrado" });
  res.json({ message: "Producto eliminado" });
};