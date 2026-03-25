// src/routes/products.router.js
import { Router } from "express";
import passport from "passport";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/products.controller.js";

import { authorizeRole } from "../middlewares/auth.middleware.js";

const router = Router();

// GET todos los productos → cualquier usuario autenticado
router.get(
  "/",
  passport.authenticate("jwt", { session: false }),
  getAllProducts
);

// GET un producto por id → cualquier usuario autenticado
router.get(
  "/:id",
  passport.authenticate("jwt", { session: false }),
  getProductById
);

// POST crear producto → solo admin
router.post(
  "/",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  createProduct
);

// PUT actualizar producto → solo admin
router.put(
  "/:id",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  updateProduct
);

// DELETE producto → solo admin
router.delete(
  "/:id",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  deleteProduct
);

export default router;