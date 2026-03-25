import PurchaseRepository from "../repositories/purchase.repository.js";

const purchaseRepository = new PurchaseRepository();

class PurchaseService {
  createPurchase = async (userId, products, total) => {
    if (!products || products.length === 0) {
      throw new Error("No hay productos en la compra");
    }

    const purchaseData = {
      user: userId,
      products,
      total
    };

    return await purchaseRepository.createPurchase(purchaseData);
  };

  getUserPurchases = async (userId) => {
    return await purchaseRepository.getPurchasesByUser(userId);
  };

  getAllPurchases = async () => {
    return await purchaseRepository.getAllPurchases();
  };
}

export default PurchaseService;