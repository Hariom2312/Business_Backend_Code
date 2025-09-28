import mongoose from "mongoose";
const InvoiceSchema = new mongoose.Schema(
  { invoiceNumber: String, orderId: String, amount: Number },
  { timestamps: true }
);
export default mongoose.model("Invoice", InvoiceSchema);
