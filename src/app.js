// src/app.js
import express from "express";
import passport from "passport";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import sessionsRouter from "./routes/sessions.router.js";
import productsRouter from "./routes/products.router.js";
// import purchaseRouter from "./routes/purchase.router.js"; // 🔹 comentado por ahora
import initializePassport from "./config/passport.config.js";

dotenv.config();

const app = express();

// Middlewares globales
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());
initializePassport();

// Rutas
app.use("/api/sessions", sessionsRouter);
app.use("/api/products", productsRouter);
// app.use("/api/purchases", purchaseRouter); // 🔹 comentado por ahora

// Middleware para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Middleware de manejo de errores global
app.use((err, req, res, next) => {
  console.error("Error global:", err);
  res.status(500).json({ error: "Error interno del servidor" });
});

export default app;