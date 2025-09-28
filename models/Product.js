import mongoose from "mongoose";
const ProductSchema = new mongoose.Schema(
  {
    name: String,
    sku: String,
    price: Number,
    stock: { type: Number, default: 0 },
    category: String,
  },
  { timestamps: true }
);
export default mongoose.model("Product", ProductSchema);
