import express from "express";
const router = express.Router();
import { generate } from "../controllers/invoiceController.js";
router.post("/generate", generate);
export default router;
