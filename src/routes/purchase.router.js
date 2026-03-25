// src/routes/purchase.router.js
import { Router } from "express";
import passport from "passport";
import { authorizeRole } from "../middlewares/auth.middleware.js";
import {
  createPurchase,
  getUserPurchases,
  getAllPurchases
} from "../controllers/purchase.controller.js";

const router = Router();

// POST → Crear nueva compra (cualquier usuario autenticado)
router.post(
  "/",
  passport.authenticate("jwt", { session: false }),
  createPurchase
);

// GET → Compras del usuario logueado
router.get(
  "/my-purchases",
  passport.authenticate("jwt", { session: false }),
  getUserPurchases
);

// GET → Todas las compras (solo admin)
router.get(
  "/",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  getAllPurchases
);

export default router;