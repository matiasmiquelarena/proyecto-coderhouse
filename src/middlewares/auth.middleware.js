// src/middlewares/auth.middleware.js
export const authorizeRole = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Usuario no autenticado" });
      }

      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ error: "Acceso denegado: rol no autorizado" });
      }

      next();
    } catch (error) {
      console.error("Error en authorizeRole:", error);
      res.status(500).json({ error: "Error interno en la autorización" });
    }
  };
};