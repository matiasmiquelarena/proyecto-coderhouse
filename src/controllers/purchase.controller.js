import PurchaseService from "../services/purchase.service.js";

const purchaseService = new PurchaseService();

// Crear nueva compra
export const createPurchase = async (req, res) => {
  try {
    const userId = req.user._id; // viene de passport JWT
    const { products, total } = req.body;

    const purchase = await purchaseService.createPurchase(userId, products, total);
    res.status(201).json({ message: "Compra creada", purchase });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Obtener compras del usuario logueado
export const getUserPurchases = async (req, res) => {
  try {
    const userId = req.user._id;
    const purchases = await purchaseService.getUserPurchases(userId);
    res.json({ purchases });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Obtener todas las compras (solo admin)
export const getAllPurchases = async (req, res) => {
  try {
    const purchases = await purchaseService.getAllPurchases();
    res.json({ purchases });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};