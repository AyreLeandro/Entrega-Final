import { Router } from "express";
import { getProducts, getProductsById, createProduct, deleteProduct, updateProduct } from "../controllers/products.controller.js";

const router = Router();

router.get("/", getProducts);

router.get("/:id", getProductsById);

router.post("/", createProduct);

router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;