import Product from "../models/Product.js";
export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (e) {
    next(e);
  }
};
export const createProduct = async (req, res, next) => {
  try {
    const p = await Product.create(req.body);
    res.status(201).json(p);
  } catch (e) {
    next(e);
  }
};
export const updateProduct = async (req, res, next) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(p);
  } catch (e) {
    next(e);
  }
};
export const bulkAdjust = async (req, res, next) => {
  try {
    const { percent, ids } = req.body;
    const products = await Product.find({ _id: { $in: ids } });
    for (const p of products) {
      p.price = Math.round(p.price * (1 + percent / 100) * 100) / 100;
      await p.save();
    }
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
};
