import PDFDocument from "pdfkit";
import Invoice from "../models/Invoice.js";
export const generate = async (req, res, next) => {
  try {
    const { invoiceNumber, customerName, items, total } = req.body;
    await Invoice.create({ invoiceNumber, amount: total });
    const doc = new PDFDocument({ margin: 50 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=invoice-${invoiceNumber}.pdf`
    );
    doc.fontSize(20).text("Vyapar Invoice", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Invoice #: ${invoiceNumber}`);
    doc.text(`Customer: ${customerName}`);
    doc.moveDown();
    items.forEach((it, i) =>
      doc.text(`${i + 1}. ${it.name} - ${it.qty} x ₹${it.price}`)
    );
    doc.moveDown();
    doc.fontSize(14).text(`Total: ₹${total}`);
    doc.end();
    doc.pipe(res);

    console.log("Invoice generated:", invoiceNumber);
  } catch (e) {
    next(e);
  }
};
