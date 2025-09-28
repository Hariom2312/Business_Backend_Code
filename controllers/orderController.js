import Order from "../models/Order.js";
export const createOrder = async (req, res, next) => {
  try {
    const { items, total } = req.body;
    const order = await Order.create({
      orderNumber: `ORD-${Date.now()}`,
      items,
      total,
      status: "paid",
    });
    res.status(201).json(order);
  } catch (e) {
    next(e);
  }
};
export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (e) {
    next(e);
  }
};
