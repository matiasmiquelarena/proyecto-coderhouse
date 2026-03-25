import Purchase from "../models/purchase.model.js";

class PurchaseRepository {
  createPurchase = async (purchaseData) => {
    const purchase = new Purchase(purchaseData);
    return await purchase.save();
  };

  getPurchasesByUser = async (userId) => {
    return await Purchase.find({ user: userId }).populate("products.productId");
  };

  getAllPurchases = async () => {
    return await Purchase.find().populate("user").populate("products.productId");
  };
}

export default PurchaseRepository;