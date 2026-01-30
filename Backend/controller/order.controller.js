import Order from "../model/order.model.js";
import { Purchase } from "../model/purchase.model.js";

export const orderData = async (req, res) => {
  const order = req.body;
  try {
    const orderInfo = await Order.create(order);
    console.log("Received order data:", orderInfo);


    const userId = orderInfo?.userId;
    const bookId = orderInfo?.bookId;
    const quantity = orderInfo?.quantity || 1;

    res.status(201).json({ message: "Order Details: ", orderInfo });

    if (userId && bookId) {
      // Create multiple purchase records based on quantity
      const purchases = [];
      for (let i = 0; i < quantity; i++) {
        const purchase = await Purchase.create({ user: userId, book: bookId });
        purchases.push(purchase);
      }
      console.log(`Created ${quantity} purchase(s): `, purchases);
    }
  } catch (error) {
    console.log("Error in order: ", error);
    res.status(401).json({ errors: "Error in order creation" });
  }
};

  
