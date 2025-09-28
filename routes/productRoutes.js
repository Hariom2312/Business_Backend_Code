import express from "express";
const router = express.Router();
import {
  getProducts,
  createProduct,
  updateProduct,
  bulkAdjust,
} from "../controllers/productController.js";
router.get("/", getProducts);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.post("/bulk_adjust", bulkAdjust);
export default router;
