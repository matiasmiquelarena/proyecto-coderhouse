// src/repositories/product.repository.js
import ProductDAO from "../dao/product.dao.js";

const productDAO = new ProductDAO();

export default class ProductRepository {
  async getAllProducts() {
    return productDAO.getAll();
  }

  async getProductById(id) {
    return productDAO.getById(id);
  }

  async createProduct(data) {
    // acá podés validar stock, precio, etc.
    return productDAO.create(data);
  }

  async updateProduct(id, data) {
    return productDAO.update(id, data);
  }

  async deleteProduct(id) {
    return productDAO.delete(id);
  }
}