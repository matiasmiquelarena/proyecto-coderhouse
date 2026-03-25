// src/dao/product.dao.js
import Product from "../models/product.model.js";

export default class ProductDAO {
  async getAll() {
    return Product.find();
  }

  async getById(id) {
    return Product.findById(id);
  }

  async create(productData) {
    return Product.create(productData);
  }

  async update(id, productData) {
    return Product.findByIdAndUpdate(id, productData, { new: true });
  }

  async delete(id) {
    return Product.findByIdAndDelete(id);
  }
}