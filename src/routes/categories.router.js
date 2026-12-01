import { Router } from "express";
import { createCategory, getCategories, updateCategory } from "../controllers/categories.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/", authenticate, createCategory);

router.get("/", getCategories);

router.put("/:id", authenticate, updateCategory);

export default router;